'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState, type FormEvent } from 'react';
import { Download, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { fmtDate, ngn, orderTotal, slugify, stockState, totalStock, type Promo, type Taxon } from '@/lib/admin-demo';
import { useDemo } from './store';
import { Confirm, Empty, Field, Modal, Pill } from './ui';

/* ------------------------------------------------------------------ customers */
export function CustomersView() {
  const { state } = useDemo();
  const [q, setQ] = useState(''); const [status, setStatus] = useState(''); const [open, setOpen] = useState<string | null>(null);
  const rows = state.customers.filter((c) => (!status || c.status === status) && (!q.trim() || `${c.name} ${c.email} ${c.city}`.toLowerCase().includes(q.trim().toLowerCase())));
  const customer = state.customers.find((c) => c.id === open);
  const orders = customer ? state.orders.filter((o) => o.customerId === customer.id) : [];
  return (
    <>
      <header className="ad-head"><div><h1>Customers</h1><p>{rows.length} of {state.customers.length} customers</p></div></header>
      <div className="ad-filters"><label className="ad-search"><Search aria-hidden="true" /><span className="of-sr">Search customers</span><input type="search" placeholder="Search name, email or city" value={q} onChange={(e) => setQ(e.target.value)} /></label>
        <select aria-label="Customer status" value={status} onChange={(e) => setStatus(e.target.value)}><option value="">Any status</option><option>active</option><option>new</option><option>inactive</option></select></div>
      {rows.length ? <div className="ad-table-wrap"><table className="ad-table ad-stack"><thead><tr><th>Customer</th><th>City</th><th>Orders</th><th>Spent</th><th>Status</th><th>Joined</th></tr></thead><tbody>
        {rows.map((c) => { const os = state.orders.filter((o) => o.customerId === c.id && o.status !== 'cancelled'); return <tr key={c.id}><td data-label="Customer"><button type="button" className="ad-linkbtn" onClick={() => setOpen(c.id)}><b>{c.name}</b><small>{c.email}</small></button></td><td data-label="City">{c.city}</td><td data-label="Orders">{os.length}</td><td data-label="Spent">{ngn(os.reduce((s, o) => s + orderTotal(o, state.products), 0))}</td><td data-label="Status"><Pill value={c.status} /></td><td data-label="Joined">{fmtDate(c.joined)}</td></tr>; })}</tbody></table></div> : <Empty title="No customers match" text="Try a different search." />}
      {customer && <Modal title={customer.name} onClose={() => setOpen(null)}><dl className="ad-dl"><dt>Email</dt><dd>{customer.email}</dd><dt>Phone</dt><dd>{customer.phone}</dd><dt>City</dt><dd>{customer.city}</dd><dt>Status</dt><dd><Pill value={customer.status} /></dd></dl><h3>Order history</h3>{orders.length ? <ul className="ad-list">{orders.map((o) => <li key={o.id}><Link href={`/admin/orders/${o.id}`}><b>{o.number}</b><span>{fmtDate(o.date)}</span><span>{ngn(orderTotal(o, state.products))}</span><Pill value={o.status} /></Link></li>)}</ul> : <p>No orders yet.</p>}</Modal>}
    </>
  );
}

/* ------------------------------------------------------------------ inventory */
export function InventoryView() {
  const { state, update, toast } = useDemo();
  const [q, setQ] = useState(''); const [filter, setFilter] = useState('');
  const rows = useMemo(() => state.products.filter((p) => (!filter || stockState(p, state.settings.lowStock) === filter) && (!q.trim() || `${p.name} ${p.brand} ${p.sku}`.toLowerCase().includes(q.trim().toLowerCase()))).slice(0, 40), [state.products, state.settings.lowStock, q, filter]);
  const counts = { out: state.products.filter((p) => stockState(p, state.settings.lowStock) === 'out').length, low: state.products.filter((p) => stockState(p, state.settings.lowStock) === 'low').length };
  return (
    <>
      <header className="ad-head"><div><h1>Inventory</h1><p>{counts.out} out of stock · {counts.low} low stock · threshold {state.settings.lowStock} per size</p></div></header>
      <div className="ad-filters"><label className="ad-search"><Search aria-hidden="true" /><span className="of-sr">Search inventory</span><input type="search" placeholder="Search name, brand or SKU" value={q} onChange={(e) => setQ(e.target.value)} /></label>
        <select aria-label="Stock filter" value={filter} onChange={(e) => setFilter(e.target.value)}><option value="">All stock levels</option><option value="out">Out of stock</option><option value="low">Low stock</option><option value="ok">In stock</option></select></div>
      {rows.length ? <div className="ad-inv">{rows.map((p) => <article className="ad-card ad-inv-row" key={p.id}>
        <div className="ad-prod"><span><Image src={p.image} alt="" width={56} height={56} /></span><div><Link href={`/admin/products/${p.id}`}>{p.name}</Link><small>{p.brand} · {p.sku}</small></div></div>
        <div className="ad-inv-sizes">{Object.entries(p.stock).map(([size, n]: [string, number]) => <label key={size}><span>{size.replace('EU ', '')}</span><input type="number" min={0} value={n} aria-label={`${p.name} stock for ${size}`} onChange={(e) => update((s) => ({ ...s, products: s.products.map((x) => (x.id === p.id ? { ...x, stock: { ...x.stock, [size]: Math.max(0, Math.floor(Number(e.target.value) || 0)) } } : x)) }))} className={n === 0 ? 'is-out' : n <= state.settings.lowStock ? 'is-low' : ''} /></label>)}</div>
        <div className="ad-inv-total"><Pill value={stockState(p, state.settings.lowStock)} label={`${totalStock(p)} units`} /><button type="button" className="ad-btn" onClick={() => { update((s) => ({ ...s, products: s.products.map((x) => (x.id === p.id ? { ...x, stock: Object.fromEntries(Object.keys(x.stock).map((k) => [k, Math.max(x.stock[k], 10)])) } : x)) }), `${p.name} restocked`); toast(`${p.name} restocked to 10 per size`); }}>Restock</button></div></article>)}</div> : <Empty title="Nothing to show" text="No products match this stock filter." />}
      {rows.length === 40 && <p className="ad-note">Showing the first 40 matches. Narrow the search to see others.</p>}
    </>
  );
}

/* ------------------------------------------------------------------ categories / brands / collections */
export function TaxonView({ kind }: { kind: 'categories' | 'brands' | 'collections' }) {
  const { state, update, toast } = useDemo();
  const list = state[kind]; const singular = kind === 'categories' ? 'category' : kind === 'brands' ? 'brand' : 'collection';
  const [edit, setEdit] = useState<Taxon | 'new' | null>(null); const [del, setDel] = useState<Taxon | null>(null);
  const count = (t: Taxon) => kind === 'categories' ? state.products.filter((p) => p.category === t.name).length : kind === 'brands' ? state.products.filter((p) => p.brand === t.name).length : null;
  return (
    <>
      <header className="ad-head"><div><h1>{kind[0].toUpperCase() + kind.slice(1)}</h1><p>{list.length} {kind}</p></div><button type="button" className="ad-btn ad-btn-primary" onClick={() => setEdit('new')}><Plus aria-hidden="true" /> New {singular}</button></header>
      <div className="ad-table-wrap"><table className="ad-table ad-stack"><thead><tr><th>Name</th><th>Slug</th><th>Description</th>{kind !== 'collections' && <th>Products</th>}<th><span className="of-sr">Actions</span></th></tr></thead><tbody>
        {list.map((t) => <tr key={t.id}><td data-label="Name"><b>{t.name}</b></td><td data-label="Slug">{t.slug}</td><td data-label="Description">{t.description}</td>{kind !== 'collections' && <td data-label="Products">{count(t)}</td>}<td className="ad-row-actions"><button type="button" className="ad-icon" onClick={() => setEdit(t)} aria-label={`Edit ${t.name}`}><Pencil aria-hidden="true" /></button><button type="button" className="ad-icon ad-icon-danger" onClick={() => setDel(t)} aria-label={`Delete ${t.name}`}><Trash2 aria-hidden="true" /></button></td></tr>)}</tbody></table></div>
      {edit && <TaxonForm kind={kind} singular={singular} item={edit === 'new' ? null : edit} taken={list.map((t) => t.slug)} onClose={() => setEdit(null)} onSave={(t) => { update((s) => ({ ...s, [kind]: edit === 'new' ? [...s[kind], t] : s[kind].map((x) => (x.id === t.id ? t : x)) }), `${singular} “${t.name}” ${edit === 'new' ? 'created' : 'updated'}`); toast('Saved'); setEdit(null); }} />}
      {del && ((count(del) ?? 0) > 0 ? <Modal title="Cannot delete yet" onClose={() => setDel(null)} footer={<button type="button" className="ad-btn" onClick={() => setDel(null)}>OK</button>}><p>{del.name} still has {count(del)} products. Reassign them first, then delete the {singular}.</p></Modal> : <Confirm title={`Delete ${singular}`} message={`Delete “${del.name}”?`} onClose={() => setDel(null)} onConfirm={() => { update((s) => ({ ...s, [kind]: s[kind].filter((x) => x.id !== del.id) }), `${singular} “${del.name}” deleted`); toast('Deleted'); }} />)}
    </>
  );
}
function TaxonForm({ kind, singular, item, taken, onClose, onSave }: { kind: string; singular: string; item: Taxon | null; taken: string[]; onClose: () => void; onSave: (t: Taxon) => void }) {
  const [name, setName] = useState(item?.name || ''); const [description, setDescription] = useState(item?.description || ''); const [error, setError] = useState('');
  function submit(e: FormEvent) {
    e.preventDefault();
    const slug = slugify(name);
    if (name.trim().length < 2) return setError('Enter a name (at least 2 characters).');
    if (taken.includes(slug) && slug !== item?.slug) return setError('That name is already in use.');
    onSave({ id: item?.id || `${kind.slice(0, 3)}_${Date.now().toString(36)}`, name: name.trim(), slug, description: description.trim() });
  }
  return <Modal title={item ? `Edit ${singular}` : `New ${singular}`} onClose={onClose}><form className="ad-form" onSubmit={submit} noValidate><Field label="Name" error={error}><input value={name} onChange={(e) => { setName(e.target.value); setError(''); }} aria-invalid={Boolean(error)} /></Field><Field label="Description"><textarea rows={3} value={description} onChange={(e) => setDescription(e.target.value)} /></Field><div className="ad-form-actions"><button type="submit" className="ad-btn ad-btn-primary">Save</button><button type="button" className="ad-btn" onClick={onClose}>Cancel</button></div></form></Modal>;
}

/* ------------------------------------------------------------------ promotions & content */
export function ContentView() {
  const { state, update, toast } = useDemo();
  const [edit, setEdit] = useState<Promo | 'new' | null>(null); const [del, setDel] = useState<Promo | null>(null); const [fq, setFq] = useState('');
  const featured = state.products.filter((p) => p.featured);
  const candidates = state.products.filter((p) => !p.featured && fq.trim() && `${p.name} ${p.brand}`.toLowerCase().includes(fq.trim().toLowerCase())).slice(0, 6);
  return (
    <>
      <header className="ad-head"><div><h1>Promotions &amp; content</h1><p>Banners, campaigns, discounts and homepage features.</p></div><button type="button" className="ad-btn ad-btn-primary" onClick={() => setEdit('new')}><Plus aria-hidden="true" /> New promotion</button></header>
      <section className="ad-card"><h2>Banners, campaigns and discounts</h2><ul className="ad-promos">{state.promos.map((p) => <li key={p.id}><div><Pill value={p.kind} label={p.kind} /><b>{p.title}</b><small>{p.detail}</small></div>
        <label className="ad-switch"><input type="checkbox" checked={p.active} onChange={() => { update((s) => ({ ...s, promos: s.promos.map((x) => (x.id === p.id ? { ...x, active: !x.active } : x)) }), `${p.title} ${p.active ? 'deactivated' : 'activated'}`); toast(p.active ? 'Deactivated' : 'Activated'); }} /><span>{p.active ? 'Active' : 'Off'}</span></label>
        <button type="button" className="ad-icon" onClick={() => setEdit(p)} aria-label={`Edit ${p.title}`}><Pencil aria-hidden="true" /></button><button type="button" className="ad-icon ad-icon-danger" onClick={() => setDel(p)} aria-label={`Delete ${p.title}`}><Trash2 aria-hidden="true" /></button></li>)}</ul></section>
      <section className="ad-card"><h2>Homepage featured products</h2><p className="ad-note">{featured.length} featured. Remove one, or search to add another.</p>
        <ul className="ad-chips">{featured.map((p) => <li key={p.id}><button type="button" onClick={() => update((s) => ({ ...s, products: s.products.map((x) => (x.id === p.id ? { ...x, featured: false } : x)) }))} aria-label={`Remove ${p.name} from featured`}>{p.name} ✕</button></li>)}</ul>
        <label className="ad-search"><Search aria-hidden="true" /><span className="of-sr">Search products to feature</span><input type="search" placeholder="Search products to feature" value={fq} onChange={(e) => setFq(e.target.value)} /></label>
        {candidates.length > 0 && <ul className="ad-chips ad-chips-add">{candidates.map((p) => <li key={p.id}><button type="button" onClick={() => { update((s) => ({ ...s, products: s.products.map((x) => (x.id === p.id ? { ...x, featured: true } : x)) }), `${p.name} featured`); setFq(''); }}>+ {p.name}</button></li>)}</ul>}</section>
      {edit && <PromoForm item={edit === 'new' ? null : edit} onClose={() => setEdit(null)} onSave={(p) => { update((s) => ({ ...s, promos: edit === 'new' ? [p, ...s.promos] : s.promos.map((x) => (x.id === p.id ? p : x)) }), `Promotion “${p.title}” saved`); toast('Saved'); setEdit(null); }} />}
      {del && <Confirm title="Delete promotion" message={`Delete “${del.title}”?`} onClose={() => setDel(null)} onConfirm={() => { update((s) => ({ ...s, promos: s.promos.filter((x) => x.id !== del.id) })); toast('Deleted'); }} />}
    </>
  );
}
function PromoForm({ item, onClose, onSave }: { item: Promo | null; onClose: () => void; onSave: (p: Promo) => void }) {
  const [kind, setKind] = useState<Promo['kind']>(item?.kind || 'banner'); const [title, setTitle] = useState(item?.title || ''); const [detail, setDetail] = useState(item?.detail || ''); const [error, setError] = useState('');
  function submit(e: FormEvent) { e.preventDefault(); if (title.trim().length < 2) return setError('Enter a title.'); onSave({ id: item?.id || `pr${Date.now().toString(36)}`, kind, title: title.trim(), detail: detail.trim(), active: item?.active ?? true }); }
  return <Modal title={item ? 'Edit promotion' : 'New promotion'} onClose={onClose}><form className="ad-form" onSubmit={submit} noValidate><Field label="Type"><select value={kind} onChange={(e) => setKind(e.target.value as Promo['kind'])}><option value="banner">Banner</option><option value="campaign">Campaign</option><option value="discount">Discount</option></select></Field><Field label="Title" error={error}><input value={title} onChange={(e) => { setTitle(e.target.value); setError(''); }} aria-invalid={Boolean(error)} /></Field><Field label="Details"><textarea rows={3} value={detail} onChange={(e) => setDetail(e.target.value)} /></Field><div className="ad-form-actions"><button type="submit" className="ad-btn ad-btn-primary">Save</button><button type="button" className="ad-btn" onClick={onClose}>Cancel</button></div></form></Modal>;
}

/* ------------------------------------------------------------------ journal / newsletter / messages */
export function JournalView() {
  const { toast } = useDemo();
  const [posts, setPosts] = useState([{ t: 'How to choose between a runner and a retro', s: 'draft' }, { t: 'The anatomy of an Air Jordan 4', s: 'published' }, { t: 'Five ways to wear court shoes', s: 'draft' }]);
  return (<><header className="ad-head"><div><h1>Journal</h1><p>Editorial posts (demonstration list).</p></div></header>
    <section className="ad-card"><ul className="ad-promos">{posts.map((p, i) => <li key={p.t}><div><Pill value={p.s} /><b>{p.t}</b></div><button type="button" className="ad-btn" onClick={() => { setPosts(posts.map((x, k) => (k === i ? { ...x, s: x.s === 'draft' ? 'published' : 'draft' } : x))); toast(p.s === 'draft' ? 'Published' : 'Moved to draft'); }}>{p.s === 'draft' ? 'Publish' : 'Unpublish'}</button></li>)}</ul></section></>);
}
export function NewsletterView() {
  const { state, update, toast } = useDemo();
  const [email, setEmail] = useState(''); const [error, setError] = useState('');
  function add(e: FormEvent) { e.preventDefault(); if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return setError('Enter a valid email address.'); if (state.subscribers.some((s) => s.email === email)) return setError('Already subscribed.'); update((s) => ({ ...s, subscribers: [{ email, at: new Date().toISOString() }, ...s.subscribers] }), 'Subscriber added'); setEmail(''); setError(''); toast('Subscriber added'); }
  function exportCsv() { const csv = 'email,subscribed\n' + state.subscribers.map((s) => `${s.email},${s.at.slice(0, 10)}`).join('\n'); const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); const a = document.createElement('a'); a.href = url; a.download = 'outform-subscribers-demo.csv'; a.click(); URL.revokeObjectURL(url); }
  return (<><header className="ad-head"><div><h1>Newsletter</h1><p>{state.subscribers.length} subscribers</p></div><button type="button" className="ad-btn" onClick={exportCsv}><Download aria-hidden="true" /> Export CSV</button></header>
    <form className="ad-inline-form" onSubmit={add} noValidate><Field label="Add subscriber" error={error}><input type="email" value={email} onChange={(e) => { setEmail(e.target.value); setError(''); }} placeholder="name@email.com" aria-invalid={Boolean(error)} /></Field><button type="submit" className="ad-btn ad-btn-primary">Add</button></form>
    <div className="ad-table-wrap"><table className="ad-table ad-stack"><thead><tr><th>Email</th><th>Subscribed</th><th><span className="of-sr">Actions</span></th></tr></thead><tbody>{state.subscribers.map((s) => <tr key={s.email}><td data-label="Email">{s.email}</td><td data-label="Subscribed">{fmtDate(s.at)}</td><td className="ad-row-actions"><button type="button" className="ad-icon ad-icon-danger" aria-label={`Remove ${s.email}`} onClick={() => update((st) => ({ ...st, subscribers: st.subscribers.filter((x) => x.email !== s.email) }))}><Trash2 aria-hidden="true" /></button></td></tr>)}</tbody></table></div></>);
}
export function MessagesView() {
  const { state, update } = useDemo();
  const [open, setOpen] = useState<string | null>(null);
  const msg = state.messages.find((m) => m.id === open);
  return (<><header className="ad-head"><div><h1>Messages</h1><p>{state.messages.filter((m) => !m.read).length} unread</p></div></header>
    {state.messages.length ? <section className="ad-card"><ul className="ad-promos">{state.messages.map((m) => <li key={m.id}><div><b>{m.read ? '' : '● '}{m.subject}</b><small>{m.from} · {fmtDate(m.at)}</small></div><button type="button" className="ad-btn" onClick={() => { setOpen(m.id); update((s) => ({ ...s, messages: s.messages.map((x) => (x.id === m.id ? { ...x, read: true } : x)) })); }}>Open</button><button type="button" className="ad-icon ad-icon-danger" aria-label={`Delete message ${m.subject}`} onClick={() => update((s) => ({ ...s, messages: s.messages.filter((x) => x.id !== m.id) }))}><Trash2 aria-hidden="true" /></button></li>)}</ul></section> : <Empty title="Inbox empty" text="No customer messages." />}
    {msg && <Modal title={msg.subject} onClose={() => setOpen(null)}><p><b>{msg.from}</b> · {fmtDate(msg.at)}</p><p>{msg.body}</p></Modal>}</>);
}

