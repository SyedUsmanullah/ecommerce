// -----------------------------------------------------------------------------
// Central content for the AFROZEH-inspired landing page.
// All demo imagery uses picsum.photos (stable, always renders). To use real
// product photos, drop files in /public/images and replace the `img` values
// with e.g. "/images/gora.jpg".
// -----------------------------------------------------------------------------

const img = (seed, w = 800, h = 1000) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

// Rolling announcement bar messages
export const announcements = [
  "BLUE MUSE '26  |  LIVE NOW",
  'FREE SHIPPING ON ALL ORDERS ABOVE RS. 5,000',
  'NEW SUMMER COLLECTION  |  SHOP THE EDIT',
];

// Main navigation (shown in the slide-in menu)
export const navLinks = [
  { label: 'Ready To Wear', href: '#ready-to-wear' },
  { label: 'Lawn', href: '#categories' },
  { label: 'Formals', href: '#formals' },
  { label: 'Bridals', href: '#bridals' },
  { label: 'New In', href: '#new-in' },
  { label: 'Lookbook', href: '#' },
  { label: 'Sale', href: '#' },
];

// Hero slide
export const hero = {
  eyebrow: 'SUMMER 24/25',
  title: 'muted muse',
  cta: 'AVAILABLE NOW',
  image: img('afrozeh-hero', 1920, 1080),
};

// The four category tiles
export const categories = [
  { title: 'READY TO WEAR', href: '#new-in', image: img('rtw-cat', 700, 900) },
  { title: 'LAWN', href: '#categories', image: img('lawn-cat', 700, 900) },
  { title: 'FORMALS', href: '#formals', image: img('formal-cat', 700, 900) },
  { title: 'BRIDALS', href: '#bridals', image: img('bridal-cat', 700, 900) },
];

// Horizontal product slider
export const sliderProducts = [
  { name: 'Sublime', price: 'Rs.20,460', image: img('slide-sublime') },
  { name: 'Pearl Drapes', price: 'Rs.19,500', image: img('slide-pearl') },
  { name: 'Prism', price: 'Rs.20,460', image: img('slide-prism') },
  { name: 'Giraffe', price: 'Rs.19,500', image: img('slide-giraffe') },
  { name: 'Volante', price: 'Rs.21,460', image: img('slide-volante') },
  { name: 'Aster', price: 'Rs.22,900', image: img('slide-aster') },
];

// Featured collection block
export const featured = {
  name: 'ARABELLA',
  body: `A commanding statement unveiled in a majestic sapphire hue, elevated through masterful hand embellishment and refined structure. Intricate motifs are illuminated through metallic threads and pearl-like accents swept across the bodice and cascade into the dramatic flare of the sleeves, creating rhythm, brilliance and architectural depth.`,
  cta: 'SHOP NOW',
  image: img('arabella-main', 900, 1200),
  imageAlt: img('arabella-detail', 500, 620),
};

// Bridals grid
export const bridals = [
  { name: 'Gora', price: 'Rs.2,30,900', image: img('bridal-gora') },
  { name: 'Victoria', price: 'Rs.2,31,900', image: img('bridal-victoria') },
  { name: 'Ladhla', price: 'Rs.2,31,900', image: img('bridal-ladhla') },
  { name: 'Khazin', price: 'Rs.2,30,900', image: img('bridal-khazin') },
];

// Formals grid
export const formals = [
  { name: 'Fortune Teller', price: 'Rs.35,900', image: img('formal-fortune') },
  { name: 'Handophany', price: 'Rs.35,900', image: img('formal-hando') },
  { name: 'Louer', price: 'Rs.36,900', image: img('formal-louer') },
  { name: 'Sharin', price: 'Rs.36,900', image: img('formal-sharin') },
];

// New In grid
export const newIn = [
  { name: 'Sublime', price: 'Rs.20,650', image: img('new-sublime') },
  { name: 'Oranger', price: 'Rs.19,650', image: img('new-oranger') },
  { name: 'Pearl Drapes', price: 'Rs.19,650', image: img('new-pearl') },
  { name: 'Vellum', price: 'Rs.20,650', image: img('new-vellum') },
];

// Footer columns
export const footer = {
  company: [
    'Afrozeh History',
    'Store Locator',
    'Contact',
    'FAQs',
    'Blogs',
  ],
  policies: [
    'Cancellation Policy',
    'Return & Exchange Policy',
    'Shipping Policy',
    'Terms of Service',
    'Care Instructions',
    'Privacy Policy',
  ],
  lookbook: [
    "Blue Muse'26",
    "Sangeet'26",
    "Sample'26",
    "Chandni'26",
    "Day Break'26",
    "Summer Together'26",
    "Nupur'26",
    "Sheen Silk Edit'26",
    "Guzargah'26",
  ],
  help: {
    address: '32-A, Maulana Shaukat Ali Rd, Sector R1, DHA Phase 2, Lahore',
    phone: '+92 (0) 42 111 XXX XXX',
    email: 'support@afrozeh.com',
  },
};
