'use client';
import Link from 'next/link';
import { useRef } from 'react';
import { gsap, SplitText, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { scrollToTarget } from '../lib/scroll';
import { AAKASHAVANI, MEDIA, SWARMIC, mailto } from './content';
import { Clip } from './Media';
import { EntityField } from './EntityField';
import { Status } from './Status';
import { SubpageShell } from './SubpageShell';
import { usePageTransition } from './PageTransition';

export function ProductsView() {
  const root = useRef<HTMLDivElement>(null);
  const { navigateTo } = usePageTransition();

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root.current!);
      q('[data-lines]').forEach((h) => {
        const s = new SplitText(h, { type: 'lines', mask: 'lines' });
        gsap.from(s.lines, {
          yPercent: 108,
          duration: 1.2,
          stagger: 0.08,
          ease: 'expo.out',
        });
      });
    },
    { scope: root },
  );

  const jump = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    scrollToTarget(id, -88);
  };

  return (
    <SubpageShell>
      <div ref={root} className="subpage__wrap">
        <header className="sub-hero">
          <p className="sub-eyebrow">
            <span className="sub-eyebrow__dot" aria-hidden="true" />
            Products
          </p>
          <h1 data-lines className="sub-title">
            Systems Built for Complex Environments.
          </h1>
          <nav className="sub-index" aria-label="Products index">
            <a href="#aakashavani" onClick={(e) => jump(e, '#aakashavani')} className="sub-index__item">
              <span className="sub-index__n">01</span>
              <span className="sub-index__label">{AAKASHAVANI.name}</span>
              <Status label={AAKASHAVANI.status} live />
            </a>
            <a href="#swarmic" onClick={(e) => jump(e, '#swarmic')} className="sub-index__item">
              <span className="sub-index__n">02</span>
              <span className="sub-index__label">{SWARMIC.name}</span>
              <Status label={SWARMIC.status} />
            </a>
          </nav>
        </header>

        <article id="aakashavani" className="prod-entry" aria-labelledby="aak-h">
          <header className="prod-entry__head">
            <div className="prod-entry__id">
              <span className="prod-entry__n" aria-hidden="true">01</span>
              <div>
                <h2 id="aak-h" className="scene__name">{AAKASHAVANI.name}</h2>
                <p className="scene__cat">{AAKASHAVANI.category}</p>
              </div>
            </div>
            <Status label={AAKASHAVANI.status} live />
          </header>

          <div className="prod-entry__grid">
            <div className="prod-entry__text">
              <p className="prod-entry__lead">{AAKASHAVANI.short}</p>
              <div className="prod-entry__body">
                {AAKASHAVANI.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <div className="prod-entry__group">
                <h3 className="scene__sub">Capabilities</h3>
                <ul className="ticks">
                  {AAKASHAVANI.capabilities.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>

              <div className="prod-entry__group">
                <h3 className="scene__sub">In development</h3>
                <ul className="ticks ticks--dev">
                  {AAKASHAVANI.inDevelopment.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>

              <div className="scene__cta">
                <a className="btn btn--solid" href={mailto('Institutional briefing: Aakashavani')}>
                  Institutional enquiries
                </a>
                <a className="btn" href="#swarmic" onClick={(e) => jump(e, '#swarmic')}>
                  Next: Swarmic
                </a>
              </div>
            </div>

            <figure className="prod-entry__viz">
              <div className="viz">
                <Clip src={MEDIA.city} />
              </div>
              <figcaption>
                Illustrative visualisation of geospatial context, not a screenshot of the product. Approved product demonstrations are shared in institutional briefings.
              </figcaption>
            </figure>
          </div>
        </article>

        <article id="swarmic" className="prod-entry" aria-labelledby="swa-h">
          <header className="prod-entry__head">
            <div className="prod-entry__id">
              <span className="prod-entry__n" aria-hidden="true">02</span>
              <div>
                <h2 id="swa-h" className="scene__name">{SWARMIC.name}</h2>
                <p className="scene__cat">{SWARMIC.category}</p>
              </div>
            </div>
            <Status label={SWARMIC.status} />
          </header>

          <div className="prod-entry__grid">
            <div className="prod-entry__text">
              <p className="prod-entry__lead">{SWARMIC.short}</p>
              <div className="prod-entry__body">
                {SWARMIC.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <div className="prod-entry__group">
                <h3 className="scene__sub">Planned capabilities</h3>
                <ul className="ticks">
                  {SWARMIC.capabilities.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>

              <div className="scene__cta">
                <a className="btn btn--solid" href={mailto('Collaboration: Swarmic')}>
                  Discuss collaboration
                </a>
                <a className="btn" href="#aakashavani" onClick={(e) => jump(e, '#aakashavani')}>
                  Back to Aakashavani
                </a>
              </div>
            </div>

            <figure className="prod-entry__viz">
              <div className="viz viz--field">
                <EntityField
                  mode="swarm"
                  className="viz__canvas"
                  label="Illustration: specialist agents converging on one shared research objective"
                />
              </div>
              <figcaption>
                Illustration of the concept. Swarmic is in development and these capabilities are planned, not deployed.
              </figcaption>
            </figure>
          </div>
        </article>

        <nav className="sub-next" aria-label="Continue exploring">
          <Link
            href="/docs"
            className="sub-next__row"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              navigateTo('/docs');
            }}
          >
            <span>Documentation</span>
            <span className="sub-next__go" aria-hidden="true">Explore Docs</span>
          </Link>
          <Link
            href="/blogs"
            className="sub-next__row"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              navigateTo('/blogs');
            }}
          >
            <span>Blogs</span>
            <span className="sub-next__go" aria-hidden="true">Read Blogs</span>
          </Link>
        </nav>
      </div>
    </SubpageShell>
  );
}
