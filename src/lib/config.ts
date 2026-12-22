export const STORE_CONFIG = {
  name: 'The Noor Studio',
  tagline: 'Timeless Pakistani Bridal & Fine Jewellery',
  city: 'Karachi',
  country: 'Pakistan',
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '923001234567',
  displayPhone: '+92 300 1234567',
  email: 'hello@thenoorstudio.pk',
  instagramHandle: '@thenoorstudio.pk',
  instagramUrl: 'https://instagram.com/thenoorstudio.pk',
  studioAddress: 'Clifton Block 4, Karachi, Pakistan (By Appointment)',
  hours: 'Mon – Sat: 12:00 PM – 9:00 PM PKT',
  shippingFee: 250,
  freeShippingThreshold: 15000,
  currency: 'PKR',
  currencySymbol: 'Rs.',
  deliveryEstimateKarachi: '1–2 working days',
  deliveryEstimateNationwide: '3–5 working days',
} as const

export const PAYMENT_DETAILS = {
  bankTransfer: {
    bankName: 'Meezan Bank',
    accountTitle: 'The Noor Studio',
    accountNumber: '0123-0104567890',
    iban: 'PK42MEZN0001230104567890',
  },
  jazzCash: {
    accountTitle: 'The Noor Studio',
    number: '0300-1234567',
  },
  easyPaisa: {
    accountTitle: 'The Noor Studio',
    number: '0345-1234567',
  },
} as const

export const PRODUCT_CATEGORIES = [
  'Bridal Sets',
  'Necklaces',
  'Earrings',
  'Bangles',
  'Rings',
  'Maang Tikka',
  'Pazaib & Anklets',
  'Everyday Luxury',
] as const

export const CATEGORY_SHOWCASE = [
  {
    name: 'Bridal Sets',
    subtitle: 'Nikah, Barat & Walima',
    image: '/images/cat-bridal.png',
    isBridal: true,
  },
  {
    name: 'Necklaces',
    subtitle: 'Chokers & Rani Haars',
    image: '/images/cat-necklaces.png',
    isBridal: false,
  },
  {
    name: 'Earrings',
    subtitle: 'Jhumkas & Chandbalis',
    image: '/images/cat-earrings.png',
    isBridal: false,
  },
  {
    name: 'Bangles',
    subtitle: 'Kundan & Pearl Kangans',
    image: '/images/cat-bangles.png',
    isBridal: false,
  },
] as const

export const PAKISTAN_CITIES = [
  'Karachi',
  'Lahore',
  'Islamabad',
  'Rawalpindi',
  'Faisalabad',
  'Multan',
  'Peshawar',
  'Quetta',
  'Hyderabad',
  'Sialkot',
  'Gujranwala',
  'Bahawalpur',
  'Sargodha',
  'Abbottabad',
  'Sukkur',
  'Mardan',
  'Larkana',
  'Sheikhupura',
  'Mirpur (AJK)',
  'Other City',
] as const

export const ORDER_STATUSES = [
  { value: 'pending', label: 'Pending', color: 'bg-amber-50 text-amber-800 border-amber-200' },
  { value: 'confirmed', label: 'Confirmed', color: 'bg-sky-50 text-sky-800 border-sky-200' },
  { value: 'processing', label: 'Processing', color: 'bg-indigo-50 text-indigo-800 border-indigo-200' },
  { value: 'shipped', label: 'Shipped', color: 'bg-purple-50 text-purple-800 border-purple-200' },
  { value: 'delivered', label: 'Delivered', color: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
  { value: 'cancelled', label: 'Cancelled', color: 'bg-rose-50 text-rose-800 border-rose-200' },
] as const

export const STORAGE_BUCKET = 'product-images'
