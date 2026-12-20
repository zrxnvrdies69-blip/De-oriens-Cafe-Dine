-- De'Oriens Cafe & Dine — Supabase Database Schema
-- Run this script once in your Supabase Dashboard -> SQL Editor.
-- It creates tables for customers, orders, and order items with strict
-- Row Level Security (RLS) so visitors can submit orders safely without
-- being able to read other customers' personal details.

create extension if not exists pgcrypto;

-- 1. Customers table (deduplicated by normalized phone number)
create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(trim(full_name)) >= 2),
  phone text not null unique check (char_length(trim(phone)) >= 10),
  email text,
  delivery_address text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Orders table
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_reference text not null unique,
  customer_id uuid not null references public.customers(id) on delete restrict,
  fulfillment_type text not null check (fulfillment_type in ('delivery', 'pickup')),
  delivery_address text,
  special_instructions text,
  status text not null default 'pending'
    check (status in ('pending', 'confirmed', 'preparing', 'ready', 'completed', 'cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Order items table
create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  dish_name text not null check (char_length(trim(dish_name)) >= 1),
  category text,
  quantity integer not null check (quantity > 0 and quantity <= 50),
  unit_price_text text,
  created_at timestamptz not null default now()
);

-- 4. Explicit owner allowlist for viewing/managing orders inside the app
create table if not exists public.owner_accounts (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

-- Helpful indexes
create index if not exists idx_orders_created_at on public.orders(created_at desc);
create index if not exists idx_orders_customer_id on public.orders(customer_id);
create index if not exists idx_order_items_order_id on public.order_items(order_id);

-- Automatic updated_at trigger
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_customers_updated_at on public.customers;
create trigger trg_customers_updated_at
  before update on public.customers
  for each row execute function public.set_updated_at();

drop trigger if exists trg_orders_updated_at on public.orders;
create trigger trg_orders_updated_at
  before update on public.orders
  for each row execute function public.set_updated_at();

-- Enable Row Level Security on every table
alter table public.customers enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.owner_accounts enable row level security;

-- Helper to check whether the signed-in user is a registered kitchen owner
create or replace function public.is_deoriens_owner()
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1
    from public.owner_accounts
    where user_id = auth.uid()
  );
$$;

revoke all on function public.is_deoriens_owner() from public;
grant execute on function public.is_deoriens_owner() to authenticated;

-- RLS policies:
-- Visitors (anon) CANNOT directly select, update, or delete customer PII or orders.
-- Only authenticated owner accounts listed in public.owner_accounts can view & manage orders.
drop policy if exists "Owners can read own row" on public.owner_accounts;
create policy "Owners can read own row"
  on public.owner_accounts for select
  to authenticated
  using (user_id = auth.uid());

drop policy if exists "Owners can read customers" on public.customers;
create policy "Owners can read customers"
  on public.customers for select
  to authenticated
  using (public.is_deoriens_owner());

drop policy if exists "Owners can read orders" on public.orders;
create policy "Owners can read orders"
  on public.orders for select
  to authenticated
  using (public.is_deoriens_owner());

drop policy if exists "Owners can update order status" on public.orders;
create policy "Owners can update order status"
  on public.orders for update
  to authenticated
  using (public.is_deoriens_owner())
  with check (public.is_deoriens_owner());

drop policy if exists "Owners can read order items" on public.order_items;
create policy "Owners can read order items"
  on public.order_items for select
  to authenticated
  using (public.is_deoriens_owner());

-- Atomic RPC for public website order placement.
-- Validates input, saves/updates customer details, creates the order and line items
-- in a single transaction, and returns only the generated order reference.
create or replace function public.submit_deoriens_order(
  p_full_name text,
  p_phone text,
  p_email text default null,
  p_fulfillment_type text default 'delivery',
  p_delivery_address text default null,
  p_special_instructions text default null,
  p_items jsonb default '[]'::jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_name text := trim(coalesce(p_full_name, ''));
  v_phone text := regexp_replace(trim(coalesce(p_phone, '')), '[^0-9+]', '', 'g');
  v_email text := nullif(trim(coalesce(p_email, '')), '');
  v_type text := lower(trim(coalesce(p_fulfillment_type, 'delivery')));
  v_address text := nullif(trim(coalesce(p_delivery_address, '')), '');
  v_notes text := nullif(trim(coalesce(p_special_instructions, '')), '');
  v_customer_id uuid;
  v_order_id uuid;
  v_order_ref text;
  v_created_at timestamptz;
  v_item jsonb;
  v_dish_name text;
  v_qty integer;
  v_inserted_count integer := 0;
begin
  if char_length(v_name) < 2 or char_length(v_name) > 120 then
    raise exception 'Please enter a valid full name.';
  end if;

  if char_length(regexp_replace(v_phone, '[^0-9]', '', 'g')) < 10
     or char_length(regexp_replace(v_phone, '[^0-9]', '', 'g')) > 15 then
    raise exception 'Please enter a valid phone number (10 to 15 digits).';
  end if;

  if v_email is not null and (char_length(v_email) > 160 or position('@' in v_email) = 0) then
    raise exception 'Please enter a valid email address.';
  end if;

  if v_type not in ('delivery', 'pickup') then
    raise exception 'Fulfillment type must be delivery or pickup.';
  end if;

  if v_type = 'delivery' and (v_address is null or char_length(v_address) < 6) then
    raise exception 'Please enter a delivery address.';
  end if;

  if v_notes is not null and char_length(v_notes) > 600 then
    v_notes := left(v_notes, 600);
  end if;

  if p_items is null or jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) = 0 then
    raise exception 'Please add at least one dish to your order.';
  end if;

  if jsonb_array_length(p_items) > 50 then
    raise exception 'Too many line items in a single order.';
  end if;

  -- Upsert customer by phone number
  insert into public.customers (full_name, phone, email, delivery_address)
  values (v_name, v_phone, v_email, coalesce(v_address, ''))
  on conflict (phone) do update
    set full_name = excluded.full_name,
        email = coalesce(excluded.email, public.customers.email),
        delivery_address = case
          when excluded.delivery_address <> '' then excluded.delivery_address
          else public.customers.delivery_address
        end,
        updated_at = now()
  returning id into v_customer_id;

  v_order_ref := 'DO-' || to_char(now() at time zone 'Asia/Kolkata', 'YYMMDD')
    || '-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 6));

  insert into public.orders (
    order_reference,
    customer_id,
    fulfillment_type,
    delivery_address,
    special_instructions,
    status
  )
  values (
    v_order_ref,
    v_customer_id,
    v_type,
    v_address,
    v_notes,
    'pending'
  )
  returning id, created_at into v_order_id, v_created_at;

  for v_item in select * from jsonb_array_elements(p_items)
  loop
    v_dish_name := trim(coalesce(v_item->>'dish_name', ''));
    v_qty := coalesce((v_item->>'quantity')::integer, 0);

    if char_length(v_dish_name) < 1 or char_length(v_dish_name) > 160 then
      raise exception 'Each order item must include a valid dish name.';
    end if;

    if v_qty < 1 or v_qty > 50 then
      raise exception 'Item quantity must be between 1 and 50.';
    end if;

    insert into public.order_items (
      order_id,
      dish_name,
      category,
      quantity,
      unit_price_text
    )
    values (
      v_order_id,
      v_dish_name,
      nullif(trim(coalesce(v_item->>'category', '')), ''),
      v_qty,
      nullif(trim(coalesce(v_item->>'unit_price_text', '')), '')
    );

    v_inserted_count := v_inserted_count + 1;
  end loop;

  if v_inserted_count = 0 then
    raise exception 'Please add at least one valid dish to your order.';
  end if;

  return jsonb_build_object(
    'order_reference', v_order_ref,
    'status', 'pending',
    'created_at', v_created_at
  );
end;
$$;

revoke all on function public.submit_deoriens_order(text, text, text, text, text, text, jsonb) from public;
grant execute on function public.submit_deoriens_order(text, text, text, text, text, text, jsonb) to anon, authenticated;

-- Optional: After creating your owner account in Supabase Dashboard ->
-- Authentication -> Users, grant that account access to the in-app Kitchen Orders drawer:
--
--   insert into public.owner_accounts (user_id)
--   select id from auth.users where email = 'your-owner-email@example.com'
--   on conflict do nothing;
