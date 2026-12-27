import type { Metadata } from 'next';
import { DocsView } from '../../landing/DocsView';

export const metadata: Metadata = {
  title: 'Docs — Veiron Labs',
  description: 'Technical documentation and architecture references for Veiron Labs systems.',
};

export default function DocsPage() {
  return <DocsView />;
}
