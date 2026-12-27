import type { Metadata } from 'next';
import { ProductsView } from '../../landing/ProductsView';

export const metadata: Metadata = {
  title: 'Products — Veiron Labs',
  description: 'Aakashavani and Swarmic: applied AI platforms engineered by Veiron Labs.',
};

export default function ProductsPage() {
  return <ProductsView />;
}
