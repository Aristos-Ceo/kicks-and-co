'use server';import {z} from 'zod';import {createClient} from '@supabase/supabase-js';
export async function subscribeNewsletter(_prev:{error?:string;success?:string},formData:FormData){const email=z.string().email().safeParse(formData.get('email'));if(!email.success)return{error:'Enter a valid email address.'};const url=process.env.NEXT_PUBLIC_SUPABASE_URL;const serviceKey=process.env.SUPABASE_SERVICE_ROLE_KEY;if(!url||!serviceKey)return{error:'Newsletter sign-up will activate once the store database is connected.'};const supabase=createClient(url,serviceKey,{auth:{persistSession:false,autoRefreshToken:false}});const{error}=await supabase.from('newsletter_subscribers').upsert({email:email.data},{onConflict:'email'});if(error)return{error:'We could not save your subscription. Please try again.'};return{success:'You are in the rotation. Watch your inbox.'}}

export async function unsubscribeNewsletter(_prev: { error?: string; success?: string }, formData: FormData) {
  const email = z.string().email().safeParse(formData.get('email'));
  if (!email.success) return { error: 'Enter a valid email address.' };
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) return { error: 'Email preferences are unavailable until the store database is connected.' };
  const supabase = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const { error } = await supabase.from('newsletter_subscribers').delete().eq('email', email.data);
  if (error) return { error: 'We could not update your email preferences. Please try again.' };
  return { success: 'Your email preference has been updated.' };
}
