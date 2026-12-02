'use client';

import Link from 'next/link';
import { Heart, ArrowUpRight, Check } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Product } from '@/lib/catalog';
import { money } from '@/lib/catalog';
import { syncWishlistItemAction } from '@/app/actions/wishlist';
import { Cut } from './campaign/ui';
import { shade, tintOf } from '@/lib/campaign';

type CartLine = { product: Product; qty: number; size: string };

function updateStore() {
  window.dispatchEvent(new Event('outform:store-updated'));
}

export default function ProductCard({ product }: { product: Product }) {
  const [saved, setSaved] = useState(false);
  const [showSizes, setShowSizes] = useState(false);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const readSaved = () => {
      try {
        const wishlist = JSON.parse(localStorage.getItem('outform-wishlist') || '[]') as Product[];
        setSaved(wishlist.some((item) => item.id === product.id));
      } catch {
        setSaved(false);
      }
    };
    readSaved();
    window.addEventListener('outform:store-updated', readSaved);
    window.addEventListener('storage', readSaved);
    return () => { window.removeEventListener('outform:store-updated', readSaved); window.removeEventListener('storage', readSaved); };
  }, [product.id]);

  function toggleWishlist() {
    try {
      const wishlist = JSON.parse(localStorage.getItem('outform-wishlist') || '[]') as Product[];
      const next = wishlist.some((item) => item.id === product.id)
        ? wishlist.filter((item) => item.id !== product.id)
        : [...wishlist, product];
      localStorage.setItem('outform-wishlist', JSON.stringify(next));
      const isSaved = next.some((item) => item.id === product.id);
      setSaved(isSaved);
      updateStore();
      void syncWishlistItemAction(product.id, isSaved).catch(() => undefined);
    } catch {
      setSaved(false);
    }
  }

  function addToBag(size: string) {
    try {
      const cart = JSON.parse(localStorage.getItem('outform-cart') || '[]') as CartLine[];
      const existing = cart.find((line) => line.product.id === product.id && line.size === size);
      if (existing) existing.qty += 1;
      else cart.push({ product, qty: 1, size });
      localStorage.setItem('outform-cart', JSON.stringify(cart));
      updateStore();
      setAdded(true);
      setShowSizes(false);
      window.setTimeout(() => setAdded(false), 1800);
    } catch {
      setAdded(false);
    }
  }

  return (
    <article className="product-card">
      <Link href={`/products/${product.slug}`} className="product-image of-pc-image" style={{ background: `linear-gradient(150deg, ${shade(tintOf(product.image), 0.7)}, ${shade(tintOf(product.image), 0.3)})` }}>
        <Cut image={product.image} alt={`${product.brand} ${product.name} sneaker`} sizes="(max-width:700px) 50vw, (max-width:1100px) 33vw, 25vw" />
        <span>{product.tag || product.category.toUpperCase()}</span>
      </Link>
      <button className="wish-button" onClick={toggleWishlist} aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`} aria-pressed={saved}><Heart fill={saved ? 'currentColor' : 'none'} /></button>
      <div className="product-info"><div><span>{product.brand.toUpperCase()}</span><h3><Link href={`/products/${product.slug}`}>{product.name}</Link></h3></div><b>{money(product.price)}</b></div>
      {showSizes && <div className="quick-size-panel"><span>SELECT EU SIZE</span><div>{product.sizes.map((size) => <button key={size} disabled={Boolean(product.stock && (product.stock[size] ?? 0) <= 0)} onClick={() => addToBag(size)}>{size.replace('EU ', '')}</button>)}</div></div>}
      <button className="quick-add" onClick={() => setShowSizes((value) => !value)} aria-expanded={showSizes}>{added ? <><Check size={13} /> ADDED</> : showSizes ? 'CLOSE SIZES' : 'QUICK ADD / SELECT SIZE'} <ArrowUpRight /></button>
    </article>
  );
}
