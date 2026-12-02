'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMemo, useState, type FormEvent } from 'react';
import { AlertTriangle, ArrowUpRight, Boxes, Pencil, Plus, Search, ShoppingCart, Trash2, Users, Wallet } from 'lucide-react';
import { fmtDate, iso, ngn, orderTotal, slugify, stockState, totalStock, type DemoProduct, type OrderStatus } from '@/lib/admin-demo';
import { products as catalogProducts } from '@/lib/catalog';
import { useDemo } from './store';
import { Confirm, Empty, Field, Pill } from './ui';

/* ------------------------------------------------------------------ overview */
export function Overview() {
  const { state } = useDemo();
  const live = state.orders.filter((o) => o.status !== 'cancelled');
  const revenue = live.filter((o) => o.payment === 'paid').reduce((s, o) => s + orderTotal(o, state.products), 0);
  const low = state.products.filter((p) => stockState(p, state.settings.lowStock) !== 'ok');
  const days = Array.from({ length: 14 }, (_, i) => { const key = iso(13 - i).slice(0, 10); return { key, total: live.filter((o) => o.date.slice(0, 10) === key).reduce((s, o) => s + orderTotal(o, state.products), 0) }; });
  const max = Math.max(1, ...days.map((d) => d.total));
  const byStatus = (['processing', 'packed', 'shipped', 'delivered', 'cancelled'] as OrderStatus[]).map((s) => ({ s, n: state.orders.filter((o) => o.status === s).length }));
  const maxStatus = Math.max(1, ...byStatus.map((x) => x.n));
  const cards = [
    { label: 'Revenue (paid)', value: ngn(revenue), icon: Wallet, note: `${live.filter((o) => o.payment === 'paid').length} paid orders` },
    { label: 'Orders', value: String(state.orders.length), icon: ShoppingCart, note: `${state.orders.filter((o) => o.status === 'processing').length} to process` },
    { label: 'Customers', value: String(state.customers.length), icon: Users, note: `${state.customers.filter((c) => c.status === 'new').length} new` },
    { label: 'Products', value: String(state.products.length), icon: Boxes, note: `${low.length} need stock attention` },
  ];
  return (
    <>
      <header className="ad-head"><div><h1>Overview</h1><p>How the store is doing across revenue, orders and stock.</p></div>
        <div className="ad-actions"><Link className="ad-btn ad-btn-primary" href="/admin/products/new"><Plus aria-hidden="true" /> Add product</Link><Link className="ad-btn" href="/admin/orders">View orders</Link></div></header>
      <div className="ad-stats">{cards.map(({ label, value, icon: Icon, note }) => <article key={label} className="ad-card ad-stat"><span className="ad-stat-icon"><Icon aria-hidden="true" /></span><small>{label}</small><b>{value}</b><em>{note}</em></article>)}</div>
      <div className="ad-grid-2">
        <section className="ad-card" aria-labelledby="ad-rev"><h2 id="ad-rev">Revenue, last 14 days</h2>
          <svg className="ad-chart" viewBox="0 0 560 190" role="img" aria-label="Bar chart of daily revenue for the last 14 days">
            {days.map((d, i) => { const h = Math.max(3, (d.total / max) * 140); return <g key={d.key}><rect x={i * 40 + 8} y={160 - h} width="26" height={h} rx="6" className={i === 13 ? 'is-now' : ''}><title>{`${d.key}: ${ngn(d.total)}`}</title></rect><text x={i * 40 + 21} y="180" textAnchor="middle">{d.key.slice(8)}</text></g>; })}
          </svg></section>
        <section className="ad-card" aria-labelledby="ad-st"><h2 id="ad-st">Orders by status</h2>
          <ul className="ad-bars">{byStatus.map(({ s, n }) => <li key={s}><span>{s}</span><i><u style={{ width: `${(n / maxStatus) * 100}%` }} /></i><b>{n}</b></li>)}</ul></section>
      </div>
      <div className="ad-grid-2">
        <section className="ad-card" aria-labelledby="ad-ro"><div className="ad-card-head"><h2 id="ad-ro">Recent orders</h2><Link href="/admin/orders">All orders <ArrowUpRight aria-hidden="true" /></Link></div>
          <ul className="ad-list">{[...state.orders].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6).map((o) => { const c = state.customers.find((x) => x.id === o.customerId); return <li key={o.id}><Link href={`/admin/orders/${o.id}`}><b>{o.number}</b><span>{c?.name}</span><span>{ngn(orderTotal(o, state.products))}</span><Pill value={o.status} /></Link></li>; })}</ul></section>
        <section className="ad-card" aria-labelledby="ad-lw"><div className="ad-card-head"><h2 id="ad-lw">Inventory alerts</h2><Link href="/admin/inventory">Inventory <ArrowUpRight aria-hidden="true" /></Link></div>
          {low.length ? <ul className="ad-list">{low.slice(0, 6).map((p) => <li key={p.id}><Link href={`/admin/products/${p.id}`}><AlertTriangle aria-hidden="true" /><b>{p.name}</b><span>{p.brand}</span><Pill value={stockState(p, state.settings.lowStock)} label={`${totalStock(p)} left`} /></Link></li>)}</ul> : <Empty title="All stocked" text="No products are low or out of stock." />}</section>
      </div>
      <section className="ad-card" aria-labelledby="ad-act"><h2 id="ad-act">Recent activity</h2><ul className="ad-activity">{state.activity.map((a) => <li key={a.id}><i aria-hidden="true" /><span>{a.text}</span><time>{fmtDate(a.at)}</time></li>)}</ul></section>
    </>
  );
}

