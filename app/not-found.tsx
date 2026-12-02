import Link from 'next/link';
import PageShell from '@/components/page-shell';
export default function NotFound() {
  return <PageShell><section className="not-found"><span className="eyebrow">KICKS AND CO. / 404</span><h1>THIS FORM<br /><em>DOESN&apos;T EXIST.</em></h1><p>The page you&apos;re looking for may have moved or is no longer part of the rotation.</p><Link className="button button-dark" href="/">RETURN HOME ↗</Link></section></PageShell>;
}
