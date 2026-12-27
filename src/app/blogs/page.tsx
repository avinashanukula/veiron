import type { Metadata } from 'next';
import { BlogListView } from '../../landing/BlogListView';

export const metadata: Metadata = {
  title: 'Blogs — Veiron Labs',
  description: 'Notes on multimodal intelligence, computational simulation, and multi-agent systems.',
};

export default function BlogsPage() {
  return <BlogListView />;
}
