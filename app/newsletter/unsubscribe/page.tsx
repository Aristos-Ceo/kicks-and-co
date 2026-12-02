import Link from 'next/link';
import PageShell from '@/components/page-shell';
import UnsubscribeForm from '@/components/unsubscribe-form';
export default function UnsubscribePage() {
  return <PageShell><section className="confirmation-page unsubscribe-page"><span className="eyebrow">KICKS AND CO. / EMAIL PREFERENCES</span><h1>STEP OUT OF<br/><em>THE ROTATION.</em></h1><p>Enter the email address you used to subscribe. This demo removes that address from the Kicks and Co. newsletter list.</p><UnsubscribeForm/><div className="confirmation-actions"><Link href="/">BACK TO KICKS AND CO. ↗</Link></div><small className="unsubscribe-note">Production email lists should use a unique signed unsubscribe link delivered to the subscriber&apos;s inbox. This demo form is not an identity-verification mechanism.</small></section></PageShell>;
}
