// ============================================================
//  GANASHRI OIL MERCHANT — All Editable Content
//  File: src/data/content.js
//
//  ★ THIS IS THE ONLY FILE YOU NEED TO EDIT FOR CONTENT ★
//
//  Change phone numbers, products, prices, addresses, text —
//  everything here auto-updates across the entire website.
// ============================================================


// ─── BUSINESS INFO ──────────────────────────────────────────
export const business = {
  name:       'Ganashri',
  nameKannada:'ಗಾಣಶ್ರೀ',
  tagline:    'Oil Merchant',
  taglineKannada: 'ತೈಲ ಉತ್ಪಾದಕರು',
  owner:      'B. K. Muragoda',
  established: 'Since Decades',
  phone1:     '+91 77953 85040',
  phone1Raw:  '+917795385040',
  phone2:     '+91 74061 88562',
  phone2Raw:  '+917406188562',
  whatsapp:   'https://wa.me/917795385040',
  address: {
    line1:  'Mangalwarpete, Jadgeri Building',
    line2:  'Banhatti – 587311',
    line3:  'Dist. Bagalkot, Karnataka',
  },
  hours: {
    weekdays: 'Monday – Saturday: 8:00 AM – 7:00 PM',
    sunday:   'Sunday: 9:00 AM – 2:00 PM',
  },
  copyright: '2026',
}


// ─── HERO SECTION ───────────────────────────────────────────
export const hero = {
  badge:       'Traditional Cold-Pressed · Since Decades',
  titleLine1:  'Pure Oils,',
  titleLine2:  'Ancient Wisdom.',
  description: 'Handcrafted in Karnataka using the sacred Chekku (wooden cold-press) method — preserving every nutrient, every flavour, every drop of tradition.',
  cta1:        '🛒 Shop Our Oils',
  cta2:        '▶ Watch Our Process',
  stats: [
    { num: '7+',   label: 'Varieties' },
    { num: '100%', label: 'Pure'      },
    { num: '0',    label: 'Additives' },
  ],
}


// ─── TRUST STRIP ────────────────────────────────────────────
export const trustItems = [
  { icon: '🌿', text: '100% Natural & Unrefined'      },
  { icon: '⚙️', text: 'Traditional Chekku Method'     },
  { icon: '🧪', text: 'No Chemicals or Preservatives' },
  { icon: '💛', text: 'Cold-Pressed for Max Nutrition' },
  { icon: '📍', text: 'Made in Karnataka, India'       },
  { icon: '🏺', text: 'Ancient Extraction Techniques'  },
  { icon: '✅', text: 'Fresh Every Batch'              },
]


// ─── ABOUT SECTION ──────────────────────────────────────────
export const about = {
  label:   'Our Story',
  title:   'Rooted in Tradition,',
  titleEm: 'Trusted by Families',
  para1:   'At Ganashri, we believe food begins with what goes into it. Nestled in Banhatti, Karnataka, our oil press follows the age-old Chekku (wooden cold-press) method — the same way our ancestors made oil for generations.',
  para2:   'Under the guidance of B. K. Muragoda, we press our oils slowly, at low temperatures, ensuring every seed yields its full flavour and nutrition — without heat, without chemicals, without compromise.',
  badge:   { stat: '100%', label: 'Pure\nTradition' },
  features: [
    { icon: '🌡️', title: 'Cold-Pressed',   desc: 'Low-temp extraction locks in nutrients & natural flavour' },
    { icon: '🚫', title: 'Chemical-Free',  desc: 'Zero hexane, zero solvent, zero preservatives'           },
    { icon: '🌾', title: 'Farm Fresh',     desc: 'Seeds sourced fresh for every single batch'              },
    { icon: '📦', title: 'Small Batches',  desc: 'Made to order for guaranteed freshness'                  },
  ],
}


// ─── PRODUCTS ───────────────────────────────────────────────
//  featured: true  →  spans full width, shown first
//  price: show only if you have a price to display
export const products = [
  {
    emoji:    '🥜',
    name:     'Groundnut Oil',
    nameKan:  'ಶೇಂಗಾ ಎಣ್ಣೆ',
    desc:     'Our signature offering — rich, aromatic cold-pressed groundnut oil. Ideal for everyday cooking, frying, and traditional South Indian dishes. Deep nutty flavour, full nutrition, zero compromise.',
    tag:      '⭐ Best Seller',
    price:    '₹310',
    unit:     '/ 1 Ltr (900g)',
    featured: true,
  },
  {
    emoji:   '🌿',
    name:    'Sesame Oil',
    nameKan: 'ಎಳ್ಳು ಎಣ್ಣೆ',
    desc:    'Ancient healing oil, cold-pressed from finest sesame seeds. Rich in antioxidants and lignans.',
    tag:     'Rich in Lignans',
  },
  {
    emoji:   '🥥',
    name:    'Coconut Oil',
    nameKan: 'ತೆಂಗಿನ ಎಣ್ಣೆ',
    desc:    'Virgin cold-pressed coconut oil. Subtly aromatic, great for cooking, skin & haircare.',
    tag:     'Virgin Cold-Pressed',
  },
  {
    emoji:   '🌻',
    name:    'Sunflower Oil',
    nameKan: 'ಸೂರ್ಯಕಾಂತಿ ಎಣ್ಣೆ',
    desc:    'Light and mild cold-pressed sunflower oil. High in Vitamin E and polyunsaturated fatty acids.',
    tag:     'High Vitamin E',
  },
  {
    emoji:   '🌾',
    name:    'Flaxseed Oil',
    nameKan: 'ಅಗಸಿ ಎಣ್ಣೆ',
    desc:    "Nature's richest source of plant-based Omega-3. Cold-pressed for maximum efficacy.",
    tag:     'Omega-3 Rich',
  },
  {
    emoji:   '🌱',
    name:    'Mustard Oil',
    nameKan: 'ಸಾಸಿವೆ ಎಣ್ಣೆ',
    desc:    'Pungent, bold, and deeply traditional. A kitchen staple across North and South India alike.',
    tag:     'Bold & Aromatic',
  },
  {
    emoji:   '🌿',
    name:    'Castor Oil',
    nameKan: 'ಹೇಡಲ ಎಣ್ಣೆ',
    desc:    'Cold-pressed castor oil for therapeutic, cosmetic, and traditional medicinal uses.',
    tag:     'Therapeutic Grade',
  },
]


