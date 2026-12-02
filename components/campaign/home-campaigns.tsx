import Link from 'next/link';
import type { Product } from '@/lib/catalog';
import { money } from '@/lib/catalog';
import { pickBySlug } from '@/lib/campaign';
import { Cut } from './ui';

/** Homepage campaign sections (retro Air Max, Break the norm, collections banner, Kicks and Co. standard). All real products. */
export default function HomeCampaigns({ items }: { items: Product[] }) {
  const am = items.find((p) => p.slug === 'nike-air-max-90') || items[0];
  const banner = pickBySlug(items, ['nike-zoom-vomero-5', 'asics-gel-nimbus-10-1', 'hoka-arahi-7']);
  const std = items.find((p) => p.slug === 'jordan-air-jordan-4-retro') || items[2];
  return (
    <>
      <section className="of-retro90" aria-labelledby="of-r90">
        <div className="top"><span className="o" aria-hidden="true">AIR MAX 90</span><span className="v" aria-hidden="true">AIR MAX 90</span><div className="sh"><Cut image={am.image} alt={`${am.brand} ${am.name}`} sizes="(max-width:800px) 90vw, 50vw" /></div></div>
        <div className="bot"><h2 id="of-r90" className="of-r90-h">A 90s STREET STYLE REFERENCE</h2><p>The silhouette that defined a decade, still in the rotation.</p><Link href={`/products/${am.slug}`}>{am.name} · {money(am.price)} ↗</Link></div>
      </section>

      <section className="of-colbanner" aria-labelledby="of-cb">
        <span className="stripes" aria-hidden="true" />
        {banner.map((p, i) => <Link key={p.id} href={`/products/${p.slug}`} className={`bs bs${i + 1}`} aria-label={`${p.brand} ${p.name}`}><Cut image={p.image} alt={`${p.brand} ${p.name}`} sizes="26vw" /></Link>)}
        <div className="cb-copy"><span>CURATED FOR YOUR MOVEMENT</span><h2 id="of-cb" className="of-cb-h">THE COLLECTIONS.</h2><p>Different moods. Different routes. One considered rotation. Find the edit that fits your perspective.</p><Link href="/collections" className="of-cb-cta">SHOP COLLECTIONS</Link></div>
      </section>

      <section className="of-std" aria-labelledby="of-std">
        <div className="of-std-art"><span className="beige" aria-hidden="true" /><span className="denim" aria-hidden="true" /><span className="w" aria-hidden="true">{std.brand.toUpperCase()}</span><div className="sh"><Cut image={std.image} alt={`${std.brand} ${std.name}`} sizes="(max-width:800px) 90vw, 46vw" /></div></div>
        <div className="of-std-copy"><span>THE KICKS AND CO. STANDARD</span><h2 id="of-std" className="of-std-h">GOOD FORM<br />IS <em>PERSONAL.</em></h2><p>Build a rotation around the way you move, not the rules you inherit.</p><Link href="/shop" className="of-std-cta">EXPLORE THE COLLECTION ↗</Link></div>
      </section>
    </>
  );
}
