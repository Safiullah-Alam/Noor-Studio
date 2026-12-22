-- ============================================================
-- The Noor Studio — Optional Sample Seed Products
-- Run after schema.sql if you want sample items right away
-- Replace image URLs with your uploaded Supabase Storage URLs
-- ============================================================

insert into public.products
  (name, description, price, original_price, discount, category, images, is_cod_available, stock, is_featured, is_new)
values
  (
    'Mehar Royal Kundan Bridal Set',
    'An heirloom-inspired bridal choker and rani haar handcrafted in antique gold plating with uncut kundan stones, freshwater pearl drops, and matching jhumka earrings with maang tikka. Designed for Nikah and Barat ceremonies.',
    48500,
    58000,
    16,
    'Bridal Sets',
    array['/images/cat-bridal.png', '/images/hero-bridal.png'],
    true,
    4,
    true,
    true
  ),
  (
    'Zoya Polki Choker & Tikka Set',
    'Delicate champagne-gold polki bridal choker finished with hand-strung ivory pearls and soft blush meenakari detailing on the reverse. Paired effortlessly with coordinated saharay earrings and a regal tikka.',
    32000,
    38500,
    17,
    'Bridal Sets',
    array['/images/hero-bridal.png', '/images/cat-bridal.png'],
    true,
    6,
    true,
    false
  ),
  (
    'Noor-e-Jahan Pearl Jhumkas',
    'Statement antique gold chandelier jhumkas adorned with hand-wired seed pearls and intricate Mughal filigree. Lightweight enough for long wedding evenings while making an unmistakable impression.',
    6800,
    8500,
    20,
    'Earrings',
    array['/images/cat-earrings.png', '/images/editorial-atelier.png'],
    true,
    15,
    true,
    true
  ),
  (
    'Ayla Layered Kundan Haar',
    'Gracefully draped multi-strand gold necklace accented with luminous kundan medallions and teardrop pearls. Styled beautifully over both bridal couture and festive formal ensembles.',
    18500,
    22000,
    16,
    'Necklaces',
    array['/images/cat-necklaces.png', '/images/hero-bridal.png'],
    true,
    8,
    true,
    false
  ),
  (
    'Sadaf Antique Kangan Set (4 pcs)',
    'A curated stack of four bridal gold-plated bangles inlaid with uncut mirror kundan stones and edged with tiny rice pearls. Available in standard sizes 2.4, 2.6, and 2.8 — confirm size via WhatsApp.',
    12900,
    15500,
    17,
    'Bangles',
    array['/images/cat-bangles.png', '/images/editorial-atelier.png'],
    true,
    12,
    true,
    true
  ),
  (
    'Hoor Statement Polki Ring',
    'Adjustable artisan cocktail ring crafted in warm brushed gold with a luminous central polki stone framed by micro pearls. Ideal for dholki, mehndi, and elevated everyday wear.',
    4200,
    5200,
    19,
    'Rings',
    array['/images/editorial-atelier.png', '/images/cat-bangles.png'],
    true,
    20,
    false,
    true
  ),
  (
    'Roshni Festive Chandbali Earrings',
    'Timeless crescent-shaped chandbalis finished in soft champagne gold with cascading pearl clusters. An effortless pairing for lawn formals, Eid gatherings, and intimate dinners.',
    5400,
    6500,
    17,
    'Earrings',
    array['/images/cat-earrings.png', '/images/cat-necklaces.png'],
    true,
    18,
    false,
    false
  ),
  (
    'Maham Minimalist Pearl Necklace',
    'Refined everyday luxury choker with warm gold beadwork and a single luminous pearl centerpiece. Designed for understated elegance from brunch to formal soirées.',
    7500,
    9000,
    17,
    'Everyday Luxury',
    array['/images/cat-necklaces.png', '/images/editorial-atelier.png'],
    true,
    14,
    false,
    true
  );
