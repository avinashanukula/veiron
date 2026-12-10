'use client';
import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../lib/gsap';

/** Loop only the best stretch of a longer clip (seconds). */
export function Segment({ src, start, end, className, ...rest }: { src: string; start: number; end: number; className?: string } & Record<`data-${string}`, string | boolean>) {
  return (
    <video
      className={className}
      src={src}
      muted
      playsInline
      autoPlay
      preload="auto"
      aria-hidden="true"
      onLoadedMetadata={(e) => { e.currentTarget.currentTime = start; }}
      onTimeUpdate={(e) => { if (e.currentTarget.currentTime >= end) e.currentTarget.currentTime = start; }}
      {...rest}
    />
  );
}

export function Clip({ src, poster, className, ...rest }: { src: string; poster?: string; className?: string } & Record<`data-${string}`, string | boolean>) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current!;
    if (prefersReducedMotion()) return; // stays on its first frame
    // play only while near the viewport: dozens of looping clips decoding at once is what makes phones hot and janky
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { rootMargin: '12% 0px' });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} className={className} src={src} poster={poster} muted loop playsInline preload="metadata" aria-hidden="true" {...rest} />;
}

/**
 * The whole film, drawn to a small canvas and scaled up with hard pixels, looping end to end.
 * `state.px` is the pixel block size in source pixels (1 = native); tween it with GSAP (steps() easing looks best).
 */
export function PixelVideo({ src, state, className, ...rest }: {
  src: string; state: { px: number }; className?: string;
} & Record<`data-${string}`, string | boolean>) {
  const video = useRef<HTMLVideoElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const v = video.current!;
    const c = canvas.current!;
    const ctx = c.getContext('2d', { alpha: false })!;
    let raf = 0;
    const draw = () => {
      raf = requestAnimationFrame(draw);
      if (v.readyState < 2 || !v.videoWidth) return;
      const px = Math.max(1, Math.round(state.px));
      const w = Math.max(1, Math.ceil(v.videoWidth / px));
      const h = Math.max(1, Math.ceil(v.videoHeight / px));
      if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
      ctx.imageSmoothingEnabled = px > 1;
      ctx.drawImage(v, 0, 0, w, h);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [state]);

  return (
    <>
      <video ref={video} className="pxv__src" src={src} muted loop playsInline autoPlay preload="auto" aria-hidden="true" />
      <canvas ref={canvas} className={className} aria-hidden="true" {...rest} />
    </>
  );
}
