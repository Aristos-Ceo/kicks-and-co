import Link from 'next/link';
import type { Product } from '@/lib/catalog';
import { Cut } from './ui';

/** Collection 4.2 / 4.4 — sneaker grabber retail poster, built as a real hero section. */
export default function GrabberHero({ title, central, back, ctaHref = '#collection-products', ctaLabel = 'SHOP FOOTWEAR' }: { title: string; central: Product; back: Product[]; ctaHref?: string; ctaLabel?: string }) {
  const slots = ['of-gb1', 'of-gb2', 'of-gb3', 'of-gb4', 'of-gb5'];
  return (
    <section className="of-grab" aria-labelledby="of-grab-title">
      <svg className="of-grab-letters" viewBox="0 0 1200 760" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <text x="40" y="640" transform="rotate(-24 600 380)">FOOT</text>
        <text x="520" y="760" transform="rotate(-24 600 380)">WEAR</text>
      </svg>
      <div className="of-crest" aria-hidden="true">
        <svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="29" fill="none" stroke="#fff" strokeWidth="2" /><circle cx="32" cy="32" r="23" fill="none" stroke="#fff" strokeWidth="1" strokeDasharray="2 3" /><path d="M32 12l4 12h12l-10 8 4 12-10-7-10 7 4-12-10-8h12z" fill="#fff" /></svg>
        <span>KICKS AND CO.</span>
      </div>
      <h1 id="of-grab-title" className="of-grab-title">{title}</h1>
      {back.slice(0, 5).map((p, i) => <div key={p.id} className={`of-grab-back ${slots[i]}`}><Cut image={p.image} alt="" sizes="30vw" /></div>)}
      <div className="of-grab-claw" aria-hidden="true">
        <svg viewBox="0 0 160 240">
          <defs><linearGradient id="of-metal" x1="0" x2="1"><stop offset="0" stopColor="#6b7480" /><stop offset=".5" stopColor="#e6eaef" /><stop offset="1" stopColor="#7b8591" /></linearGradient></defs>
          <rect x="76" y="-40" width="8" height="120" fill="url(#of-metal)" />
          <rect x="50" y="76" width="60" height="26" rx="8" fill="url(#of-metal)" />
          <circle cx="80" cy="89" r="6" fill="#39414b" />
          <path d="M58 100 C20 120 18 170 44 214" fill="none" stroke="url(#of-metal)" strokeWidth="9" strokeLinecap="round" />
          <path d="M102 100 C140 120 142 170 116 214" fill="none" stroke="url(#of-metal)" strokeWidth="9" strokeLinecap="round" />
          <path d="M80 102 L80 200" fill="none" stroke="url(#of-metal)" strokeWidth="9" strokeLinecap="round" />
        </svg>
      </div>
      <div className="of-grab-shoe"><Cut image={central.image} alt={`${central.brand} ${central.name}, held by a metal claw`} priority sizes="(max-width:700px) 80vw, 44vw" /></div>
      <span className="of-grab-shadow" aria-hidden="true" />
      <div className="of-grab-foot">
        <p>LATEST FOOTWEAR</p>
        <Link href={ctaHref} className="of-grab-cta">{ctaLabel}</Link>
      </div>
    </section>
  );
}
