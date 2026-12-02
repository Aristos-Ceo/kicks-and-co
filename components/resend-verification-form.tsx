'use client';
import { useActionState } from 'react';
import { resendVerificationAction } from '@/app/actions/auth';
const initial: { error?: string; success?: string } = {};
export default function ResendVerificationForm() {
  const [state, action, pending] = useActionState(resendVerificationAction, initial);
  return <form className="resend-verification-form" action={action}><label>Email address<input name="email" type="email" required placeholder="name@email.com" autoComplete="email"/></label><button className="button button-dark" type="submit" disabled={pending}>{pending ? 'SENDING…' : 'RESEND CONFIRMATION ↗'}</button>{state.error && <p role="alert" className="form-message">{state.error}</p>}{state.success && <p role="status" className="form-message">{state.success}</p>}</form>;
}
