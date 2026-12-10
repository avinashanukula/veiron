'use client';
import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsap';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

const setText = (half: Element, ch: string) => { (half.firstElementChild as HTMLElement).textContent = ch; };

/**
 * Airport-departures split-flap board. Each tile flips through random characters, upper half falling
 * and lower half rising, and the tiles land on the word one after another, left to right.
 * `armed` starts the run; turning it off clears the board so it can run again.
 */
export function SplitFlap({ word, armed, className }: { word: string; armed: boolean; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const letters = word.toUpperCase().split('');

  useEffect(() => {
    const el = root.current!;
    const tiles = Array.from(el.querySelectorAll<HTMLElement>('[data-flap]'));
    const parts = (t: HTMLElement) => ({
      sTop: t.querySelector('[data-s-top]')!, sBot: t.querySelector('[data-s-bot]')!,
      fTop: t.querySelector<HTMLElement>('[data-f-top]')!, fBot: t.querySelector<HTMLElement>('[data-f-bot]')!,
    });
    const blank = () => tiles.forEach((t) => {
      const p = parts(t);
      [p.sTop, p.sBot, p.fTop, p.fBot].forEach((h) => setText(h, ' '));
      gsap.set([p.fTop, p.fBot], { autoAlpha: 0 });
    });
    const finalState = () => tiles.forEach((t, i) => {
      const p = parts(t);
      [p.sTop, p.sBot].forEach((h) => setText(h, letters[i]));
      gsap.set([p.fTop, p.fBot], { autoAlpha: 0 });
    });

    if (!armed) { blank(); return; }
    if (prefersReducedMotion()) { finalState(); return; }

    const flip = (t: HTMLElement, from: string, to: string) => {
      const p = parts(t);
      setText(p.sTop, to); setText(p.fTop, from); setText(p.fBot, to);
      gsap.set(p.fTop, { rotateX: 0, autoAlpha: 1 });
      gsap.set(p.fBot, { rotateX: 90, autoAlpha: 1 });
      gsap.to(p.fTop, { rotateX: -90, duration: 0.035, ease: 'power1.in', overwrite: true, onComplete: () => { gsap.set(p.fTop, { autoAlpha: 0 }); setText(p.sBot, to); } });
      gsap.to(p.fBot, { rotateX: 0, duration: 0.035, delay: 0.035, ease: 'power1.out', overwrite: true });
    };

    blank();
    const tl = gsap.timeline();
    tiles.forEach((t, i) => {
      const steps = 7 + i * 3;
      let prev = ' ';
      const seq = Array.from({ length: steps }, () => CHARS[Math.floor(Math.random() * CHARS.length)]);
      seq.push(letters[i]);
      seq.forEach((ch, k) => {
        const from = prev;
        tl.add(() => flip(t, from, ch), 0.08 + i * 0.065 + k * 0.073);
        prev = ch;
      });
    });
    return () => { tl.kill(); gsap.killTweensOf(el.querySelectorAll('[data-f-top],[data-f-bot]')); };
  }, [armed, word]);

  return (
    <div ref={root} className={`flaps ${className ?? ''}`} role="img" aria-label={word}>
      {letters.map((_, i) => (
        <span key={i} data-flap className="flap" aria-hidden="true">
          <span data-s-top className="flap__half flap__half--top"><b> </b></span>
          <span data-s-bot className="flap__half flap__half--bot"><b> </b></span>
          <span data-f-top className="flap__half flap__half--top flap__fl flap__fl--top"><b> </b></span>
          <span data-f-bot className="flap__half flap__half--bot flap__fl flap__fl--bot"><b> </b></span>
        </span>
      ))}
    </div>
  );
}
