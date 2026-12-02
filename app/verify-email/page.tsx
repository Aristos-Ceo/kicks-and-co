import Link from 'next/link';
import PageShell from '@/components/page-shell';
import ResendVerificationForm from '@/components/resend-verification-form';
export default function VerifyEmailPage() {
  return <PageShell><section className="confirmation-page verify-email-page"><div className="confirmation-mark">✉</div><span className="eyebrow">KICKS AND CO. MEMBERS / EMAIL CONFIRMATION</span><h1>CHECK YOUR<br/><em>INBOX.</em></h1><p>We sent a confirmation link to the email address you used to register. Open that message to verify your address and activate your Kicks and Co. account.</p><div className="confirmation-next"><span>NOT SEEING THE MESSAGE?</span><b>Check your spam or promotions folder.</b><small>Confirmation links can expire. You can request another link from the sign-in screen if needed.</small></div><ResendVerificationForm/><div className="confirmation-actions"><Link className="button button-dark" href="/account/login">RETURN TO SIGN IN ↗</Link><Link href="/account/register">CREATE ANOTHER ACCOUNT</Link></div></section></PageShell>;
}
