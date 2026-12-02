'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Minus, Plus, Trash2, BookmarkPlus, ShoppingCart, AlertTriangle } from 'lucide-react';
import { money, products as catalogue, type Product } from '@/lib/catalog';
import { pickBySlug, shade, tintOf } from '@/lib/campaign';
import { syncWishlistItemAction } from '@/app/actions/wishlist';
import { Cut } from './campaign/ui';

type Line = { product: Product; qty: number; size: string };
const MAX_PER_LINE = 10;

/** Real units available for a line (per-size stock when known, otherwise a sane per-order cap). */
function available(line: Line) {
  const stock = line.product.stock?.[line.size];
  return typeof stock === 'number' ? Math.max(0, Math.min(stock, MAX_PER_LINE)) : MAX_PER_LINE;
}

export default function CartView() {
  const [lines, setLines] = useState<Line[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const read = () => {
      try {
        const raw = JSON.parse(localStorage.getItem('outform-cart') || '[]') as Line[];
        // keep only well-formed lines with a positive whole quantity, and refresh product data from the live catalogue
        const clean = raw.filter((line) => line?.product?.id && Number.isFinite(line.qty) && line.qty > 0).map((line) => {
          const fresh = catalogue.find((p) => p.id === line.product.id);
          return { ...line, product: fresh ? { ...line.product, ...fresh } : line.product, qty: Math.floor(line.qty) };
        });
        setLines(clean);
      } catch { setLines([]); }
      setReady(true);
    };
    read();
    window.addEventListener('storage', read);
    window.addEventListener('outform:store-updated', read);
    return () => { window.removeEventListener('storage', read); window.removeEventListener('outform:store-updated', read); };
  }, []);

  function save(next: Line[]) {
    setLines(next);
    try { localStorage.setItem('outform-cart', JSON.stringify(next)); } catch { /* storage unavailable */ }
    window.dispatchEvent(new Event('outform:store-updated'));
  }
  function setQty(index: number, qty: number) {
    save(lines.map((item, i) => (i === index ? { ...item, qty: Math.max(1, Math.min(qty, Math.max(1, available(item)))) } : item)));
  }
  function saveForLater(line: Line) {
    try {
      const wishlist = JSON.parse(localStorage.getItem('outform-wishlist') || '[]') as Product[];
      if (!wishlist.some((product) => product.id === line.product.id)) wishlist.push(line.product);
      localStorage.setItem('outform-wishlist', JSON.stringify(wishlist));
      void syncWishlistItemAction(line.product.id, true).catch(() => undefined);
    } catch { /* ignore */ }
    save(lines.filter((item) => !(item.product.id === line.product.id && item.size === line.size)));
  }

  const blocked = lines.filter((line) => available(line) === 0 || line.qty > available(line));
  const items = lines.reduce((sum, line) => sum + line.qty, 0);
  const subtotal = lines.reduce((sum, line) => sum + line.product.price * line.qty, 0);
  const hero = useMemo(() => pickBySlug(catalogue, ['nike-blazer-mid-77', 'jordan-air-jordan-1-high-og', 'converse-chuck-taylor-all-star-high', 'converse-chuck-70-high']), []);

  return (
    <>
      <section className="of-cart-hero" aria-labelledby="of-cart-title">
        <div className="of-cart-flat" aria-hidden="true">
          {hero.map((p, i) => <span key={p.id} className={`of-cf of-cf${i + 1}`}><i /><Cut image={p.image} alt="" sizes="30vw" /></span>)}
        </div>
        <div className="of-cart-copy">
          <span>YOUR SELECTION / {String(items).padStart(3, '0')}</span>
          <h1 id="of-cart-title" className="of-cart-title">THE <em>CART.</em></h1>
          <p>Good form starts with a considered rotation.</p>
        </div>
      </section>

      {!ready ? <div className="of-cart-wrap" aria-busy="true"><p className="of-cart-note">Loading your cart…</p></div>
      : !lines.length ? (
        <div className="of-cart-wrap"><div className="of-cart-empty"><ShoppingCart aria-hidden="true" /><b>Your cart is empty.</b><span>Pick a pair and it will wait for you here.</span><Link className="of-cart-cta" href="/shop">Explore the rotation ↗</Link></div></div>
      ) : (
        <div className="of-cart-wrap">
          <div className="of-cart-layout">
            <ul className="of-cart-lines" aria-label="Items in your cart">
              {lines.map((line, index) => {
                const max = available(line); const out = max === 0; const over = !out && line.qty > max; const tint = tintOf(line.product.image);
                return (
                  <li key={`${line.product.id}-${line.size}`} className={`of-cart-line ${out || over ? 'has-issue' : ''}`}>
                    <Link href={`/products/${line.product.slug}`} className="of-cart-thumb" style={{ background: `linear-gradient(150deg, ${shade(tint, 0.6)}, ${tint})` }} aria-label={`${line.product.brand} ${line.product.name}`}><Cut image={line.product.image} alt={`${line.product.brand} ${line.product.name}`} sizes="140px" /></Link>
                    <div className="of-cart-info">
                      <small>{line.product.brand}</small>
                      <Link href={`/products/${line.product.slug}`}><h3>{line.product.name}</h3></Link>
                      <p>{line.size} · {money(line.product.price)} each</p>
                      {(out || over) && <p className="of-cart-warn" role="alert"><AlertTriangle aria-hidden="true" /> {out ? 'This size is out of stock. Remove it to continue.' : `Only ${max} available in this size.`}</p>}
                      <div className="of-cart-controls">
                        <div className="of-qty" role="group" aria-label={`Quantity for ${line.product.name}`}>
                          <button type="button" onClick={() => setQty(index, line.qty - 1)} disabled={line.qty <= 1} aria-label="Decrease quantity"><Minus aria-hidden="true" /></button>
                          <output aria-live="polite">{line.qty}</output>
                          <button type="button" onClick={() => setQty(index, line.qty + 1)} disabled={line.qty >= max} aria-label="Increase quantity"><Plus aria-hidden="true" /></button>
                        </div>
                        <button type="button" className="of-cart-link" onClick={() => saveForLater(line)}><BookmarkPlus aria-hidden="true" /> Save for later</button>
                        <button type="button" className="of-cart-link is-danger" onClick={() => save(lines.filter((_, i) => i !== index))} aria-label={`Remove ${line.product.name}`}><Trash2 aria-hidden="true" /> Remove</button>
                      </div>
                    </div>
                    <b className="of-cart-price">{money(line.product.price * line.qty)}</b>
                  </li>
                );
              })}
            </ul>
            <aside className="of-cart-summary" aria-label="Order summary">
              <h2>Order summary</h2>
              <dl>
                <div><dt>Items</dt><dd>{items}</dd></div>
                <div><dt>Subtotal</dt><dd>{money(subtotal)}</dd></div>
                <div><dt>Delivery</dt><dd>Confirmed at checkout</dd></div>
                <div className="is-total"><dt>Estimated total</dt><dd>{money(subtotal)}</dd></div>
              </dl>
              {blocked.length > 0 ? <button type="button" className="of-cart-cta is-disabled" disabled>Fix the items marked above</button> : <Link className="of-cart-cta" href="/checkout">Continue to checkout ↗</Link>}
              <p>Delivery rates are not configured yet, so they are not added here. Checkout is a demonstration flow and collects no payment details.</p>
              <Link className="of-cart-continue" href="/shop">← Keep shopping</Link>
            </aside>
          </div>
        </div>
      )}
    </>
  );
}
