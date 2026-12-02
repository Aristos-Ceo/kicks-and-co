import { createSupabaseServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { updateContactMessageAction, deleteContactMessageAction } from '@/app/actions/messages';
import ConfirmActionForm from '@/components/confirm-action-form';
export default async function AdminMessagesPage() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) redirect('/account/login');
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/account/login');
  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).maybeSingle();
  if (profile?.role !== 'admin') redirect('/access-denied');
  const { data: messages, error } = await supabase.from('contact_messages').select('*').order('created_at', { ascending: false }).limit(200);
  return <><div className="admin-title"><div><span className="eyebrow">CUSTOMER SUPPORT / INBOX</span><h1>THE <em>MESSAGES.</em></h1><p className="admin-subtitle">Customer enquiries received through the Kicks and Co. contact form.</p></div></div>{error ? <p className="admin-note">Apply migration 0002 to enable the support inbox.</p> : messages?.length ? <div className="admin-message-list">{messages.map(message => <article className="admin-message-card" key={message.id}><div><span>{message.subject.toUpperCase()} / {new Date(message.created_at).toLocaleString('en-GB')}</span><b>{message.name}</b><a href={`mailto:${message.email}`}>{message.email}</a></div><p>{message.message}</p><div className="admin-message-actions"><form action={updateContactMessageAction}><input type="hidden" name="id" value={message.id}/><select name="status" defaultValue={message.status}><option value="new">New</option><option value="read">Read</option><option value="resolved">Resolved</option></select><button type="submit">UPDATE STATUS</button></form><ConfirmActionForm action={deleteContactMessageAction} confirmMessage="Delete this customer message permanently?"><input type="hidden" name="id" value={message.id}/><button type="submit">DELETE</button></ConfirmActionForm></div></article>)}</div> : <p className="admin-note">No customer messages have arrived yet.</p>}</>;
}
