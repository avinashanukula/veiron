'use client';
import Link from 'next/link';
import type { BlogPost } from './sampleData';
import { SubpageShell } from './SubpageShell';
import { usePageTransition } from './PageTransition';

export function BlogPostView({ post, prev, next }: { post: BlogPost; prev?: BlogPost; next?: BlogPost }) {
  const { navigateTo } = usePageTransition();

  const go = (e: React.MouseEvent, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigateTo(href);
  };

  return (
    <SubpageShell>
      <article className="blog-wrap blog-article">
        <Link href="/blogs" className="blog-back" onClick={(e) => go(e, '/blogs')}>
          ← All notes
        </Link>

        <header className="blog-article__head">
          <p className="blog-eyebrow">
            {post.date} / {post.category.toUpperCase()} / {post.readTime.toUpperCase()}
          </p>
          <h1 className="blog-title blog-article__title">{post.title}</h1>
          <p className="blog-sub">{post.excerpt}</p>
        </header>

        <div className="blog-article__body">
          {post.sections.map((sec, idx) => (
            <section key={idx} className="blog-sec">
              {sec.heading && <h2 className="blog-sec__h">{sec.heading}</h2>}
              {sec.paragraphs.map((p, i) => (
                <p key={i} className="blog-sec__p">{p}</p>
              ))}
              {sec.points && (
                <div className="docs-callouts">
                  {sec.points.map((pt) => (
                    <div key={pt.num} className="docs-callout">
                      <span className="docs-callout__head">
                        <span className="docs-callout__num">{pt.num}</span>
                        <span className="docs-callout__title">{pt.title}</span>
                      </span>
                      <p className="docs-callout__body">{pt.body}</p>
                    </div>
                  ))}
                </div>
              )}
              {sec.callout && (
                <aside className="blog-note">
                  <span className="blog-note__label">{sec.callout.label}</span>
                  <p>{sec.callout.text}</p>
                </aside>
              )}
            </section>
          ))}
        </div>

        {(prev || next) && (
          <nav className="blog-pager" aria-label="Adjacent posts">
            {prev ? (
              <Link href={`/blogs/${prev.slug}`} className="blog-pager__link" onClick={(e) => go(e, `/blogs/${prev.slug}`)}>
                <span className="blog-pager__dir">← Previous</span>
                <span className="blog-pager__title">{prev.title}</span>
              </Link>
            ) : <span />}
            {next && (
              <Link href={`/blogs/${next.slug}`} className="blog-pager__link blog-pager__link--next" onClick={(e) => go(e, `/blogs/${next.slug}`)}>
                <span className="blog-pager__dir">Next →</span>
                <span className="blog-pager__title">{next.title}</span>
              </Link>
            )}
          </nav>
        )}
      </article>
    </SubpageShell>
  );
}
