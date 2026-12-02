'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { money, type Product } from '@/lib/catalog';
type SavedOrder = { reference: string; orderId?: string | null; customer: { name: string; email: string; phone: string; country: string; region: string; city: string; address: string; addressLine2?: string; postalCode?: string; instructions?: string }; items: { product: Product; qty: number; size: string }[]; subtotal: number; total: number; paymentStatus: string; status: string };
export default function OrderConfirmationView({ reference }: { reference: string }) {
  const [order, setOrder] = useState<SavedOrder | null>(null);
  useEffect(() => { try { const saved = JSON.parse(localStorage.getItem('outform-last-demo-order') || 'null'); if (saved?.reference === reference) setOrder(saved); } catch { setOrder(null); } }, [reference]);
  return <section className="confirmation-page order-confirmation-page">
    <div className="confirmation-mark">✓</div><span className="eyebrow">KICKS AND CO. / DEMONSTRATION CHECKOUT</span><h1>YOU&apos;RE IN THE<br/><em>ROTATION.</em></h1>
    <p>Your demonstration order has been received. No payment was taken and no fulfilment request was created.</p>
    <div className="confirmation-next"><span>ORDER REFERENCE</span><b>{reference || 'DEMO REFERENCE'}</b><small>{order?.status || 'DEMO ONLY'} · {order?.paymentStatus || 'NOT PAID'}</small></div>
    {order && <div className="order-confirmation-grid"><div className="order-confirmation-items"><h2>YOUR SELECTION</h2>{order.items.map((item,i)=><div className="order-confirmation-line" key={`${item.product.id}-${i}`}><div className="checkout-thumb"><Image src={item.product.image} alt={item.product.name} fill sizes="80px"/></div><div><b>{item.product.name}</b><small>{item.product.brand} · {item.size} · QTY {item.qty}</small></div><strong>{money(item.product.price * item.qty)}</strong></div>)}<div className="checkout-total"><span>DEMO TOTAL</span><b>{money(order.total)}</b></div></div><div className="order-confirmation-address"><h2>DELIVERY DETAILS</h2><b>{order.customer.name}</b><p>{order.customer.address}{order.customer.addressLine2 ? `, ${order.customer.addressLine2}` : ''}<br/>{order.customer.city}, {order.customer.region}<br/>{order.customer.country}{order.customer.postalCode ? ` · ${order.customer.postalCode}` : ''}</p><small>{order.customer.email}<br/>{order.customer.phone}</small></div></div>}
    <div className="confirmation-actions"><Link className="button button-dark" href="/shop">CONTINUE EXPLORING ↗</Link><Link href="/account/orders">ORDER HISTORY</Link></div>
  </section>;
}
