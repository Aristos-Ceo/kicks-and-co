'use client';
import { useActionState } from 'react';
import { unsubscribeNewsletter } from '@/app/actions/newsletter';
const initial: { error?: string; success?: string } = {};
export default function UnsubscribeForm() {
  const [state, action, pending] = useActionState(unsubscribeNewsletter, initial);
  return <form className="resend-verification-form" action={action}><label>Email address<input name="email" type="email" required placeholder="name@email.com"/></label><button className="button button-dark" disabled={pending}>{pending ? 'UPDATING…' : 'UNSUBSCRIBE ↗'}</button>{state.error && <p className="form-message" role="alert">{state.error}</p>}{state.success && <p className="form-message" role="status">{state.success}</p>}</form>;
}
