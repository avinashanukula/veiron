'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { prefersReducedMotion } from '../lib/gsap';

/* ------------------------------------------------------------------------------------------------
 * AsciiLogo: a logo rebuilt from a grid of dark squares. Lit cells show flickering characters and
 * spring away from the pointer. Pattern after the "ASCII logo hover" study.
 * ---------------------------------------------------------------------------------------------- */

const GLYPHS = '.:+#%@0369';

type Cell = { col: number; row: number; ch: string; lit: boolean; ox: number; oy: number; vx: number; vy: number };

export function AsciiLogo({
  src, text, active = true, grid = true, threshold = 0.3, cell, gap, className, label,
}: {
  src?: string; text?: string; active?: boolean; grid?: boolean; threshold?: number; cell?: number; gap?: number; className?: string; label?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const live = useRef(active);
  live.current = active;

  useEffect(() => {
    const host = box.current!, cv = canvas.current!;
    const ctx = cv.getContext('2d', { alpha: true })!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const reduce = prefersReducedMotion();
    const img = new Image();
    if (src) img.src = src;
    else if (text) {
      // set the word in the site font onto a canvas, then feed it through the same pipeline as an image
      const FONT = '"DM Sans Variable", system-ui, sans-serif';
      (document.fonts?.load(`800 200px ${FONT}`) ?? Promise.resolve()).catch(() => {}).then(() => {
        if (disposed) return;
        const c = document.createElement('canvas'); c.width = 2000; c.height = 520;
        const x = c.getContext('2d')!;
        x.fillStyle = '#000'; x.fillRect(0, 0, c.width, c.height);
        x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle';
        const ls = x as CanvasRenderingContext2D & { letterSpacing: string };
        x.font = `800 420px ${FONT}`; ls.letterSpacing = '-28px';
        const fit = Math.min(560, 420 * (c.width * 0.97) / Math.max(1, x.measureText(text.toUpperCase()).width));
        x.font = `800 ${fit}px ${FONT}`; ls.letterSpacing = `${-fit * 0.067}px`;
        x.fillText(text.toUpperCase(), c.width / 2, c.height / 2 + fit * 0.06);
        img.src = c.toDataURL();
      });
    }

    let a = 8, step = 10, cols = 0, rows = 0;
    let cells: Cell[] = [];
    let bg: HTMLCanvasElement | null = null;
    let raf = 0, flick = 0, moving = false, moveT = 0;
    const ptr = { col: -999, row: -999 };
    let disposed = false;

    const build = () => {
      if (!img.complete || !img.naturalWidth) return;
      const w = host.clientWidth, h = host.clientHeight;
      if (!w || !h) return;
      const small = window.innerWidth < 768;
      a = cell ?? (small ? 3 : 8);
      step = a + (gap ?? (small ? 1 : 2));
      cols = Math.floor(w / step); rows = Math.floor(h / step);
      cv.width = w * dpr; cv.height = h * dpr;
      cv.style.width = w + 'px'; cv.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // sample the logo, contained and centred, into the cell grid
      const s = document.createElement('canvas'); s.width = cols; s.height = rows;
      const sc = s.getContext('2d', { willReadFrequently: true })!;
      sc.fillStyle = '#000'; sc.fillRect(0, 0, cols, rows);
      const k = Math.min(cols / img.naturalWidth, rows / img.naturalHeight);
      const dw = img.naturalWidth * k, dh = img.naturalHeight * k;
      sc.drawImage(img, (cols - dw) / 2, (rows - dh) / 2, dw, dh);
      const { data } = sc.getImageData(0, 0, cols, rows);
      cells = [];
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const i = (r * cols + c) * 4;
        const y = ((data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114) / 255) * (data[i + 3] / 255);
        const lit = y > threshold;
        cells.push({ col: c, row: r, ch: lit ? GLYPHS[Math.min(GLYPHS.length - 1, Math.floor(y * GLYPHS.length))] : ' ', lit, ox: 0, oy: 0, vx: 0, vy: 0 });
      }
      // the square grid is static, so paint it once and blit it every frame
      bg = document.createElement('canvas'); bg.width = w * dpr; bg.height = h * dpr;
      const b = bg.getContext('2d')!; b.setTransform(dpr, 0, 0, dpr, 0, 0); b.fillStyle = '#171717';
      if (grid) for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) b.fillRect(c * step, r * step, a, a);
      draw();
    };

    const draw = () => {
      if (!bg) return;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.drawImage(bg, 0, 0);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `${a + 2}px monospace`; ctx.textBaseline = 'top'; ctx.textAlign = 'center';
      ctx.fillStyle = '#dadada';
      for (const c of cells) {
        if (!c.lit) continue;
        ctx.fillText(c.ch, (c.col + Math.round(c.ox)) * step + a / 2, (c.row + Math.round(c.oy)) * step);
      }
    };

    const physics = () => {
      const R = 5, F = 30, K = 0.025, D = 0.5;
      for (const c of cells) {
        if (!c.lit) continue;
        if (moving) {
          const dx = c.col + c.ox - ptr.col, dy = c.row + c.oy - ptr.row;
          const d = Math.hypot(dx, dy);
          if (d < R && d > 0) { const f = (1 - d / R) ** 2 * F; c.vx += (dx / d) * f; c.vy += (dy / d) * f; }
        }
        c.vx += -c.ox * K; c.vy += -c.oy * K;
        c.vx *= D; c.vy *= D;
        c.ox += c.vx; c.oy += c.vy;
        if (Math.abs(c.ox) < 0.01 && Math.abs(c.vx) < 0.01) c.ox = c.vx = 0;
        if (Math.abs(c.oy) < 0.01 && Math.abs(c.vy) < 0.01) c.oy = c.vy = 0;
      }
    };

    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!live.current) return;
      physics(); draw();
    };

    const onMove = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      ptr.col = (e.clientX - r.left) / step; ptr.row = (e.clientY - r.top) / step;
      moving = true; window.clearTimeout(moveT); moveT = window.setTimeout(() => { moving = false; }, 50);
    };

    img.addEventListener('load', build);
    build();
    const ro = new ResizeObserver(build); ro.observe(host);

    if (!reduce) {
      window.addEventListener('pointermove', onMove, { passive: true });
      flick = window.setInterval(() => {
        if (!live.current) return;
        for (const c of cells) if (c.lit) c.ch = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }, 50);
      loop();
    }

    return () => {
      disposed = true; void disposed;
      cancelAnimationFrame(raf); window.clearInterval(flick); window.clearTimeout(moveT);
      window.removeEventListener('pointermove', onMove);
      img.removeEventListener('load', build); ro.disconnect();
    };
  }, [src, text, grid, threshold, cell, gap]);

  return (
    <div ref={box} className={className} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <canvas ref={canvas} />
    </div>
  );
}

