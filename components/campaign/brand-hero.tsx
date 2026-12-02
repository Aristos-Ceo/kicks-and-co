import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Product } from '@/lib/catalog';
import { money } from '@/lib/catalog';
import { brandSlug, cutoutOf } from '@/lib/campaign';
import { Cut } from './ui';

type Props = { brand: string; description: string; products: Product[]; index: number; direction: string };

function Copy({ brand, description, direction, index, product }: Omit<Props, 'products'> & { product?: Product }) {
  return (
    <div className="of-bh-copy">
      <span className="of-bh-eyebrow">KICKS AND CO. LABEL STUDY / {String(index + 1).padStart(2, '0')} OF 10</span>
      <h1 className="of-bh-title">{brand.toUpperCase()} <em>IN ROTATION.</em></h1>
      <p>{description}</p>
      <small>{direction}</small>
      <div className="of-bh-cta"><Link href="#brand-catalogue">Explore the {brand} edit ↗</Link>{product && <Link href={`/products/${product.slug}`} className="is-ghost">{product.name} · {money(product.price)}</Link>}</div>
    </div>
  );
}

/** Brand 5.x / 9.x — ten different hero compositions, one per label. Each uses only that label's real products. */
export default function BrandHero(props: Props) {
  const { brand, products } = props;
  const slug = brandSlug(brand);
  const pick = (brand === 'Nike' ? products.find((p) => p.slug === 'nike-blazer-mid-77') : undefined) || products[0];
  const [, b, c] = products;
  if (!pick) return null;
  const shoe = (p: Product, cls = '', priority = false) => <div className={`of-bh-shoe ${cls}`}><Cut image={p.image} alt={`${p.brand} ${p.name}`} priority={priority} sizes="(max-width:800px) 92vw, 56vw" /></div>;
  const copy = <Copy {...props} product={pick} />;
  let art: ReactNode;
  switch (slug) {
    case 'nike': { const img = cutoutOf(pick.image) || pick.image; art = <><span className="of-bh-grey" aria-hidden="true" /><span className="of-bh-dots" aria-hidden="true" /><span className="of-bh-jdi" aria-hidden="true">JUST<br />DO IT.</span><span className="of-bh-ins i1" aria-hidden="true" style={{ backgroundImage: `url("${img}")` }} /><span className="of-bh-ins i2" aria-hidden="true" style={{ backgroundImage: `url("${img}")` }} /><ul className="of-bh-blocks" aria-hidden="true"><li>HIGH-TOP / LEATHER + MESH</li><li>VISIBLE AIR UNIT</li><li>STITCHED OVERLAYS</li></ul>{shoe(pick, '', true)}</>; break; }
    case 'adidas': art = <><span className="of-bh-bars" aria-hidden="true"><i /><i /><i /></span>{shoe(pick, '', true)}<ul className="of-bh-caps" aria-hidden="true"><li>TERRACE</li><li>HERITAGE</li><li>FORM</li></ul></>; break;
    case 'jordan': art = <><span className="of-bh-spot" aria-hidden="true" /><svg className="of-bh-court" viewBox="0 0 400 400" aria-hidden="true"><circle cx="200" cy="200" r="150" /><circle cx="200" cy="200" r="90" /><path d="M0 200H400M200 0V400" /></svg><span className="of-bh-giant" aria-hidden="true">AJ</span><span className="of-bh-vert" aria-hidden="true">COURT / LEGACY / EXPRESSION</span>{shoe(pick, '', true)}</>; break;
    case 'new-balance': art = <><span className="of-bh-plinth" aria-hidden="true" /><ul className="of-bh-swatches" aria-hidden="true"><li>SUEDE</li><li>MESH</li><li>FOAM</li></ul>{shoe(pick, '', true)}{b && <div className="of-bh-second"><Cut image={b.image} alt={`${b.brand} ${b.name}`} sizes="22vw" /></div>}</>; break;
    case 'asics': art = <><span className="of-bh-grid" aria-hidden="true" />{shoe(pick, '', true)}<ul className="of-bh-call" aria-label="Technical notes"><li style={{ top: '20%', left: '47%' }}><b>FIG. 01</b>Upper · engineered mesh</li><li style={{ top: '74%', right: '7%' }}><b>FIG. 02</b>Midsole · cushioning</li><li style={{ top: '36%', right: '4%' }}><b>FIG. 03</b>Outsole · traction</li></ul></>; break;
    case 'puma': art = <><span className="of-bh-slashes" aria-hidden="true"><i /><i /><i /></span><span className="of-bh-marquee" aria-hidden="true">SPEED SPEED SPEED SPEED SPEED</span>{shoe(pick, '', true)}</>; break;
    case 'salomon': art = <><span className="of-bh-topo" aria-hidden="true" /><span className="of-bh-sun" aria-hidden="true" />{shoe(pick, '', true)}<span className="of-bh-rock" aria-hidden="true" /></>; break;
    case 'converse': art = <><span className="of-bh-weave" aria-hidden="true" /><span className="of-bh-strip" aria-hidden="true">CANVAS · CREATIVITY · CULTURE</span><span className="of-bh-stamp" aria-hidden="true">EST.<br />1908</span>{shoe(pick, '', true)}{c && <div className="of-bh-second"><Cut image={c.image} alt={`${c.brand} ${c.name}`} sizes="22vw" /></div>}</>; break;
    case 'vans': art = <><span className="of-bh-concrete" aria-hidden="true" /><span className="of-bh-checker" aria-hidden="true" /><span className="of-bh-stencil" aria-hidden="true">SKATE</span>{shoe(pick, '', true)}</>; break;
    default: art = <><span className="of-bh-cloud" aria-hidden="true" /><span className="of-bh-cloud c2" aria-hidden="true" />{shoe(pick, '', true)}<span className="of-bh-cushion" aria-hidden="true">MAXIMUM CUSHION</span></>;
  }
  return <section className={`of-bh of-bh-${slug}`} aria-label={`${brand} hero`}>{art}{copy}</section>;
}
