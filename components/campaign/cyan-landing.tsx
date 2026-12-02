'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMemo, useState, type CSSProperties } from 'react';
import { ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import type { Product } from '@/lib/catalog';
import { money } from '@/lib/catalog';
import { tintOf } from '@/lib/campaign';
import { addCartItem } from '@/lib/client-store';
import { Cut, QuickAdd, WishButton } from './ui';

const STAGES = [
  { name: 'Cyan', bg: ['#17d0e0', '#0a9db3'], dot: '#17d0e0' },
  { name: 'Teal', bg: ['#14b8a6', '#0b7f8c'], dot: '#14b8a6' },
  { name: 'Orange', bg: ['#ff9a3d', '#e8590c'], dot: '#ff8a1f' },
  { name: 'Purple', bg: ['#a78bfa', '#6d3fd6'], dot: '#8b5cf6' },
  { name: 'Green', bg: ['#4ade80', '#15934a'], dot: '#22c55e' },
];
const RIBBONS = ['#f97316', '#8b5cf6', '#14b8a6'];
const HUES: { name: string; dot: string; test: (h: number, s: number) => boolean }[] = [
  { name: 'Red', dot: '#e5383b', test: (h) => h < 15 || h >= 340 },
  { name: 'Orange', dot: '#f97316', test: (h) => h >= 15 && h < 45 },
  { name: 'Yellow', dot: '#eab308', test: (h) => h >= 45 && h < 70 },
  { name: 'Green', dot: '#22c55e', test: (h) => h >= 70 && h < 170 },
  { name: 'Blue', dot: '#2563eb', test: (h) => h >= 170 && h < 255 },
  { name: 'Purple', dot: '#8b5cf6', test: (h) => h >= 255 && h < 300 },
  { name: 'Pink', dot: '#ec4899', test: (h) => h >= 300 && h < 340 },
];

function hueOf(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const r = ((n >> 16) & 255) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  if (d === 0) return 0;
  const h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return (h * 60 + 360) % 360;
}
function hueName(image: string) {
  const h = hueOf(tintOf(image));
  return HUES.find((x) => x.test(h, 1))?.name || 'Blue';
}

/** Category 3.3 — bright cyan retail landing translated into Kicks and Co. (English, ₦, real catalogue). */
export default function CyanLanding({ items, featured, cards, brandOptions }: { items: Product[]; featured: Product; cards: Product[]; brandOptions: string[] }) {
  const router = useRouter();
  const [stage, setStage] = useState(0);
  const [size, setSize] = useState('EU 42');
  const [note, setNote] = useState('');
  const lo = Math.min(...items.map((p) => p.price)), hi = Math.max(...items.map((p) => p.price));
  const [minP, setMinP] = useState(lo);
  const [maxP, setMaxP] = useState(hi);
  const [sizeF, setSizeF] = useState(0);
  const [hue, setHue] = useState('');
  const [brand, setBrand] = useState('All');
  const [sort, setSort] = useState('featured');
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState('');

  const filtered = useMemo(() => {
    const out = items.filter((p) =>
      p.price >= minP && p.price <= maxP &&
      (brand === 'All' || p.brand === brand) &&
      (!hue || hueName(p.image) === hue) &&
      (!sizeF || p.sizes.includes(`EU ${sizeF}`)) &&
      (!sizeF || !p.stock || (p.stock[`EU ${sizeF}`] ?? 0) > 0));
    if (sort === 'low') out.sort((a, b) => a.price - b.price);
    if (sort === 'high') out.sort((a, b) => b.price - a.price);
    return out;
  }, [items, minP, maxP, brand, hue, sizeF, sort]);

  const pageSize = 12;
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const cur = Math.min(page, pages - 1);
  const visible = filtered.slice(cur * pageSize, cur * pageSize + pageSize);
  const activeId = selected && visible.some((p) => p.id === selected) ? selected : visible[0]?.id;

  function buyNow() {
    const result = addCartItem(featured, size);
    if (result.ok) router.push('/cart');
    else setNote(result.message);
  }
  function reset() { setMinP(lo); setMaxP(hi); setSizeF(0); setHue(''); setBrand('All'); setSort('featured'); setPage(0); }
  const touch = (fn: () => void) => { fn(); setPage(0); };
  const st = STAGES[stage];

  return (
    <section className="of-cyan" aria-labelledby="of-cyan-title">
      <div className="of-cyan-hero" style={{ background: `linear-gradient(135deg, ${st.bg[0]}, ${st.bg[1]})` } as CSSProperties}>
        <span className="of-cyan-water" aria-hidden="true">{featured.brand.toUpperCase()}</span>
        <div className="of-cyan-shoe"><Cut image={featured.image} alt={`${featured.brand} ${featured.name}`} priority sizes="(max-width:900px) 90vw, 46vw" /></div>
        <div className="of-cyan-copy">
          <p className="of-cyan-kicker">Featured pair · {featured.brand}</p>
          <h2 id="of-cyan-title" className="of-cyan-title">{featured.name}</h2>
          <p className="of-cyan-price">{money(featured.price)}</p>
          <p className="of-cyan-desc">{featured.description.split('\n\n')[0]}</p>
          <div className="of-cyan-sizes" role="group" aria-label="Choose a size">
            {['EU 40', 'EU 41', 'EU 42', 'EU 43'].map((s) => <button type="button" key={s} aria-pressed={size === s} className={size === s ? 'is-on' : ''} onClick={() => { setSize(s); setNote(''); }}>{s.replace('EU ', '')}</button>)}
          </div>
          <div className="of-cyan-swatches" role="group" aria-label="Backdrop colour">
            {STAGES.map((s, i) => <button type="button" key={s.name} aria-label={`${s.name} backdrop`} aria-pressed={stage === i} className={stage === i ? 'is-on' : ''} style={{ background: s.dot }} onClick={() => setStage(i)} />)}
          </div>
          <button type="button" className="of-cyan-buy" onClick={buyNow}>Buy now</button>
          {note && <p className="of-cyan-note" role="alert">{note}</p>}
        </div>
      </div>

      <ul className="of-cyan-cards">
        {cards.map((p, i) => (
          <li key={p.id} style={{ '--ribbon': RIBBONS[i % 3] } as CSSProperties}>
            <span className="of-ribbon">{money(p.price)}</span>
            <Link href={`/products/${p.slug}`} className="of-cyan-card-img"><Cut image={p.image} alt={`${p.brand} ${p.name}`} sizes="(max-width:700px) 80vw, 28vw" /></Link>
            <div><b>{p.name}</b><small>{p.brand}</small></div>
            <QuickAdd product={p} label="Buy" withIcon={false} className="of-blue-btn" />
          </li>
        ))}
      </ul>

      <div className="of-filter" role="group" aria-label="Filter the edit">
        <label><span>Size · {sizeF ? `EU ${sizeF}` : 'Any'}</span><input type="range" min={38} max={45} step={1} value={sizeF || 38} onChange={(e) => { const v = Number(e.target.value); touch(() => setSizeF(v < 39 ? 0 : v)); }} aria-valuetext={sizeF ? `EU ${sizeF}` : 'Any size'} /></label>
        <div className="of-range"><span>Price · {money(minP)} – {money(maxP)}</span>
          <div><input type="range" aria-label="Minimum price" min={lo} max={hi} step={5000} value={minP} onChange={(e) => touch(() => setMinP(Math.min(Number(e.target.value), maxP)))} /><input type="range" aria-label="Maximum price" min={lo} max={hi} step={5000} value={maxP} onChange={(e) => touch(() => setMaxP(Math.max(Number(e.target.value), minP)))} /></div>
        </div>
        <div className="of-hues" role="group" aria-label="Colour"><span>Colour</span>
          <div>{HUES.map((h) => <button type="button" key={h.name} aria-label={h.name} aria-pressed={hue === h.name} className={hue === h.name ? 'is-on' : ''} style={{ background: h.dot }} onClick={() => touch(() => setHue(hue === h.name ? '' : h.name))} />)}</div>
        </div>
        <label><span>Label</span><select value={brand} onChange={(e) => touch(() => setBrand(e.target.value))}><option>All</option>{brandOptions.map((b) => <option key={b}>{b}</option>)}</select></label>
        <label><span>Sort</span><select value={sort} onChange={(e) => touch(() => setSort(e.target.value))}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label>
        <button type="button" className="of-filter-reset" onClick={reset}>Reset</button>
      </div>
      <p className="of-filter-count" aria-live="polite">{filtered.length} {filtered.length === 1 ? 'pair' : 'pairs'}</p>

      {visible.length ? (
        <ul className="of-cyan-grid">
          {visible.map((p) => {
            const on = p.id === activeId;
            return (
              <li key={p.id} className={on ? 'is-selected' : ''}>
                <button type="button" className="of-cyan-pick" aria-pressed={on} aria-label={`Select ${p.name}`} onClick={() => setSelected(p.id)} />
                <Cut image={p.image} alt={`${p.brand} ${p.name}`} sizes="(max-width:700px) 44vw, 20vw" />
                <b>{p.name}</b><small>{p.brand} · {money(p.price)}</small>
                <span className="of-cyan-icons"><WishButton product={p} className="of-wish-inline" /><Link href={`/products/${p.slug}`} aria-label={`View ${p.name}`}><Eye aria-hidden="true" /></Link></span>
                {on && <span className="of-cyan-float"><QuickAdd product={p} label="Buy" withIcon={false} className="of-white-btn" /></span>}
              </li>
            );
          })}
        </ul>
      ) : <div className="of-empty"><b>No pairs match these filters.</b><button type="button" onClick={reset}>Reset filters</button></div>}

      {pages > 1 && (
        <nav className="of-pager" aria-label="Pagination">
          <button type="button" onClick={() => setPage(Math.max(0, cur - 1))} disabled={cur === 0} aria-label="Previous page"><ChevronLeft aria-hidden="true" /></button>
          {Array.from({ length: pages }, (_, i) => <button type="button" key={i} className={i === cur ? 'is-on' : ''} aria-current={i === cur ? 'page' : undefined} onClick={() => setPage(i)}>{i + 1}</button>)}
          <button type="button" onClick={() => setPage(Math.min(pages - 1, cur + 1))} disabled={cur === pages - 1} aria-label="Next page"><ChevronRight aria-hidden="true" /></button>
        </nav>
      )}
    </section>
  );
}
