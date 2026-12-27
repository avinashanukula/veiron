'use client';
import Link from 'next/link';
import { BLOG_META, BLOG_POSTS } from './sampleData';
import { SubpageShell } from './SubpageShell';
import { usePageTransition } from './PageTransition';

export function BlogListView() {
  const { navigateTo } = usePageTransition();

  const onPostClick = (e: React.MouseEvent, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigateTo(href);
  };

  return (
    <SubpageShell>
      <div className="blog-wrap">
        <header className="blog-head">
          <p className="blog-eyebrow">{BLOG_META.eyebrow}</p>
          <h1 className="blog-title">{BLOG_META.title}</h1>
          <p className="blog-sub">{BLOG_META.subtitle}</p>
        </header>

        <ul className="blog-list" aria-label="Blog posts">
          {BLOG_POSTS.map((post) => {
            const href = `/blogs/${post.slug}`;
            return (
              <li key={post.slug} className="blog-row">
                <time className="blog-row__date">{post.date}</time>
                <div className="blog-row__body">
                  <Link
                    href={href}
                    className="blog-row__title"
                    onClick={(e) => onPostClick(e, href)}
                  >
                    {post.title}
                  </Link>
                  <p className="blog-row__excerpt">{post.excerpt}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </SubpageShell>
  );
}