/* ------------------------------------------------------------------ products */
export function ProductsView() {
  const { state, update, toast } = useDemo();
  const [q, setQ] = useState(''); const [brand, setBrand] = useState(''); const [category, setCategory] = useState(''); const [status, setStatus] = useState(''); const [stock, setStock] = useState('');
  const [sort, setSort] = useState<{ key: 'name' | 'price' | 'stock'; dir: 1 | -1 }>({ key: 'name', dir: 1 });
  const [page, setPage] = useState(0); const [del, setDel] = useState<DemoProduct | null>(null);
  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const out = state.products.filter((p) => (!brand || p.brand === brand) && (!category || p.category === category) && (!status || p.status === status) && (!stock || stockState(p, state.settings.lowStock) === stock) && (!needle || `${p.name} ${p.brand} ${p.sku}`.toLowerCase().includes(needle)));
    out.sort((a, b) => sort.dir * (sort.key === 'name' ? a.name.localeCompare(b.name) : sort.key === 'price' ? a.price - b.price : totalStock(a) - totalStock(b)));
    return out;
  }, [state.products, state.settings.lowStock, q, brand, category, status, stock, sort]);
  const per = 12, pages = Math.max(1, Math.ceil(rows.length / per)), cur = Math.min(page, pages - 1), view = rows.slice(cur * per, cur * per + per);
  const th = (key: 'name' | 'price' | 'stock', label: string) => <button type="button" className="ad-sort" onClick={() => setSort((s) => ({ key, dir: s.key === key ? (s.dir === 1 ? -1 : 1) : 1 }))} aria-label={`Sort by ${label}`}>{label}{sort.key === key ? (sort.dir === 1 ? ' ↑' : ' ↓') : ''}</button>;
  const reset = () => { setQ(''); setBrand(''); setCategory(''); setStatus(''); setStock(''); setPage(0); };
  return (
    <>
      <header className="ad-head"><div><h1>Products</h1><p>{rows.length} of {state.products.length} products</p></div><Link className="ad-btn ad-btn-primary" href="/admin/products/new"><Plus aria-hidden="true" /> Add product</Link></header>
      <div className="ad-filters">
        <label className="ad-search"><Search aria-hidden="true" /><span className="of-sr">Search products</span><input type="search" placeholder="Search name, brand or SKU" value={q} onChange={(e) => { setQ(e.target.value); setPage(0); }} /></label>
        <select aria-label="Brand" value={brand} onChange={(e) => { setBrand(e.target.value); setPage(0); }}><option value="">All brands</option>{state.brands.map((b) => <option key={b.id}>{b.name}</option>)}</select>
        <select aria-label="Category" value={category} onChange={(e) => { setCategory(e.target.value); setPage(0); }}><option value="">All categories</option>{state.categories.map((c) => <option key={c.id}>{c.name}</option>)}</select>
        <select aria-label="Status" value={status} onChange={(e) => { setStatus(e.target.value); setPage(0); }}><option value="">Any status</option><option value="active">Active</option><option value="draft">Draft</option><option value="archived">Archived</option></select>
        <select aria-label="Stock" value={stock} onChange={(e) => { setStock(e.target.value); setPage(0); }}><option value="">Any stock</option><option value="ok">In stock</option><option value="low">Low stock</option><option value="out">Out of stock</option></select>
        <button type="button" className="ad-btn" onClick={reset}>Reset</button>
      </div>
      {view.length ? (
        <div className="ad-table-wrap"><table className="ad-table ad-stack"><thead><tr><th>{th('name', 'Product')}</th><th>Brand</th><th>Category</th><th>{th('price', 'Price')}</th><th>{th('stock', 'Stock')}</th><th>Status</th><th><span className="of-sr">Actions</span></th></tr></thead>
          <tbody>{view.map((p) => <tr key={p.id}>
            <td data-label="Product"><div className="ad-prod"><span><Image src={p.image} alt="" width={56} height={56} /></span><div><Link href={`/admin/products/${p.id}`}>{p.name}</Link><small>{p.sku}</small></div></div></td>
            <td data-label="Brand">{p.brand}</td><td data-label="Category">{p.category}</td><td data-label="Price">{ngn(p.price)}</td>
            <td data-label="Stock"><Pill value={stockState(p, state.settings.lowStock)} label={`${totalStock(p)} units`} /></td><td data-label="Status"><Pill value={p.status} /></td>
            <td className="ad-row-actions"><Link className="ad-icon" href={`/admin/products/${p.id}`} aria-label={`Edit ${p.name}`}><Pencil aria-hidden="true" /></Link><button type="button" className="ad-icon ad-icon-danger" onClick={() => setDel(p)} aria-label={`Delete ${p.name}`}><Trash2 aria-hidden="true" /></button></td></tr>)}</tbody></table></div>
      ) : <Empty title="No products match" text="Try changing or clearing the filters." action={<button type="button" className="ad-btn" onClick={reset}>Clear filters</button>} />}
      {pages > 1 && <nav className="ad-pager" aria-label="Pagination"><button type="button" className="ad-btn" disabled={cur === 0} onClick={() => setPage(cur - 1)}>Previous</button><span>Page {cur + 1} of {pages}</span><button type="button" className="ad-btn" disabled={cur === pages - 1} onClick={() => setPage(cur + 1)}>Next</button></nav>}
      {del && <Confirm title="Delete product" message={`Delete “${del.name}”? In the demo workspace this only removes it from this browser’s demo data.`} onClose={() => setDel(null)} onConfirm={() => { update((s) => ({ ...s, products: s.products.filter((p) => p.id !== del.id) }), `Product “${del.name}” deleted`); toast('Product deleted'); }} />}
    </>
  );
}

