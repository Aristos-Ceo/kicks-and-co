'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { Heart, ArrowUpRight, Truck, RefreshCw, ShieldCheck, Check, Minus, Plus } from 'lucide-react';
import type { Product } from '@/lib/catalog';
import { money, products as localProducts } from '@/lib/catalog';
import RecentlyViewed from './recently-viewed';
import { ProductPoster, RelatedRows, DiagonalRow, PlinthBand } from './campaign/product-campaign';
import { recommend } from '@/lib/campaign';
import ProductPosters from './campaign/product-posters';
import { syncWishlistItemAction } from '@/app/actions/wishlist';

type CartLine = { product: Product; qty: number; size: string };

function notifyStoreUpdate() { window.dispatchEvent(new Event('outform:store-updated')); }

export default function ProductDetail({ product: p, catalog, initialSaved = false }: { product: Product; catalog?: Product[]; initialSaved?: boolean }) {
  const [size, setSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [saved, setSaved] = useState(initialSaved);
  const [error, setError] = useState('');
  const availableStock = size && p.stock ? p.stock[size] ?? 0 : undefined;
  const maximumQuantity = typeof availableStock === 'number' ? Math.max(1, availableStock) : 10;
  const mood = useMemo(() => recommend(catalog || localProducts, p, 9, { brandWeight: 30, categoryWeight: 60 }), [catalog, p]);
  const latest = useMemo(() => recommend(catalog || localProducts, p, 5, { brandWeight: 200, categoryWeight: 10 }), [catalog, p]);
  const related = useMemo(() => recommend(catalog || localProducts, p, 3), [catalog, p]);

  useEffect(() => {
    const readSaved = () => {
      try {
        const wishlist = JSON.parse(localStorage.getItem('outform-wishlist') || '[]') as Product[];
        const exists = wishlist.some((item) => item.id === p.id);
        if (initialSaved && !exists) {
          wishlist.push(p);
          localStorage.setItem('outform-wishlist', JSON.stringify(wishlist));
        }
        setSaved(exists || initialSaved);
      } catch {
        setSaved(initialSaved);
      }
    };
    readSaved();
    try {
      const history = JSON.parse(localStorage.getItem('outform-recently-viewed') || '[]') as string[];
      localStorage.setItem('outform-recently-viewed', JSON.stringify([p.slug, ...history.filter((slug) => slug !== p.slug)].slice(0, 8)));
    } catch { /* Keep the product page usable when browser storage is unavailable. */ }
    window.addEventListener('storage', readSaved);
    window.addEventListener('outform:store-updated', readSaved);
    return () => { window.removeEventListener('storage', readSaved); window.removeEventListener('outform:store-updated', readSaved); };
  }, [p, initialSaved]);

  function add() {
    if (!size) { setError('Choose an available size before adding this pair.'); return; }
    if (p.stock && (p.stock[size] ?? 0) <= 0) { setError('That size is currently unavailable.'); return; }
    if (p.stock && quantity > (p.stock[size] ?? 0)) { setError('The selected quantity exceeds the available demonstration stock.'); return; }
    try {
      const cart = JSON.parse(localStorage.getItem('outform-cart') || '[]') as CartLine[];
      const existing = cart.find((line) => line.product.id === p.id && line.size === size);
      if (existing) existing.qty += quantity;
      else cart.push({ product: p, qty: quantity, size });
      localStorage.setItem('outform-cart', JSON.stringify(cart));
      notifyStoreUpdate();
      setAdded(true);
      setError('');
      window.setTimeout(() => setAdded(false), 2400);
    } catch {
      setError('The bag could not be updated in this browser. Please try again.');
    }
  }

  function toggleWishlist() {
    try {
      const wishlist = JSON.parse(localStorage.getItem('outform-wishlist') || '[]') as Product[];
      const exists = wishlist.some((item) => item.id === p.id);
      const next = exists ? wishlist.filter((item) => item.id !== p.id) : [...wishlist, p];
      localStorage.setItem('outform-wishlist', JSON.stringify(next));
      setSaved(!exists);
      void syncWishlistItemAction(p.id, !exists).catch(() => undefined);
      notifyStoreUpdate();
    } catch {
      setError('Your wishlist could not be updated in this browser.');
    }
  }

  return <>
    <div className="product-breadcrumb"><Link href="/shop">SHOP</Link><span>/</span><Link href={`/brands/${p.brand.toLowerCase().replaceAll(' ', '-')}`}>{p.brand.toUpperCase()}</Link><span>/</span><b>{p.name.toUpperCase()}</b></div>
    <section className="product-detail-experience">
      <div className="product-gallery of-pdp-gallery"><ProductPoster product={p} /><div className="product-gallery-caption"><span>THE SILHOUETTE / {p.category.toUpperCase()}</span><span>{p.brand.toUpperCase()} / KICKS AND CO. SELECT</span></div></div>
      <div className="product-purchase-panel"><span className="eyebrow">{p.brand.toUpperCase()} / KICKS AND CO. SELECT</span><h1>{p.name}</h1><div className="purchase-price">{money(p.price)} <span>PRICE DISPLAYED IN NGN</span></div><p className="purchase-description">{p.description.split('\n\n')[0]}</p>
        <div className="purchase-category"><span>THE CATEGORY</span><b>{p.category.toUpperCase()}</b></div>
        <div className="size-heading"><b>SELECT YOUR SIZE</b><Link href="/size-guide">SIZE GUIDE ↗</Link></div>
        <div className="size-grid">{p.sizes.map((item) => <button type="button" className={`${size === item ? 'selected' : ''} ${p.stock && (p.stock[item] ?? 0) <= 0 ? 'unavailable' : ''}`} disabled={Boolean(p.stock && (p.stock[item] ?? 0) <= 0)} onClick={() => { setSize(item); setQuantity(1); setError(''); }} key={item} aria-pressed={size === item} aria-label={`${item}${p.stock && (p.stock[item] ?? 0) <= 0 ? ' unavailable' : ''}`}>{item.replace('EU ', '')}</button>)}</div>
        <p className="size-note">{p.stock ? `Demonstration stock for this size: ${availableStock ?? 0}. Verify inventory before any live order.` : 'EU sizing · Use the size guide as a reference. Fit can vary by model.'}</p>
        <div className="product-quantity-control"><span>QUANTITY</span><div><button type="button" onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="Decrease quantity"><Minus /></button><strong>{quantity}</strong><button type="button" onClick={() => setQuantity((value) => Math.min(maximumQuantity, value + 1))} aria-label="Increase quantity"><Plus /></button></div></div>
        {error && <p className="form-message" role="alert">{error}</p>}
        <div className="product-primary-actions"><button className="button button-dark" onClick={add}>{added ? <><Check /> ADDED TO BAG</> : 'ADD TO BAG'} <ArrowUpRight /></button><button className={`product-save-button ${saved ? 'is-saved' : ''}`} onClick={toggleWishlist} aria-pressed={saved}><Heart fill={saved ? 'currentColor' : 'none'} /><span>{saved ? 'SAVED' : 'SAVE'}</span></button></div>
        <div className="product-trust-notes"><div><Truck /><span><b>DELIVERY INFORMATION</b><small>Delivery zones and rates will be confirmed before live orders.</small></span></div><div><RefreshCw /><span><b>RETURNS & EXCHANGES</b><small>Review the draft policy and confirm final terms before purchase.</small></span></div><div><ShieldCheck /><span><b>DEMO STORE DISCLOSURE</b><small>This catalogue is a preview. No payment is collected on checkout.</small></span></div></div>
        <div className="product-accordions"><details open><summary>STYLE NOTES <span>＋</span></summary><p>{p.styleNotes}</p><p>{p.rotationNotes}</p></details><details><summary>THE DETAILS <span>＋</span></summary>{p.details.map((detail) => <p key={detail}>{detail}</p>)}</details><details><summary>PRODUCT INFORMATION <span>＋</span></summary><p>Product descriptions are Kicks and Co. editorial styling notes, not manufacturer technical specifications. Exact colourway, materials, fit and availability must be confirmed against the physical product before commercial sale.</p></details></div>
      </div>
    </section>
    <section className="product-aftercare-band"><span className="eyebrow">THE KICKS AND CO. STANDARD</span><h2>GOOD FORM IS<br/><em>PERSONAL.</em></h2><p>Find the pair that works with your pace, your proportions and your point of view. Build a rotation that feels like yours.</p><Link href="/collections">EXPLORE THE COLLECTIONS ↗</Link></section>
    <ProductPosters product={p} items={catalog || localProducts} />
    <RelatedRows rows={related} />
    <DiagonalRow items={mood} />
    <PlinthBand items={latest} brand={p.brand} />
    <RecentlyViewed products={catalog || localProducts} />
    <div className="mobile-product-bar"><span>{money(p.price)}</span><button onClick={add}>{added ? 'ADDED ✓' : 'ADD TO BAG ↗'}</button></div>
  </>;
}
