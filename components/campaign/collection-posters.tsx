import Link from 'next/link';
import type { Product } from '@/lib/catalog';
import { money } from '@/lib/catalog';
import { pickBySlug } from '@/lib/campaign';
import { Cut } from './ui';

/** Collection: four editorial posters built from real catalogue pairs (pile, luxury duo, red Air Max, retro blocks). */
export default function CollectionPosters({ items }: { items: Product[] }) {
  const pile = pickBySlug(items, ['nike-pegasus-41', 'asics-gel-kayano-14', 'new-balance-550', 'converse-chuck-taylor-all-star-low', 'puma-speedcat-og', 'hoka-clifton-10', 'nike-dunk-low']);
  const duo = pickBySlug(items, ['adidas-ultraboost-5x', 'hoka-mach-6']);
  const red = items.find((p) => p.slug === 'nike-air-max-90') || items[0];
  const retro = items.find((p) => p.slug === 'asics-gel-kayano-14') || items[1];
  const top = pile[pile.length - 1];
  return (
    <section className="of-posters" aria-label="Collection campaigns">
      <article className="of-pp pile">
        <header><b>KICKS AND CO.</b><span>Authentic. Fast. Secure.</span></header>
        <div className="of-pile">{pile.slice(0, -1).map((p, i) => <span key={p.id} className={`pl pl${i + 1}`}><Cut image={p.image} alt={`${p.brand} ${p.name}`} sizes="30vw" /></span>)}{top && <span className="pl top"><Cut image={top.image} alt={`${top.brand} ${top.name}`} sizes="36vw" /></span>}</div>
        <Link href="/shop" className="of-pp-cta dark">Shop the pile ↗</Link>
      </article>
      <article className="of-pp duo">
        <span className="smoke" aria-hidden="true" />
        <span className="stack" aria-hidden="true">SOLE<br />LUXE</span>
        {duo.map((p, i) => <span key={p.id} className={`dshoe d${i + 1}`}><Cut image={p.image} alt={`${p.brand} ${p.name}`} sizes="34vw" /></span>)}
        <ul className="badges" aria-hidden="true"><li>CUSHIONED</li><li>ANTI-SLIP RUBBER SOLE</li></ul>
        <Link href="/categories/running" className="of-pp-cta gold">SHOP NOW ↗</Link>
      </article>
      <article className="of-pp redam">
        <span className="rword" aria-hidden="true">AIR MAX</span>
        <span className="rshoe"><Cut image={red.image} alt={`${red.brand} ${red.name}`} sizes="40vw" /></span>
        <p><b>{red.brand} {red.name}</b><span>{money(red.price)}</span></p>
        <Link href={`/products/${red.slug}`} className="of-pp-cta cream">View the pair ↗</Link>
      </article>
      <article className="of-pp retro">
        <span className="blk b1" aria-hidden="true" /><span className="blk b2" aria-hidden="true" /><span className="blk b3" aria-hidden="true" />
        <span className="rword" aria-hidden="true">RETRO</span>
        <span className="rshoe"><Cut image={retro.image} alt={`${retro.brand} ${retro.name}`} sizes="40vw" /></span>
        <Link href={`/products/${retro.slug}`} className="of-pp-cta dark">{retro.name} ↗</Link>
      </article>
    </section>
  );
}
