'use client';
import { useEffect, type ReactNode } from 'react';
import { refreshScroll, scrollToTop, unlockScroll } from '../lib/scroll';
import { LayeredMenu } from './LayeredMenu';
import { markPreloaderSeen } from './preloaderState';

/**
 * Shared frame for non-landing routes (/products, /blogs, /docs).
 * Uses the same navbar and push menu, without the homepage contact/curtain footer.
 */
export function SubpageShell({ children }: { children: ReactNode }) {
  useEffect(() => {
    markPreloaderSeen();
    document.documentElement.removeAttribute('data-loading');
    unlockScroll();
    const hash = window.location.hash;
    if (hash) {
      const target = document.querySelector(hash);
      if (target) target.scrollIntoView();
    } else {
      scrollToTop(true);
    }
    const id = window.requestAnimationFrame(() => refreshScroll());
    const t = window.setTimeout(() => refreshScroll(), 180);
    return () => {
      window.cancelAnimationFrame(id);
      window.clearTimeout(t);
    };
  }, []);

  return (
    <div className="lp">
      <LayeredMenu />
      <div className="lp__content subpage">
        {children}
      </div>
    </div>
  );
}
