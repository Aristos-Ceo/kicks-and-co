import Link from 'next/link';
import type { Product } from '@/lib/catalog';
import { money } from '@/lib/catalog';
import { Cut } from './ui';

type Row = { label: string; href: string; color: string; ink: string; product: Product };

/** Category 3.4 — vertical colour-block band with four floating sneakers and cursive category labels. */
export default function VerticalBand({ rows }: { rows: Row[] }) {
  return (
    <section className="of-band" aria-labelledby="of-band-title">
      <div className="of-band-head">
        <div className="of-laptop" aria-hidden="true"><div className="of-laptop-screen"><span /><i /></div><div className="of-laptop-base" /></div>
        <h2 id="of-band-title" className="of-band-title">SHOES</h2>
      </div>
      <div className="of-band-body">
        <div className="of-band-column">
          {rows.map((row, index) => (
            <Link key={row.label} href={row.href} className={`of-band-block ${index % 2 ? 'is-right' : 'is-left'}`} style={{ background: row.color, color: row.ink }}>
              <span className="of-band-label">{row.label}</span>
              <span className="of-band-shoe"><Cut image={row.product.image} alt={`${row.product.brand} ${row.product.name}`} sizes="(max-width:700px) 70vw, 34vw" /></span>
              <span className="of-band-meta"><b>{row.product.name}</b>{money(row.product.price)}</span>
            </Link>
          ))}
        </div>
        <ol className="of-timeline" aria-hidden="true">{rows.map((row) => <li key={row.label}><i />{row.label}</li>)}</ol>
      </div>
    </section>
  );
}