/* ------------------------------------------------------------------ settings */
export function SettingsView() {
  const { state, update, reset, toast } = useDemo();
  const [s, setS] = useState(state.settings); const [errors, setErrors] = useState<Record<string, string>>({});
  function save(e: FormEvent) {
    e.preventDefault(); const er: Record<string, string> = {};
    if (s.storeName.trim().length < 2) er.storeName = 'Enter a store name.';
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s.supportEmail)) er.supportEmail = 'Enter a valid email address.';
    if (!Number.isFinite(Number(s.lowStock)) || Number(s.lowStock) < 0) er.lowStock = 'Use 0 or more.';
    setErrors(er); if (Object.keys(er).length) return;
    update((st) => ({ ...st, settings: { ...s, lowStock: Number(s.lowStock), freeShippingOver: Number(s.freeShippingOver) } }), 'Settings updated'); toast('Settings saved');
  }
  return (<><header className="ad-head"><div><h1>Settings</h1><p>Store preferences (saved in this browser in demo mode).</p></div></header>
    <form className="ad-card ad-form" onSubmit={save} noValidate>
      <div className="ad-two"><Field label="Store name" error={errors.storeName}><input value={s.storeName} onChange={(e) => setS({ ...s, storeName: e.target.value })} aria-invalid={Boolean(errors.storeName)} /></Field><Field label="Support email" error={errors.supportEmail}><input value={s.supportEmail} onChange={(e) => setS({ ...s, supportEmail: e.target.value })} aria-invalid={Boolean(errors.supportEmail)} /></Field></div>
      <div className="ad-two"><Field label="Low-stock threshold (per size)" error={errors.lowStock}><input type="number" min={0} value={s.lowStock} onChange={(e) => setS({ ...s, lowStock: Number(e.target.value) })} /></Field><Field label="Free delivery over (NGN)"><input type="number" min={0} value={s.freeShippingOver} onChange={(e) => setS({ ...s, freeShippingOver: Number(e.target.value) })} /></Field></div>
      <label className="ad-check"><input type="checkbox" checked={s.guestCheckout} onChange={(e) => setS({ ...s, guestCheckout: e.target.checked })} /> Allow guest checkout</label>
      <label className="ad-check"><input type="checkbox" checked={s.emailReceipts} onChange={(e) => setS({ ...s, emailReceipts: e.target.checked })} /> Email order receipts</label>
      <label className="ad-check"><input type="checkbox" checked={s.maintenance} onChange={(e) => setS({ ...s, maintenance: e.target.checked })} /> Maintenance mode (display only)</label>
      <div className="ad-form-actions"><button type="submit" className="ad-btn ad-btn-primary">Save settings</button></div>
    </form>
    <section className="ad-card ad-danger"><h2>Demo data</h2><p>Reset every product, order, customer and setting in this workspace to the original demonstration data.</p><button type="button" className="ad-btn ad-btn-danger" onClick={reset}>Reset demo data</button></section></>);
}
