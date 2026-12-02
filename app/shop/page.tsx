import type { Metadata } from 'next';
import PageShell from '@/components/page-shell';
import ShopHeroCampaign from '@/components/campaign/shop-hero-campaign';
import ShopIndex from '@/components/campaign/shop-index';
import ShopEditorial from '@/components/campaign/shop-editorial';
import { getCatalogProducts } from '@/lib/catalog-server';

export const metadata: Metadata = { title: 'Shop | Kicks and Co.', description: 'Shop the full Kicks and Co. sneaker catalogue by category, search by shoe or brand, and add your next pair to your cart.' };

export default async function Shop() {
  const items = await getCatalogProducts();
  return (
    <PageShell headerVariant="campaign">
      <ShopHeroCampaign items={items} />
      <ShopIndex items={items} />
      <ShopEditorial items={items} />
    </PageShell>
  );
}
