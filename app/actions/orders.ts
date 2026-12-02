'use server';

import { z } from 'zod';
import { createSupabaseServerClient } from '@/lib/supabase/server';

const demoOrderSchema = z.object({
  email: z.string().email().max(254),
  fullName: z.string().min(2).max(120),
  phone: z.string().min(6).max(40),
  country: z.string().min(2).max(80),
  region: z.string().min(2).max(100),
  city: z.string().min(2).max(100),
  address: z.string().min(5).max(240),
  addressLine2: z.string().max(160).optional().default(''),
  postalCode: z.string().max(24).optional().default(''),
  instructions: z.string().max(400).optional().default(''),
  items: z.array(z.object({
    productId: z.string().min(1).max(80),
    size: z.string().min(2).max(20),
    quantity: z.number().int().min(1).max(10),
  })).min(1).max(20),
});

export async function createDemoOrderAction(input: unknown) {
  const parsed = demoOrderSchema.safeParse(input);
  if (!parsed.success) {
    return { status: 'error' as const, message: 'Some checkout details are missing or invalid. Please review the form and try again.' };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) return { status: 'local-only' as const };
  if (parsed.data.items.some(item => !z.string().uuid().safeParse(item.productId).success)) {
    return { status: 'error' as const, message: 'The live product catalogue is not seeded in Supabase yet. Apply migrations 0001 and 0002 plus supabase/seed.sql, then refresh the shop before placing a database-backed demo order.' };
  }

  const { data, error } = await supabase.rpc('create_demo_order', {
    p_email: parsed.data.email,
    p_shipping_address: {
      full_name: parsed.data.fullName,
      phone: parsed.data.phone,
      country: parsed.data.country,
      region: parsed.data.region,
      city: parsed.data.city,
      address: parsed.data.address,
      address_line_2: parsed.data.addressLine2,
      postal_code: parsed.data.postalCode,
      instructions: parsed.data.instructions,
    },
    p_items: parsed.data.items.map(item => ({
      product_id: item.productId,
      size: item.size,
      quantity: item.quantity,
    })),
  });

  if (error) {
    return { status: 'error' as const, message: error.message.includes('function')
      ? 'The Kicks and Co. order migration has not been applied to Supabase yet. Apply migration 0002 before placing a database-backed demo order.'
      : error.message };
  }

  const result = data as { id?: string; reference?: string } | null;
  if (!result?.id || !result.reference) {
    return { status: 'error' as const, message: 'The demo order could not be confirmed. Your bag has been kept intact.' };
  }
  return { status: 'created' as const, orderId: result.id, reference: result.reference };
}
