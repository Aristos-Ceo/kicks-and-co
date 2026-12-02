import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/page-shell';
import GrabberHero from '@/components/campaign/grabber-hero';
import ColourSpiral from '@/components/campaign/colour-spiral';
import RadialWreath from '@/components/campaign/radial-wreath';
import CollectionPosters from '@/components/campaign/collection-posters';
import { pickBySlug } from '@/lib/campaign';
import { getCollectionRecords, getCatalogProducts } from '@/lib/catalog-server';

export const metadata: Metadata = { title: 'Collections | Kicks and Co.', description: 'Editorial campaigns and edits from the Kicks and Co. rotation.' };

export default async function Collections() {
  const [records, items] = await Promise.all([getCollectionRecords(), getCatalogProducts()]);
  return (
    <PageShell headerVariant="campaign">
      <GrabberHero title="Kicks and Co. Collections" central={pickBySlug(items, ['jordan-air-jordan-5-retro'])[0] || items[0]} back={pickBySlug(items, ['jordan-air-jordan-4-retro', 'new-balance-9060', 'nike-zoom-vomero-5', 'adidas-samba-og', 'puma-speedcat-og'])} ctaHref="#collection-edits" />
      <nav id="collection-edits" className="of-edit-links" aria-label="Collection edits"><span>Explore an edit</span>{records.map((r) => <Link key={r.slug} href={`/collections/${r.slug}`}>{r.name}</Link>)}</nav>
      <ColourSpiral items={items} />
      <RadialWreath items={items} />
      <CollectionPosters items={items} />
    </PageShell>
  );
}
