'use server';
import { z } from 'zod';
import { createClient } from '@supabase/supabase-js';
const schema = z.object({ name: z.string().trim().min(2).max(120), email: z.string().email().max(254), subject: z.enum(['product','order','collaboration','other']), message: z.string().trim().min(10).max(5000) });
export async function submitContactMessage(_prev: { error?: string; success?: string }, formData: FormData) {
  const parsed = schema.safeParse({ name: formData.get('name'), email: formData.get('email'), subject: formData.get('subject'), message: formData.get('message') });
  if (!parsed.success) return { error: 'Please complete every field and write a message of at least 10 characters.' };
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return { error: 'Contact submissions are not connected yet. Configure the server-only Supabase service key before launch.' };
  const supabase = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const { error } = await supabase.from('contact_messages').insert(parsed.data);
  if (error) return { error: 'Your message could not be saved. Please try again.' };
  return { success: 'Your message has been received. The Kicks and Co. team can now review it.' };
}
