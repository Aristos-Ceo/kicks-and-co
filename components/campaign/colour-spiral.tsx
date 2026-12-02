import Link from 'next/link';
import type { CSSProperties } from 'react';
import type { Product } from '@/lib/catalog';
import { tintOf } from '@/lib/campaign';
import { Cut } from './ui';

function saturation(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  return max === 0 ? 0 : (max - min) / max;
}

/** Collection 4.1 — the most colourful real pairs in a semi-circle, with "STEP INTO COLOR" in the open space. */
export default function ColourSpiral({ items }: { items: Product[] }) {
  const ranked = [...items].sort((x, y) => saturation(tintOf(y.image)) - saturation(tintOf(x.image))).slice(0, 9);
  // two rings opening toward the copy: outer (7) and inner (5) read as a spiral
  const rings = [{ r: 39, from: 96, to: 264, take: 6 }, { r: 20, from: 124, to: 236, take: 3 }];
  let cursor = 0;
  const placed = rings.flatMap((ring) => {
    const group = ranked.slice(cursor, cursor + ring.take); cursor += ring.take;
    return group.map((p, i) => {
      const t = group.length === 1 ? 0 : i / (group.length - 1);
      const deg = ring.from + t * (ring.to - ring.from), a = (deg * Math.PI) / 180;
      const rot = (Math.atan2(-Math.cos(a), -Math.sin(a)) * 180) / Math.PI + (i % 2 ? 10 : -10);
      return { p, x: 66 + Math.cos(a) * ring.r, y: 50 - Math.sin(a) * ring.r, rot };
    });
  });
  return (
    <section className="of-spiral" aria-labelledby="of-spiral-title">
      <div className="of-spiral-arc" aria-hidden="false">
        {placed.map(({ p, x, y, rot }) => {
          const style = { left: `${x}%`, top: `${y}%`, '--rot': `${rot}deg` } as CSSProperties;
          return <Link key={p.id} href={`/products/${p.slug}`} className="of-spiral-shoe" style={style} aria-label={`${p.brand} ${p.name}`}><Cut image={p.image} alt={`${p.brand} ${p.name}`} sizes="20vw" /></Link>;
        })}
      </div>
      <div className="of-spiral-copy">
        <h2 id="of-spiral-title" className="of-spiral-title">STEP INTO COLOR</h2>
        <p>The brightest pairs in the rotation, gathered in one place. Pick the one that moves you.</p>
        <Link href="/shop" className="of-spiral-cta">Shop the colour edit</Link>
      </div>
    </section>
  );
}
