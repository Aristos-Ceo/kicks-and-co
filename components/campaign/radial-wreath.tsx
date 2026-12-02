import Link from 'next/link';
import type { CSSProperties } from 'react';
import type { Product } from '@/lib/catalog';
import { Cut } from './ui';

const SPOTS = Array.from({ length: 46 }, (_, i) => {
  const a = (i * 137.5 * Math.PI) / 180, r = 6 + ((i * 7) % 40);
  return { x: 50 + Math.cos(a) * r, y: 50 + Math.sin(a) * r, s: 3 + (i % 4) };
});

/** Collection 4.3 — twenty-four real trainers arranged as a wreath around a leopard-print emblem. */
export default function RadialWreath({ items }: { items: Product[] }) {
  const step = Math.max(1, Math.floor(items.length / 24));
  const picks = Array.from({ length: 24 }, (_, i) => items[(i * step) % items.length]);
  return (
    <section className="of-wreath" aria-labelledby="of-wreath-title">
      <div className="of-wreath-copy">
        <span>KICKS AND CO. SELECT</span>
        <h2 id="of-wreath-title" className="of-wreath-title">Summer trainers</h2>
        <p>Twenty-four pairs from ten labels, in suede, mesh, leather and canvas. Tap any shoe to open it.</p>
        <Link href="/shop" className="of-wreath-cta">Shop all trainers</Link>
      </div>
      <div className="of-wreath-stage">
        <div className="of-wreath-ring">
          {picks.map((p, i) => {
            const a = (i / 24) * 360;
            const style = { '--a': `${a}deg` } as CSSProperties;
            return <Link key={`${p.id}-${i}`} href={`/products/${p.slug}`} className="of-wreath-shoe" style={style} aria-label={`${p.brand} ${p.name}`}><span><Cut image={p.image} alt="" sizes="14vw" /></span></Link>;
          })}
        </div>
        <svg className="of-emblem" viewBox="0 0 200 200" role="img" aria-label="Summer trainers, Kicks and Co. Select">
          <defs><path id="of-arc" d="M20 100a80 80 0 1 1 160 0" /></defs>
          <circle cx="100" cy="100" r="96" fill="#0f9d95" />
          <circle cx="100" cy="100" r="88" fill="none" stroke="#c9f1ec" strokeWidth="1.5" />
          <g clipPath="circle(84px at 100px 100px)" opacity=".5">
            {SPOTS.map((s, i) => <g key={i}><ellipse cx={s.x * 2} cy={s.y * 2} rx={s.s * 2.2} ry={s.s * 1.7} fill="#0a6e68" transform={`rotate(${i * 23} ${s.x * 2} ${s.y * 2})`} /><ellipse cx={s.x * 2} cy={s.y * 2} rx={s.s * 1.1} ry={s.s * 0.8} fill="#13bdb3" transform={`rotate(${i * 23} ${s.x * 2} ${s.y * 2})`} /></g>)}
          </g>
          <text fontFamily="var(--of-sans)" fontSize="15.5" letterSpacing="1.6" fill="#fff"><textPath href="#of-arc" startOffset="50%" textAnchor="middle">SUMMER TRAINERS</textPath></text>
          <text x="100" y="138" textAnchor="middle" fontFamily="var(--of-sans)" fontWeight="700" fontSize="10.5" letterSpacing="2" fill="#fff">KICKS AND CO. SELECT</text>
        </svg>
      </div>
    </section>
  );
}
