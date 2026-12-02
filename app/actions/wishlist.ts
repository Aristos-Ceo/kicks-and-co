'use server';

import { createSupabaseServerClient } from '@/lib/supabase/server';

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function syncWishlistItemAction(productId: string, saved: boolean) {
  if (!uuidPattern.test(productId)) return { synced: false };
  const supabase = await createSupabaseServerClient();
  if (!supabase) return { synced: false };
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { synced: false };

  if (saved) {
    const { error } = await supabase.from('wishlist_items').upsert({ user_id: user.id, product_id: productId }, { onConflict: 'user_id,product_id' });
    return { synced: !error };
  }

  const { error } = await supabase.from('wishlist_items').delete().eq('user_id', user.id).eq('product_id', productId);
  return { synced: !error };
}

export async function syncGuestWishlistAction(productIds: string[]) {
  const validIds = [...new Set(productIds.filter((id) => uuidPattern.test(id)))];
  if (!validIds.length) return { count: 0 };
  const supabase = await createSupabaseServerClient();
  if (!supabase) return { count: 0 };
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { count: 0 };
  const { error } = await supabase.from('wishlist_items').upsert(validIds.map((productId) => ({ user_id: user.id, product_id: productId })), { onConflict: 'user_id,product_id', ignoreDuplicates: true });
  return { count: error ? 0 : validIds.length };
}
