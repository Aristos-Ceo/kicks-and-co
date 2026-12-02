'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState, type CSSProperties } from 'react';
import { ArrowUpRight, ShoppingCart } from 'lucide-react';
import { money, type Product } from '@/lib/catalog';
import { addCartItem } from '@/lib/client-store';
import { Cut } from './campaign/ui';

/** Stage lineup. The first slide is the Nike Air Max hero; the other five are the original hero sneakers. */
export const heroSlides = [
  { slug: 'nike-air-max-90', image: '/assets/Products/Nike/4.png', word: 'NIKE', accent: '#ff2fa0' },
  { slug: 'jordan-air-jordan-4-retro', image: '/assets/Interactive hero/3.png', word: 'JORDAN', accent: '#ff4d4d' },
  { slug: 'adidas-samba-og', image: '/assets/Interactive hero/4.png', word: 'ADIDAS', accent: '#4f8bff' },
  { slug: 'puma-speedcat-og', image: '/assets/Interactive hero/9.png', word: 'PUMA', accent: '#d7ff3a' },
  { slug: 'salomon-xt-6', image: '/assets/Interactive hero/5.png', word: 'SALOMON', accent: '#ff9a3d' },
  { slug: 'asics-gel-kayano-14', image: '/assets/Interactive hero/10.png', word: 'ASICS', accent: '#35d0ff' },
];
const SWATCH: Record<string, string> = { white: '#f4f4f2', black: '#15161a', grey: '#9aa0a8', gray: '#9aa0a8', blue: '#2f6bff', red: '#e5242b', green: '#1f9d55', cream: '#efe6d2', navy: '#14224d', brown: '#6a4630', orange: '#ff8a1f', pink: '#f08ab0', silver: '#c8ccd2', yellow: '#f2d338' };
const HERO_BG: Record<string, string> = { '#ff2fa0': '#a80f5c', '#ff4d4d': '#a3141c', '#4f8bff': '#1c4fd1', '#d7ff3a': '#5d7a12', '#ff9a3d': '#b4501a', '#35d0ff': '#0b7a9e' };
const bgOf = (accent: string) => HERO_BG[accent.toLowerCase()] || '#15161a';
const swatchOf = (name: string) => SWATCH[name.toLowerCase().split(/[\s/]+/)[0]] || '#8a8f98';

export default function HomeHero({ catalog }: { catalog: Product[] }) {
  const router = useRouter();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [size, setSize] = useState('');
  const [colour, setColour] = useState(0);
  const [error, setError] = useState('');
  const slide = heroSlides[active];
  const product = catalog.find((item) => item.slug === slide.slug);

  useEffect(() => { setSize(''); setColour(0); setError(''); }, [active]);
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setActive((v) => (v + 1) % heroSlides.length), 7000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const unavailable = (s: string) => Boolean(product?.stock && (product.stock[s] ?? 0) <= 0);
  function buy() {
    if (!product) return;
    if (!size) { setError('Choose a size first.'); return; }
    const result = addCartItem(product, size);
    if (!result.ok) { setError(result.message); return; }
    router.push('/cart');
  }
  const style = { '--hh-acc': slide.accent, '--hh-bg': bgOf(slide.accent) } as CSSProperties;

  return (
    <section className="of-hh" style={style} aria-label="Featured sneakers" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <span className="of-hh-word" aria-hidden="true">{slide.word}</span>
      <svg className="of-hh-stroke" viewBox="0 0 600 160" aria-hidden="true"><defs><linearGradient id="hhg" x1="0" x2="1"><stop offset="0" stopColor="#7b2cff" /><stop offset="1" stopColor="#ff2fa0" /></linearGradient></defs><path d="M-10 120C90 40 190 150 300 90S500 30 620 100" fill="none" stroke="url(#hhg)" strokeWidth="26" strokeLinecap="round" opacity=".85" /></svg>

      <div className="of-hh-card">
        <span className="of-hh-eyebrow">{product?.brand.toUpperCase() || 'KICKS AND CO.'} / {product?.category.toUpperCase()}</span>
        <h1 className="of-hh-title">{product?.name || 'The new rotation'}</h1>
        <p className="of-hh-price">{product ? money(product.price) : ''}</p>
        {product && <>
          <div className="of-hh-swatches" role="group" aria-label="Colour">
            {(product.colors.length ? product.colors : ['Core']).slice(0, 4).map((c, i) => <button type="button" key={c} aria-label={c} aria-pressed={colour === i} className={colour === i ? 'is-on' : ''} style={{ background: swatchOf(c) }} onClick={() => setColour(i)} />)}
            <small>{(product.colors[colour] || 'Core')}</small>
          </div>
          <div className="of-hh-sizes" role="group" aria-label="Size">
            {product.sizes.map((s) => <button type="button" key={s} disabled={unavailable(s)} aria-pressed={size === s} className={size === s ? 'is-on' : ''} onClick={() => { setSize(s); setError(''); }}>{s.replace('EU ', '')}</button>)}
          </div>
          {error && <p className="of-hh-error" role="alert">{error}</p>}
          <div className="of-hh-actions"><button type="button" className="of-hh-buy" onClick={buy}><ShoppingCart aria-hidden="true" /> BUY</button><Link href={`/products/${product.slug}`} className="of-hh-view">Details <ArrowUpRight aria-hidden="true" /></Link></div>
        </>}
      </div>

      <div className="of-hh-stage" key={slide.slug}>
        <div className="of-hh-shoe"><Cut image={slide.image} alt={product ? `${product.brand} ${product.name}` : ''} priority sizes="(max-width:900px) 92vw, 52vw" /></div>
        <div className="of-hh-steps" aria-hidden="true"><i /><i /><i /></div>
      </div>

      <ol className="of-hh-ring" aria-label="Choose a featured sneaker">
        {heroSlides.map((s, i) => {
          const item = catalog.find((c) => c.slug === s.slug);
          return <li key={s.slug} className={i === active ? 'is-active' : ''} style={{ '--i': i, '--n': heroSlides.length } as CSSProperties}><button type="button" onClick={() => setActive(i)} aria-pressed={i === active} aria-label={`Show ${item?.brand} ${item?.name}`}><Cut image={s.image} alt="" sizes="110px" /></button></li>;
        })}
      </ol>
    </section>
  );
}
