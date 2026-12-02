'use client';

import Link from 'next/link';
import { useMemo, useState, type CSSProperties } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, Search, ShoppingCart } from 'lucide-react';
import type { Product } from '@/lib/catalog';
import { money } from '@/lib/catalog';
import { shade, tintOf } from '@/lib/campaign';
import { Cut, QuickAdd, WishButton, useMediaPageSize } from './ui';

const HERO_SHOE = '/assets/Products/HOKA/6.jpg';

export function ProductTile({ product }: { product: Product }) {
  const tint = tintOf(product.image);
  const style = {
    '--tile': tint,
    '--tile-hi': shade(tint, 0.62),
    '--tile-lo': shade(tint, -0.08),
    '--pill-bg': shade(tint, -0.66),
    '--pill-ink': '#ffffff',
  } as CSSProperties;
  return (
    <li className="of-tile-card" style={style}>
      <div className="of-tile">
        <Link href={`/products/${product.slug}`} className="of-tile-link" aria-label={`${product.brand} ${product.name}`}>
          <Cut image={product.image} alt={`${product.brand} ${product.name} sneaker`} />
        </Link>
        <WishButton product={product} />
      </div>
      <div className="of-tile-label">
        <Link href={`/products/${product.slug}`}>{product.name}</Link>
        <span>{product.brand} · {money(product.price)}</span>
      </div>
      <QuickAdd product={product} className="of-pill-contrast" />
    </li>
  );
}

export default function CategoryHeroShop({ items, categoryOptions, initialCategory, kicker, intro }: { items: Product[]; categoryOptions: string[]; initialCategory?: string; kicker: string; intro: string }) {
  const [category, setCategory] = useState(initialCategory || 'All');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const pageSize = useMediaPageSize(10, 6, 4);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return items.filter((p) => (category === 'All' || p.category === category) && `${p.brand} ${p.name} ${p.category}`.toLowerCase().includes(needle));
  }, [items, category, query]);

  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = Math.min(page, pages - 1);
  const visible = filtered.slice(current * pageSize, current * pageSize + pageSize);

  function choose(next: string) { setCategory(next); setPage(0); }

  return (
    <>
      <section className="of-cat-hero" aria-labelledby="of-cat-title">
        <div className="of-cat-hero-bg" aria-hidden="true" />
        <div className="of-cat-shoe">
          <span className="of-cat-trail" aria-hidden="true"><Cut image={HERO_SHOE} /></span>
          <Cut image={HERO_SHOE} alt="Close-up of a grey knit running sneaker on asphalt" priority sizes="(max-width:700px) 90vw, 55vw" />
          <span className="of-cat-ground" aria-hidden="true" />
        </div>
        <div className="of-cat-glass">
          <p className="of-cat-kicker">{kicker}</p>
          <h1 id="of-cat-title" className="of-cat-title">Find the perfect Shoe with us!</h1>
          <p className="of-cat-intro">{intro}</p>
          <a className="of-pill-lime" href="#shop">Shop now <ChevronDown aria-hidden="true" /></a>
        </div>
        <a className="of-cat-chevron" href="#shop" aria-label="Scroll down to the shop"><ChevronDown aria-hidden="true" /></a>
      </section>

      <section className="of-shop" id="shop" aria-labelledby="of-shop-title">
        <div className="of-shop-glass">
          <header className="of-shop-head">
            <span className="of-shop-icon" aria-hidden="true"><ShoppingCart /></span>
            <h2 id="of-shop-title" className="of-shop-title">Shop</h2>
            <p className="of-shop-count" aria-live="polite">{filtered.length} {filtered.length === 1 ? 'pair' : 'pairs'}{category !== 'All' ? ` in ${category}` : ''}</p>
            <div className="of-shop-tools">
              <div className="of-chips" role="group" aria-label="Filter by category">
                {['All', ...categoryOptions].map((name) => (
                  <button type="button" key={name} aria-pressed={category === name} className={category === name ? 'is-on' : ''} onClick={() => choose(name)}>{name}</button>
                ))}
              </div>
              <label className="of-shop-search">
                <Search aria-hidden="true" />
                <span className="of-sr">Search shoes</span>
                <input type="search" placeholder="Search shoes or brands" value={query} onChange={(event) => { setQuery(event.target.value); setPage(0); }} />
              </label>
            </div>
          </header>

          {visible.length > 0 ? (
            <ul className="of-shop-grid">{visible.map((product) => <ProductTile key={product.id} product={product} />)}</ul>
          ) : (
            <div className="of-empty"><b>No pairs match that search.</b><span>Try another category or a shorter search.</span><button type="button" onClick={() => { setQuery(''); choose('All'); }}>Clear filters</button></div>
          )}

          {pages > 1 && (
            <div className="of-dots" role="group" aria-label="Shop pages">
              <button type="button" className="of-dot-arrow" onClick={() => setPage(Math.max(0, current - 1))} disabled={current === 0} aria-label="Previous page"><ChevronLeft aria-hidden="true" /></button>
              <div className="of-dot-row">
                {Array.from({ length: Math.min(pages, 9) }, (_, i) => {
                  const index = pages <= 9 ? i : Math.round((i * (pages - 1)) / 8);
                  return <button type="button" key={index} className={index === current ? 'is-on' : ''} aria-label={`Page ${index + 1} of ${pages}`} aria-current={index === current ? 'page' : undefined} onClick={() => setPage(index)} />;
                })}
              </div>
              <button type="button" className="of-dot-arrow" onClick={() => setPage(Math.min(pages - 1, current + 1))} disabled={current === pages - 1} aria-label="Next page"><ChevronRight aria-hidden="true" /></button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
