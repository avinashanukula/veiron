import { useEffect } from 'react';
import { lockScroll, unlockScroll } from './scroll';

/** Lock page scroll (Lenis + native) while `active` is true. Safe against unmount-while-open. */
export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return;
    lockScroll();
    return () => unlockScroll();
  }, [active]);
}
