import Link from 'next/link';
import type { Product } from '@/lib/catalog';
import { money } from '@/lib/catalog';
import { Cut } from './ui';

type Kind = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H';

function Poster({ kind, p, other }: { kind: Kind; p: Product; other?: Product }) {
  const cta = <Link href={`/products/${p.slug}`} className="pp2-cta">{p.name} · {money(p.price)} ↗</Link>;
  const shoe = (cls = '', o = p) => <span className={`pp2-shoe ${cls}`}><Cut image={o.image} alt={`${o.brand} ${o.name}`} sizes="(max-width:800px) 80vw, 34vw" /></span>;
  switch (kind) {
    case 'A': return <article className="pp2 pp2-a"><span className="rings" aria-hidden="true" /><span className="glass" aria-hidden="true" />{shoe('s1')}{other && shoe('s2', other)}<h3>WARM <em>BOUTIQUE</em></h3>{cta}</article>;
    case 'B': return <article className="pp2 pp2-b"><span className="half l" aria-hidden="true" /><span className="half r" aria-hidden="true" /><span className="gridl" aria-hidden="true" />{shoe()}<h3>JUST DO IT.</h3><small>{p.brand} / {p.category}</small>{cta}</article>;
    case 'C': return <article className="pp2 pp2-c"><span className="stencil" aria-hidden="true">{p.brand.toUpperCase()}</span><span className="badge">{money(p.price)}</span>{shoe()}<h3>POP <em>ART</em> EDIT</h3>{cta}</article>;
    case 'D': return <article className="pp2 pp2-d"><span className="stripes" aria-hidden="true"><i /><i /><i /></span>{shoe()}<h3>RED, WHITE <em>&amp; NAVY</em></h3>{cta}</article>;
    case 'E': return <article className="pp2 pp2-e"><span className="diag" aria-hidden="true" /><span className="block" aria-hidden="true">{p.brand.toUpperCase()}</span>{shoe('ghost')}{shoe()}<p><b>{p.name.toUpperCase()}</b><small>{p.category.toUpperCase()}</small></p><Link href={`/products/${p.slug}`} className="pp2-cta">ORDER NOW ↗</Link></article>;
    case 'F': return <article className="pp2 pp2-f"><span className="swoosh" aria-hidden="true" />{shoe()}<h3>MERRY <em>AIRMAX</em></h3>{cta}</article>;
    case 'G': return <article className="pp2 pp2-g"><span className="geo" aria-hidden="true">{p.brand.toUpperCase()}</span><span className="gold" aria-hidden="true" />{shoe()}<h3>BUILT TO <em>PERFORM</em></h3>{cta}</article>;
    default: return <article className="pp2 pp2-h"><span className="big" aria-hidden="true">{p.brand.toLowerCase()}</span><span className="stripe" aria-hidden="true"><i /><i /></span>{shoe()}<small className="tagl">MEN&apos;S / ORIGINALS</small>{cta}</article>;
  }
}

/** Product pages: the eight campaign posters, chosen by brand so Nike art never appears on other labels. */
export default function ProductPosters({ product, items }: { product: Product; items: Product[] }) {
  const same = items.filter((i) => i.brand === product.brand && i.id !== product.id);
  const kinds: Kind[] = product.brand === 'Nike' ? ['B', 'F', 'C'] : product.brand === 'Jordan' ? ['E', 'D'] : product.brand === 'Adidas' ? ['G', 'H'] : ['A', 'D'];
  return (
    <section className="of-pp2-wrap" aria-label={`${product.brand} campaign`}>
      <header><span>THE CAMPAIGN</span><h2 className="of-pp2-h">{product.brand.toUpperCase()} <em>IN FOCUS.</em></h2></header>
      <div className="of-pp2-grid">{kinds.map((k, i) => <Poster key={k} kind={k} p={i % 2 ? (same[0] || product) : product} other={same[1]} />)}</div>
    </section>
  );
}
