import { notFound } from 'next/navigation';
import PageShell from '@/components/page-shell';
import ProductDetail from '@/components/product-detail';
import { products } from '@/lib/catalog';
import { getCatalogProducts } from '@/lib/catalog-server';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export function generateStaticParams() { return products.map((product) => ({ slug: product.slug })); }

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const items = await getCatalogProducts();
  const product = items.find((item) => item.slug === slug);
  if (!product) return notFound();

  let initialSaved = false;
  if (/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(product.id)) {
    const supabase = await createSupabaseServerClient();
    if (supabase) {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data } = await supabase.from('wishlist_items').select('product_id').eq('user_id', user.id).eq('product_id', product.id).maybeSingle();
        initialSaved = Boolean(data);
      }
    }
  }

  return <PageShell><ProductDetail product={product} catalog={items} initialSaved={initialSaved} /></PageShell>;
}