// ─── PROCESS STEPS ──────────────────────────────────────────
export const processSteps = [
  {
    num:   '01',
    title: 'Sourcing Premium Seeds',
    desc:  'We handpick only the finest-quality seeds — groundnut, sesame, coconut, sunflower, flaxseed, mustard — sourced fresh from trusted local farmers of Karnataka.',
  },
  {
    num:   '02',
    title: 'Cleaning & Sorting',
    desc:  'Every seed is cleaned and sorted by hand to remove impurities, ensuring only the purest seeds enter the press.',
  },
  {
    num:   '03',
    title: 'Cold-Press Extraction',
    desc:  'Using our traditional wooden Chekku press, seeds are crushed at low speed and temperature — below 40°C — preserving all nutrients, antioxidants, and flavours.',
  },
  {
    num:   '04',
    title: 'Natural Settling & Filtering',
    desc:  'The raw oil is allowed to settle naturally, then gently filtered — no heat, no chemicals, no bleaching agents used.',
  },
  {
    num:   '05',
    title: 'Bottled & Delivered Fresh',
    desc:  "Packed in clean bottles the same day, sealed for freshness. Best consumed within 5 months. No shelf-life extenders needed — because it's truly pure.",
  },
]


// ─── QUALITY / NUTRITION ────────────────────────────────────
export const quality = {
  stats: [
    { num: '99.3g', label: 'Total Fat per 100g'      },
    { num: '34.1g', label: 'Polyunsaturated Fats'    },
    { num: '46.7g', label: 'Monounsaturated Fats'    },
    { num: '895',   label: 'Calories per 100g'       },
  ],
  checklist: [
    'Zero cholesterol — heart-healthy choice',
    'Naturally occurring Vitamin E for antioxidant protection',
    'No trans fats, no hydrogenated oils',
    'Rich in healthy Omega-6 fatty acids',
    'Unrefined — retains natural phytonutrients',
    'Free from hexane solvent extraction',
    'Net Qty: 1 Ltr (900g) — generous fill',
  ],
}


// ─── WHY CHOOSE US ──────────────────────────────────────────
export const whyCards = [
  {
    icon:  '🏺',
    title: 'Ancient Chekku Method',
    desc:  "We use the traditional wooden cold-press (Chekku) — a centuries-old technique that preserves every nutrient and imparts an unmatched depth of flavour that modern refining cannot replicate.",
  },
  {
    icon:  '🌡️',
    title: 'No Heat, No Harm',
    desc:  'Our press operates below 40°C. Heat destroys enzymes, antioxidants, and vitamins. Cold-pressing is the only way to keep the oil alive — and your health thriving.',
  },
  {
    icon:  '🚫',
    title: 'Zero Adulterants',
    desc:  "No hexane solvents. No bleaching earth. No deodorization. No artificial preservatives. What you get is exactly what was in the seed — pure, honest, true.",
  },
  {
    icon:  '🌾',
    title: 'Farm-to-Bottle Freshness',
    desc:  'We source seeds directly from Karnataka farmers and press in small batches. You receive oil pressed within days of delivery — not months ago on a factory floor.',
  },
  {
    icon:  '💯',
    title: 'Transparent Labelling',
    desc:  "Our nutrition label shows exactly what's inside. No hidden ingredients, no marketing spin. Just honest numbers from a genuine cold-press.",
  },
  {
    icon:  '📞',
    title: 'Personal Service',
    desc:  'We are a family business. Call us, ask anything. We know every product personally and stand behind every bottle we sell. Real people, real oil, real care.',
  },
]


// ─── GALLERY ────────────────────────────────────────────────
export const galleryItems = [
  { src: '/images/oil-bottle.jpeg',       alt: 'Pure Groundnut Oil – 1 Litre',         caption: 'Pure Groundnut Oil',   ratio: '4/5' },
  { src: '/images/oil-press-machine.jpeg',alt: 'Our Traditional Cold-Press Machine',    caption: 'The Traditional Press', ratio: '4/3' },
  { src: '/images/store-sign.jpeg',       alt: 'Ganashri Oil Merchant Signboard',       caption: 'Our Store – Banhatti',  ratio: '1/1' },
]


// ─── OIL TYPE OPTIONS (used in contact form dropdown) ───────
export const oilOptions = [
  'Groundnut Oil – ₹310/Ltr',
  'Sesame Oil',
  'Coconut Oil',
  'Sunflower Oil',
  'Flaxseed Oil',
  'Mustard Oil',
  'Castor Oil',
  'Mixed Assortment',
]
