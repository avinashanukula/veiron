'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { lockScroll, unlockScroll, scrollToTarget, scrollToTop } from '../lib/scroll';
import { DESCRIPTOR, EMAIL } from './content';
import { AsciiLogo } from './Ascii';
import { usePageTransition } from './PageTransition';

export const PRIMARY_NAV = [
  { label: 'Products', href: '/products' },
  { label: 'Blogs', href: '/blogs' },
  { label: 'Docs', href: '/docs' },
];

export const MENU_NAV = [
  { label: 'Overview', href: '/#overview' },
  { label: 'Products', href: '/products' },
  { label: 'Capabilities', href: '/#capabilities' },
  { label: 'Research', href: '/#vision' },
  { label: 'Blogs', href: '/blogs' },
  { label: 'Docs', href: '/docs' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
];

/** '#overview' is the about phase of the pinned hero, so it has no element to scroll to: aim at the right moment of the pin. */
function goToHash(hash: string) {
  if (hash === '#overview') {
    const st = ScrollTrigger.getById('hero');
    if (st) { scrollToTarget(st.start + (st.end - st.start) * 0.72, 0); return; }
  }
  scrollToTarget(hash, 0);
}

/**
 * Fixed top navigation bar + push menu drawer.
 * Shared across every route. When the menu opens, the page (`.lp__content`) slides aside
 * and a single panel opens in the space it leaves.
 */
export function LayeredMenu() {
  const pathname = usePathname();
  const { navigateTo } = usePageTransition();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const locked = useRef(false);
  const engaged = useRef(false);
  const comp = useRef<HTMLElement[]>([]);
  const pending = useRef<string | null>(null);

  const navigate = useCallback((href: string) => {
    const isRoute = !href.includes('#');
    if (isRoute) {
      if (pathname === href) scrollToTop(false);
      else navigateTo(href);
      return;
    }
    const hash = href.slice(href.indexOf('#'));
    if (pathname === '/') goToHash(hash);
    else navigateTo(href);
  }, [pathname, navigateTo]);

  const onNavClick = useCallback((e: React.MouseEvent, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (open) setOpen(false);
    if (href === pathname) {
      e.preventDefault();
      scrollToTop(false);
      return;
    }
    e.preventDefault();
    navigateTo(href);
  }, [open, pathname, navigateTo]);

  useGSAP(
    () => {
      const el = root.current!;
      const page = document.querySelector<HTMLElement>('.lp__content');
      if (!page) return;
      const panel = el.querySelector<HTMLElement>('[data-panel]')!;
      const rows = gsap.utils.toArray<HTMLElement>('[data-row]', el);
      const foot = gsap.utils.toArray<HTMLElement>('[data-mfoot]', el);
      const dove = el.querySelector<HTMLElement>('[data-dove]')!;
      const backdrop = el.querySelector<HTMLElement>('[data-backdrop]')!;
      const reduce = prefersReducedMotion();

      gsap.set(panel, { xPercent: 100 });
      gsap.set(backdrop, { autoAlpha: 0 });
      gsap.set(rows, { yPercent: 118, rotate: 4, transformOrigin: '0% 100%' });
      gsap.set(foot, { yPercent: 120 });
      gsap.set(dove, { autoAlpha: 0, scale: 1.1 });

      const release = () => {
        gsap.set(el, { visibility: 'hidden' });
        if (engaged.current) {
          engaged.current = false;
          gsap.set(page, { clearProps: 'transform' });
          page.style.transform = '';
          comp.current.forEach((n) => gsap.set(n, { clearProps: 'transform' }));
          comp.current = [];
        }
        const href = pending.current;
        pending.current = null;
        if (href) navigate(href);
      };

      const t = gsap.timeline({ paused: true, defaults: { ease: 'expo.inOut' }, onReverseComplete: release });
      t.set(el, { visibility: 'visible' }, 0);
      const push = () => -Math.round(window.innerWidth * 0.3);
      if (reduce) {
        t.to(page, { x: push, duration: 0.01 }, 0).to(panel, { xPercent: 0, duration: 0.01 }, 0).to(backdrop, { autoAlpha: 1, duration: 0.01 }, 0);
        t.set(rows, { yPercent: 0, rotate: 0 }, 0).set(foot, { yPercent: 0 }, 0).set(dove, { autoAlpha: 1, scale: 1 }, 0);
      } else {
        t.to(page, { x: push, duration: 1.2 }, 0);
        t.to(backdrop, { autoAlpha: 1, duration: 1, ease: 'power2.out' }, 0);
        t.to(panel, { xPercent: 0, duration: 1.2 }, 0);
        t.to(dove, { autoAlpha: 1, scale: 1, duration: 1.6, ease: 'expo.out' }, 0.5);
        t.to(rows, { yPercent: 0, rotate: 0, duration: 1.15, stagger: 0.06, ease: 'expo.out' }, 0.5);
        t.to(foot, { yPercent: 0, duration: 1, stagger: 0.08, ease: 'expo.out' }, 0.85);
      }
      tl.current = t;
      gsap.set(el, { visibility: 'hidden' });
    },
    { scope: root, dependencies: [pathname] },
  );

  useEffect(() => {
    const t = tl.current;
    if (!t) return;
    if (open) {
      if (!locked.current) { lockScroll(); locked.current = true; }
      if (!engaged.current) {
        // the page becomes a containing block for fixed children: keep any pinned section where it is
        const page = document.querySelector<HTMLElement>('.lp__content');
        if (page) {
          const y = window.scrollY;
          const pins = ScrollTrigger.getAll().map((st) => st.pin as HTMLElement | undefined).filter((n): n is HTMLElement => !!n && getComputedStyle(n).position === 'fixed');
          page.style.transform = 'translate3d(0,0,0)';
          pins.forEach((n) => gsap.set(n, { y }));
          comp.current = pins;
          engaged.current = true;
        }
      }
      t.timeScale(1).play();
      const id = window.setTimeout(() => panelRef.current?.focus({ preventScroll: true }), 700);
      return () => window.clearTimeout(id);
    }
    t.timeScale(1.5).reverse();
    if (locked.current) { unlockScroll(); locked.current = false; }
  }, [open]);

  useEffect(() => () => { if (locked.current) unlockScroll(); }, []);

  const close = useCallback(() => {
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, close]);

  const go = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    pending.current = href; // scroll or route once the page has settled back
    setOpen(false);
  };

  return (
    <>
      <header className="topbar" aria-label="Primary navigation">
        <Link
          href="/"
          className="topbar__brand"
          aria-current={pathname === '/' ? 'page' : undefined}
          onClick={(e) => onNavClick(e, '/')}
        >
          VEIRON
        </Link>
        <nav className="topbar__nav" aria-label="Primary">
          {PRIMARY_NAV.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`topbar__link${active ? ' is-active' : ''}`}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => onNavClick(e, item.href)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <button
          ref={trigger}
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="menu-btn__bars" aria-hidden="true" data-open={open} />
          <span className="menu-btn__label" data-open={open}>
            <span>Menu</span>
            <span aria-hidden="true">Close</span>
          </span>
          <span className="sr">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
      </header>

      <div
        ref={root}
        id="site-menu"
        className="menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!open}
        inert={!open}
      >
        <div data-backdrop className="menu__backdrop" onClick={close} aria-hidden="true" />
        <div data-panel ref={panelRef} tabIndex={-1} className="menu__layer menu__layer--ink" data-lenis-prevent>
          <div data-dove className="menu__dove" aria-hidden="true">
            <AsciiLogo src="/media/refs/dove.png" active={open} grid={false} className="menu__ascii" />
          </div>
          <nav className="menu__nav" aria-label="Sections and pages">
            <ul>
              {MENU_NAV.map((item) => {
                const active = !item.href.includes('#') && (pathname === item.href || pathname.startsWith(`${item.href}/`));
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => go(e, item.href)}
                      className={`menu__link${active ? ' is-active' : ''}`}
                      aria-current={active ? 'page' : undefined}
                    >
                      <span className="menu__mask">
                        <span data-row className="menu__row">
                          <span className="menu__label">{item.label}</span>
                        </span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="menu__foot">
            <span className="menu__mask"><span data-mfoot className="menu__fline">{DESCRIPTOR}</span></span>
            <span className="menu__mask"><a data-mfoot className="menu__fline menu__mail" href={`mailto:${EMAIL}`}>{EMAIL}</a></span>
          </div>
        </div>
      </div>
    </>
  );
}
