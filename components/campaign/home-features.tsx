'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ChevronLeft, ChevronRight, ShoppingCart } from 'lucide-react';
import { money, type Product } from '@/lib/catalog';
import { addCartItem } from '@/lib/client-store';
import { pickBySlug } from '@/lib/campaign';
import { Cut } from './ui';

/** Homepage 5.5: editorial product UI card (real products, working carousel, size grid and Add to cart). */
export function HomeProductUI({ items }: { items: Product[] }) {
  const router = useRouter();
  const list = pickBySlug(items, ['nike-v2k-run', 'nike-p-6000', 'nike-zoom-vomero-5']);
  const [i, setI] = useState(0); const [size, setSize] = useState(''); const [msg, setMsg] = useState('');
  const p = list[i]; if (!p) return null;
  const others = list.filter((_, k) => k !== i);
  const go = (d: number) => { setI((i + d + list.length) % list.length); setSize(''); setMsg(''); };
  const add = () => { if (!size) { setMsg('Choose a size first.'); return; } const r = addCartItem(p, size); if (!r.ok) { setMsg(r.message); return; } router.push('/cart'); };
  return (
    <section className="of-pui" aria-labelledby="of-pui-t">
      <aside className="of-pui-side" aria-label="People also view"><b>PEOPLE ALSO VIEW</b>{others.map((o) => <Link key={o.id} href={`/products/${o.slug}`}><Cut image={o.image} alt={`${o.brand} ${o.name}`} sizes="140px" /><span>{o.name}</span></Link>)}</aside>
      <div className="of-pui-main"><span className="dots" aria-hidden="true" />
        <h2 id="of-pui-t" className="of-pui-title">{p.brand} {p.name}</h2><small>{p.category.toUpperCase()} / {p.tag || 'THE ROTATION'}</small>
        <button type="button" className="arr l" onClick={() => go(-1)} aria-label="Previous product"><ChevronLeft aria-hidden="true" /></button>
        <div className="sh" key={p.id}><Cut image={p.image} alt={`${p.brand} ${p.name}`} priority sizes="(max-width:900px) 80vw, 36vw" /></div>
        <button type="button" className="arr r" onClick={() => go(1)} aria-label="Next product"><ChevronRight aria-hidden="true" /></button>
        <div className="thumbs">{list.map((t, k) => <button type="button" key={t.id} aria-pressed={k === i} className={k === i ? 'on' : ''} onClick={() => { setI(k); setSize(''); }} aria-label={t.name}><Cut image={t.image} alt="" sizes="72px" /></button>)}</div>
      </div>
      <div className="of-pui-buy"><b>{money(p.price)}</b>
        <div className="sz" role="group" aria-label="Size">{p.sizes.map((s) => { const out = Boolean(p.stock && (p.stock[s] ?? 0) <= 0); return <button type="button" key={s} disabled={out} className={size === s ? 'on' : ''} aria-pressed={size === s} onClick={() => { setSize(s); setMsg(''); }}>{s.replace('EU ', '')}</button>; })}</div>
        {msg && <p role="alert">{msg}</p>}
        <button type="button" className="add" onClick={add}><ShoppingCart aria-hidden="true" /> ADD TO CART</button></div>
    </section>
  );
}
