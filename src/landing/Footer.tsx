'use client';
import { useEffect, useRef, useState } from 'react';
import { scrollToTop } from '../lib/scroll';
import { BRAND, EMAIL } from './content';
import { SplitFlap } from './SplitFlap';

/**
 * Curtain-reveal footer. On desktop it sits fixed behind the page and the page slides up off it.
 * The copy is static; the only motion is the split-flap VEIRON board.
 */
export function Footer() {
  const root = useRef<HTMLElement>(null);
  const [armed, setArmed] = useState(false);

  // Nothing in the footer animates except the flap board, which starts once the footer is (almost) fully revealed.
  // Read from the real geometry, so pins and late layout cannot throw it off; the off edge is wider so it cannot flicker.
  useEffect(() => {
    const el = root.current!;
    const content = document.querySelector('.lp__content');
    if (!content) return;
    const desktop = window.matchMedia('(min-width: 900px)');
    let on = false;
    const check = () => {
      const vh = window.innerHeight;
      // how much of the footer is revealed, 0..1: the curtain footer is uncovered by the page sliding away; on small screens it simply scrolls in
      const reveal = desktop.matches
        ? 1 - content.getBoundingClientRect().bottom / vh
        : (() => { const r = el.getBoundingClientRect(); return Math.min(1, Math.max(0, (vh - r.top) / Math.max(1, r.height))); })();
      if (!on && reveal > 0.94) { on = true; setArmed(true); }
      else if (on && reveal < 0.75) { on = false; setArmed(false); }
    };
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    check();
    return () => { window.removeEventListener('scroll', check); window.removeEventListener('resize', check); };
  }, []);

  return (
    <footer ref={root} className="foot" aria-label="Footer">
      <span className="foot__rule" aria-hidden="true" />
      <div className="foot__top">
        <h2 className="foot__say">Let&rsquo;s make sense of complexity, together.</h2>
        <div className="foot__mailbox">
          <a className="foot__mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
      </div>

      <div className="foot__stage">
        <SplitFlap word="Veiron" armed={armed} />
      </div>

      <span className="foot__rule" aria-hidden="true" />
      <div className="foot__bar">
        <span>© 2026 {BRAND}</span>
        <button type="button" className="foot__top-btn" onClick={() => scrollToTop(false)}>Back to top</button>
      </div>
    </footer>
  );
}
