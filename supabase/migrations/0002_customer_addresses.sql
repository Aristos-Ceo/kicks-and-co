-- Customer-owned address book. Row Level Security ensures each customer can
-- only read and mutate addresses belonging to their authenticated user id.
create table if not exists public.customer_addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  label text not null default 'Home',
  recipient_name text not null,
  phone text not null,
  address_line_1 text not null,
  address_line_2 text,
  city text not null,
  state text,
  postal_code text,
  country text not null default 'Nigeria',
  is_default boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists customer_addresses_user_id_idx
  on public.customer_addresses(user_id);

create unique index if not exists customer_addresses_one_default_per_user
  on public.customer_addresses(user_id) where is_default = true;

alter table public.customer_addresses enable row level security;

create policy "customers read own addresses"
  on public.customer_addresses for select
  using (user_id = auth.uid());

create policy "customers create own addresses"
  on public.customer_addresses for insert
  with check (user_id = auth.uid());

create policy "customers update own addresses"
  on public.customer_addresses for update
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

create policy "customers delete own addresses"
  on public.customer_addresses for delete
  using (user_id = auth.uid());
