-- Kicks and Co. initial schema. Apply only to a dedicated Supabase project.
create extension if not exists pgcrypto;
create type public.app_role as enum ('customer','admin');
create table public.profiles (id uuid primary key references auth.users(id) on delete cascade, full_name text, role public.app_role not null default 'customer', created_at timestamptz not null default now());
create table public.brands (id uuid primary key default gen_random_uuid(), name text not null unique, slug text not null unique, created_at timestamptz not null default now());
create table public.categories (id uuid primary key default gen_random_uuid(), name text not null unique, slug text not null unique);
create table public.products (id uuid primary key default gen_random_uuid(), brand_id uuid references public.brands(id), category_id uuid references public.categories(id), name text not null, slug text not null unique, description text, price numeric(12,2) not null check(price >= 0), sku text unique, image_path text, sizes jsonb not null default '[]', active boolean not null default true, created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table public.orders (id uuid primary key default gen_random_uuid(), user_id uuid references auth.users(id), email text not null, status text not null default 'pending', subtotal numeric(12,2) not null check(subtotal>=0), shipping numeric(12,2) not null default 0 check(shipping>=0), total numeric(12,2) not null check(total>=0), shipping_address jsonb not null, payment_status text not null default 'unpaid', created_at timestamptz not null default now());
create table public.order_items (id uuid primary key default gen_random_uuid(), order_id uuid not null references public.orders(id) on delete cascade, product_id uuid references public.products(id), product_name text not null, unit_price numeric(12,2) not null check(unit_price>=0), quantity integer not null check(quantity>0), size text);
create table public.wishlist_items (user_id uuid not null references auth.users(id) on delete cascade, product_id uuid not null references public.products(id) on delete cascade, created_at timestamptz not null default now(), primary key(user_id,product_id));
create table public.newsletter_subscribers (id uuid primary key default gen_random_uuid(), email text not null unique, consent_at timestamptz not null default now());
create table public.journal_posts (id uuid primary key default gen_random_uuid(), title text not null, slug text not null unique, excerpt text, body text, cover_image text, published boolean not null default false, created_at timestamptz not null default now());
create or replace function public.is_admin() returns boolean language sql stable security definer set search_path=public as $$ select exists(select 1 from public.profiles where id=auth.uid() and role='admin') $$;
alter table public.profiles enable row level security; alter table public.brands enable row level security; alter table public.categories enable row level security; alter table public.products enable row level security; alter table public.orders enable row level security; alter table public.order_items enable row level security; alter table public.wishlist_items enable row level security; alter table public.newsletter_subscribers enable row level security; alter table public.journal_posts enable row level security;
create policy "profiles read own or admin" on public.profiles for select using(id=auth.uid() or public.is_admin());
create policy "profiles update own" on public.profiles for update using(id=auth.uid()) with check(id=auth.uid() and role='customer');
create policy "public read brands" on public.brands for select using(true); create policy "admin manage brands" on public.brands for all using(public.is_admin()) with check(public.is_admin());
create policy "public read categories" on public.categories for select using(true); create policy "admin manage categories" on public.categories for all using(public.is_admin()) with check(public.is_admin());
create policy "public read active products" on public.products for select using(active or public.is_admin()); create policy "admin manage products" on public.products for all using(public.is_admin()) with check(public.is_admin());
create policy "customers read own orders" on public.orders for select using(user_id=auth.uid() or public.is_admin()); create policy "admin manage orders" on public.orders for all using(public.is_admin()) with check(public.is_admin());
create policy "read own order items" on public.order_items for select using(exists(select 1 from public.orders o where o.id=order_id and (o.user_id=auth.uid() or public.is_admin()))); create policy "admin manage order items" on public.order_items for all using(public.is_admin()) with check(public.is_admin());
create policy "wishlist own rows" on public.wishlist_items for all using(user_id=auth.uid()) with check(user_id=auth.uid());
create policy "public read published journal" on public.journal_posts for select using(published or public.is_admin()); create policy "admin manage journal" on public.journal_posts for all using(public.is_admin()) with check(public.is_admin());
create policy "admin read subscribers" on public.newsletter_subscribers for select using(public.is_admin());
-- Newsletter inserts should be exposed through a validated server action, not an unrestricted client table policy.
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path=public as $$ begin insert into public.profiles(id,full_name) values(new.id,coalesce(new.raw_user_meta_data->>'full_name','')); return new; end; $$;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.handle_new_user();
create table public.collections (id uuid primary key default gen_random_uuid(), name text not null, slug text not null unique, description text, active boolean not null default true);
create table public.inventory (id uuid primary key default gen_random_uuid(), product_id uuid not null references public.products(id) on delete cascade, size text not null, quantity integer not null default 0 check(quantity>=0), unique(product_id,size));
create table public.site_settings (key text primary key, value jsonb not null default '{}'::jsonb, updated_at timestamptz not null default now());
alter table public.collections enable row level security;alter table public.inventory enable row level security;alter table public.site_settings enable row level security;
create policy "public read active collections" on public.collections for select using(active or public.is_admin());create policy "admin manage collections" on public.collections for all using(public.is_admin()) with check(public.is_admin());
create policy "admin manage inventory" on public.inventory for all using(public.is_admin()) with check(public.is_admin());
create policy "admin manage settings" on public.site_settings for all using(public.is_admin()) with check(public.is_admin());
-- Admin workspace: allow verified administrators to correct customer profile fields
-- and manage newsletter subscribers without exposing service-role credentials.
create policy "admin update customer profiles" on public.profiles for update using(public.is_admin()) with check(public.is_admin());
create policy "admin manage newsletter subscribers" on public.newsletter_subscribers for all using(public.is_admin()) with check(public.is_admin());
create policy "public read inventory availability" on public.inventory for select using(true);
