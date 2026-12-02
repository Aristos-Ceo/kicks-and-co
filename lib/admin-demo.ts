import { products, brands } from './catalog';

/* Demo workspace data. Seeded from the real local catalogue; everything else is clearly demonstration data. */
export type DemoProduct = { id: string; slug: string; name: string; brand: string; category: string; price: number; sku: string; status: 'active' | 'draft' | 'archived'; image: string; stock: Record<string, number>; featured: boolean; description: string };
export type OrderStatus = 'processing' | 'packed' | 'shipped' | 'delivered' | 'cancelled';
export type PaymentStatus = 'paid' | 'pending' | 'refunded';
export type DemoOrder = { id: string; number: string; customerId: string; date: string; status: OrderStatus; payment: PaymentStatus; items: { productId: string; size: string; qty: number }[]; timeline: { label: string; at: string }[]; city: string };
export type DemoCustomer = { id: string; name: string; email: string; phone: string; city: string; status: 'active' | 'new' | 'inactive'; joined: string };
export type Taxon = { id: string; name: string; slug: string; description: string };
export type Promo = { id: string; kind: 'banner' | 'campaign' | 'discount'; title: string; detail: string; active: boolean };
export type Settings = { storeName: string; supportEmail: string; currency: string; lowStock: number; freeShippingOver: number; guestCheckout: boolean; emailReceipts: boolean; maintenance: boolean };
export type Activity = { id: string; text: string; at: string };
export type DemoState = { products: DemoProduct[]; orders: DemoOrder[]; customers: DemoCustomer[]; categories: Taxon[]; brands: Taxon[]; collections: Taxon[]; promos: Promo[]; subscribers: { email: string; at: string }[]; messages: { id: string; from: string; subject: string; body: string; read: boolean; at: string }[]; settings: Settings; activity: Activity[] };

function rng(seed: number) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const slugify = (v: string) => v.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const iso = (daysAgo: number, hour = 10) => { const d = new Date(Date.UTC(2026, 10, 25, hour)); d.setUTCDate(d.getUTCDate() - daysAgo); return d.toISOString(); };

const FIRST = ['Adaeze', 'Tunde', 'Ngozi', 'Chidi', 'Amara', 'Seun', 'Ife', 'Kelechi', 'Yemi', 'Zainab', 'Emeka', 'Bisi', 'Tola', 'Uche', 'Halima', 'Dayo'];
const LAST = ['Okafor', 'Balogun', 'Adeyemi', 'Eze', 'Bello', 'Nwosu', 'Ogunleye', 'Ibrahim', 'Okonkwo', 'Afolabi', 'Danjuma', 'Obi'];
const CITIES = ['Lagos', 'Abuja', 'Port Harcourt', 'Ibadan', 'Enugu', 'Kano', 'Benin City'];

