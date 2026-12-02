import Link from 'next/link';
import { redirect } from 'next/navigation';
import PageShell from '@/components/page-shell';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { signOutAction } from '@/app/actions/auth';

export default async function AccountSettingsPage() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return <PageShell><section className="page-intro"><span className="eyebrow">ACCOUNT / SETTINGS</span><h1>ACCOUNT <em>SETTINGS.</em></h1><p>Connect Supabase to activate account security and profile settings.</p></section></PageShell>;
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/account/login');
  return <PageShell><section className="page-intro"><span className="eyebrow">KICKS AND CO. MEMBERS / PREFERENCES</span><h1>ACCOUNT <em>SETTINGS.</em></h1><p>Manage sign-in access and the details connected to your account.</p></section><section className="account-settings-panel"><article><span className="eyebrow">SIGN-IN EMAIL</span><h2>{user.email}</h2><p>Your sign-in email is managed by Supabase Auth. Email changes require a verified confirmation flow.</p></article><article><span className="eyebrow">PASSWORD & SECURITY</span><h2>KEEP YOUR ACCOUNT SECURE.</h2><p>Request a password reset link to update your password securely.</p><Link className="button button-dark" href="/account/forgot-password">REQUEST PASSWORD RESET ↗</Link></article><article><span className="eyebrow">PROFILE & DELIVERY</span><h2>YOUR DETAILS.</h2><p>Update your profile information or manage saved delivery locations.</p><div className="account-settings-links"><Link href="/account#profile">PROFILE DETAILS ↗</Link><Link href="/account/addresses">ADDRESS BOOK ↗</Link><Link href="/account/orders">ORDER HISTORY ↗</Link></div></article><form action={signOutAction}><button type="submit" className="account-signout">SIGN OUT OF KICKS AND CO. ↗</button></form></section></PageShell>;
}
