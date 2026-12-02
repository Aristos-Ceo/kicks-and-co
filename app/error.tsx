'use client';
import Link from 'next/link';
import { SiteHeader, SiteFooter } from '@/components/site-chrome';
export default function StoreError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <><SiteHeader /><main className="not-found error-state"><span className="eyebrow">KICKS AND CO. / SOMETHING WENT OFF-ROTATION</span><h1>LET&apos;S GET<br /><em>BACK IN FORM.</em></h1><p>That page could not be loaded. Your saved bag remains in this browser.</p><div className="confirmation-actions"><button className="button button-dark" onClick={() => reset()}>TRY AGAIN ↗</button><Link href="/">RETURN HOME</Link></div></main><SiteFooter /></>;
}
