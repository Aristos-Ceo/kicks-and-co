import Link from 'next/link';
import type { Product } from '@/lib/catalog';
import { money } from '@/lib/catalog';
import { Cut } from './ui';

/** Shop editorial: portrait 2:3 "BREAK THE NORM" poster — pink low-top bursting through torn paper. */
export default function BreakPoster({ items }: { items: Product[] }) {
  const p = items.find((x) => x.slug === 'hoka-clifton-10') || items[0];
  return (
    <section className="of-breakwrap" aria-labelledby="of-bk-h">
      <article className="of-bkp" aria-label="Break the norm poster">
        <span className="bk-word" aria-hidden="true">BREAK</span>
        <span className="bk-tear" aria-hidden="true" />
        <span className="bk-script" aria-hidden="true">the norm</span>
        <span className="bk-shoe"><Cut image={p.image} alt={`${p.brand} ${p.name}`} sizes="(max-width:800px) 80vw, 34vw" /></span>
        <ul className="bk-left" aria-hidden="true"><li>Low-top</li><li>Soft cushioning</li><li>Everyday colour</li></ul>
        <small className="bk-tag">DESIGNED FOR THE WAY YOU MOVE</small><i className="bk-stamp" aria-hidden="true">EST.<br />1972</i>
      </article>
      <div className="of-bk-copy"><span>EDITORIAL / THE MODERN ROTATION</span><h2 id="of-bk-h" className="of-bk-h">BREAK <em>THE NORM.</em></h2><p>Not every pair is built to blend in. Step out of the expected with colour, softness and a point of view.</p><Link href={`/products/${p.slug}`} className="cta">{p.name} · {money(p.price)} ↗</Link></div>
    </section>
  );
}