export function seedState(): DemoState {
  const r = rng(2026);
  const prods: DemoProduct[] = products.map((p, i) => {
    const stock: Record<string, number> = {};
    p.sizes.forEach((size) => { stock[size] = p.stock?.[size] ?? Math.floor(r() * 15); });
    if (i % 17 === 3) Object.keys(stock).forEach((k) => { stock[k] = 0; });
    if (i % 11 === 5) Object.keys(stock).forEach((k) => { stock[k] = Math.min(stock[k], 2); });
    return { id: p.id, slug: p.slug, name: p.name, brand: p.brand, category: p.category, price: p.price, sku: `OF-${p.brand.slice(0, 3).toUpperCase()}-${String(i + 1).padStart(3, '0')}`, status: i % 23 === 7 ? 'draft' : 'active', image: p.image, stock, featured: i % 9 === 0, description: p.description.split('\n\n')[0] };
  });
  const customers: DemoCustomer[] = Array.from({ length: 28 }, (_, i) => {
    const name = `${FIRST[i % FIRST.length]} ${LAST[(i * 5) % LAST.length]}`;
    return { id: `cus_${i + 1}`, name, email: `${name.toLowerCase().replace(' ', '.')}@example.com`, phone: `+234 80${Math.floor(r() * 9)} ${String(Math.floor(r() * 900) + 100)} ${String(Math.floor(r() * 9000) + 1000)}`, city: CITIES[i % CITIES.length], status: i % 9 === 4 ? 'inactive' : i > 22 ? 'new' : 'active', joined: iso(10 + i * 9) };
  });
  const statuses: OrderStatus[] = ['delivered', 'delivered', 'shipped', 'packed', 'processing', 'delivered', 'cancelled'];
  const orders: DemoOrder[] = Array.from({ length: 46 }, (_, i) => {
    const status = statuses[i % statuses.length];
    const lines = Array.from({ length: 1 + Math.floor(r() * 3) }, () => { const p = prods[Math.floor(r() * prods.length)]; return { productId: p.id, size: Object.keys(p.stock)[Math.floor(r() * Object.keys(p.stock).length)] || 'EU 42', qty: 1 + Math.floor(r() * 2) }; });
    const day = Math.floor(i * 0.65);
    const steps = ['Order placed', 'Payment confirmed', 'Packed', 'Shipped', 'Delivered'];
    const reached = status === 'processing' ? 2 : status === 'packed' ? 3 : status === 'shipped' ? 4 : status === 'delivered' ? 5 : 1;
    const customer = customers[Math.floor(r() * customers.length)];
    return { id: `ord_${i + 1}`, number: `OF-${24100 + i}`, customerId: customer.id, date: iso(day, 9 + (i % 9)), status, payment: status === 'cancelled' ? 'refunded' : i % 8 === 2 ? 'pending' : 'paid', items: lines, city: customer.city, timeline: steps.slice(0, reached).map((label, k) => ({ label: status === 'cancelled' && k === reached - 1 ? 'Order placed' : label, at: iso(day - k * 0.3 > 0 ? day - k * 0.3 : 0, 9 + k) })).concat(status === 'cancelled' ? [{ label: 'Cancelled and refunded', at: iso(Math.max(0, day - 1), 15) }] : []) };
  });
  const cats: Taxon[] = ['Lifestyle', 'Running', 'Basketball', 'Classics', 'Outdoor', 'Skate'].map((n, i) => ({ id: `cat_${i}`, name: n, slug: slugify(n), description: `The ${n.toLowerCase()} edit.` }));
  const brs: Taxon[] = brands.map((n, i) => ({ id: `brd_${i}`, name: n, slug: slugify(n), description: `${n} in the Kicks and Co. rotation.` }));
  const cols: Taxon[] = [['The Daily Rotation', 'Everyday forms. No second thoughts.'], ['Court Culture', 'A legacy that keeps moving.'], ['Off the Grid', 'Technical shapes. Different routes.'], ['The Classics', 'The silhouettes that stay with us.']].map(([n, d], i) => ({ id: `col_${i}`, name: n, slug: slugify(n), description: d }));
  return {
    products: prods, orders, customers, categories: cats, brands: brs, collections: cols,
    promos: [
      { id: 'pr1', kind: 'banner', title: 'Homepage hero: Five selected forms', detail: 'Rotating hero with five featured sneakers.', active: true },
      { id: 'pr2', kind: 'banner', title: 'Collection hero: Latest footwear', detail: 'Claw-grabber campaign poster.', active: true },
      { id: 'pr3', kind: 'campaign', title: 'Summer trainers', detail: 'Wreath editorial on the collections page.', active: true },
      { id: 'pr4', kind: 'discount', title: 'WELCOME10', detail: '10% off the first order (demonstration code).', active: false },
      { id: 'pr5', kind: 'discount', title: 'FREESHIP', detail: 'Free delivery over the threshold.', active: true },
    ],
    subscribers: Array.from({ length: 12 }, (_, i) => ({ email: `reader${i + 1}@example.com`, at: iso(i * 3) })),
    messages: [
      { id: 'm1', from: 'Ife Adeyemi', subject: 'Size question: Samba OG', body: 'Do the Samba OG run true to size? I usually wear EU 42.', read: false, at: iso(0, 8) },
      { id: 'm2', from: 'Tunde Balogun', subject: 'Delivery to Abuja', body: 'How many days for delivery to Abuja?', read: true, at: iso(2, 14) },
      { id: 'm3', from: 'Amara Eze', subject: 'Exchange request', body: 'Can I exchange a pair for a different size?', read: false, at: iso(4, 11) },
    ],
    settings: { storeName: 'KICKS AND CO.', supportEmail: 'hello@kicksandco.example', currency: 'NGN', lowStock: 5, freeShippingOver: 300000, guestCheckout: true, emailReceipts: true, maintenance: false },
    activity: [
      { id: 'a1', text: 'Order OF-24103 marked as shipped', at: iso(0, 9) },
      { id: 'a2', text: 'Air Jordan 4 Retro stock updated', at: iso(1, 16) },
      { id: 'a3', text: 'New customer registered', at: iso(1, 11) },
      { id: 'a4', text: 'Campaign "Summer trainers" published', at: iso(3, 13) },
    ],
  };
}

export const totalStock = (p: DemoProduct) => Object.values(p.stock).reduce((a, b) => a + b, 0);
export const stockState = (p: DemoProduct, low: number): 'out' | 'low' | 'ok' => { const t = totalStock(p); return t === 0 ? 'out' : t <= low * Math.max(1, Object.keys(p.stock).length) / 2 ? 'low' : 'ok'; };
export const orderTotal = (o: DemoOrder, ps: DemoProduct[]) => o.items.reduce((sum, l) => sum + (ps.find((p) => p.id === l.productId)?.price || 0) * l.qty, 0);
export const ngn = (n: number) => `₦${Math.round(n).toLocaleString('en-NG')}`;
export const fmtDate = (v: string) => new Date(v).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' });
export { slugify };
