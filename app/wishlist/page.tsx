import PageShell from '@/components/page-shell';
import WishlistView from '@/components/wishlist-view';
import WishlistSync from '@/components/wishlist-sync';
import { getCatalogProducts } from '@/lib/catalog-server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { Cut } from '@/components/campaign/ui';
import { pickBySlug } from '@/lib/campaign';

export default async function WishlistPage() {
  const products = await getCatalogProducts();
  const supabase = await createSupabaseServerClient();
  let initialItems: typeof products = [];
  let userId = '';
  if (supabase) {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      userId = user.id;
      const { data } = await supabase.from('wishlist_items').select('product_id').eq('user_id', user.id);
      const savedIds = new Set((data || []).map((row) => row.product_id));
      initialItems = products.filter((product) => savedIds.has(product.id));
    }
  }
  const collage = pickBySlug(products, ['nike-air-max-90', 'nike-zoom-vomero-5', 'nike-v2k-run', 'nike-p-6000', 'nike-pegasus-41']);
  return <PageShell headerVariant="campaign-light">{userId && <WishlistSync userId={userId} />}<section className="of-wl-hero" aria-labelledby="of-wl-title"><span className="of-wl-day" aria-hidden="true">AIR MAX DAY</span><span className="of-wl-orb o1" aria-hidden="true" /><span className="of-wl-orb o2" aria-hidden="true" /><span className="of-wl-orb o3" aria-hidden="true" />{collage.map((p, i) => <div key={p.id} className={`of-wl-fl f${i + 1}`} aria-hidden="true"><Cut image={p.image} alt="" sizes="30vw" /></div>)}<div className="of-wl-copy"><span>SAVED FOR LATER / YOUR KICKS AND CO. EDIT</span><h1 id="of-wl-title" className="of-wl-title">YOUR <em>WISHLIST.</em></h1><p>The pairs that caught your eye. Save them here and come back when the time is right.</p></div></section>
      <div className="of-wl-wrap"><WishlistView initialItems={initialItems} /></div></PageShell>;
}
