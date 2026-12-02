import Link from 'next/link';
import type { Product } from '@/lib/catalog';
import { Cut } from './ui';

function barcode(seed: string) {
  let h = 7; for (const c of seed) h = (h * 33 + c.charCodeAt(0)) >>> 0;
  const bars: { x: number; w: number }[] = []; let x = 0;
  for (let i = 0; i < 34; i++) { h = (h * 1103515245 + 12345) >>> 0; const w = 1 + (h % 3); bars.push({ x, w }); x += w + 1 + ((h >> 3) % 2); }
  return { bars, width: x };
}

/** Brand 5.3 — editorial magazine cover feature using two real shoes from the selected label. */
export default function MagazineCover({ brand, shoes }: { brand: string; shoes: Product[] }) {
  const [a, b] = shoes;
  if (!a || !b) return null;
  const code = barcode(brand);
  return (
    <section className="of-mag" aria-labelledby="of-mag-title">
      <div className="of-mag-copy">
        <span>FROM THE JOURNAL</span>
        <h2 id="of-mag-title" className="of-mag-h">The Upper Soleciety.</h2>
        <p>A cover story on {brand}: two pairs, one shelf, and the details that make a silhouette last. Open either pair to see it up close.</p>
        <Link href={`/products/${a.slug}`} className="of-mag-link">{a.name} →</Link>
        <Link href={`/products/${b.slug}`} className="of-mag-link">{b.name} →</Link>
      </div>
      <article className="of-mag-cover" aria-label={`Magazine cover featuring ${brand}`}>
        <svg className="of-mag-barcode" viewBox={`0 0 ${code.width} 40`} role="img" aria-label="Barcode"><rect width={code.width} height="40" fill="#fff" />{code.bars.map((r, i) => <rect key={i} x={r.x} y="2" width={r.w} height="36" fill="#111" />)}</svg>
        <p className="of-mag-logo" aria-hidden="true"><i>S</i>OLECIETY</p>
        <p className="of-mag-tag">The Upper Soleciety.</p>
        <div className="of-mag-lines" lang="de">
          <p>Sneaker-Kultur, neu gedacht.</p><p>Sneaker culture, rethought.</p>
          <p>Die Form folgt dem Weg.</p><p>Form follows the way you move.</p>
          <p>Handverlesen. Alltagstauglich.</p><p>Hand-picked. Built for daily wear.</p>
        </div>
        <div className="of-mag-chart" aria-hidden="true">{[10, 9, 8, 7].map((n) => <span key={n}><i />{n}</span>)}</div>
        <div className="of-mag-shoe of-mag-top"><Cut image={a.image} alt={`${a.brand} ${a.name}, top view`} sizes="(max-width:700px) 60vw, 26vw" /></div>
        <div className="of-mag-shoe of-mag-side"><Cut image={b.image} alt={`${b.brand} ${b.name}, side view`} sizes="(max-width:700px) 60vw, 26vw" /></div>
        <p className="of-mag-label">KICKS AND CO. × {brand.toUpperCase()} {a.name.toUpperCase()}</p>
      </article>
    </section>
  );
}
