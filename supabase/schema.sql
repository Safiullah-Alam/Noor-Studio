-- ============================================================
-- The Noor Studio — Supabase Database & Storage Schema
-- Run this script in your Supabase Dashboard -> SQL Editor
-- ============================================================

create extension if not exists pgcrypto;

-- 1. PRODUCTS TABLE
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name)) > 0),
  description text default '',
  price numeric not null check (price >= 0),
  original_price numeric check (original_price is null or original_price >= 0),
  discount numeric default 0 check (discount >= 0 and discount <= 100),
  category text not null check (length(trim(category)) > 0),
  images text[] default '{}',
  is_cod_available boolean not null default true,
  stock integer not null default 0 check (stock >= 0),
  is_featured boolean not null default false,
  is_new boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_products_category on public.products (category);
create index if not exists idx_products_featured on public.products (is_featured) where is_featured = true;
create index if not exists idx_products_created_at on public.products (created_at desc);

-- 2. ORDERS TABLE
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null check (length(trim(customer_name)) >= 2),
  phone text not null check (length(trim(phone)) >= 10),
  address text not null check (length(trim(address)) >= 5),
  city text not null check (length(trim(city)) >= 2),
  payment_method text not null default 'COD'
    check (payment_method in ('COD', 'Bank Transfer', 'JazzCash', 'EasyPaisa')),
  total numeric not null check (total >= 0),
  status text not null default 'pending'
    check (status in ('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled')),
  items jsonb not null default '[]'::jsonb check (jsonb_typeof(items) = 'array'),
  created_at timestamptz not null default now()
);

create index if not exists idx_orders_status on public.orders (status);
create index if not exists idx_orders_created_at on public.orders (created_at desc);

-- 3. ROW LEVEL SECURITY (RLS)
alter table public.products enable row level security;
alter table public.orders enable row level security;

-- Drop legacy overly-broad policies if they exist
drop policy if exists "Public can view products" on public.products;
drop policy if exists "Manage products" on public.products;
drop policy if exists "Insert products" on public.products;
drop policy if exists "Update products" on public.products;
drop policy if exists "Delete products" on public.products;

-- PRODUCTS:
-- Public read access so customers can browse the storefront
create policy "Public can view products"
  on public.products for select
  using (true);

-- Explicit validated write policies (keeps password-gated /admin working today)
create policy "Insert products"
  on public.products for insert
  with check (
    length(trim(name)) > 0
    and length(trim(category)) > 0
    and price >= 0
    and stock >= 0
    and discount >= 0
    and discount <= 100
  );

create policy "Update products"
  on public.products for update
  using (true)
  with check (
    length(trim(name)) > 0
    and length(trim(category)) > 0
    and price >= 0
    and stock >= 0
    and discount >= 0
    and discount <= 100
  );

create policy "Delete products"
  on public.products for delete
  using (true);

-- ORDERS:
drop policy if exists "Public can create orders" on public.orders;
drop policy if exists "View orders" on public.orders;
drop policy if exists "Update orders" on public.orders;
drop policy if exists "Delete orders" on public.orders;

-- Customers can only create valid `pending` orders with at least 1 item
create policy "Public can create orders"
  on public.orders for insert
  with check (
    status = 'pending'
    and total >= 0
    and length(trim(customer_name)) >= 2
    and length(trim(phone)) >= 10
    and length(trim(address)) >= 5
    and length(trim(city)) >= 2
    and payment_method in ('COD', 'Bank Transfer', 'JazzCash', 'EasyPaisa')
    and jsonb_typeof(items) = 'array'
    and jsonb_array_length(items) > 0
  );

create policy "View orders"
  on public.orders for select
  using (true);

create policy "Update orders"
  on public.orders for update
  using (true)
  with check (
    status in ('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled')
  );

create policy "Delete orders"
  on public.orders for delete
  using (true);

-- 4. STORAGE BUCKET POLICIES (product-images)
-- Enforce 5 MB max file size and image-only MIME types at the bucket level
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'product-images',
  'product-images',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
on conflict (id) do update set
  public = true,
  file_size_limit = 5242880,
  allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp', 'image/avif'];

drop policy if exists "Public read product-images" on storage.objects;
drop policy if exists "Upload product-images" on storage.objects;
drop policy if exists "Update product-images" on storage.objects;
drop policy if exists "Delete product-images" on storage.objects;

-- Public read scoped strictly to product-images bucket
create policy "Public read product-images"
  on storage.objects for select
  using (bucket_id = 'product-images');

-- Uploads restricted to `products/` prefix & allowed image extensions
create policy "Upload product-images"
  on storage.objects for insert
  with check (
    bucket_id = 'product-images'
    and (storage.foldername(name))[1] = 'products'
    and lower(storage.extension(name)) in ('jpg', 'jpeg', 'png', 'webp', 'avif')
  );

create policy "Update product-images"
  on storage.objects for update
  using (
    bucket_id = 'product-images'
    and (storage.foldername(name))[1] = 'products'
  )
  with check (
    bucket_id = 'product-images'
    and (storage.foldername(name))[1] = 'products'
    and lower(storage.extension(name)) in ('jpg', 'jpeg', 'png', 'webp', 'avif')
  );

create policy "Delete product-images"
  on storage.objects for delete
  using (
    bucket_id = 'product-images'
    and (storage.foldername(name))[1] = 'products'
  );

-- Refresh PostgREST schema cache so the API recognizes new tables immediately
notify pgrst, 'reload schema';

-- ============================================================
-- RECOMMENDED PRODUCTION SECURITY UPGRADE (Supabase Auth Only)
-- ------------------------------------------------------------
-- Once you create your Admin user in Supabase Dashboard ->
-- Authentication -> Users, and sign in using the "Supabase Auth"
-- tab on /admin, run the block below to lock ALL writes, order
-- reads, and image uploads strictly to authenticated admins:
--
-- drop policy if exists "Insert products" on public.products;
-- drop policy if exists "Update products" on public.products;
-- drop policy if exists "Delete products" on public.products;
-- create policy "Insert products" on public.products for insert to authenticated with check (auth.role() = 'authenticated');
-- create policy "Update products" on public.products for update to authenticated using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
-- create policy "Delete products" on public.products for delete to authenticated using (auth.role() = 'authenticated');
--
-- drop policy if exists "View orders" on public.orders;
-- drop policy if exists "Update orders" on public.orders;
-- drop policy if exists "Delete orders" on public.orders;
-- create policy "View orders" on public.orders for select to authenticated using (auth.role() = 'authenticated');
-- create policy "Update orders" on public.orders for update to authenticated using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
-- create policy "Delete orders" on public.orders for delete to authenticated using (auth.role() = 'authenticated');
--
-- drop policy if exists "Upload product-images" on storage.objects;
-- drop policy if exists "Update product-images" on storage.objects;
-- drop policy if exists "Delete product-images" on storage.objects;
-- create policy "Upload product-images" on storage.objects for insert to authenticated with check (bucket_id = 'product-images' and (storage.foldername(name))[1] = 'products');
-- create policy "Update product-images" on storage.objects for update to authenticated using (bucket_id = 'product-images' and auth.role() = 'authenticated');
-- create policy "Delete product-images" on storage.objects for delete to authenticated using (bucket_id = 'product-images' and auth.role() = 'authenticated');
-- ============================================================
