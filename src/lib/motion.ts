import type { RefObject } from 'react';
import { gsap, ScrollTrigger, SplitText, useGSAP } from './gsap';

const q = <T extends Element = HTMLElement>(root: Element, sel: string) =>
  gsap.utils.toArray<T>(sel, root);

/**
 * Declarative reveals. Mark up elements with data attributes and call usePageMotion(ref):
 *   data-reveal                fade + rise on enter            (data-reveal-delay="0.2")
 *   data-reveal-group          children stagger in on enter
 *   data-split="lines|words|chars"  masked text reveal         (headlines!)
 *   data-parallax="0.15"       y-parallax scrub (fraction of own height)
 *   data-draw                  <path|line|circle> draws itself on enter (DrawSVG)
 *   data-scale-in              scales from 0.92 -> 1 and fades in on enter
 */
export function runReveals(root: HTMLElement) {
  // generic fade-rise
  const items = q(root, '[data-reveal]');
  if (items.length) {
    gsap.set(items, { autoAlpha: 0, y: 40 });
    ScrollTrigger.batch(items, {
      start: 'top 90%',
      once: true,
      onEnter: (els) =>
        gsap.to(els, {
          autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.09, overwrite: true,
          delay: (els[0] as HTMLElement)?.dataset.revealDelay ? Number((els[0] as HTMLElement).dataset.revealDelay) : 0,
        }),
    });
  }

  q(root, '[data-reveal-group]').forEach((g) => {
    const kids = Array.from(g.children) as HTMLElement[];
    gsap.set(kids, { autoAlpha: 0, y: 48 });
    ScrollTrigger.create({
      trigger: g, start: 'top 88%', once: true,
      onEnter: () => gsap.to(kids, { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.1 }),
    });
  });

  q(root, '[data-scale-in]').forEach((el) => {
    gsap.set(el, { autoAlpha: 0, scale: 0.92 });
    ScrollTrigger.create({
      trigger: el, start: 'top 90%', once: true,
      onEnter: () => gsap.to(el, { autoAlpha: 1, scale: 1, duration: 1.4 }),
    });
  });

  // masked text splits
  q(root, '[data-split]').forEach((el) => {
    const mode = el.dataset.split || 'lines';
    const immediate = el.hasAttribute('data-split-now'); // above-the-fold: play right away
    const st = immediate ? undefined : { trigger: el, start: 'top 90%', once: true };
    if (mode === 'chars') {
      SplitText.create(el, {
        type: 'lines,chars', mask: 'lines', autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.chars, { yPercent: 115, duration: 1.3, stagger: { each: 0.018, from: 'start' }, delay: immediate ? 0.15 : 0, scrollTrigger: st }),
      });
    } else if (mode === 'words') {
      SplitText.create(el, {
        type: 'lines,words', mask: 'lines', autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.words, { yPercent: 115, duration: 1.2, stagger: 0.045, delay: immediate ? 0.15 : 0, scrollTrigger: st }),
      });
    } else {
      SplitText.create(el, {
        type: 'lines', mask: 'lines', autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, { yPercent: 115, duration: 1.3, stagger: 0.08, delay: immediate ? 0.15 : 0, scrollTrigger: st }),
      });
    }
  });

  q(root, '[data-parallax]').forEach((el) => {
    const amt = Number(el.dataset.parallax || 0.12);
    gsap.fromTo(el, { yPercent: amt * 100 }, {
      yPercent: -amt * 100, ease: 'none',
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });

  q<SVGGeometryElement>(root, '[data-draw]').forEach((p) => {
    gsap.fromTo(p, { drawSVG: '0% 0%' }, {
      drawSVG: '0% 100%', duration: 1.8, ease: 'power2.inOut',
      scrollTrigger: { trigger: p.ownerSVGElement || p, start: 'top 85%', once: true },
    });
  });
}

type BuildArgs = { desktop: boolean; root: HTMLElement };

/**
 * One hook per page. Scopes selectors, handles reduced motion + responsive via matchMedia,
 * runs the declarative reveals, then calls `build` for page-specific timelines.
 * `build` may return a cleanup. Everything is reverted on unmount (StrictMode safe).
 */
export function usePageMotion(
  scope: RefObject<HTMLElement | null>,
  build?: (a: BuildArgs) => void | (() => void),
  deps: unknown[] = [],
) {
  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      mm.add(
        { motion: '(prefers-reduced-motion: no-preference)', desktop: '(min-width: 1024px)' },
        (ctx) => {
          const { motion, desktop } = ctx.conditions as { motion: boolean; desktop: boolean };
          if (!motion) return;
          runReveals(root);
          return build?.({ desktop, root });
        },
      );
      // Triggers are created reveals-first then page timelines; sort by position so pin spacing is applied top-to-bottom.
      const settle = () => { ScrollTrigger.sort(); ScrollTrigger.refresh(); ScrollTrigger.sort(); ScrollTrigger.refresh(); };
      const t = window.setTimeout(settle, 120);
      document.fonts?.ready.then(settle);
      return () => {
        window.clearTimeout(t);
        mm.revert();
      };
    },
    { scope, dependencies: deps },
  );
}
