-- ============================================================
-- The Noor Studio — Supabase Database & Storage Schema
-- Run this script in your Supabase Dashboard -> SQL Editor
-- ============================================================

-- Enable pgcrypto for gen_random_uuid() (usually already enabled)
create extension if not exists pgcrypto;

-- 1. PRODUCTS TABLE
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text default '',
  price numeric not null check (price >= 0),
  original_price numeric check (original_price is null or original_price >= 0),
  discount numeric default 0 check (discount >= 0 and discount <= 100),
  category text not null,
  images text[] default '{}',
  is_cod_available boolean not null default true,
  stock integer not null default 0 check (stock >= 0),
  is_featured boolean not null default false,
  is_new boolean not null default false,
  created_at timestamptz not null default now()
);

-- Helpful indexes for filtering & sorting
create index if not exists idx_products_category on public.products (category);
create index if not exists idx_products_featured on public.products (is_featured) where is_featured = true;
create index if not exists idx_products_created_at on public.products (created_at desc);

-- 2. ORDERS TABLE
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  phone text not null,
  address text not null,
  city text not null,
  payment_method text not null default 'COD',
  total numeric not null check (total >= 0),
  status text not null default 'pending',
  items jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_orders_status on public.orders (status);
create index if not exists idx_orders_created_at on public.orders (created_at desc);

-- 3. ROW LEVEL SECURITY (RLS)
alter table public.products enable row level security;
alter table public.orders enable row level security;

-- NOTE ON SECURITY:
-- The policies below allow the storefront to read products and submit orders,
-- and allow the password-gated /admin panel (using the anon key) to manage
-- products, orders, and product images.
--
-- For stricter production security once you create a Supabase Auth admin user,
-- replace the "using (true)" admin policies below with:
--   using (auth.role() = 'authenticated')
--   with check (auth.role() = 'authenticated')

-- Products: anyone can browse; admin manages products
drop policy if exists "Public can view products" on public.products;
create policy "Public can view products"
  on public.products for select
  using (true);

drop policy if exists "Manage products" on public.products;
create policy "Manage products"
  on public.products for all
  using (true)
  with check (true);

-- Orders: customers can create orders; admin views and updates orders
drop policy if exists "Public can create orders" on public.orders;
create policy "Public can create orders"
  on public.orders for insert
  with check (true);

drop policy if exists "View orders" on public.orders;
create policy "View orders"
  on public.orders for select
  using (true);

drop policy if exists "Update orders" on public.orders;
create policy "Update orders"
  on public.orders for update
  using (true)
  with check (true);

drop policy if exists "Delete orders" on public.orders;
create policy "Delete orders"
  on public.orders for delete
  using (true);

-- 4. STORAGE BUCKET POLICIES (product-images)
-- Ensure bucket exists and is public
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do update set public = true;

drop policy if exists "Public read product-images" on storage.objects;
create policy "Public read product-images"
  on storage.objects for select
  using (bucket_id = 'product-images');

drop policy if exists "Upload product-images" on storage.objects;
create policy "Upload product-images"
  on storage.objects for insert
  with check (bucket_id = 'product-images');

drop policy if exists "Update product-images" on storage.objects;
create policy "Update product-images"
  on storage.objects for update
  using (bucket_id = 'product-images');

drop policy if exists "Delete product-images" on storage.objects;
create policy "Delete product-images"
  on storage.objects for delete
  using (bucket_id = 'product-images');

-- Refresh PostgREST schema cache so the API recognizes new tables immediately
notify pgrst, 'reload schema';
