'use client';
import { useRef } from 'react';
import { gsap, ScrollTrigger, SplitText, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { getLenis, lockScroll, scrollToTarget, unlockScroll } from '../lib/scroll';
import { LayeredMenu } from './LayeredMenu';
import { Footer } from './Footer';
import { Clip, PixelVideo } from './Media';
import { Cylinder } from './Cylinder';
import { AsciiLogo, AsciiReveal } from './Ascii';
import { EntityField } from './EntityField';
import { hasSeenPreloader, markPreloaderSeen } from './preloaderState';
import {
  ABOUT, BRAND, CAPABILITIES, COMPANY, CONTACT, DESCRIPTOR, DOMAIN_RING, MEDIA, STATEMENT, STRIP, VISION, mailto,
} from './content';

const CELLS = 100; // 10 x 10 preloader grid

export function Landing() {
  const root = useRef<HTMLDivElement>(null);
  const pixel = useRef({ px: 1 });
  const vision = useRef({ p: 0 });
  const cyl = useRef({ p: 0 });

  useGSAP(
    () => {
      const el = root.current!;
      const q = gsap.utils.selector(el);
      const reduce = prefersReducedMotion();
      const mm = gsap.matchMedia();
      const cleanups: (() => void)[] = [];
      let dead = false;

      /* ---------- preloader: plays once on fresh visit to / (skipped when returning from subpages or jumping to a hash) ---------- */
      const pre = q('[data-pre]')[0] as HTMLElement;
      const box = q('[data-prebox]')[0] as HTMLElement;
      const cells = gsap.utils.shuffle(q('[data-cell]'));
      const count = q('[data-precount]')[0] as HTMLElement;
      const word = new SplitText(q('[data-word]')[0], { type: 'chars' }); // no per-letter mask: the tight tracking makes glyphs overhang their boxes and a mask would clip them; the stage clips the rise instead
      const lilyEl = q('[data-lily]');
      const px = pixel.current;

      const doc = document.documentElement;
      const loaded = () => doc.removeAttribute('data-loading');
      if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

      const initialHash = window.location.hash;
      const skipPreloader = reduce || hasSeenPreloader() || Boolean(initialHash);

      if (skipPreloader) {
        gsap.set(pre, { display: 'none' });
        px.px = 1;
        loaded();
        unlockScroll();
        if (!initialHash) {
          window.scrollTo(0, 0);
          getLenis()?.scrollTo(0, { immediate: true, force: true });
        }
      } else {
        window.scrollTo(0, 0);
        window.setTimeout(loaded, 12000); // failsafe: never leave the page locked
        px.px = 48;
        gsap.set(word.chars, { yPercent: 120 });
        gsap.set(lilyEl, { scale: 1.08 });
        lockScroll();
        // the film starts when the pixels begin to dissolve, so the fresco-to-pixels moment is seen
        const film = el.querySelector<HTMLVideoElement>('.pxv__src');
        film?.pause();
        if (film) film.currentTime = 0;

        const load = { p: 0 };
        const ready = new Promise<void>((res) => {
          const v = el.querySelector<HTMLVideoElement>('.pxv__src');
          if (!v || v.readyState >= 3) return res();
          v.addEventListener('canplay', () => res(), { once: true });
          window.setTimeout(res, 3500);
        });

        const tl = gsap.timeline({
          paused: true,
          onComplete: () => {
            markPreloaderSeen();
            gsap.set(pre, { display: 'none' });
            loaded();
            window.scrollTo(0, 0);
            getLenis()?.scrollTo(0, { immediate: true, force: true });
            unlockScroll();
          },
        });
        tl.to(load, {
          p: 1, duration: 1.7, ease: 'power2.inOut',
          onUpdate: () => {
            const n = Math.round(load.p * CELLS);
            cells.forEach((c, i) => { c.dataset.on = i < n ? '1' : '0'; });
            count.textContent = String(Math.round(load.p * 100)).padStart(3, '0');
          },
        });
        const sx = () => window.innerWidth / box.offsetWidth;
        const sy = () => window.innerHeight / box.offsetHeight;
        tl.to(count, { autoAlpha: 0, duration: 0.25, ease: 'power1.out' }, '>0.1');
        tl.to(box, { scaleX: sx, scaleY: sy, duration: 1.05, ease: 'expo.inOut' }, '<');
        tl.set(pre, { backgroundColor: 'transparent' }, '>');
        tl.add(() => { film?.play().catch(() => {}); }, '>');
        tl.to(cells, { autoAlpha: 0, duration: 0.001, stagger: { each: 0.011, from: 'random' } }, '<');
        tl.to(px, { px: 1, duration: 1.6, ease: 'steps(9)' }, '<0.15');
        tl.to(lilyEl, { scale: 1, duration: 1.8, ease: 'expo.out' }, '<');
        // the film comes up first; only once it has resolved does VEIRON rise from below
        tl.to(word.chars, { yPercent: 0, duration: 1.5, stagger: 0.075, ease: 'expo.out' }, '>-0.45');
        ready.then(() => { if (!dead) tl.play(); });
        cleanups.push(() => { dead = true; tl.kill(); });
      }

      /* ---------- hero = brand story: the film shrinks to a thumbnail, VEIRON rides along inside it, the about text lights up, images drift past ---------- */
      {
        const hero = q('[data-hero]')[0] as HTMLElement;
        const stage = q('[data-stage-hero]')[0] as HTMLElement;
        const sp = new SplitText(q('[data-wvwords]')[0], { type: 'words' });
        const cols = q<HTMLElement>('[data-wvcol]');
        const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
        const render = (p: number) => {
          const W = window.innerWidth, Hh = window.innerHeight;
          const thumb = Math.max(96, Math.min(170, W * 0.13));
          const ip = clamp01((p - 0.12) / 0.3);
          const e = ip * ip * (3 - 2 * ip);
          gsap.set(stage, { width: gsap.utils.interpolate(W, thumb, e), height: gsap.utils.interpolate(Hh, thumb, e), y: gsap.utils.interpolate(0, -Hh * 0.27, e), xPercent: -50, yPercent: -50 });
          const wp = clamp01((p - 0.32) / 0.3);
          const n = sp.words.length;
          sp.words.forEach((w, i) => { (w as HTMLElement).style.opacity = wp > 0 ? String(0.16 + 0.84 * clamp01((wp * 1.25 - i / n) * n / 2.2)) : '0'; });
          const cp = clamp01((p - 0.2) / 0.8);
          cols.forEach((c, i) => {
            const outer = i === 0 || i === 3;
            gsap.set(c, { autoAlpha: cp > 0 ? 1 : 0, y: gsap.utils.interpolate(Hh * (outer ? 1.05 : 0.7), -Hh * (outer ? 0.62 : 0.42), cp) });
          });
        };
        render(0);
        if (!reduce) {
          ScrollTrigger.create({ id: 'hero', trigger: hero, start: 'top top', end: '+=380%', pin: true, anticipatePin: 1, scrub: 1, onUpdate: (self) => render(self.progress), onRefresh: (self) => render(self.progress) });
        }
      }

      /* ---------- section headings: one masked line reveal, once ---------- */
      if (!reduce) {
        q('[data-lines]').forEach((h) => {
          const s = new SplitText(h, { type: 'lines', mask: 'lines' });
          gsap.from(s.lines, { yPercent: 108, duration: 1.3, stagger: 0.09, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%', once: true } });
        });
      }

      /* ---------- word reveal: grey to white as you scroll (every [data-words] block) ---------- */
      q('[data-words]').forEach((t) => {
        const sp = new SplitText(t, { type: 'words' });
        if (reduce) return;
        const panel = (t as HTMLElement).closest('[data-panel]');
        gsap.fromTo(sp.words, { opacity: 0.18 }, {
          opacity: 1, ease: 'none', stagger: 0.14,
          scrollTrigger: { trigger: panel || t, start: panel ? 'top 70%' : 'top 82%', end: panel ? 'top 18%' : 'bottom 55%', scrub: 0.5 },
        });
      });

      if (!reduce) {
        /* ---------- capabilities: panels stack, the one underneath steps back ---------- */
        const panels = q<HTMLElement>('[data-panel]');
        panels.forEach((p, i) => {
          if (i === 0) return;
          const inner = p.querySelector('[data-panelin]');
          const prev = panels[i - 1].querySelector('[data-panelin]');
          // each panel arrives on a diagonal: it climbs from below while sliding in from the right, settling flat
          const phone = window.innerWidth < 900; // panels are in normal flow on phones: a short, small diagonal that settles early
          gsap.fromTo(inner, { xPercent: phone ? 12 : 58, rotate: phone ? 1.4 : 4.5, transformOrigin: '100% 100%' }, {
            xPercent: 0, rotate: 0, transformOrigin: '100% 100%', ease: 'power1.out',
            scrollTrigger: { trigger: p, start: 'top bottom', end: phone ? 'top 45%' : 'top 12%', scrub: true },
          });
          // the one beneath steps back
          gsap.to(prev, {
            scale: 0.93, opacity: 0.3, ease: 'none', transformOrigin: '50% 0%',
            scrollTrigger: { trigger: p, start: 'top bottom', end: 'top top', scrub: true },
          });
        });
      }

      /* ---------- parallax: layers drift at different speeds ---------- */
      if (!reduce) {
        q('[data-speed]').forEach((n) => {
          const sp = Number((n as HTMLElement).dataset.speed || 0);
          gsap.fromTo(n, { y: sp * 110 }, { y: -sp * 110, ease: 'none', scrollTrigger: { trigger: n, start: 'top bottom', end: 'bottom top', scrub: true } });
        });
        q('[data-pmedia] video').forEach((v) => {
          gsap.fromTo(v, { yPercent: -9, scale: 1.22 }, { yPercent: 9, scale: 1.22, ease: 'none', scrollTrigger: { trigger: v.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
        });
      }

      /* ---------- research vision: scroll drives the visualisation through five stages ---------- */
      const vWords = new SplitText(q('[data-vwords]')[0], { type: 'words' });
      const stages = q('[data-stage]');
      const setStage = (p: number) => {
        const i = Math.min(stages.length - 1, Math.floor(p * stages.length * 0.999));
        stages.forEach((c, j) => c.classList.toggle('is-on', j === i));
      };
      if (reduce) {
        vision.current.p = 1;
        setStage(1);
      } else {
        setStage(0);
        vWords.words.forEach((w) => { (w as HTMLElement).style.opacity = '0.18'; }); // grey from the first paint; scroll lights them up
        const drive = (st: ScrollTrigger) => {
          vision.current.p = st.progress; setStage(st.progress);
          const n = vWords.words.length;
          vWords.words.forEach((w, i) => { (w as HTMLElement).style.opacity = String(0.18 + 0.82 * Math.min(1, Math.max(0, (st.progress * 1.5 - i / n) * 6))); });
        };
        mm.add('(min-width: 900px)', () => {
          ScrollTrigger.create({ trigger: q('#vision')[0], start: 'top top', end: '+=220%', pin: true, scrub: true, onUpdate: drive });
        });
        mm.add('(max-width: 899px)', () => {
          ScrollTrigger.create({ trigger: q('[data-visionviz]')[0], start: 'top 85%', end: 'bottom 30%', scrub: true, onUpdate: drive });
        });
        /* company statement: the clip behind drifts slower than the text */
        gsap.fromTo(q('[data-bg]'), { yPercent: -8 }, {
          yPercent: 8, ease: 'none',
          scrollTrigger: { trigger: q('#about')[0], start: 'top bottom', end: 'bottom top', scrub: true },
        });
      }

      /* ---------- application domains: the WebGL ring is pinned; scroll turns it and burns it in and out (created last so pin spacing stays in page order) ---------- */
      if (!reduce) {
        ScrollTrigger.create({
          trigger: q('[data-cyl]')[0], start: 'top top', end: '+=360%', pin: true, anticipatePin: 1,
          onUpdate: (self) => { cyl.current.p = self.progress; },
        });
      }

      ScrollTrigger.sort();
      const rafId = window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        if (initialHash) {
          if (initialHash === '#overview') {
            const st = ScrollTrigger.getById('hero');
            if (st) scrollToTarget(st.start + (st.end - st.start) * 0.72, 0);
          } else {
            scrollToTarget(initialHash, 0);
          }
        }
      });

      return () => {
        window.cancelAnimationFrame(rafId);
        cleanups.forEach((f) => f());
        mm.revert();
        ScrollTrigger.refresh();
        unlockScroll();
      };
    },
    { scope: root },
  );

  return (
    <div ref={root} className="lp">
      <div data-pre className="pre" aria-hidden="true">
        <div data-prebox className="pre__box">
          {Array.from({ length: CELLS }, (_, i) => <span key={i} data-cell data-on="0" className="pre__cell" />)}
        </div>
        <p data-precount className="pre__count">000</p>
        <p className="pre__name">{BRAND}</p>
      </div>

      <LayeredMenu />
      <div className="lp__content">
        {/* ============ HERO ============ */}
        <section id="top" data-hero className="hero" aria-labelledby="hero-h">
          <div data-stage-hero className="hero__stage">
            <PixelVideo data-lily className="hero__lily" src={MEDIA.hands} state={pixel.current} />
            <p data-word className="hero__word" aria-hidden="true">VEIRON</p>
          </div>
          <h1 id="hero-h" className="sr">Veiron Labs: {DESCRIPTOR}</h1>
          <h2 className="sr">{ABOUT.title}</h2>
          <p data-wvwords className="wv__words">{STATEMENT}</p>
          <div className="wv__cols" aria-hidden="true">
            {[0, 1, 2, 3].map((c) => (
              <div key={c} data-wvcol={c} className={`wv__col wv__col--${c + 1}`}>
                {[0, 1, 2].map((r) => (
                  <div key={r} className="wv__item"><Clip src={STRIP[(c * 3 + r * 5) % STRIP.length].src} /></div>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* ============ CAPABILITIES: stacking panels ============ */}
        <section id="capabilities" className="caps" aria-labelledby="caps-h">
          <h2 id="caps-h" data-lines className="sec-title">Research &amp; capabilities</h2>
          <ol className="stack">
            {CAPABILITIES.map((c) => (
              <li key={c.n} data-panel className={`panel${c.core ? ' panel--core' : ''}`}>
                <div data-panelin className="panel__in">
                  <span className="panel__n" aria-hidden="true">{c.n}</span>
                  <div className="panel__text">
                    {c.core && <p className="panel__core">{c.core}</p>}
                    <h3 className="panel__title">{c.title}</h3>
                    <p data-words className="panel__body">{c.short}</p>
                  </div>
                  <div data-pmedia className="panel__media" aria-hidden="true"><AsciiReveal className="fill"><Clip src={c.src} /></AsciiReveal></div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ============ RESEARCH VISION ============ */}
        <section id="vision" className="vision" aria-labelledby="vision-h">
          <div className="vision__wrap">
            <div className="vision__text">
              <h2 id="vision-h" data-lines className="vision__title">{VISION.title}</h2>
              <p data-vwords className="vision__line">{VISION.line}</p>
            </div>
            <figure data-visionviz className="vision__viz">
              <div className="viz viz--tall">
                <EntityField mode="vision" state={vision.current} className="viz__canvas" label="Illustration: individual entities forming relationships, collective clusters and branching scenario trajectories" />
              </div>
              <ol className="stages" aria-label="Stages of the visualisation">
                {VISION.stages.map((s) => <li key={s} data-stage>{s}</li>)}
              </ol>
              <figcaption>{VISION.note}</figcaption>
            </figure>
          </div>
        </section>

        {/* ============ APPLICATION DOMAINS: WebGL cylinder. Bright = current product focus, dimmed = prospective ============ */}
        <Cylinder id="domains" title="Application domains" items={DOMAIN_RING} progress={cyl.current} />

        {/* ============ COMPANY VISION ============ */}
        <section id="about" className="company" aria-labelledby="co-h">
          <div data-bg className="company__bg" aria-hidden="true"><Clip src={MEDIA.clouds} /></div>
          <div className="company__in">
            <h2 id="co-h" data-lines className="company__title">{COMPANY.title}</h2>
            <p data-words className="company__body">{COMPANY.line}</p>
          </div>
        </section>

        {/* ============ CONTACT ============ */}
        <section id="contact" className="contact" aria-labelledby="ct-h">
          <AsciiLogo src="/media/refs/roman.jpg" grid={false} threshold={0.08} cell={3} gap={1} className="contact__ascii" label="Illustration: a dithered Roman statue in profile" />
          <h2 id="ct-h" data-lines data-speed="0.2" className="contact__title">{CONTACT.title}</h2>
          <p className="contact__sub">{CONTACT.sub}</p>
          <ul className="contact__list">
            {CONTACT.options.map((o) => (
              <li key={o}>
                <a href={mailto(o, `Hello Veiron Labs,\n\nI would like to talk about: ${o.toLowerCase()}.\n\n`)} className="contact__row">
                  <span>{o}</span>
                  <span className="contact__go" aria-hidden="true">Write to us</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="contact__note">Each option opens your email app with the message ready to send. Nothing is sent from this page.</p>
        </section>
      </div>
      <Footer />
    </div>
  );
}
