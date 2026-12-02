import type { Metadata } from 'next';
import PageShell from '@/components/page-shell';
import BrandIndex from '@/components/campaign/brand-index';
import { getCatalogProducts } from '@/lib/catalog-server';

export const metadata: Metadata = { title: 'Brands | Kicks and Co.', description: 'Ten labels, one point of view: explore the names shaping the modern sneaker rotation.' };

export default async function Brands() {
  const items = await getCatalogProducts();
  return (
    <PageShell headerVariant="default">
      <section className="of-brands-head"><span>TEN LABELS / ONE POINT OF VIEW</span><h1 className="of-brands-h">THE NAMES THAT <em>SHAPE THE GAME.</em></h1><p>Different histories. Different design languages. One considered selection of the names shaping the modern sneaker rotation.</p></section>
      <BrandIndex items={items} />
    </PageShell>
  );
}
