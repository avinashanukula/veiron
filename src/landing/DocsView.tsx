'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { DOC_GROUPS, DOC_ORDER, DOC_PAGES, type DocPage, type DocSection, type DocTab } from './sampleData';
import { SubpageShell } from './SubpageShell';
import { usePageTransition } from './PageTransition';
import { scrollToTop } from '../lib/scroll';

function DocIcon({ name }: { name: DocPage['icon'] }) {
  const props = { width: 15, height: 15, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true };
  switch (name) {
    case 'home': return <svg {...props}><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V20h14V9.5" /></svg>;
    case 'layers': return <svg {...props}><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 13 9 5 9-5" /><path d="m3 17.5 9 4.5 9-4.5" /></svg>;
    case 'radar': return <svg {...props}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4" /><path d="M12 12 18 6" /></svg>;
    case 'nodes': return <svg {...props}><circle cx="6" cy="6" r="2.5" /><circle cx="18" cy="6" r="2.5" /><circle cx="12" cy="18" r="2.5" /><path d="M8.5 6h7M7.5 8l3.5 7.5M16.5 8 13 15.5" /></svg>;
    case 'wave': return <svg {...props}><path d="M2 12h3l2.5-6 4 12 3-9 2.5 3H22" /></svg>;
    case 'graph': return <svg {...props}><circle cx="5" cy="17" r="2" /><circle cx="12" cy="7" r="2" /><circle cx="19" cy="14" r="2" /><path d="M6.5 15.5 10.8 8.7M13.5 8.5l4.2 4.2" /></svg>;
    case 'clock': return <svg {...props}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;
    case 'cube': return <svg {...props}><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" /><path d="M12 12 20 7.5M12 12v9M12 12 4 7.5" /></svg>;
    case 'branch': return <svg {...props}><circle cx="6" cy="6" r="2.5" /><circle cx="18" cy="6" r="2.5" /><circle cx="6" cy="18" r="2.5" /><path d="M6 8.5v7M18 8.5c0 4-6 3-12 7" /></svg>;
    case 'globe': return <svg {...props}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg>;
  }
}

function LoopDiagram() {
  const [step, setStep] = useState(4);
  const timer = useRef<number | null>(null);

  const replay = () => {
    if (timer.current) window.clearInterval(timer.current);
    setStep(1);
    let current = 1;
    timer.current = window.setInterval(() => {
      current += 1;
      setStep(current);
      if (current >= 4 && timer.current) {
        window.clearInterval(timer.current);
        timer.current = null;
      }
    }, 650);
  };

  useEffect(() => () => { if (timer.current) window.clearInterval(timer.current); }, []);

  return (
    <figure className="docs-diagram">
      <div className="docs-diagram__bar">
        <span>The intelligence loop</span>
        <button type="button" className="docs-diagram__replay" onClick={replay}>
          REPLAY
        </button>
      </div>
      <div className="docs-diagram__stage">
        <div className="docs-node docs-node--top">
          <strong>Intelligence engine</strong>
          <span>Aggregates streams, entities, context, and evaluations</span>
        </div>

        <div className="docs-flow">
          <div className={`docs-flow__col${step >= 1 ? ' is-lit' : ''}`}>
            <span className="docs-flow__arrow docs-flow__arrow--down" aria-hidden="true" />
            <div className="docs-flow__meta">
              <span className="docs-flow__n">1</span>
              <div>
                <strong>Multimodal streams</strong>
                <span>Text, media, geo &amp; live data</span>
              </div>
            </div>
          </div>

          <div className={`docs-flow__col docs-flow__col--accent${step >= 2 ? ' is-lit' : ''}`}>
            <span className="docs-flow__arrow docs-flow__arrow--down" aria-hidden="true" />
            <div className="docs-flow__meta">
              <span className="docs-flow__n">2</span>
              <div>
                <strong>Entity &amp; pattern model</strong>
                <span>Relationships &amp; dynamics</span>
              </div>
            </div>
          </div>

          <div className={`docs-flow__col docs-flow__col--up${step >= 3 ? ' is-lit' : ''}`}>
            <span className="docs-flow__arrow docs-flow__arrow--up" aria-hidden="true" />
            <div className="docs-flow__stack">
              <div className={`docs-flow__meta${step >= 4 ? ' is-lit' : ''}`}>
                <span className="docs-flow__n">4</span>
                <div>
                  <strong>Checks &amp; trajectories</strong>
                  <span>Probabilities &amp; scenarios</span>
                </div>
              </div>
              <div className="docs-flow__meta">
                <span className="docs-flow__n">3</span>
                <div>
                  <strong>Structured state</strong>
                  <span>Observed environment</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="docs-node docs-node--frame">
          <span className="docs-node__eyebrow">COMPUTATIONAL ENVIRONMENT</span>
          <div className="docs-node docs-node--inner">
            <strong>Real-world system representation</strong>
            <span>Institutional, operational, collective, and societal scales</span>
          </div>
        </div>
      </div>
      <figcaption className="docs-diagram__cap">
        Streams and modelled dynamics feed the representation layer. Structured state returns upward so checks evaluate probabilities and guide the next cycle.
      </figcaption>
    </figure>
  );
}

