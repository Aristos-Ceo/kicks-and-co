'use server';
import { z } from 'zod';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { createSupabaseServerClient } from '@/lib/supabase/server';
async function requireAdmin() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) throw new Error('Supabase is not configured.');
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/account/login');
  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).maybeSingle();
  if (profile?.role !== 'admin') throw new Error('Administrator access required.');
  return supabase;
}
export async function updateContactMessageAction(formData: FormData) {
  const id = z.string().uuid().parse(formData.get('id'));
  const status = z.enum(['new','read','resolved']).parse(formData.get('status'));
  const supabase = await requireAdmin();
  const { error } = await supabase.from('contact_messages').update({ status }).eq('id', id);
  if (error) throw new Error(error.message);
  revalidatePath('/admin/messages');
  redirect('/admin/messages');
}
export async function deleteContactMessageAction(formData: FormData) {
  const id = z.string().uuid().parse(formData.get('id'));
  const supabase = await requireAdmin();
  const { error } = await supabase.from('contact_messages').delete().eq('id', id);
  if (error) throw new Error(error.message);
  revalidatePath('/admin/messages');
  redirect('/admin/messages');
}