/* ------------------------------------------------------------------------------------------------
 * AsciiReveal: media is rebuilt out of characters in random order. Dense cells scramble through
 * heavy glyphs (in red) before settling; once every cell has landed the real media fades in beneath.
 * Pattern after the "image reveal" study.
 * ---------------------------------------------------------------------------------------------- */

const RAMP = ' . . . . . . . :::=+xX#0369'; // 27 steps, light to dense
const DENSE_FROM = RAMP.lastIndexOf('.') + 1;
const SCRAMBLE = RAMP.slice(DENSE_FROM).split('');

export function AsciiReveal({ children, className, duration = 0.55 }: { children: ReactNode; className?: string; duration?: number }) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [gone, setGone] = useState(false);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) { setGone(true); return; }
    const el = root.current!, cv = canvas.current!;
    let raf = 0, timer = 0, started = false, cancelled = false;

    const run = (media: HTMLVideoElement | HTMLImageElement) => {
      const w = el.clientWidth, h = el.clientHeight;
      if (!w || !h) { setGone(true); return; }
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cols = Math.max(16, Math.min(60, Math.round(w / 9)));
      const cw = w / cols, chh = cw / 0.6;
      const rows = Math.max(4, Math.round(h / chh));
      const ch = h / rows;
      cv.width = w * dpr; cv.height = h * dpr;
      const ctx = cv.getContext('2d')!;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#050505'; ctx.fillRect(0, 0, w, h);
      ctx.font = `${Math.max(8, ch * 0.92)}px monospace`; ctx.textBaseline = 'top';

      // sample the media, cover-cropped to this box
      const sw = media instanceof HTMLVideoElement ? media.videoWidth : media.naturalWidth;
      const sh = media instanceof HTMLVideoElement ? media.videoHeight : media.naturalHeight;
      const s = document.createElement('canvas'); s.width = cols; s.height = rows;
      const sc = s.getContext('2d', { willReadFrequently: true })!;
      const ar = w / h; let cx = 0, cy = 0, cwid = sw, chei = sh;
      if (sw / sh > ar) { cwid = sh * ar; cx = (sw - cwid) / 2; } else { chei = sw / ar; cy = (sh - chei) / 2; }
      sc.drawImage(media, cx, cy, cwid, chei, 0, 0, cols, rows);
      const { data } = sc.getImageData(0, 0, cols, rows);

      const total = cols * rows;
      const idx = new Uint8Array(total);
      for (let i = 0; i < total; i++) {
        const y = (data[i * 4] * 0.299 + data[i * 4 + 1] * 0.587 + data[i * 4 + 2] * 0.114) / 255;
        idx[i] = Math.min(26, Math.floor(y * 27));
      }
      const order = Array.from({ length: total }, (_, i) => i);
      for (let i = total - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }

      const draw = (i: number, text: string, color: string) => {
        const c = i % cols, r = Math.floor(i / cols);
        ctx.fillStyle = '#050505'; ctx.fillRect(c * cw, r * ch, cw + 0.5, ch + 0.5);
        ctx.fillStyle = color; ctx.fillText(text, c * cw, r * ch);
      };

      const per = (duration * 1000) / total;
      const t0 = performance.now();
      let next = 0, settled = 0;
      const scrambling: { i: number; left: number }[] = [];
      let lastTick = 0;

      const tick = (now: number) => {
        if (cancelled) return;
        const el_ = now - t0;
        while (next < total && next * per <= el_) {
          const i = order[next++];
          if (idx[i] >= DENSE_FROM) scrambling.push({ i, left: 2 });
          else { draw(i, RAMP[idx[i]], '#c8c8c8'); settled++; }
        }
        if (now - lastTick > 40) {
          lastTick = now;
          for (let k = scrambling.length - 1; k >= 0; k--) {
            const q = scrambling[k];
            if (q.left <= 0) { draw(q.i, RAMP[idx[q.i]], '#f2f2f2'); settled++; scrambling.splice(k, 1); }
            else { draw(q.i, SCRAMBLE[Math.floor(Math.random() * SCRAMBLE.length)], '#8a8a8a'); q.left--; }
          }
        }
        if (settled >= total) { setFading(true); timer = window.setTimeout(() => setGone(true), 450); return; }
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    const whenReady = () => {
      const media = el.querySelector('video, img') as HTMLVideoElement | HTMLImageElement | null;
      if (!media) { setGone(true); return; }
      const ready = media instanceof HTMLVideoElement ? media.readyState >= 2 : media.complete && media.naturalWidth > 0;
      if (ready) { run(media); return; }
      const fail = window.setTimeout(() => { if (!cancelled) setGone(true); }, 4000);
      const evt = media instanceof HTMLVideoElement ? 'loadeddata' : 'load';
      media.addEventListener(evt, () => { window.clearTimeout(fail); if (!cancelled) run(media); }, { once: true });
    };

    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started) { started = true; io.disconnect(); whenReady(); }
    }, { threshold: 0.25 });
    io.observe(el);

    return () => { cancelled = true; io.disconnect(); cancelAnimationFrame(raf); window.clearTimeout(timer); };
  }, [duration]);

  return (
    <div ref={root} className={`ascii-reveal ${className ?? ''}`}>
      {children}
      {!gone && <canvas ref={canvas} className={`ascii-reveal__cv${fading ? ' is-fading' : ''}`} aria-hidden="true" />}
    </div>
  );
}
