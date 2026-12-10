'use client';
import { useEffect, useRef } from 'react';

/**
 * Original pixel-grid visualisations, drawn at low resolution and scaled up with hard pixels.
 *  mode "vision": entities -> relationships -> collective clusters -> branching scenario trajectories, driven by state.p (0..1).
 *  mode "swarm":  specialist agents converging on one shared objective, with packets of context moving along links.
 * Illustrative only. It does not display data from any system.
 */
type Mode = 'vision' | 'swarm';
type Pt = { x: number; y: number };

const S = 3; // css px per canvas px
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => { const t = clamp(v); return t * t * (3 - 2 * t); };
const rand = (seed: number) => { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };

export function EntityField({ mode, state, className, label }: { mode: Mode; state?: { p: number }; className?: string; label: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext('2d')!;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 0, H = 0, raf = 0, visible = true;
    const mouse = { x: -999, y: -999 };

    const N = mode === 'vision' ? 72 : 26;
    const r = rand(mode === 'vision' ? 7 : 21);
    const scatter: Pt[] = Array.from({ length: N }, () => ({ x: r(), y: r() }));
    const group = Array.from({ length: N }, (_, i) => i % 4);
    const centres: Pt[] = [{ x: 0.3, y: 0.34 }, { x: 0.22, y: 0.72 }, { x: 0.46, y: 0.6 }, { x: 0.38, y: 0.18 }];
    const phase = Array.from({ length: N }, () => r() * 6.28);
    const ends: Pt[] = [0.1, 0.27, 0.45, 0.63, 0.82].map((y) => ({ x: 0.97, y }));

    const resize = () => {
      const b = c.getBoundingClientRect();
      W = Math.max(40, Math.round(b.width / S));
      H = Math.max(40, Math.round(b.height / S));
      c.width = W; c.height = H;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(c);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 });
    io.observe(c);

    const onMove = (e: PointerEvent) => {
      const b = c.getBoundingClientRect();
      mouse.x = (e.clientX - b.left) / S; mouse.y = (e.clientY - b.top) / S;
    };
    const onLeave = () => { mouse.x = mouse.y = -999; };
    c.addEventListener('pointermove', onMove);
    c.addEventListener('pointerleave', onLeave);

    const dot = (x: number, y: number, s = 2) => ctx.fillRect(Math.round(x - s / 2), Math.round(y - s / 2), s, s);
    const line = (a: Pt, b: Pt, alpha: number) => {
      if (alpha <= 0.01) return;
      ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
      ctx.beginPath(); ctx.moveTo(Math.round(a.x) + 0.5, Math.round(a.y) + 0.5); ctx.lineTo(Math.round(b.x) + 0.5, Math.round(b.y) + 0.5); ctx.stroke();
    };

    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      const time = reduce ? 0 : t / 1000;
      ctx.clearRect(0, 0, W, H);
      ctx.lineWidth = 1;
      const pos: Pt[] = [];

      if (mode === 'vision') {
        const p = state ? state.p : 1;
        const join = smooth((p - 0.38) / 0.24);
        for (let i = 0; i < N; i++) {
          const home = centres[group[i]];
          const ring = 0.05 + (i % 7) * 0.012;
          const cx = home.x + Math.cos(phase[i] + time * 0.25) * ring * (H / W);
          const cy = home.y + Math.sin(phase[i] + time * 0.25) * ring;
          const sx = scatter[i].x * 0.72 + Math.sin(time * 0.3 + phase[i]) * 0.004;
          const sy = scatter[i].y + Math.cos(time * 0.3 + phase[i]) * 0.004;
          pos.push({ x: (sx + (cx - sx) * join) * W, y: (sy + (cy - sy) * join) * H });
        }
        const linkA = smooth((p - 0.14) / 0.22);
        const maxD = (join > 0.5 ? 0.17 : 0.13) * W;
        for (let i = 0; i < N; i++) {
          for (let j = i + 1; j < N; j++) {
            const d = Math.hypot(pos[i].x - pos[j].x, pos[i].y - pos[j].y);
            if (d < maxD) {
              const near = Math.hypot((pos[i].x + pos[j].x) / 2 - mouse.x, (pos[i].y + pos[j].y) / 2 - mouse.y) < 30;
              line(pos[i], pos[j], linkA * (1 - d / maxD) * (near ? 0.95 : 0.45));
            }
          }
        }
        for (let i = 0; i < N; i++) {
          const near = Math.hypot(pos[i].x - mouse.x, pos[i].y - mouse.y) < 22;
          ctx.fillStyle = near ? '#e52a27' : '#fff';
          dot(pos[i].x, pos[i].y, near ? 4 : 2);
        }
        // scenario trajectories fan out of the main cluster
        const tr = smooth((p - 0.72) / 0.28);
        if (tr > 0) {
          const o = { x: centres[0].x * W + 6, y: centres[0].y * H };
          ends.forEach((e, k) => {
            const end = { x: e.x * W, y: e.y * H };
            const mid = { x: (o.x + end.x) / 2, y: o.y + (end.y - o.y) * 0.15 };
            const steps = Math.floor(70 * tr);
            for (let s = 0; s <= steps; s++) {
              const u = s / 70;
              const x = (1 - u) * (1 - u) * o.x + 2 * (1 - u) * u * mid.x + u * u * end.x;
              const y = (1 - u) * (1 - u) * o.y + 2 * (1 - u) * u * mid.y + u * u * end.y;
              if (s % 2 === 0) { ctx.fillStyle = `rgba(255,255,255,${0.9 - k * 0.12})`; dot(x, y, 1); }
            }
            if (tr > 0.95) { ctx.fillStyle = k === 2 ? '#e52a27' : '#fff'; dot(end.x, end.y, 4); }
          });
        }
      } else {
        const cx = W * 0.5, cy = H * 0.5;
        const target = { x: cx, y: cy };
        for (let i = 0; i < N; i++) {
          const ring = 0.14 + (i % 5) * 0.075;
          const ang = phase[i] + time * (0.12 + (i % 3) * 0.05) * (i % 2 ? 1 : -1);
          pos.push({ x: cx + Math.cos(ang) * ring * W * 0.9, y: cy + Math.sin(ang) * ring * H * 1.5 * 0.62 });
        }
        for (let i = 0; i < N; i++) {
          let best = -1, bd = 1e9;
          for (let j = 0; j < N; j++) { if (j === i) continue; const d = Math.hypot(pos[i].x - pos[j].x, pos[i].y - pos[j].y); if (d < bd) { bd = d; best = j; } }
          line(pos[i], pos[best], 0.35);
          if (i % 3 === 0) line(pos[i], target, 0.18);
        }
        // packets of context travelling in to the shared objective
        for (let i = 0; i < N; i += 3) {
          const u = ((time * 0.25 + i * 0.137) % 1);
          ctx.fillStyle = '#fff';
          dot(pos[i].x + (target.x - pos[i].x) * u, pos[i].y + (target.y - pos[i].y) * u, 2);
        }
        for (let i = 0; i < N; i++) {
          const near = Math.hypot(pos[i].x - mouse.x, pos[i].y - mouse.y) < 20;
          ctx.fillStyle = near ? '#e52a27' : i % 6 === 0 ? '#fff' : 'rgba(255,255,255,0.75)';
          dot(pos[i].x, pos[i].y, i % 6 === 0 ? 4 : 2);
        }
        // the shared objective
        ctx.fillStyle = '#e52a27';
        const pulse = 5 + (reduce ? 0 : Math.round(Math.sin(time * 2) * 1.2));
        dot(target.x, target.y, pulse);
        ctx.strokeStyle = 'rgba(229,42,39,0.6)';
        ctx.strokeRect(Math.round(target.x - 10) + 0.5, Math.round(target.y - 10) + 0.5, 20, 20);
      }
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect();
      c.removeEventListener('pointermove', onMove);
      c.removeEventListener('pointerleave', onLeave);
    };
  }, [mode, state]);

  return <canvas ref={ref} className={className} role="img" aria-label={label} />;
}