const SIZES = ['EU 39', 'EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44', 'EU 45'];
export function ProductForm({ id }: { id?: string }) {
  const { state, update, toast } = useDemo();
  const router = useRouter();
  const existing = id ? state.products.find((p) => p.id === id) : undefined;
  const [f, setF] = useState(() => existing ? { ...existing, price: String(existing.price) } : { id: '', slug: '', name: '', brand: state.brands[0]?.name || '', category: state.categories[0]?.name || '', price: '', sku: '', status: 'draft' as DemoProduct['status'], image: '', stock: Object.fromEntries(SIZES.map((s) => [s, 0])) as Record<string, number>, featured: false, description: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  if (id && !existing) return <Empty title="Product not found" text="It may have been deleted from the demo data." action={<Link className="ad-btn" href="/admin/products">Back to products</Link>} />;
  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => setF((prev) => ({ ...prev, [k]: v }));
  function submit(event: FormEvent) {
    event.preventDefault();
    const e: Record<string, string> = {};
    if (f.name.trim().length < 2) e.name = 'Enter a product name (at least 2 characters).';
    const price = Number(f.price);
    if (!f.price || Number.isNaN(price) || price <= 0) e.price = 'Enter a price greater than 0.';
    if (!/^[A-Za-z0-9-]{4,24}$/.test(f.sku.trim())) e.sku = 'SKU must be 4–24 letters, numbers or hyphens.';
    if (state.products.some((p) => p.sku.toLowerCase() === f.sku.trim().toLowerCase() && p.id !== existing?.id)) e.sku = 'That SKU is already used.';
    if (Object.values(f.stock).some((n) => Number(n) < 0 || !Number.isInteger(Number(n)))) e.stock = 'Stock must be whole numbers, 0 or more.';
    setErrors(e);
    if (Object.keys(e).length) return;
    const fallbackImage = catalogProducts.find((p) => p.brand === f.brand)?.image || catalogProducts[0].image;
    const record: DemoProduct = { ...f, price, name: f.name.trim(), sku: f.sku.trim().toUpperCase(), id: existing?.id || `demo-${slugify(f.name)}-${Date.now().toString(36)}`, slug: existing?.slug || slugify(f.name), image: f.image || fallbackImage, stock: Object.fromEntries(Object.entries(f.stock).map(([k, v]) => [k, Number(v)])) };
    update((s) => ({ ...s, products: existing ? s.products.map((p) => (p.id === existing.id ? record : p)) : [record, ...s.products] }), `Product “${record.name}” ${existing ? 'updated' : 'created'}`);
    toast(existing ? 'Product saved' : 'Product created');
    router.push('/admin/products');
  }
  const preview = f.image || catalogProducts.find((p) => p.brand === f.brand)?.image || catalogProducts[0].image;
  return (
    <>
      <header className="ad-head"><div><h1>{existing ? 'Edit product' : 'Add product'}</h1><p>{existing ? existing.sku : 'New products use the selected brand’s catalogue photo in demo mode.'}</p></div><Link className="ad-btn" href="/admin/products">Back to products</Link></header>
      <form className="ad-form-grid" onSubmit={submit} noValidate>
        <section className="ad-card ad-form">
          <Field label="Product name" error={errors.name}><input value={f.name} onChange={(e) => set('name', e.target.value)} aria-invalid={Boolean(errors.name)} /></Field>
          <div className="ad-two"><Field label="Brand"><select value={f.brand} onChange={(e) => set('brand', e.target.value)}>{state.brands.map((b) => <option key={b.id}>{b.name}</option>)}</select></Field><Field label="Category"><select value={f.category} onChange={(e) => set('category', e.target.value)}>{state.categories.map((c) => <option key={c.id}>{c.name}</option>)}</select></Field></div>
          <div className="ad-two"><Field label="Price (NGN)" error={errors.price}><input inputMode="numeric" value={f.price} onChange={(e) => set('price', e.target.value)} aria-invalid={Boolean(errors.price)} /></Field><Field label="SKU" error={errors.sku}><input value={f.sku} onChange={(e) => set('sku', e.target.value)} aria-invalid={Boolean(errors.sku)} /></Field></div>
          <div className="ad-two"><Field label="Status"><select value={f.status} onChange={(e) => set('status', e.target.value as DemoProduct['status'])}><option value="active">Active</option><option value="draft">Draft</option><option value="archived">Archived</option></select></Field><label className="ad-check"><input type="checkbox" checked={f.featured} onChange={(e) => set('featured', e.target.checked)} /> Feature on the homepage</label></div>
          <Field label="Description"><textarea rows={4} value={f.description} onChange={(e) => set('description', e.target.value)} /></Field>
          <fieldset className="ad-sizes"><legend>Stock by size</legend><div>{SIZES.map((size) => <label key={size}><span>{size.replace('EU ', '')}</span><input type="number" min={0} value={f.stock[size] ?? 0} onChange={(e) => set('stock', { ...f.stock, [size]: Number(e.target.value) })} aria-label={`Stock for ${size}`} /></label>)}</div>{errors.stock && <small role="alert" className="ad-err">{errors.stock}</small>}</fieldset>
          <div className="ad-form-actions"><button type="submit" className="ad-btn ad-btn-primary">{existing ? 'Save changes' : 'Create product'}</button><Link className="ad-btn" href="/admin/products">Cancel</Link></div>
        </section>
        <aside className="ad-card ad-preview" aria-label="Product preview"><span className="ad-preview-img"><Image src={preview} alt="" width={360} height={360} /></span><b>{f.name || 'Product name'}</b><small>{f.brand} · {f.category}</small><strong>{Number(f.price) > 0 ? ngn(Number(f.price)) : '₦0'}</strong><Pill value={f.status} /></aside>
      </form>
    </>
  );
}

/* ------------------------------------------------------------------ orders */
const FLOW: OrderStatus[] = ['processing', 'packed', 'shipped', 'delivered'];
export function OrdersView() {
  const { state } = useDemo();
  const [q, setQ] = useState(''); const [status, setStatus] = useState(''); const [pay, setPay] = useState(''); const [page, setPage] = useState(0);
  const rows = useMemo(() => { const n = q.trim().toLowerCase(); return state.orders.filter((o) => { const c = state.customers.find((x) => x.id === o.customerId); return (!status || o.status === status) && (!pay || o.payment === pay) && (!n || `${o.number} ${c?.name} ${c?.email}`.toLowerCase().includes(n)); }).sort((a, b) => b.date.localeCompare(a.date)); }, [state.orders, state.customers, q, status, pay]);
  const per = 12, pages = Math.max(1, Math.ceil(rows.length / per)), cur = Math.min(page, pages - 1), view = rows.slice(cur * per, cur * per + per);
  return (
    <>
      <header className="ad-head"><div><h1>Orders</h1><p>{rows.length} orders</p></div></header>
      <div className="ad-filters">
        <label className="ad-search"><Search aria-hidden="true" /><span className="of-sr">Search orders</span><input type="search" placeholder="Search order, name or email" value={q} onChange={(e) => { setQ(e.target.value); setPage(0); }} /></label>
        <select aria-label="Fulfilment status" value={status} onChange={(e) => { setStatus(e.target.value); setPage(0); }}><option value="">Any fulfilment</option>{[...FLOW, 'cancelled'].map((s) => <option key={s}>{s}</option>)}</select>
        <select aria-label="Payment status" value={pay} onChange={(e) => { setPay(e.target.value); setPage(0); }}><option value="">Any payment</option><option>paid</option><option>pending</option><option>refunded</option></select>
      </div>
      {view.length ? <div className="ad-table-wrap"><table className="ad-table ad-stack"><thead><tr><th>Order</th><th>Date</th><th>Customer</th><th>Items</th><th>Total</th><th>Payment</th><th>Fulfilment</th></tr></thead><tbody>
        {view.map((o) => { const c = state.customers.find((x) => x.id === o.customerId); return <tr key={o.id}><td data-label="Order"><Link href={`/admin/orders/${o.id}`}><b>{o.number}</b></Link></td><td data-label="Date">{fmtDate(o.date)}</td><td data-label="Customer">{c?.name}</td><td data-label="Items">{o.items.reduce((s, l) => s + l.qty, 0)}</td><td data-label="Total">{ngn(orderTotal(o, state.products))}</td><td data-label="Payment"><Pill value={o.payment} /></td><td data-label="Fulfilment"><Pill value={o.status} /></td></tr>; })}</tbody></table></div> : <Empty title="No orders match" text="Adjust the search or filters." />}
      {pages > 1 && <nav className="ad-pager" aria-label="Pagination"><button type="button" className="ad-btn" disabled={cur === 0} onClick={() => setPage(cur - 1)}>Previous</button><span>Page {cur + 1} of {pages}</span><button type="button" className="ad-btn" disabled={cur === pages - 1} onClick={() => setPage(cur + 1)}>Next</button></nav>}
    </>
  );
}

export function OrderDetail({ id }: { id: string }) {
  const { state, update, toast } = useDemo();
  const order = state.orders.find((o) => o.id === id);
  if (!order) return <Empty title="Order not found" text="It may not exist in the demo data." action={<Link className="ad-btn" href="/admin/orders">Back to orders</Link>} />;
  const customer = state.customers.find((c) => c.id === order.customerId);
  const idx = FLOW.indexOf(order.status);
  const next = idx >= 0 && idx < FLOW.length - 1 ? FLOW[idx + 1] : null;
  const setStatus = (status: OrderStatus, label: string) => { update((s) => ({ ...s, orders: s.orders.map((o) => (o.id === id ? { ...o, status, payment: status === 'cancelled' ? 'refunded' : o.payment, timeline: [...o.timeline, { label, at: new Date().toISOString() }] } : o)) }), `${order.number}: ${label}`); toast(label); };
  return (
    <>
      <header className="ad-head"><div><h1>{order.number}</h1><p>Placed {fmtDate(order.date)} · <Pill value={order.status} /> <Pill value={order.payment} /></p></div><Link className="ad-btn" href="/admin/orders">Back to orders</Link></header>
      <div className="ad-grid-2 ad-grid-order">
        <section className="ad-card"><h2>Items</h2><ul className="ad-lines">{order.items.map((l, i) => { const p = state.products.find((x) => x.id === l.productId); return <li key={i}><span><Image src={p?.image || catalogProducts[0].image} alt="" width={56} height={56} /></span><div><b>{p?.name || 'Removed product'}</b><small>{p?.brand} · {l.size} · Qty {l.qty}</small></div><strong>{ngn((p?.price || 0) * l.qty)}</strong></li>; })}</ul><p className="ad-total"><span>Total</span><b>{ngn(orderTotal(order, state.products))}</b></p></section>
        <div className="ad-stackcol">
          <section className="ad-card"><h2>Customer</h2>{customer && <dl className="ad-dl"><dt>Name</dt><dd>{customer.name}</dd><dt>Email</dt><dd>{customer.email}</dd><dt>Phone</dt><dd>{customer.phone}</dd><dt>Ship to</dt><dd>{order.city}</dd></dl>}</section>
          <section className="ad-card"><h2>Status</h2><div className="ad-status-controls">
            {next && order.status !== 'cancelled' && <button type="button" className="ad-btn ad-btn-primary" onClick={() => setStatus(next, `Marked as ${next}`)}>Mark as {next}</button>}
            {order.status !== 'cancelled' && order.status !== 'delivered' && <button type="button" className="ad-btn ad-btn-danger" onClick={() => setStatus('cancelled', 'Cancelled and refunded')}>Cancel order</button>}
            <label className="ad-field"><span>Payment status</span><select value={order.payment} onChange={(e) => { update((s) => ({ ...s, orders: s.orders.map((o) => (o.id === id ? { ...o, payment: e.target.value as typeof o.payment } : o)) }), `${order.number}: payment ${e.target.value}`); toast('Payment status updated'); }}><option>paid</option><option>pending</option><option>refunded</option></select></label></div></section>
          <section className="ad-card"><h2>Timeline</h2><ol className="ad-timeline">{[...order.timeline].reverse().map((t, i) => <li key={i}><i aria-hidden="true" /><b>{t.label}</b><time>{fmtDate(t.at)}</time></li>)}</ol></section>
        </div>
      </div>
    </>
  );
}
