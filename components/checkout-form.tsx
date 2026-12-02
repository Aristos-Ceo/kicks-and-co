'use client';

import { useEffect, useMemo, useState, type FormEvent, type InputHTMLAttributes } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import type { Product } from '@/lib/catalog';
import { money, products as catalogue } from '@/lib/catalog';
import { shade, tintOf } from '@/lib/campaign';
import { Cut } from './campaign/ui';

type Line = { product: Product; qty: number; size: string };
type Errors = Partial<Record<'name' | 'email' | 'phone' | 'city' | 'address', string>>;

function validate(data: FormData): Errors {
  const get = (k: string) => String(data.get(k) || '').trim();
  const e: Errors = {};
  if (get('name').length < 2) e.name = 'Enter your full name.';
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(get('email'))) e.email = 'Enter a valid email address, like name@email.com.';
  if (!/^\+?[0-9\s-]{7,16}$/.test(get('phone'))) e.phone = 'Enter a phone number with 7 to 15 digits.';
  if (get('city').length < 2) e.city = 'Enter your city.';
  if (get('address').length < 5) e.address = 'Enter your delivery address.';
  return e;
}

export default function CheckoutForm() {
  const router = useRouter();
  const [lines, setLines] = useState<Line[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [errors, setErrors] = useState<Errors>({});

  useEffect(() => {
    try {
      const raw = JSON.parse(localStorage.getItem('outform-cart') || '[]') as Line[];
      setLines(raw.filter((l) => l?.product?.id && l.qty > 0).map((l) => { const f = catalogue.find((p) => p.id === l.product.id); return f ? { ...l, product: { ...l.product, ...f } } : l; }));
    } catch { setLines([]); }
  }, []);

  const total = useMemo(() => lines.reduce((n, x) => n + x.product.price * x.qty, 0), [lines]);
  const units = lines.reduce((n, x) => n + x.qty, 0);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!lines.length) return;
    const data = new FormData(e.currentTarget);
    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length) { setError('Please fix the highlighted fields.'); return; }
    const bad = lines.find((l) => { const st = l.product.stock?.[l.size]; return typeof st === 'number' && l.qty > st; });
    if (bad) { setError(`${bad.product.name} (${bad.size}) has only ${bad.product.stock?.[bad.size] ?? 0} available. Update your cart to continue.`); return; }
    setError(''); setBusy(true);
    const reference = `DEMO-${Date.now().toString(36).toUpperCase()}`;
    const order = { reference, createdAt: new Date().toISOString(), customer: { name: data.get('name'), email: data.get('email'), phone: data.get('phone'), city: data.get('city'), address: data.get('address') }, items: lines, subtotal: total, total, paymentStatus: 'NOT PAID', status: 'DEMO ONLY' };
    localStorage.setItem('outform-last-demo-order', JSON.stringify(order));
    localStorage.setItem('outform-cart', '[]');
    window.dispatchEvent(new Event('outform:store-updated'));
    router.push(`/checkout/success/${reference}`);
  }

  if (!lines.length) return <div className="checkout-empty"><span className="eyebrow">YOUR CART / EMPTY</span><h2>NOTHING TO CHECK OUT.</h2><p>Add a pair to your cart before continuing.</p><Link className="button button-dark" href="/shop">RETURN TO THE ROTATION ↗</Link></div>;

  const field = (name: keyof Errors, label: string, props: InputHTMLAttributes<HTMLInputElement>, wide = false) => (
    <label className={`of-co-field${wide ? ' wide' : ''}${errors[name] ? ' has-error' : ''}`}>
      <span>{label} <i aria-hidden="true">*</i></span>
      <input name={name} required aria-required="true" aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `err-${name}` : undefined} {...props} />
      {errors[name] && <small id={`err-${name}`} role="alert">{errors[name]}</small>}
    </label>
  );

  return (
    <div className="of-co">
      <ol className="of-co-steps" aria-label="Checkout progress"><li className="done">Bag</li><li className="on">Details</li><li>Demo confirmation</li></ol>
      {error && <p role="alert" className="of-co-error">{error} {error.includes('available') && <Link href="/cart">Back to cart</Link>}</p>}
      <div className="of-co-layout">
        <form className="of-co-form" onSubmit={submit} noValidate>
          <section aria-labelledby="co-1">
            <header><b>01</b><div><h2 id="co-1">YOUR DETAILS</h2><p>Where should we send your demo order summary?</p></div></header>
            <div className="of-co-grid">
              {field('name', 'Full name', { type: 'text', autoComplete: 'name', placeholder: 'Your name' })}
              {field('email', 'Email address', { type: 'email', autoComplete: 'email', inputMode: 'email', placeholder: 'name@email.com' })}
              {field('phone', 'Phone number', { type: 'tel', autoComplete: 'tel', inputMode: 'tel', placeholder: '+234' })}
              {field('city', 'City', { type: 'text', autoComplete: 'address-level2', placeholder: 'Lagos' })}
              {field('address', 'Delivery address', { type: 'text', autoComplete: 'street-address', placeholder: 'Street address' }, true)}
            </div>
          </section>
          <section aria-labelledby="co-2">
            <header><b>02</b><div><h2 id="co-2">DEMO CONFIRMATION</h2><p>No card details, bank details or payment credentials are requested. Submitting creates a local demonstration confirmation only.</p></div></header>
            <div className="of-co-demo" role="note"><b>DEMO MODE</b><span>This preview does not charge you, mark an order as paid, reserve stock or create a fulfilment request.</span></div>
            <button className="of-co-submit" type="submit" disabled={busy}>{busy ? 'PREPARING CONFIRMATION…' : 'CONFIRM DEMO ORDER ↗'}</button>
          </section>
        </form>
        <aside className="of-co-summary" aria-label="Order summary">
          <span className="of-co-eyebrow">YOUR SELECTION / {String(lines.length).padStart(2, '0')} LINES · {units} {units === 1 ? 'PAIR' : 'PAIRS'}</span>
          <h2>ORDER SUMMARY</h2>
          <ul>{lines.map((x, i) => { const t = tintOf(x.product.image); return (
            <li key={`${x.product.id}-${x.size}-${i}`}><span className="th" style={{ background: `linear-gradient(150deg, ${shade(t, 0.65)}, ${shade(t, 0.25)})` }}><Cut image={x.product.image} alt={`${x.product.brand} ${x.product.name}`} sizes="96px" /></span><div><b>{x.product.name}</b><small>{x.product.brand} · {x.size} · QTY {x.qty}</small></div><strong>{money(x.product.price * x.qty)}</strong></li>); })}</ul>
          <dl><div><dt>Subtotal</dt><dd>{money(total)}</dd></div><div><dt>Delivery</dt><dd>Not calculated in this demo</dd></div><div className="tot"><dt>Total</dt><dd>{money(total)}</dd></div></dl>
          <p>No payment is collected.</p>
          <Link href="/cart" className="of-co-edit">← EDIT YOUR CART</Link>
        </aside>
      </div>
    </div>
  );
}
