'use client';
import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../lib/gsap';
import { Clip } from './Media';

type Item = { src: string; label: string; tag?: string; dim?: boolean };

const VERT = /* glsl */ `
  varying vec2 vUv;
  uniform float uVel;
  uniform float uTime;
  void main() {
    vUv = uv;
    vec3 p = position;
    // scroll speed makes the ring ripple, so the motion has weight
    p.y += sin(p.x * 1.6 + uTime * 2.0) * uVel * 0.22;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

/**
 * Burn dissolve on a 1-bit pixel grid: a noise field is compared to a burn threshold, anything the
 * flame has passed is discarded, the band just behind the front glows red then white-hot.
 */
const FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uTex;
  uniform vec2 uRep;
  uniform vec2 uOff;
  uniform float uBurn;
  uniform float uSeed;
  uniform float uFocus;
  uniform float uDim;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.02; a *= 0.5; }
    return v;
  }

  void main() {
    vec2 grid = vec2(46.0, 34.0);
    vec2 g = floor(vUv * grid) / grid;
    float n = fbm(g * 5.0 + uSeed) * 0.82 + (1.0 - vUv.y) * 0.18;
    float t = uBurn * 1.28 - n;
    if (t < 0.0) discard;

    vec3 col = texture2D(uTex, vUv * uRep + uOff).rgb;
    col = mix(vec3(dot(col, vec3(0.299, 0.587, 0.114))), col, 0.9);

    float ember = smoothstep(0.17, 0.0, t);
    float hot = smoothstep(0.045, 0.0, t);
    col = mix(col, vec3(0.9, 0.16, 0.15), ember * 0.9);
    col = mix(col, vec3(1.0, 0.92, 0.78), hot);

    col *= 1.0 - 0.38 * uDim;
    col *= gl_FrontFacing ? mix(0.55, 1.0, uFocus) : 0.28;
    gl_FragColor = vec4(col, 1.0);
  }
`;

/**
 * A ring of 1-bit footage that turns with the scroll. It is built from nothing: the panels burn
 * in from noise as the section arrives and burn away as it leaves. WebGL via three.js, loaded on demand.
 * Falls back to a plain row of clips when WebGL is missing.
 */
