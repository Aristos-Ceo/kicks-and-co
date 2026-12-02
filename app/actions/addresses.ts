'use server';

import { z } from 'zod';
import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';

const addressSchema = z.object({
  label: z.string().trim().min(1).max(40),
  recipient_name: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(7).max(30),
  address_line_1: z.string().trim().min(4).max(180),
  address_line_2: z.string().trim().max(180).optional(),
  city: z.string().trim().min(2).max(80),
  state: z.string().trim().max(80).optional(),
  postal_code: z.string().trim().max(24).optional(),
  country: z.string().trim().min(2).max(80),
  is_default: z.boolean(),
});

async function authenticatedClient() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) redirect('/account?setup=supabase');
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/account/login');
  return { supabase, user };
}

export async function saveAddressAction(formData: FormData) {
  const parsed = addressSchema.safeParse({
    label: formData.get('label'),
    recipient_name: formData.get('recipient_name'),
    phone: formData.get('phone'),
    address_line_1: formData.get('address_line_1'),
    address_line_2: formData.get('address_line_2') || '',
    city: formData.get('city'),
    state: formData.get('state') || '',
    postal_code: formData.get('postal_code') || '',
    country: formData.get('country'),
    is_default: formData.get('is_default') === 'on',
  });
  if (!parsed.success) redirect('/account/addresses?error=invalid');

  const { supabase, user } = await authenticatedClient();
  const id = String(formData.get('id') || '');
  if (parsed.data.is_default) {
    const { error } = await supabase.from('customer_addresses').update({ is_default: false }).eq('user_id', user.id);
    if (error) redirect('/account/addresses?error=save');
  }

  const payload = { ...parsed.data, user_id: user.id, updated_at: new Date().toISOString() };
  const result = id
    ? await supabase.from('customer_addresses').update(payload).eq('id', id).eq('user_id', user.id)
    : await supabase.from('customer_addresses').insert(payload);
  if (result.error) redirect('/account/addresses?error=save');
  redirect('/account/addresses?saved=1');
}

export async function setDefaultAddressAction(formData: FormData) {
  const id = z.string().uuid().safeParse(formData.get('id'));
  if (!id.success) redirect('/account/addresses?error=invalid');
  const { supabase, user } = await authenticatedClient();
  const clear = await supabase.from('customer_addresses').update({ is_default: false }).eq('user_id', user.id);
  if (clear.error) redirect('/account/addresses?error=save');
  const selected = await supabase.from('customer_addresses').update({ is_default: true }).eq('id', id.data).eq('user_id', user.id);
  if (selected.error) redirect('/account/addresses?error=save');
  redirect('/account/addresses?saved=1');
}

export async function deleteAddressAction(formData: FormData) {
  const id = z.string().uuid().safeParse(formData.get('id'));
  if (!id.success) redirect('/account/addresses?error=invalid');
  const { supabase, user } = await authenticatedClient();
  const { error } = await supabase.from('customer_addresses').delete().eq('id', id.data).eq('user_id', user.id);
  if (error) redirect('/account/addresses?error=delete');
  redirect('/account/addresses?deleted=1');
}
