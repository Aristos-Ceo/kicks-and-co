import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import type { Product } from '@/lib/catalog';
import { brandSlug } from '@/lib/campaign';
import { Cut } from './ui';

const LOGOS: Record<string, string> = { Nike: 'nike', Adidas: 'adidas', Jordan: 'jordan', 'New Balance': 'new balance', Puma: 'puma', Converse: 'converse', Vans: 'vans' };
const SPEC: { brand: string; tags: string; frame: string; span: string; bg: string; ink: string }[] = [
  { brand: 'Nike', tags: 'SPORT / CULTURE / EVERYDAY', frame: 'f-chamfer', span: 's-wide', bg: 'linear-gradient(135deg,#16171a,#3a0d12)', ink: '#fff' },
  { brand: 'Adidas', tags: 'TERRACE / HERITAGE / FORM', frame: 'f-round', span: 's-tall', bg: '#efe9dc', ink: '#142a5c' },
  { brand: 'Jordan', tags: 'COURT / LEGACY / EXPRESSION', frame: 'f-double', span: 's-tall', bg: 'radial-gradient(circle at 50% 30%,#8a1020,#0c0c0e 70%)', ink: '#fff' },
  { brand: 'New Balance', tags: 'RUNNING / PROPORTION / BALANCE', frame: 'f-round', span: 's-std', bg: '#dedad3', ink: '#1d2430' },
  { brand: 'ASICS', tags: 'TECHNICAL / ARCHIVE / MOVEMENT', frame: 'f-chamfer', span: 's-wide', bg: 'linear-gradient(135deg,#0b2a63,#1f56c4)', ink: '#fff' },
  { brand: 'Puma', tags: 'TRACK / SPEED / ATTITUDE', frame: 'f-asym', span: 's-std', bg: 'linear-gradient(120deg,#111 55%,#e8ff3a 55%)', ink: '#fff' },
  { brand: 'Salomon', tags: 'TRAIL / UTILITY / EXPLORATION', frame: 'f-double', span: 's-tall', bg: 'linear-gradient(160deg,#2c3a2f,#141a15)', ink: '#f1efe6' },
  { brand: 'Converse', tags: 'CANVAS / CREATIVITY / CULTURE', frame: 'f-asym', span: 's-std', bg: '#f3eee2', ink: '#161616' },
  { brand: 'Vans', tags: 'SKATE / ORIGINALITY / EVERYDAY', frame: 'f-round', span: 's-wide', bg: 'repeating-conic-gradient(#161616 0 25%,#f4f4f1 0 50%) 0 0/48px 48px', ink: '#fff' },
  { brand: 'HOKA', tags: 'MOVEMENT / PERFORMANCE / OUTDOOR', frame: 'f-chamfer', span: 's-std', bg: 'linear-gradient(180deg,#bfe3ff,#f4fbff)', ink: '#0d3a66' },
];

/** Brands directory: ten cards with ten different compositions (bento grid, mixed frame shapes, brand colour worlds). */
export default function BrandIndex({ items }: { items: Product[] }) {
  return (
    <section className="of-bi" aria-label="The ten labels">
      {SPEC.map((spec, i) => {
        const own = items.filter((p) => p.brand === spec.brand);
        const hero = (spec.brand === 'Nike' ? own.find((p) => p.slug === 'nike-air-max-90') : undefined) || own[0];
        if (!hero) return null;
        const logo = LOGOS[spec.brand];
        const style = { '--bi-bg': spec.bg, '--bi-ink': spec.ink } as CSSProperties;
        return (
          <Link key={spec.brand} href={`/brands/${brandSlug(spec.brand)}`} className={`of-bi-card ${spec.frame} ${spec.span} b-${brandSlug(spec.brand)}`} style={style} aria-label={`${spec.brand}, ${own.length} pairs`}>
            <span className="of-bi-no">{String(i + 1).padStart(3, '0')}</span>
            <span className="of-bi-mark">{logo ? <Image src={`/reference-assets/logos/${logo}.png`} alt="" width={96} height={48} /> : <b>{spec.brand.toUpperCase()}</b>}</span>
            <span className="of-bi-shoe"><Cut image={hero.image} alt={`${hero.brand} ${hero.name}`} sizes="(max-width:700px) 80vw, 32vw" /></span>
            <span className="of-bi-copy"><strong>{spec.brand.toUpperCase()}</strong><small>{spec.tags}</small><em>EXPLORE THE EDIT ↗</em></span>
          </Link>
        );
      })}
    </section>
  );
}
