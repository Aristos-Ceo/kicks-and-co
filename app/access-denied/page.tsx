import Link from 'next/link';
import PageShell from '@/components/page-shell';
export default function AccessDeniedPage() {
  return <PageShell><section className="confirmation-page access-denied-page"><span className="eyebrow">KICKS AND CO. / ACCESS CONTROL</span><h1>NOT YOUR<br/><em>CONTROL ROOM.</em></h1><p>This area is reserved for authorised Kicks and Co. administrators. Your customer account and shopping bag remain available.</p><div className="confirmation-actions"><Link className="button button-dark" href="/">RETURN TO THE STORE ↗</Link><Link href="/account">OPEN YOUR ACCOUNT</Link></div></section></PageShell>;
}
