import Link from 'next/link';
import type { CSSProperties } from 'react';
import type { Product } from '@/lib/catalog';
import { Cut } from './ui';

const TILES = [
  { cat: 'Lifestyle', cls: 'a', bg: 'linear-gradient(135deg,#f3ead8,#e5d3b0)', ink: '#2a2118', note: 'Everyday forms' },
  { cat: 'Running', cls: 'b', bg: 'linear-gradient(160deg,#b9a6ff,#6c4bff)', ink: '#fff', note: 'Cushioned miles' },
  { cat: 'Basketball', cls: 'c', bg: 'linear-gradient(160deg,#e5242b,#8f0c17)', ink: '#fff', note: 'Court heritage' },
  { cat: 'Classics', cls: 'd', bg: 'linear-gradient(160deg,#1c2f66,#0c1634)', ink: '#fff', note: 'Stay-forever shapes' },
  { cat: 'Outdoor', cls: 'e', bg: 'linear-gradient(160deg,#4d5f3f,#202a1b)', ink: '#f1efe0', note: 'Trail and utility' },
  { cat: 'Skate', cls: 'f', bg: 'repeating-conic-gradient(#131313 0 25%,#f2e24a 0 50%) 0 0/44px 44px', ink: '#fff', note: 'Street originals' },
];

/** Shop: a paced bento of the six categories, each in its own colour world, using real counts and real pairs. */
export default function ShopEditorial({ items }: { items: Product[] }) {
  return (
    <section className="of-shopbento" aria-labelledby="of-sb-title">
      <header><span>KICKS AND CO. INDEX / {items.length} SILHOUETTES</span><h2 id="of-sb-title" className="of-sb-h">CURATED SNEAKERS <em>· CONSIDERED CULTURE</em></h2></header>
      <div className="of-sb-grid">
        {TILES.map((t) => {
          const own = items.filter((p) => p.category === t.cat);
          const hero = own[0]; const second = own[1];
          if (!hero) return null;
          return (
            <Link key={t.cat} href={`/categories/${t.cat.toLowerCase()}`} className={`of-sb-tile t-${t.cls}`} style={{ background: t.bg, color: t.ink } as CSSProperties} aria-label={`${t.cat}, ${own.length} pairs`}>
              <span className="of-sb-shoe"><Cut image={hero.image} alt={`${hero.brand} ${hero.name}`} sizes="(max-width:700px) 80vw, 32vw" /></span>
              {second && <span className="of-sb-shoe s2"><Cut image={second.image} alt="" sizes="20vw" /></span>}
              <span className="of-sb-copy"><small>{t.note}</small><b>{t.cat}</b><em>{own.length} pairs ↗</em></span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
