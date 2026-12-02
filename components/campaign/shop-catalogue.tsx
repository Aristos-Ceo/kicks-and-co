'use client';

import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Search, ShoppingCart } from 'lucide-react';
import type { Product } from '@/lib/catalog';
import { ProductTile } from './category-shop';
import { useMediaPageSize } from './ui';

const CATEGORIES = ['All', 'Lifestyle', 'Running', 'Basketball', 'Classics', 'Outdoor', 'Skate'];
const SORTS = [['featured', 'Featured'], ['low', 'Price: low to high'], ['high', 'Price: high to low'], ['name', 'Name A–Z']];

/** Shop page catalogue: the Category Shop glass design (same chips, search, tiles and pagination), adapted to the full catalogue. */
export default function ShopCatalogue({ items }: { items: Product[] }) {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('featured');
  const [page, setPage] = useState(0);
  const pageSize = useMediaPageSize(12, 9, 8);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const out = items.filter((p) => (category === 'All' || p.category === category) && (!needle || `${p.brand} ${p.name} ${p.brand} ${p.name}`.toLowerCase().includes(needle)));
    if (sort === 'low') out.sort((a, b) => a.price - b.price);
    if (sort === 'high') out.sort((a, b) => b.price - a.price);
    if (sort === 'name') out.sort((a, b) => a.name.localeCompare(b.name));
    return out;
  }, [items, category, query, sort]);

  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const cur = Math.min(page, pages - 1);
  const visible = filtered.slice(cur * pageSize, cur * pageSize + pageSize);
  const count = (c: string) => (c === 'All' ? items.length : items.filter((p) => p.category === c).length);

  return (
    <section className="of-shop kc-shop" id="shop-catalogue" aria-labelledby="kc-shop-title">
      <div className="of-shop-glass">
        <header className="of-shop-head">
          <span className="of-shop-icon" aria-hidden="true"><ShoppingCart /></span>
          <h2 id="kc-shop-title" className="of-shop-title">Shop</h2>
          <p className="of-shop-count" aria-live="polite">{filtered.length} {filtered.length === 1 ? 'pair' : 'pairs'}{category !== 'All' ? ` in ${category}` : ''}{query.trim() ? ` matching “${query.trim()}”` : ''}</p>
          <div className="of-shop-tools">
            <div className="of-chips" role="group" aria-label="Filter by category">
              {CATEGORIES.map((c) => <button type="button" key={c} aria-pressed={category === c} className={category === c ? 'is-on' : ''} onClick={() => { setCategory(c); setPage(0); }}>{c} <small>{count(c)}</small></button>)}
            </div>
            <label className="of-shop-search"><Search aria-hidden="true" /><span className="of-sr">Search shoes or brands</span><input type="search" placeholder="Search shoes or brands" value={query} onChange={(e) => { setQuery(e.target.value); setPage(0); }} /></label>
            <label className="kc-sort"><span className="of-sr">Sort products</span><select value={sort} onChange={(e) => { setSort(e.target.value); setPage(0); }}>{SORTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></label>
          </div>
        </header>
        {visible.length ? <ul className="of-shop-grid is-four">{visible.map((p) => <ProductTile key={p.id} product={p} />)}</ul> : <div className="of-empty"><b>No pairs match that search.</b><span>Try another category or a shorter search.</span><button type="button" onClick={() => { setQuery(''); setCategory('All'); }}>Clear filters</button></div>}
        {pages > 1 && (
          <div className="of-dots" role="group" aria-label="Shop pages">
            <button type="button" className="of-dot-arrow" onClick={() => setPage(Math.max(0, cur - 1))} disabled={cur === 0} aria-label="Previous page"><ChevronLeft aria-hidden="true" /></button>
            <div className="of-dot-row">{Array.from({ length: Math.min(pages, 9) }, (_, i) => { const idx = pages <= 9 ? i : Math.round((i * (pages - 1)) / 8); return <button type="button" key={idx} className={idx === cur ? 'is-on' : ''} aria-label={`Page ${idx + 1} of ${pages}`} aria-current={idx === cur ? 'page' : undefined} onClick={() => setPage(idx)} />; })}</div>
            <button type="button" className="of-dot-arrow" onClick={() => setPage(Math.min(pages - 1, cur + 1))} disabled={cur === pages - 1} aria-label="Next page"><ChevronRight aria-hidden="true" /></button>
          </div>
        )}
      </div>
    </section>
  );
}
