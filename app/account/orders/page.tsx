import Link from 'next/link';
import { redirect } from 'next/navigation';
import PageShell from '@/components/page-shell';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export default async function AccountOrdersPage() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return <PageShell><section className="page-intro"><span className="eyebrow">ACCOUNT / ORDERS</span><h1>ORDER <em>HISTORY.</em></h1><p>Connect Supabase to view your order records.</p></section></PageShell>;
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/account/login');
  const { data: orders } = await supabase.from('orders').select('id,status,total,created_at,payment_status').eq('user_id', user.id).order('created_at', { ascending: false });
  return <PageShell><section className="page-intro"><span className="eyebrow">KICKS AND CO. MEMBERS / YOUR ACTIVITY</span><h1>ORDER <em>HISTORY.</em></h1><p>Review the order records connected to your account.</p></section><section className="account-orders account-orders-page"><div className="account-orders-heading"><h2>YOUR ORDERS</h2><span>{orders?.length || 0} RECORDS</span></div>{orders?.length ? orders.map(order => <Link className="order-row" href={`/account/orders/${order.id}`} key={order.id}><span>#{order.id.slice(0, 8).toUpperCase()}<small>{new Date(order.created_at).toLocaleDateString('en-NG')}</small></span><span>{order.status.toUpperCase()}<small>PAYMENT {String(order.payment_status).toUpperCase()}</small></span><b>₦{Number(order.total).toLocaleString('en-NG')}</b></Link>) : <div className="empty-state">No order records are connected to this account yet. The current storefront checkout is a local demo and does not create database orders.<p><Link href="/shop">EXPLORE THE ROTATION ↗</Link></p></div>}</section></PageShell>;
}
