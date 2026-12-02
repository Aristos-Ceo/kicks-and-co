'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Heart, Home, Package, CreditCard, Star, Settings, LogOut } from 'lucide-react';
import { money, products, type Product } from '@/lib/catalog';
import { addCartItem } from '@/lib/client-store';
import { Cut } from './campaign/ui';

type DemoOrder = { id: string; date: string; status: 'Delivered' | 'Shipped' | 'Processing'; lines: { slug: string; size: string; qty: number }[] };
const SEED: DemoOrder[] = [
  { id: 'OF-24101', date: '12 Nov 2026', status: 'Delivered', lines: [{ slug: 'nike-air-max-90', size: 'EU 42', qty: 1 }] },
  { id: 'OF-24087', date: '29 Oct 2026', status: 'Delivered', lines: [{ slug: 'adidas-samba-og', size: 'EU 41', qty: 1 }, { slug: 'hoka-clifton-10', size: 'EU 42', qty: 1 }] },
  { id: 'OF-24120', date: '22 Nov 2026', status: 'Shipped', lines: [{ slug: 'jordan-air-jordan-4-retro', size: 'EU 43', qty: 1 }] },
];
const TABS = [['home', 'Home', Home], ['orders', 'Orders', Package], ['wishlist', 'Wishlist', Heart], ['payments', 'Payment methods', CreditCard], ['reviews', 'Your reviews', Star], ['settings', 'Account settings', Settings]] as const;
const STEPS = ['Order placed', 'Packed', 'Shipped', 'Delivered'];

/** Portfolio demo customer area. No authentication: a browser-local demo profile and demo orders. */
export default function AccountDemo() {
  const [tab, setTab] = useState<string>('orders');
  const [user, setUser] = useState({ name: 'Demo Customer', email: 'demo@kicksandco.example' });
  const [orders, setOrders] = useState<DemoOrder[]>(SEED);
  const [track, setTrack] = useState<string | null>(null);
  const [note, setNote] = useState('');
  const [wish, setWish] = useState<Product[]>([]);

  useEffect(() => {
    try { const u = JSON.parse(localStorage.getItem('outform-demo-user') || 'null'); if (u?.name) setUser(u); } catch { /* keep default */ }
    try {
      const last = JSON.parse(localStorage.getItem('outform-last-demo-order') || 'null');
      const lines = Array.isArray(last?.lines) ? last.lines.filter((l: { product?: Product }) => l?.product?.slug).map((l: { product: Product; size: string; qty: number }) => ({ slug: l.product.slug, size: l.size, qty: l.qty })) : [];
      if (lines.length) setOrders((o) => [{ id: String(last.number || 'OF-DEMO'), date: 'Today', status: 'Processing', lines }, ...o]);
    } catch { /* ignore */ }
    try { setWish(JSON.parse(localStorage.getItem('outform-wishlist') || '[]')); } catch { setWish([]); }
  }, []);

  const find = (slug: string) => products.find((p) => p.slug === slug);
  const total = (o: DemoOrder) => o.lines.reduce((s, l) => s + (find(l.slug)?.price || 0) * l.qty, 0);
  const buyAgain = (o: DemoOrder) => { let ok = 0; o.lines.forEach((l) => { const p = find(l.slug); if (p && addCartItem(p, l.size).ok) ok += 1; }); setNote(ok ? `${ok} item${ok > 1 ? 's' : ''} added to your cart.` : 'Those sizes are not available right now.'); };
  const signOut = () => { try { localStorage.removeItem('outform-demo-user'); } catch { /* ignore */ } window.location.assign('/account/login'); };
  const initials = user.name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();

  return (
    <section className="of-acct">
      <aside className="side" aria-label="Account navigation">
        <b className="logo">KICKS AND CO.</b>
        <nav>{TABS.map(([id, label, Icon]) => <button type="button" key={id} className={tab === id ? 'on' : ''} aria-current={tab === id ? 'page' : undefined} onClick={() => { setTab(id); setNote(''); }}><Icon aria-hidden="true" />{label}{id === 'orders' && <i aria-hidden="true" />}</button>)}</nav>
        <button type="button" className="out" onClick={signOut}><LogOut aria-hidden="true" /> Sign out</button>
      </aside>
      <div className="main">
        <header><div><small>CUSTOMER AREA · PORTFOLIO DEMO</small><h1 className="of-acct-h">{tab === 'orders' ? 'Your orders' : TABS.find((t) => t[0] === tab)?.[1]}</h1></div><div className="who"><span><b>Hi, {user.name.split(' ')[0]}</b><small>{user.email}</small></span><i aria-hidden="true">{initials}</i></div></header>
        {note && <p className="note" role="status">{note}</p>}
        {tab === 'home' && <div className="cards3"><article><small>Orders</small><b>{orders.length}</b></article><article><small>Saved pairs</small><b>{wish.length}</b></article><article><small>Spent (demo)</small><b>{money(orders.reduce((s, o) => s + total(o), 0))}</b></article></div>}
        {tab === 'orders' && <ul className="orders">{orders.map((o) => (
          <li key={o.id}>
            <div className="oh"><b>{o.id}</b><span>{o.date}</span><em className={`st ${o.status.toLowerCase()}`}>{o.status}</em><strong>{money(total(o))}</strong></div>
            {o.lines.map((l, i) => { const p = find(l.slug); if (!p) return null; return (
              <div key={i} className="line"><Link href={`/products/${p.slug}`} className="th"><Cut image={p.image} alt={`${p.brand} ${p.name}`} sizes="110px" /></Link><div><Link href={`/products/${p.slug}`}><b>{p.name}</b></Link><small>{p.brand} · {p.category}</small><span className="chip">{l.size} · Qty {l.qty}</span></div><strong>{money(p.price * l.qty)}</strong></div>); })}
            <div className="act"><button type="button" className="ghost" onClick={() => setTrack(track === o.id ? null : o.id)} aria-expanded={track === o.id}>Track</button><button type="button" className="solid" onClick={() => buyAgain(o)}>Buy again</button></div>
            {track === o.id && <ol className="trk">{STEPS.map((s, i) => <li key={s} className={i <= (o.status === 'Delivered' ? 3 : o.status === 'Shipped' ? 2 : 0) ? 'done' : ''}>{s}</li>)}</ol>}
          </li>))}</ul>}
        {tab === 'wishlist' && (wish.length ? <ul className="mini">{wish.map((p) => <li key={p.id}><Link href={`/products/${p.slug}`}><Cut image={p.image} alt="" sizes="100px" /><b>{p.name}</b><small>{money(p.price)}</small></Link></li>)}</ul> : <p className="empty">Nothing saved yet. <Link href="/shop">Browse the shop</Link></p>)}
        {tab === 'payments' && <p className="empty">This portfolio demo has no payment provider connected, so there are no saved payment methods. Checkout never takes payment.</p>}
        {tab === 'reviews' && <p className="empty">You have not written any reviews yet.</p>}
        {tab === 'settings' && <form className="set" onSubmit={(e) => { e.preventDefault(); try { localStorage.setItem('outform-demo-user', JSON.stringify(user)); } catch { /* ignore */ } setNote('Profile saved in this browser.'); }}>
          <label>Display name<input value={user.name} onChange={(e) => setUser({ ...user, name: e.target.value })} required minLength={2} /></label>
          <label>Email<input type="email" value={user.email} onChange={(e) => setUser({ ...user, email: e.target.value })} required /></label>
          <button type="submit" className="solid">Save profile</button></form>}
      </div>
    </section>
  );
}
