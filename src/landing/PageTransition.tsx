'use client';
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { prefersReducedMotion } from '../lib/gsap';

const FADE_OUT_MS = 280;

type Ctx = {
  navigateTo: (href: string) => void;
};

const PageTransitionContext = createContext<Ctx>({
  navigateTo: () => {},
});

export const usePageTransition = () => useContext(PageTransitionContext);

/**
 * Coordinates smooth fade-out / fade-in transitions between routes using a
 * full-viewport dark veil positioned beneath the fixed topbar (z-index: 68)
 * so the navigation stays stationary and mix-blend-mode stays intact.
 */
export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [fading, setFading] = useState(false);
  const timerRef = useRef<number | null>(null);
  const failsafeRef = useRef<number | null>(null);
  const navigatingRef = useRef(false);

  const clearTimers = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (failsafeRef.current !== null) {
      window.clearTimeout(failsafeRef.current);
      failsafeRef.current = null;
    }
  };

  useEffect(() => {
    // Route changed: wait one frame for the new view to paint, then fade in.
    if (!navigatingRef.current) return;
    navigatingRef.current = false;
    clearTimers();
    const id = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => setFading(false));
    });
    return () => window.cancelAnimationFrame(id);
  }, [pathname]);

  useEffect(() => () => clearTimers(), []);

  const navigateTo = useCallback(
    (href: string) => {
      const targetPath = href.split('#')[0] || '/';
      if (targetPath === pathname && !href.includes('#')) return;

      if (prefersReducedMotion()) {
        router.push(href);
        return;
      }

      if (navigatingRef.current) return;
      clearTimers();
      navigatingRef.current = true;
      setFading(true);

      timerRef.current = window.setTimeout(() => {
        router.push(href);
      }, FADE_OUT_MS);

      failsafeRef.current = window.setTimeout(() => {
        navigatingRef.current = false;
        setFading(false);
      }, 2500);
    },
    [pathname, router],
  );

  return (
    <PageTransitionContext.Provider value={{ navigateTo }}>
      {children}
      <div className={`pt-veil${fading ? ' is-out' : ''}`} aria-hidden="true" />
    </PageTransitionContext.Provider>
  );
}
