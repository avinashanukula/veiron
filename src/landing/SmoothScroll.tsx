'use client';
import { useEffect } from 'react';
import { initScroll } from '../lib/scroll';

/** One Lenis instance, driven by GSAP's ticker, for the whole site. */
export function SmoothScroll() {
  useEffect(() => initScroll(), []);
  return null;
}
