import { notFound } from 'next/navigation';
import PageShell from '@/components/page-shell';
import CategoryPageView from '@/components/campaign/category-page';
import { categoryIntroductions } from '@/lib/catalog';
import { getCategoryRecords, getCatalogProducts, getBrandRecords } from '@/lib/catalog-server';

const cats = ['lifestyle', 'running', 'basketball', 'classics', 'outdoor', 'skate'];
export async function generateStaticParams() { return cats.map((slug) => ({ slug })); }

export default async function Category({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [records, items, brandRecords] = await Promise.all([getCategoryRecords(), getCatalogProducts(), getBrandRecords()]);
  const record = records.find((x) => x.slug === slug);
  if (!record) return notFound();
  const name = record.name;
  return (
    <PageShell headerVariant="campaign">
      <CategoryPageView
        items={items}
        categoryOptions={records.map((x) => x.name)}
        brandOptions={brandRecords.map((x) => x.name)}
        initialCategory={name}
        kicker={name}
        intro={categoryIntroductions[name] || `Explore the ${name.toLowerCase()} edit: a distinct set of silhouettes selected for the Kicks and Co. rotation.`}
      />
    </PageShell>
  );
}
