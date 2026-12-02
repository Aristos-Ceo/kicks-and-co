import Link from 'next/link';
import type { Product } from '@/lib/catalog';
import { money } from '@/lib/catalog';
import { Cut } from './ui';
import Zoom from './zoom';

const NOTES = [
  { n: '01', t: 'Material', d: 'Layered leather and mesh panels' },
  { n: '02', t: 'Detail', d: 'Zig-zag stitching around the eyelets' },
  { n: '03', t: 'Outsole', d: 'Multi-direction tread pattern' },
  { n: '04', t: 'Heel', d: 'Embossed heel emblem' },
];

/** Category 3.2 — studio product infographic with annotation lines and magnifier callouts. */
export default function MarineInfographic({ product }: { product: Product }) {
  return (
    <section className="of-marine" aria-labelledby="of-marine-title">
      <div className="of-marine-grain" aria-hidden="true" />
      <svg className="of-marine-compass" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" fill="none" stroke="#fff" strokeWidth="1.6" /><path d="M24 6l5 18-5 18-5-18z" fill="#fff" /><circle cx="24" cy="24" r="2.4" fill="#0b3d91" /></svg>
      <div className="of-marine-stage">
        <div className="of-marine-shoe"><Cut image={product.image} alt={`${product.brand} ${product.name} in profile`} sizes="(max-width:800px) 90vw, 56vw" /></div>
        <svg className="of-marine-lines" viewBox="0 0 100 64" preserveAspectRatio="none" aria-hidden="true">
          <path d="M14 11.8 L40 20" /><path d="M86 9.9 L59 17" /><path d="M14 34.9 L40 36" /><path d="M86 32.3 L66 28" />
        </svg>
        <Zoom image={product.image} x={30} y={26} scale={4.2} label="Close-up of the stitching" className="of-z1" />
        <Zoom image={product.image} x={44} y={10} scale={4.2} label="Close-up of the upper material" className="of-z2" />
        <Zoom image={product.image} x={26} y={100} scale={4.2} label="Close-up of the outsole tread" className="of-z3" />
        <Zoom image={product.image} x={96} y={42} scale={4.4} label="Close-up of the heel" className="of-z4" />
        <span className="of-pin of-p1">01</span><span className="of-pin of-p2">02</span><span className="of-pin of-p3">03</span><span className="of-pin of-p4">04</span>
        <figure className="of-marine-pair"><Cut image={product.image} alt="" sizes="20vw" /><figcaption>Front perspective</figcaption></figure>
        <figure className="of-marine-sole"><Zoom image={product.image} x={30} y={104} scale={2.6} label="Outsole view" /><figcaption>Outsole view</figcaption></figure>
      </div>
      <ol className="of-marine-notes">
        {NOTES.map((note) => <li key={note.n}><b>{note.n}</b><span><strong>{note.t}</strong>{note.d}</span></li>)}
      </ol>
      <div className="of-marine-foot">
        <h2 id="of-marine-title" className="of-marine-title">03 {product.name.toUpperCase()} MARINE BLUE</h2>
        <Link className="of-marine-cta" href={`/products/${product.slug}`}>View the pair · {money(product.price)}</Link>
      </div>
    </section>
  );
}
