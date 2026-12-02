import Link from 'next/link';
import type { Product } from '@/lib/catalog';
import { money } from '@/lib/catalog';
import { Cut } from './ui';
import Zoom from './zoom';

const BARS: [string, number][] = [['Comfort', 92], ['Quality', 88], ['Size', 76], ['Width', 64]];

/** Category 3.5 / Brand 5.2 — two tall banners: soft "support" ad (left) and dark "motion" ad (right). */
export default function SplitPromo({ left, right, ctaHref, watermark = 'KICKS AND CO.' }: { left: Product[]; right: Product[]; ctaHref: string; watermark?: string }) {
  const [a, b, c] = left;
  const [d, e, f] = right;
  const dots = ['#ff3b3b', '#ffd23a', '#3b82f6'];
  return (
    <section className="of-split" aria-label="Featured campaigns">
      <article className="of-split-left">
        <span className="of-split-water" aria-hidden="true">{watermark}</span>
        <h2 className="of-split-h">FEEL THE SUPPORT</h2>
        <p className="of-split-name">KICKS AND CO. RUNNING CLUB</p>
        {a && (
          <div className="of-split-hero">
            <Cut image={a.image} alt={`${a.brand} ${a.name}`} sizes="(max-width:800px) 80vw, 30vw" />
            <Zoom image={a.image} x={22} y={30} scale={4} label="Support wing detail" className="of-sz1" />
            <Zoom image={a.image} x={50} y={100} scale={4} label="Grippy outsole detail" className="of-sz2" />
            <Zoom image={a.image} x={85} y={70} scale={4} label="Light boost midsole detail" className="of-sz3" />
            <span className="of-sl1">Support wing</span><span className="of-sl2">Grippy outsole</span><span className="of-sl3">Light boost</span>
          </div>
        )}
        <ul className="of-split-rows">
          {[a, b, c].filter((p): p is Product => Boolean(p)).map((p, i) => (
            <li key={p.id}>
              <Link href={`/products/${p.slug}`}>
                <span className="of-row-img"><Cut image={p.image} alt="" sizes="120px" /></span>
                <span className="of-row-copy"><b>{p.name}</b><small>{p.category} · {money(p.price)}</small>
                  <span className="of-bars">{BARS.map(([name, v]) => <span key={name}><em>{name}</em><i><u style={{ width: `${Math.max(40, v - i * 6)}%` }} /></i></span>)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="of-split-note">Editorial fit guide from the Kicks and Co. team — not customer reviews.</p>
      </article>

      <article className="of-split-right">
        <span className="of-stripes" aria-hidden="true" />
        <h2 className="of-split-h of-split-h-dark">DESIGNED FOR MOTION</h2>
        {d && (
          <div className="of-split-hero of-motion-hero">
            <Cut image={d.image} alt={`${d.brand} ${d.name}`} sizes="(max-width:800px) 80vw, 30vw" />
            <Zoom image={d.image} x={30} y={30} scale={4} label="Breathable upper detail" className="of-sz1" />
            <Zoom image={d.image} x={50} y={100} scale={4} label="Outsole traction detail" className="of-sz2" />
            <Zoom image={d.image} x={90} y={60} scale={4} label="Heel fit detail" className="of-sz3" />
            <span className="of-sl1">Breathable upper →</span><span className="of-sl2">Durable outsole traction →</span><span className="of-sl3">← Comfortable heel fit</span>
          </div>
        )}
        <ul className="of-split-rows of-split-rows-dark">
          {[d, e, f].filter((p): p is Product => Boolean(p)).map((p, i) => (
            <li key={p.id}><Link href={`/products/${p.slug}`}><i style={{ background: dots[i] }} /><span className="of-row-img"><Cut image={p.image} alt="" sizes="120px" /></span><span className="of-row-copy"><b>{p.name}</b><small>{money(p.price)}</small></span></Link></li>
          ))}
        </ul>
        <div className="of-rock" aria-hidden="true" />
        <Link href={ctaHref} className="of-step-in">STEP IN NOW</Link>
      </article>
    </section>
  );
}
