import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BLOG_POSTS } from '../../../landing/sampleData';
import { BlogPostView } from '../../../landing/BlogPostView';

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: 'Blogs — Veiron Labs' };
  return {
    title: `${post.title} — Veiron Labs`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = BLOG_POSTS.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const post = BLOG_POSTS[index];
  const prev = index > 0 ? BLOG_POSTS[index - 1] : undefined;
  const next = index < BLOG_POSTS.length - 1 ? BLOG_POSTS[index + 1] : undefined;
  return <BlogPostView post={post} prev={prev} next={next} />;
}
