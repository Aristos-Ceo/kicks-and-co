'use client';

import { useRouter } from 'next/navigation';

/** Portfolio demo: one click "signs in" a local demo customer. Shown only when Supabase is not configured. */
export default function DemoSignIn() {
  const router = useRouter();
  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) return null;
  return (
    <div className="of-demo-signin">
      <p>This is a portfolio demo, so no account is needed.</p>
      <button type="button" onClick={() => { try { localStorage.setItem('outform-demo-user', JSON.stringify({ name: 'Demo Customer', email: 'demo@kicksandco.example' })); } catch { /* ignore */ } router.push('/account'); }}>Continue as demo customer</button>
    </div>
  );
}
