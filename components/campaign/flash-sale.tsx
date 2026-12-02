import Link from 'next/link';
import type { Product } from '@/lib/catalog';
import { pickBySlug } from '@/lib/campaign';
import { Cut } from './ui';

const fmt = (d: Date) => d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

/** Flash-sale poster. Portfolio DEMO campaign: the window always starts today and runs 21 days, and is labelled as a demo. */
export default function FlashSale({ items }: { items: Product[] }) {
  const start = new Date(); const end = new Date(start.getTime() + 21 * 86400000);
  const shoes = pickBySlug(items, ['hoka-clifton-10', 'vans-old-skool', 'new-balance-550', 'asics-gel-nyc', 'vans-skate-old-skool']);
  return (
    <section className="of-flash" aria-labelledby="of-flash-h">
      <span className="arcs" aria-hidden="true" />
      <b className="mark">KICKS AND CO.</b>
      {shoes.map((p, i) => <span key={p.id} className={`fs f${i + 1}`}><Cut image={p.image} alt={`${p.brand} ${p.name}`} sizes="26vw" /></span>)}
      <div className="copy"><h2 id="of-flash-h" className="of-flash-h">FLASH<br />SALE</h2><p className="tag">Authentic. Fast. Secure.</p><p>A limited-time demo campaign showing how promotions sit inside the rotation. Prices on product pages are unchanged.</p><span className="date">{fmt(start)} – {fmt(end)}</span><small>Demo campaign for portfolio purposes</small><Link href="/shop" className="cta">Shop the edit ↗</Link></div>
    </section>
  );
}
