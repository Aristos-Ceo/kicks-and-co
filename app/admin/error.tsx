'use client';
import Link from 'next/link';
export default function AdminError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <section className="admin-error-state"><span className="eyebrow">CONTROL ROOM / TEMPORARY ERROR</span><h1>THE DASHBOARD<br/><em>NEEDS A RESET.</em></h1><p>The requested admin module could not be loaded. No record changes have been confirmed.</p><div className="confirmation-actions"><button className="button button-dark" onClick={() => reset()}>TRY AGAIN ↗</button><Link href="/admin">RETURN TO OVERVIEW</Link></div></section>;
}
