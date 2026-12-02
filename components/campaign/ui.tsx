'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { Check, Heart, ShoppingCart } from 'lucide-react';
import type { Product } from '@/lib/catalog';
import { addCartItem, readWishlist, toggleWishlistItem } from '@/lib/client-store';
import { cutoutKey, cutoutOf } from '@/lib/campaign';
import cutoutSizes from '@/lib/cutout-sizes.json';
import { syncWishlistItemAction } from '@/app/actions/wishlist';

const dims = cutoutSizes as unknown as Record<string, [number, number]>;

/** A real product photograph with its studio background removed (falls back to the original photo). */
export function Cut({ image, alt = '', className = '', priority = false, sizes = '(max-width:700px) 60vw, 28vw' }: { image: string; alt?: string; className?: string; priority?: boolean; sizes?: string }) {
  const src = cutoutOf(image);
  if (!src) {
    return <Image src={image} alt={alt} width={736} height={736} sizes={sizes} priority={priority} className={`of-cut of-cut-flat ${className}`} />;
  }
  const [w, h] = dims[cutoutKey(image)] || [800, 600];
  return <Image src={src} alt={alt} width={w} height={h} sizes={sizes} priority={priority} className={`of-cut ${className}`} />;
}

/** Pill button that opens an inline size chooser, then adds the chosen size to the real cart. */
export function QuickAdd({ product, label = 'Add to cart', className = '', withIcon = true }: { product: Product; label?: string; className?: string; withIcon?: boolean }) {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const [message, setMessage] = useState('');
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (event: MouseEvent) => { if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false); };
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey); };
  }, [open]);

  function choose(size: string) {
    const result = addCartItem(product, size);
    if (result.ok) {
      setDone(true); setMessage(''); setOpen(false);
      window.setTimeout(() => setDone(false), 1800);
    } else {
      setMessage(result.message);
    }
  }

  return (
    <div className="of-qa" ref={ref}>
      <button type="button" className={`of-qa-btn ${className}`} aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        {done ? <><Check aria-hidden="true" /> Added</> : <>{withIcon && <ShoppingCart aria-hidden="true" />} {label}</>}
      </button>
      {open && (
        <div className="of-qa-pop" role="group" aria-label={`Choose a size for ${product.name}`}>
          <span>EU size</span>
          <div>
            {product.sizes.map((size) => {
              const out = Boolean(product.stock && (product.stock[size] ?? 0) <= 0);
              return <button type="button" key={size} disabled={out} onClick={() => choose(size)} aria-label={`${size}${out ? ' unavailable' : ''}`}>{size.replace('EU ', '')}</button>;
            })}
          </div>
          {message && <p role="alert">{message}</p>}
        </div>
      )}
    </div>
  );
}

export function WishButton({ product, className = '' }: { product: Product; className?: string }) {
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    const read = () => setSaved(readWishlist().some((item) => item.id === product.id));
    read();
    window.addEventListener('outform:store-updated', read);
    window.addEventListener('storage', read);
    return () => { window.removeEventListener('outform:store-updated', read); window.removeEventListener('storage', read); };
  }, [product.id]);
  function toggle() {
    const result = toggleWishlistItem(product);
    setSaved(result.saved);
    void syncWishlistItemAction(product.id, result.saved).catch(() => undefined);
  }
  return (
    <button type="button" className={`of-wish ${saved ? 'is-saved' : ''} ${className}`} onClick={toggle} aria-pressed={saved} aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}>
      <Heart aria-hidden="true" fill={saved ? 'currentColor' : 'none'} />
    </button>
  );
}

export function useMediaPageSize(desktop: number, tablet: number, mobile: number) {
  const [size, setSize] = useState(desktop);
  useEffect(() => {
    const decide = () => setSize(window.innerWidth >= 1100 ? desktop : window.innerWidth >= 700 ? tablet : mobile);
    decide();
    window.addEventListener('resize', decide);
    return () => window.removeEventListener('resize', decide);
  }, [desktop, tablet, mobile]);
  return size;
}
