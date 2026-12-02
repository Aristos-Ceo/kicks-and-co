import type { Metadata } from 'next';
import PageShell from '@/components/page-shell';
import CategoryPageView from '@/components/campaign/category-page';
import { getCategoryRecords, getCatalogProducts, getBrandRecords } from '@/lib/catalog-server';

export const metadata: Metadata = { title: 'Explore categories | Kicks and Co.', description: 'Find the perfect shoe across six sneaker categories selected for the Kicks and Co. rotation.' };

export default async function Categories() {
  const [categories, items, brandRecords] = await Promise.all([getCategoryRecords(), getCatalogProducts(), getBrandRecords()]);
  return (
    <PageShell headerVariant="campaign">
      <CategoryPageView
        items={items}
        categoryOptions={categories.map((c) => c.name)}
        brandOptions={brandRecords.map((b) => b.name)}
        kicker="All categories"
        intro="Six worlds of sneaker culture, one hundred considered silhouettes. Browse by category, search by name and add your next pair in a tap."
      />
    </PageShell>
  );
}
