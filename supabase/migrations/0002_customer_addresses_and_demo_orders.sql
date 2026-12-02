-- Kicks and Co. customer address book and safe unpaid demo-order workflow.
-- Apply after 0001_outform_schema.sql in the dedicated Supabase project.

create table if not exists public.customer_addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  label text not null default 'Home',
  recipient text not null,
  phone text not null,
  country text not null,
  region text not null,
  city text not null,
  address text not null,
  address_line_2 text,
  postal_code text,
  instructions text,
  is_default boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists customer_addresses_user_id_idx on public.customer_addresses(user_id);
alter table public.customer_addresses enable row level security;
drop policy if exists "customers manage own addresses" on public.customer_addresses;
create policy "customers manage own addresses" on public.customer_addresses
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());

-- SECURITY DEFINER is used only for the narrowly-scoped demo-order transaction.
-- It checks product activity and per-size stock, writes an unpaid order and its
-- line items atomically, and deliberately does not decrement or reserve stock.
create or replace function public.create_demo_order(
  p_email text,
  p_shipping_address jsonb,
  p_items jsonb
) returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user_id uuid := auth.uid();
  v_item record;
  v_product record;
  v_stock integer;
  v_subtotal numeric(12,2) := 0;
  v_order_id uuid;
  v_item_count integer := 0;
begin
  if p_email is null or length(trim(p_email)) < 5 or p_email !~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$' then
    raise exception 'Enter a valid email address.';
  end if;
  if jsonb_typeof(p_shipping_address) <> 'object'
    or nullif(trim(p_shipping_address->>'full_name'), '') is null
    or nullif(trim(p_shipping_address->>'phone'), '') is null
    or nullif(trim(p_shipping_address->>'country'), '') is null
    or nullif(trim(p_shipping_address->>'region'), '') is null
    or nullif(trim(p_shipping_address->>'city'), '') is null
    or nullif(trim(p_shipping_address->>'address'), '') is null then
    raise exception 'Complete the delivery details before confirming the demo order.';
  end if;
  if jsonb_typeof(p_items) <> 'array' then
    raise exception 'The order items are invalid.';
  end if;

  for v_item in
    select product_id, size, sum(quantity)::integer as quantity
    from jsonb_to_recordset(p_items) as x(product_id uuid, size text, quantity integer)
    group by product_id, size
  loop
    v_item_count := v_item_count + 1;
    if v_item.quantity is null or v_item.quantity < 1 or v_item.quantity > 10 or v_item.size is null then
      raise exception 'Invalid quantity or size for one of the selected pairs.';
    end if;
    select p.id, p.name, p.price into v_product
      from public.products p where p.id = v_item.product_id and p.active = true;
    if not found then raise exception 'A selected product is no longer available.'; end if;
    select i.quantity into v_stock from public.inventory i
      where i.product_id = v_item.product_id and i.size = v_item.size for update;
    if not found then raise exception 'A selected size is not configured in inventory.'; end if;
    if v_stock < v_item.quantity then raise exception 'The selected size no longer has enough stock.'; end if;
    v_subtotal := v_subtotal + (v_product.price * v_item.quantity);
  end loop;

  if v_item_count = 0 then raise exception 'Your bag is empty.'; end if;
  if v_item_count > 20 then raise exception 'The order contains too many line items.'; end if;

  insert into public.orders (user_id, email, status, subtotal, shipping, total, shipping_address, payment_status)
  values (v_user_id, lower(trim(p_email)), 'pending', v_subtotal, 0, v_subtotal, coalesce(p_shipping_address, '{}'::jsonb), 'demo_only')
  returning id into v_order_id;

  for v_item in
    select product_id, size, sum(quantity)::integer as quantity
    from jsonb_to_recordset(p_items) as x(product_id uuid, size text, quantity integer)
    group by product_id, size
  loop
    select p.name, p.price into v_product from public.products p where p.id = v_item.product_id;
    insert into public.order_items (order_id, product_id, product_name, unit_price, quantity, size)
    values (v_order_id, v_item.product_id, v_product.name, v_product.price, v_item.quantity, v_item.size);
  end loop;

  return jsonb_build_object(
    'id', v_order_id,
    'reference', 'KICKS AND CO.-' || upper(substr(replace(v_order_id::text, '-', ''), 1, 8))
  );
end;
$$;
revoke all on function public.create_demo_order(text, jsonb, jsonb) from public;
grant execute on function public.create_demo_order(text, jsonb, jsonb) to anon, authenticated;

-- Public product image delivery with admin-only upload/update/delete.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('outform-products', 'outform-products', true, 8388608, array['image/jpeg','image/png','image/webp','image/avif'])
on conflict (id) do update set public = true, file_size_limit = 8388608, allowed_mime_types = excluded.allowed_mime_types;
drop policy if exists "public read Kicks and Co. product images" on storage.objects;
create policy "public read Kicks and Co. product images" on storage.objects for select to public using (bucket_id = 'outform-products');
drop policy if exists "admins upload Kicks and Co. product images" on storage.objects;
create policy "admins upload Kicks and Co. product images" on storage.objects for insert to authenticated with check (bucket_id = 'outform-products' and public.is_admin());
drop policy if exists "admins update Kicks and Co. product images" on storage.objects;
create policy "admins update Kicks and Co. product images" on storage.objects for update to authenticated using (bucket_id = 'outform-products' and public.is_admin()) with check (bucket_id = 'outform-products' and public.is_admin());
drop policy if exists "admins delete Kicks and Co. product images" on storage.objects;
create policy "admins delete Kicks and Co. product images" on storage.objects for delete to authenticated using (bucket_id = 'outform-products' and public.is_admin());


-- Contact submissions are written through a server-only service-role action.
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null check (subject in ('product','order','collaboration','other')),
  message text not null,
  status text not null default 'new' check (status in ('new','read','resolved')),
  created_at timestamptz not null default now()
);
create index if not exists contact_messages_created_at_idx on public.contact_messages(created_at desc);
alter table public.contact_messages enable row level security;
drop policy if exists "admins manage contact messages" on public.contact_messages;
create policy "admins manage contact messages" on public.contact_messages for all using (public.is_admin()) with check (public.is_admin());
