'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, type CSSProperties } from 'react';
import type { Product } from '@/lib/catalog';
import { money } from '@/lib/catalog';
import { brandAccent, brandSlug, cutoutOf, shade, tintOf } from '@/lib/campaign';
import { Cut } from './ui';

const VIEWS = [
  { id: 'campaign', label: 'Campaign' },
  { id: 'studio', label: 'Studio photo' },
  { id: 'toe', label: 'Toe detail' },
  { id: 'heel', label: 'Heel detail' },
];

function View({ product, index, mini = false }: { product: Product; index: number; mini?: boolean }) {
  const acc = brandAccent[product.brand] || { bg: '#1b2430', ink: '#fff', accent: '#dfe6ee', word: product.brand.toUpperCase() };
  const src = cutoutOf(product.image) || product.image;
  if (index === 1) return <Image src={product.image} alt={mini ? '' : `${product.brand} ${product.name}, studio photograph`} fill sizes={mini ? '90px' : '(max-width:800px) 100vw, 58vw'} className="of-pdp-photo" />;
  if (index >= 2) {
    const pos = index === 2 ? '90% 68%' : '10% 52%';
    return <span className="of-pdp-detail" role="img" aria-label={mini ? '' : `${product.name}, ${VIEWS[index].label.toLowerCase()}`} style={{ backgroundImage: `url("${src}")`, backgroundPosition: pos }} />;
  }
  const nike = product.brand === 'Nike';
  return (
    <>
      <span className="of-pdp-word" aria-hidden="true" style={{ '--len': acc.word.length } as CSSProperties}>{acc.word}</span>
      {!mini && <>
        <span className="of-pdp-logo" aria-hidden="true">KICKS AND CO.</span>
        <span className="of-pdp-tag">A MOMENT OF YOUR STYLE.</span>
        <span className="of-pdp-line">{nike ? 'JUST DO IT' : 'FIND YOUR NEXT FORM'}</span>
      </>}
      <div className="of-pdp-shoe"><Cut image={product.image} alt={mini ? '' : `${product.brand} ${product.name} sneaker`} priority={!mini} sizes={mini ? '90px' : '(max-width:800px) 96vw, 54vw'} /></div>
    </>
  );
}

/** Product 6.1 — red/brand-colour advertising poster that doubles as the real image gallery with thumbnails. */
export function ProductPoster({ product }: { product: Product }) {
  const [view, setView] = useState(0);
  const acc = brandAccent[product.brand] || { bg: '#1b2430', ink: '#fff', accent: '#dfe6ee', word: product.brand.toUpperCase() };
  const style = { '--pdp-bg': acc.bg, '--pdp-bg-hi': shade(acc.bg, 0.16) } as CSSProperties;
  return (
    <div className="of-pdp" style={style}>
      <div className="of-pdp-stage" data-view={VIEWS[view].id}><View product={product} index={view} /></div>
      <div className="of-pdp-thumbs" role="group" aria-label="Product views">
        {VIEWS.map((v, i) => (
          <button type="button" key={v.id} className={i === view ? 'is-on' : ''} aria-pressed={i === view} aria-label={`Show ${v.label}`} onClick={() => setView(i)}>
            <span className="of-pdp-mini" data-view={v.id}><View product={product} index={i} mini /></span>
            <small>{v.label}</small>
          </button>
        ))}
      </div>
    </div>
  );
}

/** Product 6.4 — three-row editorial showcase (real related pairs). */
export function RelatedRows({ rows }: { rows: Product[] }) {
  if (!rows.length) return null;
  return (
    <section className="of-rows" aria-labelledby="of-rows-title">
      <header><span>KICKS AND CO.</span><h2 id="of-rows-title" className="of-rows-h">Keep the rotation moving</h2></header>
      {rows.slice(0, 3).map((p, i) => (
        <Link key={p.id} href={`/products/${p.slug}`} className="of-rows-row">
          <div className="of-rows-text">
            <b>{p.brand.toUpperCase()}</b>
            <span>{p.name.toUpperCase()}</span>
            <em>“{p.category}”</em>
            <small>{money(p.price)}</small>
          </div>
          <div className="of-rows-img"><Cut image={p.image} alt={`${p.brand} ${p.name}`} priority={i === 0} sizes="(max-width:800px) 60vw, 38vw" /></div>
        </Link>
      ))}
      <footer><span>FV3</span><span>Swipe for more</span><Link href="/shop">FOOTWEAR →</Link></footer>
    </section>
  );
}

/** Product 6.2 — diagonal row of colourful pairs, sharp in front and softening toward the back. */
export function DiagonalRow({ items }: { items: Product[] }) {
  const list = items.slice(0, 9);
  return (
    <section className="of-diag" aria-labelledby="of-diag-title">
      <div className="of-diag-copy"><span>EVERY COLOURWAY</span><h2 id="of-diag-title" className="of-diag-h">One silhouette family, nine moods.</h2><Link href="/shop">Browse all colours →</Link></div>
      <div className="of-diag-stage">
        {list.map((p, i) => {
          const t = i / Math.max(1, list.length - 1);
          const style = { '--i': i, '--x': `${4 + t * 64}%`, '--y': `${70 - t * 62}%`, '--s': 1 - t * 0.5, '--b': `${t * 3.2}px`, '--tint': tintOf(p.image) } as CSSProperties;
          return <Link key={p.id} href={`/products/${p.slug}`} className="of-diag-shoe" style={style} aria-label={`${p.brand} ${p.name}`}><Cut image={p.image} alt={`${p.brand} ${p.name}`} sizes="30vw" /></Link>;
        })}
      </div>
    </section>
  );
}

/** Product 6.3 — blue/white studio with stepped plinths and a floating shoe; copy lives in the clear right column. */
export function PlinthBand({ items, brand }: { items: Product[]; brand: string }) {
  const list = items.slice(0, 5);
  return (
    <section className="of-plinth" aria-labelledby="of-plinth-title">
      <div className="of-plinth-stage">
        {list.map((p, i) => <Link key={p.id} href={`/products/${p.slug}`} className={`of-pl of-pl${i + 1}`} aria-label={`${p.brand} ${p.name}`}><Cut image={p.image} alt={`${p.brand} ${p.name}`} sizes="26vw" /><i aria-hidden="true" /></Link>)}
      </div>
      <div className="of-plinth-copy">
        <span>{brand} Footwear</span>
        <h2 id="of-plinth-title" className="of-plinth-h">SHOP LATEST STYLES</h2>
        <small>New this season on Kicks and Co.</small>
        <Link href="/shop" className="of-plinth-cta">Shop Now</Link>
      </div>
    </section>
  );
}

export { brandSlug };
