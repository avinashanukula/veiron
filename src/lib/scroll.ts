import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './gsap';

/**
 * Scroll spine: ONE Lenis instance, driven by GSAP's ticker (autoRaf off),
 * piped into ScrollTrigger. Reduced-motion users get native scrolling.
 */
let lenis: Lenis | null = null;
let locks = 0;
let mq: MediaQueryList | null = null;

const tick = (time: number) => lenis?.raf(time * 1000);

function start() {
  if (lenis) return;
  lenis = new Lenis({ autoRaf: false, duration: 1.15, smoothWheel: true, syncTouch: false });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  if (locks > 0) lenis.stop();
}

function stop() {
  if (!lenis) return;
  gsap.ticker.remove(tick);
  lenis.destroy();
  lenis = null;
}

export function initScroll() {
  if (typeof window === 'undefined') return () => {};
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  const onChange = () => (mq!.matches ? stop() : start());
  if (!mq.matches) start();
  mq.addEventListener('change', onChange);
  return () => {
    mq?.removeEventListener('change', onChange);
    stop();
  };
}

export const getLenis = () => lenis;

/** Jump (immediate) or glide to the top. Use immediate on route changes. */
export function scrollToTop(immediate = true) {
  if (lenis) lenis.scrollTo(0, { immediate, force: true });
  window.scrollTo(0, 0);
}

export function scrollToTarget(target: string | number | HTMLElement, offset = -(72)) {
  if (lenis) lenis.scrollTo(target as any, { offset, duration: 1.4 });
  else if (typeof target === 'number') window.scrollTo({ top: target });
  else {
    const el = typeof target === 'string' ? document.querySelector(target) : target;
    el?.scrollIntoView();
  }
}

/** Ref-counted scroll lock for modals/drawers/menus. Pair every lock with an unlock. */
export function lockScroll() {
  locks += 1;
  lenis?.stop();
  if (locks === 1) {
    // compensate the vanishing scrollbar so the page doesn't jump sideways
    const sbw = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.paddingRight = sbw > 0 ? `${sbw}px` : '';
  }
  document.documentElement.style.overflow = 'hidden';
}
export function unlockScroll() {
  locks = Math.max(0, locks - 1);
  if (locks === 0) {
    lenis?.start();
    document.documentElement.style.overflow = '';
    document.body.style.paddingRight = '';
  }
}

/** Re-measure after the DOM or fonts change height. */
export function refreshScroll() {
  lenis?.resize();
  ScrollTrigger.refresh();
}