function TimelineViz({ timeline }: { timeline: NonNullable<DocSection['timeline']> }) {
  const [active, setActive] = useState(timeline.ticks.length - 1);
  const current = timeline.ticks[active] ?? timeline.ticks[0];

  return (
    <figure className="docs-tl">
      <div className="docs-tl__head">
        <span className="docs-tl__label">{timeline.label}</span>
        <span className={`docs-tl__time${current.state === 'fail' ? ' is-fail' : current.state === 'warn' ? ' is-warn' : ''}`}>
          {current.time}
        </span>
      </div>
      <div className="docs-tl__track" role="tablist" aria-label="Sample timeline ticks">
        {timeline.ticks.map((tick, idx) => (
          <button
            key={tick.time}
            type="button"
            role="tab"
            aria-selected={idx === active}
            className={`docs-tl__tick docs-tl__tick--${tick.state}${idx === active ? ' is-active' : ''}`}
            onClick={() => setActive(idx)}
            title={`${tick.time} — ${tick.label}`}
          >
            <span className="docs-tl__bar" aria-hidden="true" />
            <span className="docs-tl__t">{tick.time}</span>
          </button>
        ))}
      </div>
      <div className="docs-tl__detail">
        <span className={`docs-tl__badge docs-tl__badge--${current.state}`}>{current.label}</span>
        <p>{current.detail}</p>
      </div>
      <figcaption className="docs-tl__cap">{timeline.caption}</figcaption>
    </figure>
  );
}

