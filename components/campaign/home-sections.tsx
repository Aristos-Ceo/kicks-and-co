'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { money, type Product } from '@/lib/catalog';
import { shade, tintOf } from '@/lib/campaign';
import NewsletterForm from '../newsletter-form';
import { Cut, QuickAdd } from './ui';

const NOTES: Record<string, string> = { Lifestyle: 'Everyday forms', Running: 'Cushioned miles', Basketball: 'Court heritage', Classics: 'Stay-forever shapes', Outdoor: 'Trail and utility', Skate: 'Street originals' };

/** Homepage: editorial category list. Hovering a row reveals a real pair from that category. */
export function HomeCategoryList({ items }: { items: Product[] }) {
  const cats = Object.keys(NOTES);
  return (
    <section className="kc-cats" aria-labelledby="kc-cats-h">
      <header><span>SHOP BY CATEGORY</span><h2 id="kc-cats-h" className="kc-h">Six ways to <em>wear them.</em></h2><p>Start with the kind of shoe you reach for, then explore the pairs inside.</p></header>
      <ol>{cats.map((c, i) => { const own = items.filter((p) => p.category === c); const hero = own[0]; if (!hero) return null; return (
        <li key={c}><Link href={`/categories/${c.toLowerCase()}`}><b>{String(i + 1).padStart(2, '0')}</b><strong>{c}</strong><small>{NOTES[c]}</small><em>{own.length} pairs <ArrowUpRight aria-hidden="true" /></em>
          <span className="pv" aria-hidden="true" style={{ background: `linear-gradient(150deg, ${shade(tintOf(hero.image), 0.6)}, ${tintOf(hero.image)})` }}><Cut image={hero.image} alt="" sizes="260px" /></span></Link></li>); })}</ol>
    </section>
  );
}

/** Homepage: latest drops carousel (real catalogue, working Add to cart). */
export function HomeDrops({ items }: { items: Product[] }) {
  const track = useRef<HTMLUListElement>(null);
  const fresh = items.slice(-10).reverse();
  const go = (d: number) => track.current?.scrollBy({ left: d * 320, behavior: 'smooth' });
  return (
    <section className="kc-drops" aria-labelledby="kc-drops-h">
      <header><div><span>NEW ARRIVALS</span><h2 id="kc-drops-h" className="kc-h">Latest <em>drops.</em></h2></div>
        <div className="nav"><Link href="/new-arrivals">See all new arrivals <ArrowUpRight aria-hidden="true" /></Link><button type="button" onClick={() => go(-1)} aria-label="Previous"><ChevronLeft aria-hidden="true" /></button><button type="button" onClick={() => go(1)} aria-label="Next"><ChevronRight aria-hidden="true" /></button></div></header>
      <ul ref={track} tabIndex={0} aria-label="Latest drops">{fresh.map((p) => { const t = tintOf(p.image); return (
        <li key={p.id}><Link href={`/products/${p.slug}`} className="im" style={{ background: `linear-gradient(150deg, ${shade(t, 0.65)}, ${shade(t, 0.2)})` }}><Cut image={p.image} alt={`${p.brand} ${p.name}`} sizes="300px" /></Link><small>{p.brand}</small><Link href={`/products/${p.slug}`}><b>{p.name}</b></Link><span>{money(p.price)}</span><QuickAdd product={p} className="kc-add" /></li>); })}</ul>
    </section>
  );
}

/** Homepage: brand introduction (zig-zag), with real counts only. */
export function HomeBrandIntro({ items }: { items: Product[] }) {
  const labels = new Set(items.map((p) => p.brand)).size; const cats = new Set(items.map((p) => p.category)).size;
  const hero = items.find((p) => p.slug === 'jordan-air-jordan-4-retro') || items[0];
  return (
    <section className="kc-intro" aria-labelledby="kc-intro-h">
      <div className="art"><span className="ring" aria-hidden="true" /><span className="word" aria-hidden="true">KICKS</span><div className="sh"><Cut image={hero.image} alt={`${hero.brand} ${hero.name}`} sizes="(max-width:900px) 90vw, 44vw" /></div></div>
      <div className="copy"><span>ABOUT KICKS AND CO.</span><h2 id="kc-intro-h" className="kc-h">Sneakers, picked with a <em>point of view.</em></h2>
        <p>Kicks and Co. is a curated sneaker store. We bring different corners of sneaker culture into one considered rotation, so finding your next pair feels like discovery, not scrolling.</p>
        <dl><div><dt>{labels}</dt><dd>labels</dd></div><div><dt>{items.length}</dt><dd>pairs</dd></div><div><dt>{cats}</dt><dd>categories</dd></div></dl>
        <div className="cta"><Link href="/shop">Shop the rotation ↗</Link><Link href="/about" className="ghost">Our story</Link></div></div>
    </section>
  );
}

/** Homepage: newsletter (uses the existing newsletter form/action). */
export function HomeNewsletter() {
  return (
    <section className="kc-news" aria-labelledby="kc-news-h"><div><span>STAY IN THE LOOP</span><h2 id="kc-news-h" className="kc-h">New drops, <em>in your inbox.</em></h2><p>New releases and considered edits. No noise.</p></div><div className="f"><NewsletterForm /></div></section>
  );
}
