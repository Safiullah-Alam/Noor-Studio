# The Noor Studio — Luxury Pakistani Jewellery Ecommerce

A complete, production-ready ecommerce storefront and protected admin dashboard built for **The Noor Studio** (Karachi, Pakistan) with React, TypeScript, Tailwind CSS v4, React Router, and Supabase.

## Features

### Public Storefront
- **Luxury Aesthetic**: Soft cream, champagne gold, deep gold, soft black (obsidian), and blush palette with `Cormorant Garamond` serif headings and `Plus Jakarta Sans` body typography.
- **Pages**:
  - `/` — Editorial Hero, trust pillars, shop by category, featured collection, bridal atelier split banner, new arrivals, client stories, and Instagram lookbook.
  - `/shop` — Full catalog with live search, category filter, **Bridal / Non-Bridal** toggle, price ranges, COD-only filter, and sorting (newest, price, discount).
  - `/product/:id` — Multi-image gallery with zoom lightbox, discount & COD badges, stock indicator, quantity selector, **Add to Bag**, **Order via WhatsApp** (pre-filled with product name & price), and related products.
  - `/cart` — Full shopping bag with free-shipping progress bar and whole-bag WhatsApp order option.
  - `/checkout` — Delivery form for Karachi & nationwide Pakistan cities, **Cash on Delivery (COD)**, **Bank Transfer**, **JazzCash**, and **EasyPaisa** with one-click copy instructions.
  - `/order-success` — Order confirmation summary with WhatsApp confirmation/receipt sharing.
  - `/about` — Brand story, craftsmanship pillars, and jewellery care guide.
  - `/contact` — WhatsApp concierge hub, quick message builder, Karachi studio details, and FAQs.
- **UX Highlights**: Slide-over Cart Drawer, global Search Modal, Floating "Order on WhatsApp" button, toast notifications, and responsive mobile-first layouts.

### Admin Panel (`/admin`)
- Protected via **Admin Password** (`VITE_ADMIN_PASSWORD` in `.env` / Vercel Environment Variables — no hardcoded fallback password) **or** **Supabase Auth** (email/password, recommended for production).
- Studio KPI cards: Total Products, Total Orders, Pending Orders, Gross Revenue.
- **Product CRUD**: View, search, filter, add, edit, and delete products.
- **Direct Multi-Image Upload**: Drag & drop or select multiple images; uploads straight to the public Supabase Storage bucket `product-images`, lets you pick the cover image, and saves public URLs in the `products` table.
- **Order Management**: Filter by status, search customer/phone/city, view items & payment method, update order status inline, and message customers on WhatsApp.

## Folder Structure

```text
├── public/
│   ├── logo.jpg                 # Brand logo
│   └── images/                  # Cohesive editorial imagery
├── supabase/
│   ├── schema.sql               # Tables, indexes, RLS & storage bucket policies
│   └── seed.sql                 # Optional sample jewellery catalog
└── src/
    ├── components/
    │   ├── admin/               # AdminLogin, ProductFormModal, ProductsManager, OrdersManager
    │   ├── BrandLogo.tsx
    │   ├── CartDrawer.tsx
    │   ├── FloatingWhatsApp.tsx
    │   ├── Footer.tsx
    │   ├── Header.tsx
    │   ├── Layout.tsx
    │   ├── ProductCard.tsx
    │   ├── ProductCardSkeleton.tsx
    │   ├── ScrollToTop.tsx
    │   ├── SearchModal.tsx
    │   └── ToastContainer.tsx
    ├── context/
    │   ├── AdminAuthContext.tsx
    │   ├── CartContext.tsx
    │   └── ToastContext.tsx
    ├── lib/
    │   ├── config.ts            # Store info, WhatsApp, bank/JazzCash/EasyPaisa, categories
    │   ├── format.ts            # PKR formatting, discounts, WhatsApp URL builders
    │   ├── orders.ts            # Supabase orders CRUD
    │   ├── products.ts          # Supabase products CRUD + lookbook fallback
    │   ├── sampleProducts.ts    # Curated lookbook fallback before DB is populated
    │   ├── storage.ts           # Direct Supabase Storage image upload helper
    │   └── supabase.ts          # Supabase client
    ├── pages/                   # Home, Shop, ProductDetail, Cart, Checkout, OrderSuccess, About, Contact, Admin, NotFound
    └── types/index.ts           # Shared TypeScript interfaces
```

## Setup Instructions

### 1. Environment Variables (`.env`)
Your existing `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` are supported automatically via `vite.config.ts`, or you can use standard Vite keys (see `.env.example`):

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
VITE_ADMIN_PASSWORD=your-strong-admin-password
VITE_WHATSAPP_NUMBER=923168925594
```

### 2. Supabase Database & Storage Setup
1. Open your **Supabase Dashboard → SQL Editor**.
2. Paste and run [`supabase/schema.sql`](supabase/schema.sql) to create `products`, `orders`, indexes, RLS policies, and storage policies for the `product-images` bucket.
3. *(Optional)* Run [`supabase/seed.sql`](supabase/seed.sql) to populate 8 sample jewellery products immediately.

### 3. Customize Client Details
Update `STORE_CONFIG` and `PAYMENT_DETAILS` in [`src/lib/config.ts`](src/lib/config.ts):
- Real WhatsApp business number (`923XXXXXXXXX`)
- Bank Transfer details (Bank Name, Account Title, Account Number, IBAN)
- JazzCash & EasyPaisa numbers
- Studio address, email, Instagram handle, and shipping fees

### 4. Development & Build
```bash
npm run dev      # Start dev server
npm run build    # Type-check & production build
npm run preview  # Preview production build
```
