'use client';

import { useMemo, useState, type CSSProperties } from 'react';
import { Search, ShoppingCart } from 'lucide-react';
import type { Product } from '@/lib/catalog';
import { ProductTile } from './category-shop';

const ORDER = ['Lifestyle', 'Running', 'Basketball', 'Classics', 'Outdoor', 'Skate'];
const SORTS = [['featured', 'Featured'], ['low', 'Price: low to high'], ['high', 'Price: high to low'], ['name', 'Name A–Z']];

const groupHead: CSSProperties = { display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12, margin: '46px 0 0', paddingBottom: 12, borderBottom: '1px solid rgba(16,20,24,.14)' };
const groupTitle: CSSProperties = { margin: 0, font: '700 clamp(24px,2.6vw,34px)/1.05 var(--of-sans)', letterSpacing: '-.02em', color: 'var(--of-ink)' };
const groupCount: CSSProperties = { color: 'var(--of-muted)', fontSize: 14, fontWeight: 600 };

/** Shop: the Category Shop glass section and its of-tile-card tiles, showing every pair on one long page grouped by category. */
export default function ShopIndex({ items: all, newOnly = false, title = 'Shop', id = 'shop-catalogue' }: { items: Product[]; newOnly?: boolean; title?: string; id?: string }) {
  const items = useMemo(() => (newOnly ? all.filter((p) => p.tag === 'NEW') : all), [all, newOnly]);
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('featured');

  const present = useMemo(() => [...new Set(items.map((p) => p.category as string))], [items]);
  const categories = useMemo(() => [...ORDER.filter((c) => present.includes(c)), ...present.filter((c) => !ORDER.includes(c))], [present]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const out = items.filter((p) => (category === 'All' || p.category === category) && (!needle || `${p.brand} ${p.name} ${p.category}`.toLowerCase().includes(needle)));
    if (sort === 'low') out.sort((a, b) => a.price - b.price);
    if (sort === 'high') out.sort((a, b) => b.price - a.price);
    if (sort === 'name') out.sort((a, b) => a.name.localeCompare(b.name));
    return out;
  }, [items, category, query, sort]);

  const groups = categories.map((name) => ({ name, products: filtered.filter((p) => p.category === name) })).filter((g) => g.products.length > 0);
  const count = (c: string) => (c === 'All' ? items.length : items.filter((p) => p.category === c).length);

  return (
    <section className="of-shop kc-shop" id={id} aria-labelledby="kc-shop-title">
      <div className="of-shop-glass">
        <header className="of-shop-head">
          <span className="of-shop-icon" aria-hidden="true"><ShoppingCart /></span>
          <h2 id="kc-shop-title" className="of-shop-title">{title}</h2>
          <p className="of-shop-count" aria-live="polite">{filtered.length} {filtered.length === 1 ? 'pair' : 'pairs'}{category !== 'All' ? ` in ${category}` : ''}{query.trim() ? ` matching “${query.trim()}”` : ''}</p>
          <div className="of-shop-tools">
            <div className="of-chips" role="group" aria-label="Filter by category">
              {['All', ...categories].map((c) => <button type="button" key={c} aria-pressed={category === c} className={category === c ? 'is-on' : ''} onClick={() => setCategory(c)}>{c} <small>{count(c)}</small></button>)}
            </div>
            <label className="of-shop-search"><Search aria-hidden="true" /><span className="of-sr">Search shoes or brands</span><input type="search" placeholder="Search shoes or brands" value={query} onChange={(e) => setQuery(e.target.value)} /></label>
            <label className="kc-sort"><span className="of-sr">Sort products</span><select value={sort} onChange={(e) => setSort(e.target.value)}>{SORTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></label>
          </div>
        </header>

        {groups.length ? groups.map((g) => (
          <div key={g.name}>
            {(category === 'All' || groups.length > 1) && <div style={groupHead}><h3 style={groupTitle}>{g.name}</h3><span style={groupCount}>{g.products.length} {g.products.length === 1 ? 'pair' : 'pairs'}</span></div>}
            <ul className="of-shop-grid">{g.products.map((p) => <ProductTile key={p.id} product={p} />)}</ul>
          </div>
        )) : <div className="of-empty"><b>No pairs match that search.</b><span>Try another category or a shorter search.</span><button type="button" onClick={() => { setQuery(''); setCategory('All'); }}>Clear filters</button></div>}
      </div>
    </section>
  );
}