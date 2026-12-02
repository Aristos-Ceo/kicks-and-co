import Link from 'next/link';
import type { Product } from '@/lib/catalog';
import { pickBySlug } from '@/lib/campaign';
import { Cut } from './ui';

/** Shop hero: dark sportswear campaign — floating pair, SNEA / KER type, red shards, imprint pattern, brand mark. */
export default function ShopHeroCampaign({ items }: { items: Product[] }) {
  const [a, b] = pickBySlug(items, ['asics-gel-nimbus-10-1', 'nike-pegasus-41']);
  const left = a || items[0]; const right = b || items[1];
  return (
    <section className="of-shophero" aria-labelledby="of-shophero-h">
      <span className="imprint" aria-hidden="true" />
      <span className="word w1" aria-hidden="true">SNEA</span><span className="word w2" aria-hidden="true">KER</span>
      <span className="shard s1" aria-hidden="true" /><span className="shard s2" aria-hidden="true" /><span className="shard s3" aria-hidden="true" /><span className="shard s4" aria-hidden="true" /><span className="shard s5" aria-hidden="true" />
      <b className="brandmark" aria-hidden="true">KICKS AND CO.</b>
      <span className="shoe l"><Cut image={left.image} alt={`${left.brand} ${left.name}`} priority sizes="(max-width:800px) 70vw, 36vw" /></span>
      <span className="shoe r"><Cut image={right.image} alt={`${right.brand} ${right.name}`} sizes="(max-width:800px) 60vw, 30vw" /></span>
      <p className="sub a" aria-hidden="true">new definition</p><p className="sub b" aria-hidden="true">of style</p>
      <div className="copy"><span>KICKS AND CO. / THE ROTATION STARTS HERE</span><h1 id="of-shophero-h" className="of-shophero-h">FIND THE <em>RIGHT FORM.</em></h1><p>A considered edit of everyday icons, court classics and technical silhouettes. Start with a point of view.</p><Link href="#shop-catalogue" className="cta">Browse the rotation ↓</Link></div>
    </section>
  );
}
