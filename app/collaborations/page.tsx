import Image from 'next/image';
import Link from 'next/link';
import PageShell from '@/components/page-shell';

const frames = [
  { image: '/assets/Featured collections/2.jpg', label: '01 / COURT CULTURE', title: 'THE COURT, REIMAGINED', copy: 'Where sport heritage meets the visual language of everyday style.' },
  { image: '/assets/Featured collections/3.jpg', label: '02 / TECHNICAL FORM', title: 'BUILT FOR OTHER ROUTES', copy: 'A study of utility, movement and design beyond the expected.' },
  { image: '/assets/Featured collections/4.jpg', label: '03 / THE ARCHIVE', title: 'FAMILIAR. NEVER STATIC.', copy: 'Classic silhouettes continue to find new meaning through culture.' },
];

export const metadata = { title: 'Collaborations & Culture', description: 'Explore the creative intersections, design references and cultural conversations around sneaker collaborations.' };

export default function CollaborationsPage() {
  return (
    <PageShell>
      <section className="collab-masthead">
        <span className="eyebrow">CULTURE / DESIGN / CROSSOVER</span>
        <h1>COLLABORATION<br /><em>IS A CONVERSATION.</em></h1>
        <p>Different worlds meet through footwear. Explore the ideas, creative references and cultural exchanges that keep sneaker design moving.</p>
        <span className="collab-index">KICKS AND CO. CULTURE FILE / 001</span>
      </section>
      <section className="collab-intro">
        <div><span className="eyebrow">BEYOND THE LOGO</span><h2>NOT EVERY CROSSOVER<br /><em>NEEDS A LABEL.</em></h2></div>
        <p>From sport and music to art, utility and street style, collaboration culture is bigger than a product drop. This editorial space looks at the influences and conversations that shape the way sneakers are designed, worn and understood. The stories below are Kicks and Co. editorial themes, not announcements of official brand partnerships.</p>
      </section>
      <section className="collab-frames" aria-label="Collaboration culture editorial stories">
        {frames.map((frame, index) => <article className={`collab-frame collab-frame-${index + 1}`} key={frame.label}>
          <div className="collab-frame-image"><Image src={frame.image} alt={frame.title} fill sizes="(max-width:700px) 92vw, 60vw" /></div>
          <div className="collab-frame-copy"><span className="eyebrow">{frame.label}</span><h2>{frame.title}</h2><p>{frame.copy}</p><Link href="/collections">EXPLORE THE COLLECTIONS ↗</Link></div>
        </article>)}
      </section>
      <section className="collab-end"><span className="eyebrow">THE NEXT CONVERSATION STARTS HERE</span><h2>FIND YOUR<br /><em>NEXT FORM.</em></h2><Link className="button button-dark" href="/shop">EXPLORE THE ROTATION ↗</Link></section>
    </PageShell>
  );
}
