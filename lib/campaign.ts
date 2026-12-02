import colours from './product-colors.json';
import type { Product } from './catalog';

/** Cutout key for a product image path, e.g. "/assets/Products/New%20Balance/1.jpg" -> "New_Balance/1". */
export function cutoutKey(image: string): string {
  let s = image;
  try { s = decodeURIComponent(image); } catch { /* keep raw path */ }
  return s
    .replace(/^\/assets\//, '')
    .replace(/^Products\//, '')
    .replace(/^Interactive hero\//, 'hero/')
    .replace(/\.(jpg|jpeg|png|webp)$/i, '')
    .replace(' (2)', '-b')
    .replace(/ /g, '_');
}

const palette = colours as Record<string, string>;

/** Transparent-background version of a product photograph, or null when none was generated. */
export function cutoutOf(image: string): string | null {
  const key = cutoutKey(image);
  return key in palette ? `/assets/cutouts/${key}.webp` : null;
}

const NEUTRAL = '#aab4be';
const PASTELS = ['#7fb6e8', '#e58aa6', '#8fd1b0', '#f0b46a', '#a99be0', '#e6d36a'];

/** Dominant colour sampled from the real photograph; white/grey shoes get a stable pastel so tiles stay colourful. */
export function tintOf(image: string): string {
  const key = cutoutKey(image);
  const sampled = palette[key];
  if (sampled && sampled !== NEUTRAL) return sampled;
  let h = 0;
  for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
  return PASTELS[h % PASTELS.length];
}

export function brandSlug(brand: string) {
  return brand.toLowerCase().replaceAll(' ', '-');
}

export function pickBySlug(catalog: Product[], slugs: string[]): Product[] {
  return slugs.map((slug) => catalog.find((p) => p.slug === slug)).filter((p): p is Product => Boolean(p));
}

export function pickByBrand(catalog: Product[], brand: string, count: number): Product[] {
  return catalog.filter((p) => p.brand === brand).slice(0, count);
}

/** Shift a hex colour lighter (+) or darker (-). */
export function shade(hex: string, amount: number): string {
  const n = parseInt(hex.replace('#', ''), 16);
  const f = (v: number) => Math.max(0, Math.min(255, Math.round(v + (amount >= 0 ? (255 - v) * amount : v * amount))));
  const r = f((n >> 16) & 255), g = f((n >> 8) & 255), b = f(n & 255);
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}

/** Per-brand campaign accents used by the brand and product pages. */
export const brandAccent: Record<string, { bg: string; ink: string; accent: string; word: string }> = {
  Nike: { bg: '#b3122b', ink: '#ffffff', accent: '#ffd0c8', word: 'NIKE' },
  Adidas: { bg: '#10389b', ink: '#ffffff', accent: '#b9cbff', word: 'ADIDAS' },
  Jordan: { bg: '#a50f1f', ink: '#ffffff', accent: '#ffc9c9', word: 'JORDAN' },
  'New Balance': { bg: '#25303d', ink: '#ffffff', accent: '#c9d4e0', word: 'NEW BALANCE' },
  ASICS: { bg: '#0b2a63', ink: '#ffffff', accent: '#ffb88a', word: 'ASICS' },
  Puma: { bg: '#141414', ink: '#ffffff', accent: '#e8ff3a', word: 'PUMA' },
  Salomon: { bg: '#2c3a2f', ink: '#ffffff', accent: '#d7e8a0', word: 'SALOMON' },
  Converse: { bg: '#8c1b23', ink: '#ffffff', accent: '#f4e8d0', word: 'CONVERSE' },
  Vans: { bg: '#161616', ink: '#ffffff', accent: '#ffd23a', word: 'VANS' },
  HOKA: { bg: '#103b5b', ink: '#ffffff', accent: '#ffd36b', word: 'HOKA' },
};

function hash(value: string) { let h = 7; for (const ch of value) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; }

/**
 * Contextual recommendations: same brand first, then same category / tag, then similar price.
 * A small deterministic per-product offset keeps neighbouring products from showing identical sets.
 */
export function recommend(catalog: Product[], current: Product, count: number, opts: { brandWeight?: number; categoryWeight?: number } = {}): Product[] {
  const { brandWeight = 100, categoryWeight = 40 } = opts;
  return catalog
    .filter((item) => item.id !== current.id)
    .map((item) => {
      const price = 1 - Math.min(1, Math.abs(item.price - current.price) / Math.max(current.price, 1));
      const score = (item.brand === current.brand ? brandWeight : 0) + (item.category === current.category ? categoryWeight : 0) + (item.tag && item.tag === current.tag ? 8 : 0) + price * 12 + (hash(`${current.id}:${item.id}`) % 100) / 25;
      return { item, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .map((entry) => entry.item);
}
