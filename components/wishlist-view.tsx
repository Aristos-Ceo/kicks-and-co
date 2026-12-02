'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Check, Heart, ShoppingCart } from 'lucide-react';
import { money, type Product } from '@/lib/catalog';
import { addCartItem } from '@/lib/client-store';
import { shade, tintOf } from '@/lib/campaign';
import { syncWishlistItemAction } from '@/app/actions/wishlist';
import { Cut } from './campaign/ui';

export default function WishlistView({ initialItems = [] }: { initialItems?: Product[] }) {
  const [items, setItems] = useState<Product[]>(initialItems);
  const [moved, setMoved] = useState<Product[]>([]);
  const [picking, setPicking] = useState<string | null>(null);
  const [filter, setFilter] = useState('All');
  const [error, setError] = useState('');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const read = () => { try { setItems(JSON.parse(localStorage.getItem('outform-wishlist') || '[]') as Product[]); } catch { setItems([]); } };
    try {
      const guest = JSON.parse(localStorage.getItem('outform-wishlist') || '[]') as Product[];
      const combined = [...initialItems, ...guest];
      const unique = combined.filter((p, i) => combined.findIndex((x) => x.id === p.id) === i);
      localStorage.setItem('outform-wishlist', JSON.stringify(unique));
      setItems(unique);
      window.dispatchEvent(new Event('outform:store-updated'));
    } catch { setItems(initialItems); }
    setReady(true);
    window.addEventListener('storage', read);
    window.addEventListener('outform:store-updated', read);
    return () => { window.removeEventListener('storage', read); window.removeEventListener('outform:store-updated', read); };
  }, [initialItems]);

  const persist = (next: Product[]) => { setItems(next); try { localStorage.setItem('outform-wishlist', JSON.stringify(next)); } catch { /* ignore */ } window.dispatchEvent(new Event('outform:store-updated')); };
  const remove = (p: Product) => { persist(items.filter((x) => x.id !== p.id)); void syncWishlistItemAction(p.id, false).catch(() => undefined); };
  function moveToCart(p: Product, size: string) {
    const result = addCartItem(p, size);
    if (!result.ok) { setError(result.message); return; }
    setError(''); setPicking(null); setMoved((m) => (m.some((x) => x.id === p.id) ? m : [...m, p]));
    void syncWishlistItemAction(p.id, false).catch(() => undefined);
    try { localStorage.setItem('outform-wishlist', JSON.stringify(items.filter((x) => x.id !== p.id))); } catch { /* ignore */ }
  }
  const shown = useMemo(() => [...items, ...moved.filter((m) => !items.some((x) => x.id === m.id))], [items, moved]);
  const categories = useMemo(() => ['All', ...Array.from(new Set(shown.map((p) => p.category)))], [shown]);
  const visible = shown.filter((p) => filter === 'All' || p.category === filter);
  const active = categories.includes(filter) ? filter : 'All';

  if (!ready) return <p className="of-wl-note" aria-busy="true">Loading your saved pairs…</p>;
  if (!shown.length) return <div className="of-wl-empty"><Heart aria-hidden="true" /><b>Nothing saved just yet.</b><span>Tap the heart on any pair to keep it here.</span><Link className="of-wl-cta" href="/shop">Explore the rotation ↗</Link></div>;

  return (
    <div className="of-wl">
      <div className="of-wl-filters" role="group" aria-label="Filter saved pairs">
        {categories.map((c) => <button type="button" key={c} className={c === active ? 'is-on' : ''} aria-pressed={c === active} onClick={() => setFilter(c)}>{c}{c === 'All' ? ` (${shown.length})` : ''}</button>)}
      </div>
      {error && <p className="of-wl-error" role="alert">{error}</p>}
      <ul className="of-wl-grid">
        {visible.map((p) => {
          const tint = tintOf(p.image); const done = moved.some((m) => m.id === p.id);
          return (
            <li key={p.id} className="of-wl-card">
              <Link href={`/products/${p.slug}`} className="of-wl-img" style={{ background: `linear-gradient(150deg, ${shade(tint, 0.6)}, ${tint})` }}><Cut image={p.image} alt={`${p.brand} ${p.name}`} sizes="(max-width:700px) 44vw, 22vw" /></Link>
              <button type="button" className="of-wl-heart" onClick={() => remove(p)} aria-label={`Remove ${p.name} from wishlist`}><Heart aria-hidden="true" fill="currentColor" /></button>
              <div className="of-wl-info"><small>{p.brand} · {p.category}</small><Link href={`/products/${p.slug}`}>{p.name}</Link><b>{money(p.price)}</b></div>
              {done ? <span className="of-wl-moved"><Check aria-hidden="true" /> Moved to cart</span> : picking === p.id ? (
                <div className="of-wl-sizes" role="group" aria-label={`Choose a size for ${p.name}`}>{p.sizes.map((s) => { const out = Boolean(p.stock && (p.stock[s] ?? 0) <= 0); return <button type="button" key={s} disabled={out} onClick={() => moveToCart(p, s)}>{s.replace('EU ', '')}</button>; })}</div>
              ) : <button type="button" className="of-wl-move" onClick={() => setPicking(p.id)}><ShoppingCart aria-hidden="true" /> Move to cart</button>}
            </li>
          );
        })}
      </ul>
      {visible.length === 0 && <p className="of-wl-note">No saved pairs in this category.</p>}
    </div>
  );
}
