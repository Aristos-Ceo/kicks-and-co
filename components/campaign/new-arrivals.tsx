'use client';

import Link from 'next/link';
import { useRef, type CSSProperties } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { money, type Product } from '@/lib/catalog';
import { pickBySlug, shade, tintOf } from '@/lib/campaign';
import { Cut, QuickAdd } from './ui';

/** New Arrivals: red/off-white poster hero, mint-teal panel, working carousel, cream-and-navy feature. */
export default function NewArrivalsView({ items }: { items: Product[] }) {
  const track = useRef<HTMLUListElement>(null);
  const tagged = items.filter((p) => p.tag === 'NEW');
  const fresh = [...tagged, ...items.slice(-14).reverse().filter((p) => !tagged.includes(p))].slice(0, 12);
  const trio = pickBySlug(items, ['nike-p-6000', 'nike-zoom-vomero-5', 'nike-cortez']);
  const mint = fresh.slice(0, 3);
  const feature = items.find((p) => p.slug === 'nike-air-max-90') || fresh[0];
  const [c1, c2] = [items.find((p) => p.slug === 'hoka-clifton-10') || fresh[1], items.find((p) => p.slug === 'puma-speedcat-og') || fresh[2]];
  const scroll = (dir: number) => track.current?.scrollBy({ left: dir * 320, behavior: 'smooth' });

  return (
    <>
      <section className="of-na" aria-labelledby="of-na-title">
        <span className="of-na-block b1" aria-hidden="true" /><span className="of-na-block b2" aria-hidden="true" />
        <div className="of-na-copy">
          <span>JUST LANDED / THE NEW ROTATION</span>
          <h1 id="of-na-title" className="of-na-title">FRESH FOR<br />THE <em>ROTATION.</em></h1>
          <p>New perspectives, familiar icons and the next pairs to know. A running edit of the silhouettes entering the conversation.</p>
          <a href="#of-na-carousel" className="of-na-cta">EXPLORE WHAT&apos;S NEW ↗</a>
          <small>DROP 001 / KICKS AND CO. 2026</small>
        </div>
        <div className="of-na-stage">
          <p className="of-na-rect"><b>NEW ARRIVALS</b><small>New season. New form.</small></p>
          {trio.map((p, i) => <div key={p.id} className={`of-na-shoe n${i + 1}`}><Cut image={p.image} alt={`${p.brand} ${p.name}`} priority={i === 0} sizes="(max-width:800px) 70vw, 36vw" /></div>)}
        </div>
      </section>

      <section className="of-mint" aria-label="Latest drops">
        <div className="of-mint-grid" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
        <span className="of-mint-word" aria-hidden="true">LATEST</span>
        {mint.map((p, i) => <Link key={p.id} href={`/products/${p.slug}`} className={`of-mint-shoe m${i + 1}`} aria-label={`${p.brand} ${p.name}`}><Cut image={p.image} alt={`${p.brand} ${p.name}`} sizes="28vw" /></Link>)}
        <ul className="of-mint-meta">{mint.map((p) => <li key={p.id}><b>{p.name}</b><span>{p.brand} · {money(p.price)}</span></li>)}</ul>
      </section>

      <section className="of-car" id="of-na-carousel" aria-labelledby="of-car-title">
        <header><div><span>NEW ARRIVE</span><h2 id="of-car-title" className="of-car-h">Just landed in the rotation</h2></div><div className="of-car-nav"><button type="button" onClick={() => scroll(-1)} aria-label="Previous products"><ChevronLeft aria-hidden="true" /></button><button type="button" onClick={() => scroll(1)} aria-label="Next products"><ChevronRight aria-hidden="true" /></button></div></header>
        <ul className="of-car-track" ref={track} tabIndex={0} aria-label="New arrivals carousel">
          {fresh.map((p) => { const tint = tintOf(p.image); return (
            <li key={p.id} style={{ '--ct': shade(tint, 0.62) } as CSSProperties}>
              <Link href={`/products/${p.slug}`} className="of-car-img" style={{ background: `linear-gradient(150deg, ${shade(tint, 0.65)}, ${shade(tint, 0.2)})` }}><Cut image={p.image} alt={`${p.brand} ${p.name}`} sizes="300px" /></Link>
              <small>{p.brand}</small><Link href={`/products/${p.slug}`}><b>{p.name}</b></Link><span>{money(p.price)}</span>
              <QuickAdd product={p} className="of-car-add" />
            </li>); })}
        </ul>
      </section>

      {feature && (
        <section className="of-cream" aria-labelledby="of-cream-title">
          <div className="of-cream-in">
            <span className="of-cream-word" aria-hidden="true">{feature.name.replace(/\s/g, '').toUpperCase()}</span>
            <div className="of-cream-panel"><span>{feature.brand.toUpperCase()}</span><h2 id="of-cream-title" className="of-cream-h">{feature.name.toUpperCase()}</h2><i className="of-cream-badge">Featured pair</i></div>
            <div className="of-cream-shoe"><Cut image={feature.image} alt={`${feature.brand} ${feature.name}`} sizes="(max-width:800px) 80vw, 40vw" /></div>
            <div className="of-cream-buy"><b>{money(feature.price)}</b><QuickAdd product={feature} label="Add to cart" className="of-cream-add" /></div>
            <div className="of-cream-cards">{[c1, c2].filter(Boolean).map((p, i) => <Link key={p.id} href={`/products/${p.slug}`} className={i ? 'is-b' : 'is-a'}><Cut image={p.image} alt={`${p.brand} ${p.name}`} sizes="22vw" /><span>Collections{i ? <em>NEW</em> : null}</span></Link>)}</div>
          </div>
        </section>
      )}
    </>
  );
}
