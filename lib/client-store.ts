import type { Product } from '@/lib/catalog';

export type CartLine = { product: Product; qty: number; size: string };

function notifyStoreUpdate() {
  if (typeof window !== 'undefined') window.dispatchEvent(new Event('outform:store-updated'));
}

export function readCart(): CartLine[] {
  if (typeof window === 'undefined') return [];
  try {
    const value = JSON.parse(window.localStorage.getItem('outform-cart') || '[]');
    if (!Array.isArray(value)) return [];
    return value.filter((line): line is CartLine => !!line && typeof line === 'object' && !!line.product?.id && typeof line.size === 'string' && Number.isInteger(line.qty) && line.qty > 0);
  } catch { return []; }
}

export function writeCart(lines: CartLine[]) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem('outform-cart', JSON.stringify(lines));
  notifyStoreUpdate();
}

export function addCartItem(product: Product, size: string) {
  const lines = readCart();
  const existing = lines.find(line => line.product.id === product.id && line.size === size);
  const available = product.stock === undefined ? undefined : Number(product.stock[size] ?? 0);
  const limit = Math.min(10, available === undefined ? 10 : Math.max(0, available));
  if (limit < 1) return { ok: false as const, message: 'That size is currently unavailable.' };
  if ((existing?.qty || 0) >= limit) return { ok: false as const, message: available === undefined ? 'The maximum quantity per size is 10.' : `Only ${limit} unit${limit === 1 ? '' : 's'} of this size are available.` };
  if (existing) existing.qty += 1;
  else lines.push({ product, qty: 1, size });
  writeCart(lines);
  return { ok: true as const, lines };
}

export function readWishlist(): Product[] {
  if (typeof window === 'undefined') return [];
  try {
    const value = JSON.parse(window.localStorage.getItem('outform-wishlist') || '[]');
    return Array.isArray(value) ? value.filter((product): product is Product => !!product && typeof product === 'object' && !!product.id) : [];
  } catch { return []; }
}

export function writeWishlist(items: Product[]) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem('outform-wishlist', JSON.stringify(items));
  notifyStoreUpdate();
}

export function toggleWishlistItem(product: Product) {
  const current = readWishlist();
  const exists = current.some(item => item.id === product.id);
  const items = exists ? current.filter(item => item.id !== product.id) : [...current, product];
  writeWishlist(items);
  return { items, saved: !exists };
}

export function readRecentlyViewed(): Product[] {
  if (typeof window === 'undefined') return [];
  try { const value = JSON.parse(window.localStorage.getItem('outform-recently-viewed') || '[]'); return Array.isArray(value) ? value.filter((product): product is Product => !!product && typeof product === 'object' && !!product.id) : []; } catch { return []; }
}
export function writeRecentlyViewed(product: Product) {
  if (typeof window === 'undefined') return;
  const next = [product, ...readRecentlyViewed().filter(item => item.id !== product.id)].slice(0, 8);
  window.localStorage.setItem('outform-recently-viewed', JSON.stringify(next));
  window.dispatchEvent(new Event('outform:recent-updated'));
}
