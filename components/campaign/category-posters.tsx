import Link from 'next/link';
import type { Product } from '@/lib/catalog';
import { money } from '@/lib/catalog';
import { Cut } from './ui';

/** Category 7.5 (locker poster) and 7.6 (Jordan golden-yellow block poster), built from real catalogue pairs. */
export default function CategoryPosters({ items }: { items: Product[] }) {
  const cream = items.find((p) => p.slug === 'nike-cortez') || items[0];
  const aj = items.find((p) => p.slug === 'jordan-air-jordan-4-retro') || items[1];
  const aj2 = items.find((p) => p.slug === 'jordan-air-jordan-1-high-og') || items[2];
  return (
    <section className="of-cposters" aria-label="Category campaigns">
      <article className="of-locker">
        <span className="lockers" aria-hidden="true" />
        <div className="paper"><span className="tape t1" aria-hidden="true" /><span className="tape t2" aria-hidden="true" /><span className="seal" aria-hidden="true" />
          <h3>IMPORTED</h3>
          <span className="shoe"><Cut image={cream.image} alt={`${cream.brand} ${cream.name}`} sizes="(max-width:800px) 70vw, 30vw" /></span>
          <span className="sticker">{money(cream.price)}</span>
          <small>{cream.brand} · {cream.name} · {cream.category}</small>
        </div>
        <Link href={`/products/${cream.slug}`} className="of-cp-cta">View the pair ↗</Link>
      </article>
      <article className="of-gold">
        <div className="letters" aria-hidden="true">{Array.from({ length: 6 }, (_, i) => <span key={i}>{aj.brand.toUpperCase()}</span>)}</div>
        <span className="shoe b"><Cut image={aj2.image} alt={`${aj2.brand} ${aj2.name}`} sizes="30vw" /></span>
        <span className="shoe a"><Cut image={aj.image} alt={`${aj.brand} ${aj.name}`} sizes="(max-width:800px) 80vw, 36vw" /></span>
        <p>{aj.brand} {aj.name}</p>
        <Link href={`/brands/jordan`} className="of-cp-cta dark">Shop Jordan ↗</Link>
      </article>
    </section>
  );
}