export function DocsView() {
  const { navigateTo } = usePageTransition();
  const [activeId, setActiveId] = useState<string>('overview');
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    'get-started': true,
    systems: true,
    capabilities: true,
    research: true,
  });
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeSection, setActiveSection] = useState<string>('');
  const searchInputRef = useRef<HTMLInputElement>(null);

  const page = DOC_PAGES[activeId] ?? DOC_PAGES.overview;
  const orderIdx = DOC_ORDER.indexOf(page.id);
  const prevPage = orderIdx > 0 ? DOC_PAGES[DOC_ORDER[orderIdx - 1]] : undefined;
  const nextPage = orderIdx < DOC_ORDER.length - 1 ? DOC_PAGES[DOC_ORDER[orderIdx + 1]] : undefined;

  const selectPage = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
    setSearchOpen(false);
    setQuery('');
    scrollToTop(true);
  };

  const selectTab = (tab: DocTab) => {
    const first = DOC_ORDER.map((id) => DOC_PAGES[id]).find((p) => p.tab === tab);
    if (first) selectPage(first.id);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (searchOpen) window.setTimeout(() => searchInputRef.current?.focus(), 40);
  }, [searchOpen]);

  useEffect(() => {
    const ids = page.sections.map((s) => s.id);
    setActiveSection(ids[0] ?? '');
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible?.target.id) setActiveSection(visible.target.id);
      },
      { rootMargin: '-18% 0px -65% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [page]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const all = DOC_ORDER.map((id) => DOC_PAGES[id]);
    if (!q) return all;
    return all.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.lead.toLowerCase().includes(q) ||
        p.group.toLowerCase().includes(q) ||
        p.sections.some((s) => s.heading.toLowerCase().includes(q) || s.paragraphs.some((t) => t.toLowerCase().includes(q))),
    );
  }, [query]);

  return (
    <SubpageShell>
      <div className="docs-shell">
        <div className="docs-mobile-bar">
          <button type="button" className="docs-mobile-btn" onClick={() => setMobileOpen((v) => !v)}>
            {mobileOpen ? 'Close index' : `Docs: ${page.navLabel}`}
          </button>
          <button type="button" className="docs-mobile-btn" onClick={() => setSearchOpen(true)}>
            Search
          </button>
        </div>

        {/* Left Sidebar */}
        <aside className={`docs-side${mobileOpen ? ' is-open' : ''}`} aria-label="Documentation navigation">
          {DOC_GROUPS.map((group) => {
            const expanded = openGroups[group.id] ?? true;
            return (
              <div key={group.id} className="docs-group">
                <button
                  type="button"
                  className="docs-group__btn"
                  aria-expanded={expanded}
                  onClick={() => setOpenGroups((prev) => ({ ...prev, [group.id]: !expanded }))}
                >
                  <span>{group.title}</span>
                  <span className={`docs-group__chev${expanded ? ' is-open' : ''}`} aria-hidden="true">⌄</span>
                </button>
                {expanded && (
                  <ul className="docs-group__list">
                    {group.items.map((id) => {
                      const item = DOC_PAGES[id];
                      const active = item.id === page.id;
                      return (
                        <li key={id}>
                          <button
                            type="button"
                            className={`docs-nav__btn${active ? ' is-active' : ''}`}
                            aria-current={active ? 'page' : undefined}
                            onClick={() => selectPage(id)}
                          >
                            <DocIcon name={item.icon} />
                            <span>{item.navLabel}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}
        </aside>

        {/* Center Main Column */}
        <div className="docs-main">
          <div className="docs-util" role="toolbar" aria-label="Documentation tools">
            <button type="button" className="docs-search-btn" onClick={() => setSearchOpen(true)}>
              <span>Search</span>
              <kbd>Ctrl + K</kbd>
            </button>
            <div className="docs-tabs" role="tablist" aria-label="Doc sections">
              {(['documentation', 'systems', 'research'] as DocTab[]).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={page.tab === tab}
                  className={`docs-tab${page.tab === tab ? ' is-active' : ''}`}
                  onClick={() => selectTab(tab)}
                >
                  {tab === 'documentation' ? 'Documentation' : tab === 'systems' ? 'Systems' : 'Research'}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="docs-cta"
              onClick={() => navigateTo('/products')}
            >
              Products
            </button>
          </div>

          <article className="docs-article" key={page.id}>
            <header className="docs-article__head">
              <p className="docs-eyebrow">{page.eyebrow}</p>
              <h1 className="docs-title">{page.title}</h1>
              <p className="docs-lead">{page.lead}</p>
            </header>

            {page.sections.map((sec) => (
              <section key={sec.id} id={sec.id} className="docs-sec">
                <h2 className="docs-sec__h">{sec.heading}</h2>
                {sec.paragraphs.map((p, i) => (
                  <p key={i} className="docs-sec__p">{p}</p>
                ))}
                {sec.linkTo && (
                  <button
                    type="button"
                    className="docs-inline-link"
                    onClick={() => selectPage(sec.linkTo!.docId)}
                  >
                    {sec.linkTo.label} →
                  </button>
                )}
                {sec.diagram === 'loop' && <LoopDiagram />}
                {sec.code && (
                  <figure className="docs-code">
                    <figcaption className="docs-code__cap">{sec.code.caption}</figcaption>
                    <pre className="docs-code__pre">
                      <code>
                        {sec.code.lines.map((line, i) => (
                          <div key={i} className={`docs-code__line${line.highlight ? ` is-${line.highlight}` : ''}`}>
                            <span className="docs-code__txt">{line.text}</span>
                            {line.badge && <span className="docs-code__badge">{line.badge}</span>}
                            {line.calloutTag && <span className="docs-code__tag">{line.calloutTag}</span>}
                          </div>
                        ))}
                      </code>
                    </pre>
                    <div className="docs-callouts">
                      {sec.code.callouts.map((c) => (
                        <div key={c.num} className="docs-callout">
                          <span className="docs-callout__head">
                            <span className="docs-callout__num">{c.num}</span>
                            <span className="docs-callout__title">{c.title}</span>
                          </span>
                          <p className="docs-callout__body">{c.body}</p>
                        </div>
                      ))}
                    </div>
                  </figure>
                )}
                {sec.grid && (
                  <div className="docs-callouts">
                    {sec.grid.map((item) => (
                      <div key={item.num} className="docs-callout">
                        <span className="docs-callout__head">
                          <span className="docs-callout__num">{item.num}</span>
                          <span className="docs-callout__title">{item.title}</span>
                        </span>
                        <p className="docs-callout__body">{item.body}</p>
                      </div>
                    ))}
                  </div>
                )}
                {sec.timeline && <TimelineViz timeline={sec.timeline} />}
              </section>
            ))}

            <nav className="docs-pager" aria-label="Adjacent documentation pages">
              {prevPage ? (
                <button type="button" className="docs-pager__btn" onClick={() => selectPage(prevPage.id)}>
                  <span className="docs-pager__dir">← Previous</span>
                  <span className="docs-pager__name">{prevPage.navLabel}</span>
                </button>
              ) : <span />}
              {nextPage && (
                <button type="button" className="docs-pager__btn docs-pager__btn--next" onClick={() => selectPage(nextPage.id)}>
                  <span className="docs-pager__dir">Next →</span>
                  <span className="docs-pager__name">{nextPage.navLabel}</span>
                </button>
              )}
            </nav>

            <p className="docs-sample-note">
              Sample documentation built from existing Veiron Labs copy. Update entries in <code>src/landing/sampleData.ts</code>.
            </p>
          </article>
        </div>

        {/* Right On-this-page Outline */}
        <aside className="docs-toc" aria-label="On this page">
          <p className="docs-toc__label">On this page</p>
          <ul className="docs-toc__list">
            {page.sections.map((sec) => {
              const active = sec.id === activeSection;
              return (
                <li key={sec.id} className={active ? 'is-active' : undefined}>
                  <a
                    href={`#${sec.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveSection(sec.id);
                      const el = document.getElementById(sec.id);
                      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                  >
                    {sec.heading}
                  </a>
                </li>
              );
            })}
          </ul>
        </aside>
      </div>

      {/* Instant Search Modal */}
      {searchOpen && (
        <div
          className="docs-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Search documentation"
          onClick={(e) => { if (e.target === e.currentTarget) setSearchOpen(false); }}
        >
          <div className="docs-modal__box">
            <div className="docs-modal__head">
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search documentation..."
                className="docs-modal__input"
              />
              <button type="button" className="docs-modal__esc" onClick={() => setSearchOpen(false)}>
                ESC
              </button>
            </div>
            <ul className="docs-modal__list" data-lenis-prevent>
              {results.length === 0 && <li className="docs-modal__empty">No matching pages found.</li>}
              {results.map((r) => (
                <li key={r.id}>
                  <button type="button" className="docs-modal__item" onClick={() => selectPage(r.id)}>
                    <span className="docs-modal__group">{r.group}</span>
                    <strong>{r.title}</strong>
                    <span className="docs-modal__lead">{r.lead}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </SubpageShell>
  );
}