export function Cylinder({ items, progress, id, title }: { items: Item[]; progress: { p: number }; id?: string; title: string }) {
  const root = useRef<HTMLElement>(null);
  const canvasWrap = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const tagRef = useRef<HTMLSpanElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const wrap = canvasWrap.current!;
    const reduce = prefersReducedMotion();
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      let T: typeof import('three');
      try { T = await import('three'); } catch { setFallback(true); return; }
      if (disposed) return;

      let renderer: import('three').WebGLRenderer;
      try {
        renderer = new T.WebGLRenderer({ antialias: false, alpha: true, powerPreference: 'high-performance' });
      } catch { setFallback(true); return; }

      renderer.setClearColor(0x000000, 0);
      renderer.domElement.setAttribute('aria-hidden', 'true');
      wrap.appendChild(renderer.domElement);

      const narrow = window.innerWidth < 760;
      const list = items;
      const N = list.length;
      const scene = new T.Scene();
      const camera = new T.PerspectiveCamera(38, 1, 0.1, 60);
      const ring = new T.Group();
      scene.add(ring);

      const R = 3.9, H = 2.5;
      const seg = (Math.PI * 2) / N;
      const arc = seg * 0.93;
      const panelAspect = (R * arc) / H;

      const videos: HTMLVideoElement[] = [];
      const mats: import('three').ShaderMaterial[] = [];
      const textures: import('three').VideoTexture[] = [];
      const geoms: import('three').BufferGeometry[] = [];

      list.forEach((it, i) => {
        const v = document.createElement('video');
        v.src = it.src; v.muted = true; v.loop = true; v.playsInline = true; v.crossOrigin = 'anonymous';
        v.preload = narrow ? 'metadata' : 'auto';
        videos.push(v);
        const tex = new T.VideoTexture(v);
        tex.minFilter = T.NearestFilter; tex.magFilter = T.NearestFilter; tex.generateMipmaps = false;
        textures.push(tex);
        const mat = new T.ShaderMaterial({
          vertexShader: VERT, fragmentShader: FRAG, side: T.DoubleSide, transparent: false,
          uniforms: {
            uTex: { value: tex }, uRep: { value: new T.Vector2(1, 1) }, uOff: { value: new T.Vector2(0, 0) },
            uBurn: { value: 0 }, uSeed: { value: i * 7.31 }, uFocus: { value: 0 }, uDim: { value: it.dim ? 1 : 0 }, uVel: { value: 0 }, uTime: { value: 0 },
          },
        });
        v.addEventListener('loadedmetadata', () => {
          const va = v.videoWidth / Math.max(1, v.videoHeight);
          const rx = Math.min(1, panelAspect / va), ry = Math.min(1, va / panelAspect);
          mat.uniforms.uRep.value.set(rx, ry);
          mat.uniforms.uOff.value.set((1 - rx) / 2, (1 - ry) / 2);
        });
        mats.push(mat);
        const g = new T.CylinderGeometry(R, R, H, 24, 1, true, i * seg + (seg - arc) / 2, arc);
        geoms.push(g);
        ring.add(new T.Mesh(g, mat));
      });

      // a thin hairline ring top and bottom: reads as a rig, keeps the object grounded
      const lineMat = new T.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.22 });
      [-H / 2 - 0.12, H / 2 + 0.12].forEach((y) => {
        const pts: import('three').Vector3[] = [];
        for (let k = 0; k <= 120; k++) { const a = (k / 120) * Math.PI * 2; pts.push(new T.Vector3(Math.sin(a) * (R + 0.06), y, Math.cos(a) * (R + 0.06))); }
        const lg = new T.BufferGeometry().setFromPoints(pts);
        geoms.push(lg);
        ring.add(new T.Line(lg, lineMat));
      });

      ring.rotation.x = 0.16; ring.rotation.z = -0.07;

      const size = () => {
        const w = wrap.clientWidth, h = wrap.clientHeight;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, narrow ? 1.25 : 1.5));
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.position.set(0, 0.7, narrow ? 14.5 : 10.8);
        camera.lookAt(0, -0.5, 0);
        camera.updateProjectionMatrix();
      };
      size();
      const ro = new ResizeObserver(size);
      ro.observe(wrap);

      const st = { rot: 0, vel: 0, last: 0, px: 0, py: 0, cx: 0, cy: 0, visible: false, raf: 0 };
      const onMove = (e: PointerEvent) => { st.px = e.clientX / window.innerWidth - 0.5; st.py = e.clientY / window.innerHeight - 0.5; };
      window.addEventListener('pointermove', onMove, { passive: true });

      const smooth = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
      let shownIdx = -1;
      const clock = new T.Clock();

      const frame = () => {
        const p = reduce ? 0.5 : progress.p;
        const target = -p * Math.PI * 2 * 0.92;
        const prev = st.rot;
        st.rot += (target - st.rot) * (reduce ? 1 : 0.07);
        st.vel += ((st.rot - prev) - st.vel) * 0.12;
        ring.rotation.y = st.rot;

        st.cx += (st.px - st.cx) * 0.05; st.cy += (st.py - st.cy) * 0.05;
        ring.rotation.x = 0.16 + st.cy * 0.18;
        camera.position.x = st.cx * 1.2;
        camera.lookAt(0, -0.5, 0);

        // burn in over the first part of the pin, burn out over the last
        const burnIn = smooth(0.0, 0.2, p);
        const burnOut = 1 - smooth(0.84, 1.0, p);
        const base = Math.min(burnIn, burnOut);
        const t = clock.getElapsedTime();
        const frontIdx = (((Math.round(-st.rot / seg)) % N) + N) % N;
        mats.forEach((m, i) => {
          // panels burn in from the front outwards, so the ring seems to ignite where you look
          const d = Math.min(Math.abs(i - frontIdx), N - Math.abs(i - frontIdx));
          m.uniforms.uBurn.value = Math.min(1, Math.max(0, base * 1.25 - d * 0.045));
          m.uniforms.uFocus.value += ((d === 0 ? 1 : 0.0) - m.uniforms.uFocus.value) * 0.1;
          m.uniforms.uVel.value = st.vel * 3.0;
          m.uniforms.uTime.value = t;
        });
        if (narrow) {
          // phones decode only the front panel and its neighbours
          videos.forEach((v, i) => {
            const dd = Math.min(Math.abs(i - frontIdx), N - Math.abs(i - frontIdx));
            if (dd <= 2) { if (v.paused) v.play().catch(() => {}); } else if (!v.paused) v.pause();
          });
        }
        if (frontIdx !== shownIdx) {
          shownIdx = frontIdx;
          if (labelRef.current) labelRef.current.textContent = list[frontIdx].label;
          if (tagRef.current) tagRef.current.textContent = list[frontIdx].tag ?? '';
          if (countRef.current) countRef.current.textContent = `${String(frontIdx + 1).padStart(2, '0')} / ${String(N).padStart(2, '0')}`;
        }
        renderer.render(scene, camera);
      };

      const loop = () => { st.raf = requestAnimationFrame(loop); if (st.visible) frame(); };
      const io = new IntersectionObserver(([e]) => {
        st.visible = e.isIntersecting;
        if (!e.isIntersecting) videos.forEach((v) => v.pause());
        else if (!narrow) videos.forEach((v) => v.play().catch(() => {}));
      }, { rootMargin: '10% 0px' });
      io.observe(root.current!);
      if (reduce) { videos.forEach((v) => v.play().catch(() => {})); frame(); st.visible = true; }
      loop();

      cleanup = () => {
        cancelAnimationFrame(st.raf);
        io.disconnect(); ro.disconnect();
        window.removeEventListener('pointermove', onMove);
        videos.forEach((v) => { v.pause(); v.removeAttribute('src'); v.load(); });
        textures.forEach((x) => x.dispose());
        mats.forEach((m) => m.dispose());
        geoms.forEach((g) => g.dispose());
        lineMat.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })();

    return () => { disposed = true; cleanup(); };
  }, [items, progress]);

  return (
    <section ref={root} id={id} data-cyl className="cyl" aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`} data-lines className="cyl__title">{title}</h2>
      <div ref={canvasWrap} className="cyl__gl" />
      <div className="cyl__hud" aria-hidden={fallback ? undefined : 'true'}>
        <span ref={tagRef} className="cyl__eyebrow">{items[0].tag}</span>
        <span ref={countRef} className="cyl__count">01 / {String(items.length).padStart(2, '0')}</span>
        <span ref={labelRef} className="cyl__label">{items[0].label}</span>
      </div>
      <ul className="sr">{items.map((i) => <li key={i.label}>{i.label}{i.tag ? ` (${i.tag})` : ''}</li>)}</ul>
      {fallback && (
        <ul className="cyl__fallback">
          {items.map((i) => (
            <li key={i.label}><Clip src={i.src} /><span>{i.label}</span></li>
          ))}
        </ul>
      )}
    </section>
  );
}
