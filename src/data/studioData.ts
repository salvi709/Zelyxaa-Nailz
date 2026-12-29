import {
  buildWhatsAppUrl as configBuildWhatsAppUrl,
  SITE_CONFIG,
} from '../config/siteConfig';

export type RouteId =
  | 'home'
  | 'gallery'
  | 'shop'
  | 'custom-orders'
  | 'appointments'
  | 'about';

export const WHATSAPP_NUMBER = SITE_CONFIG.whatsappNumber;
export const STUDIO_EMAIL = SITE_CONFIG.email;
export const STUDIO_PHONE_DISPLAY = SITE_CONFIG.phoneDisplay;
export const STUDIO_ADDRESS = SITE_CONFIG.address;
export const STUDIO_HOURS = SITE_CONFIG.hours;
export const INSTAGRAM_HANDLE = SITE_CONFIG.instagramHandle;

export const buildWhatsAppUrl = configBuildWhatsAppUrl;

/**
 * Centralized image registry.
 * Replace any URL below with your own brand photographs when ready.
 */
export const STUDIO_IMAGES = {
  artistPortrait:
    'https://lh3.googleusercontent.com/aida/ALJJyrDVVDhSh6vM8nojiba3ySx2gACB1gl36eZHkEKIHWli7vpCmgQRdaF44DMVIBIgYJ4G2Jhaj6kPHsHQGNyKCrBiQM6IsKaWGfbSUH41240AY5X-T7GBLNB6tWeN-ge_tOxUUcxAvitiVtQ3qsta3WkLmz8fsBRHjsk3OdZrB-OE1RgUKZKvH8wgDg5XEhPQmO3T7gQWD3dZk-HgumD43kOPiP_tXwylG2sOq0Kq2GUMDOQ4xW4KFhWE0zw',
  heroNailArt:
    'https://lh3.googleusercontent.com/aida/ALJJyrDWuw-hcI0JODQ_OcR-aC9OyWWLRqpE5MVwc0aCzScL9YziHXbD2WnUacYreniCW1hHGcAwjbygYTLAvz6v68ZcDX1mver1gSUb6ISnsa6IfrNnelY_pQSoOwbjzMtZxC36cJ_U8U-pnYvF8yiSP3h4LVTiUbYEo5rh6llDlIQzDo7VSJpfv7MBEP8xS8eIj5xm40Zt8X10k7-u3v1C01TONO2C1bt_ehewdueLOgfkpIMJ5gmK_sTR',
  nail3dFloral:
    'https://lh3.googleusercontent.com/aida/ALJJyrAmADyVZs_iQ1wVdXu8zWkA4TCKe5JeRC0YMDQnAdVyOYkfSLbpGrUZ9W4AzxHzswgBVhdHqWWcji9cJWS74yNh9oB0pZ11emcg1Jp_PB4zSWJM-SpW02_vPtd3N7PVhqLqN66BwFTSCZqXphtOAIMY1CYWcj54gXg-pCL7EtYy5Rh9GHPtpmct9Nurk1MK2fWerg8Ku76_qSjLNPIIPWPa56XcO-RTw-Q_9dWjx4P6JQTn7noK7FzE',
  nailBridalPearl:
    'https://lh3.googleusercontent.com/aida/ALJJyrDe_W-pciePgynFZGniWIUh5Zp0d-GfqqH2NYK2yFoB5DAW4EeQDqXH7Y1IJyQj3iSv0GxdzOjqj4XiePGfk9upRZ7zrMCIPU2FaZqqsKS-lGVd4J4iUvryPm0CQqcM1lvbLW4oh89PQcb2mrT6bu2DRVP2LZB3K42xjAvZcjQTwjR51CTkPSkAz1uLxQ3ME5B0gG1iHRHOYQbX8H68ScsQ2pWstFhiTfJBoxLBvb8Ll6faFpJcjaNEa6V3TQ',
  nailCoquetteBow:
    'https://lh3.googleusercontent.com/aida/ALJJyrCm43huNCkndK5-OVMmcquCuXrzhyKm1L35SdI0eeLckavbxmx87mJ3mtzXGqGJCokZZCI_BIzM_my-JFtMOL98T5-kKNXx_JIa1zDvBgsp4ig1fZM3XtqBpQ20ZX3kuDaLoyw7X5w1xD86ZGXZtQ3b0Fn9o57xfPE8T2pjbMHknVoeZZf8c5N-sBlkXW-SdvDaY0RPHi4bChL28GH7bqJ2CJ_eb7tKZwlKNA7e39LhFxLpjdGbzyiLki9y',
  nailFrenchTip:
    'https://lh3.googleusercontent.com/aida/ALJJyrAWq4tG2LuPbXw-271x-WllibTC8M0Ex4jEZ6w9g30BGccPpOcAhaeYlywzkDXwuiySdaoaSbP9ugzGEmAN8pQJrqA4TVGQZsYFgtqsxm53E0z0SvBfILd7p3ACgVaDK-VL9k0BMQJNE3tc2pIEOQHrNy_WHiUt36Xk77WnSNCb4u8nThQ8MZIb6wZPqqjWaqI55Kk4sxZjDxlAACpAyNavVg7HEGS39BGTZlKg7wS9sJeidHwYXdcE4U0',
  nailLavenderAura:
    'https://lh3.googleusercontent.com/aida/ALJJyrBa1lv9QlQ9D8nrwGE27nS0fsE1LIKMuxAY9QmY-VthB_fM5L3kOiuQsDv0_l0F-1A_NPk3QhZc78BTrCv_n8rhNeyku7JBjOiQu4i2ayTYIyZv6DuanZTCQ0RoU2iQIFBMrq3q5dYI6EyUJrtNREYHPezgEd4c4dRvuRXWrIHOY5jeLq1cibFzRpivHAmLgA9-8w61xgNtKbpQwxVpIWASeRHgnZzpAyFbhQbZYnTpZCLrXuyw6waFZTZuVJ0',
  nailPinkChrome:
    'https://lh3.googleusercontent.com/aida/ALJJyrBFAF8_GXqU_xfM5nacmHq1QyQ52-fDH54RcvpOa87WDAa3OxF6nYao3SImpSG2LNDYpjlBksEdxzVP62ltZerJBe1n5HNmC7OWsQ3-cOKSz8Iglr0_NX39rgVjE-Fynafbb87NtJVJ-vwxQE3dgFgO6dEJfXfleezeuneoeopCuZjHjoYxGlr8ZsCyfW2TWGDTeb9FvmONTzuaB6iz6891GASTvvixaS9nBCtXwbLKEvvzRIi-lYSjs5ej',
  pressonAlmondCollection:
    'https://lh3.googleusercontent.com/aida/ALJJyrA8P88kJxNaBvaPvlWoVnS-6x4fS_EwSj9QN3E5xxngM1_pPIFvrqZpD0Tnxy5oRIHk8etA6YIBJxKaGJmWoch20dwWPM5FXrc5XAcYRt8qsxiTlfJ6VEG5SloS1IPXppO8dt1zTzveCOurfHDg1yx_0O9ydfXNgGiEdznYBYr8tKxf4rk7KsiqI-0QvdLvmTZegb89ApYqnk9YsTmHp1U2B708iJVghqF4vuhu6aFDEUdTl20UnnStADJm54oK2ZxqGhmb',
  pressonSetBox:
    'https://lh3.googleusercontent.com/aida/ALJJyrA5avCzgS96mQyJB4mVtBsookLd-IFPJU8T33ScOahjkp2qkhNp2mQPLKMdH98btlUngRqkTpau0rb1fuXk2Sl9pWQ8-vRgmv9bQdFRsPwRzMDEke5YRIke44m93mZxhEGDhScfCUFA7tqxJY5VPX7LrFxmIunV3tlj37macTjnwzrGsotwiA5b-opgEwgGUSabO00u8hjwwfY28EDYOlDL6IV3EilWxYE88LgFgPW0BeAR74ezdD13zQ',
  studioAppointment:
    'https://lh3.googleusercontent.com/aida/ALJJyrA03vKRdyrp6YJeGRwZbfjp7cR8r1KNzNE9CKb55AyZsPwyk3GkCo_d0Sj-d7A3Bo9C3OuC1z7IQXgocR1Mi1LSHDCVpE87RnLbMDlzOqDgyIpy0OCg11_MQdCu9TTUhz7VdJQtZ0gw7U3IulXiiXESOPAAndwz4t7rbg8E0HXd_T4_taeN3AHXBMSYjoIYRhL8wo-g7UHWfRvPQ43vC0XrMlvzVDOfHPpR-0xpnLBN9uYgi1U7D5DA3L2-Fw',
} as const;

export interface GalleryItem {
  id: string;
  title: string;
  category: 'French' | 'Chrome' | '3D Art' | 'Minimal' | 'Bridal' | 'Custom';
  priceLabel: string;
  fromPrice: string;
  description: string;
  image: string;
  alt: string;
  featuredOnHome?: boolean;
}

export const GALLERY_CATEGORIES = [
  'All',
  'French',
  'Chrome',
  '3D Art',
  'Minimal',
  'Bridal',
  'Custom',
] as const;

export type GalleryCategoryFilter = (typeof GALLERY_CATEGORIES)[number];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'rose-glazed-chrome',
    title: 'Rose Glazed Chrome',
    category: 'Chrome',
    priceLabel: 'Sample est. $55',
    fromPrice: 'From $55',
    description:
      'Sheer blush pink soft-gel base finished with ultra-fine pearl chrome powder for a luminous glazed finish.',
    image: STUDIO_IMAGES.nailPinkChrome,
    alt: 'Rose Glazed Chrome almond nails',
    featuredOnHome: true,
  },
  {
    id: 'micro-french-milk',
    title: 'Micro French Milk',
    category: 'French',
    priceLabel: 'Sample est. $52',
    fromPrice: 'From $52',
    description:
      'Ultra-thin hand-painted ivory French smile lines over a milky rose builder gel base.',
    image: STUDIO_IMAGES.nailFrenchTip,
    alt: 'Micro French Milk almond nails',
  },
  {
    id: '3d-botanical-blossom',
    title: '3D Botanical Blossom',
    category: '3D Art',
    priceLabel: 'Sample est. $72',
    fromPrice: 'From $72',
    description:
      'Sculpted 3D white and blush petal florals with micro pearl centers over sheer nude almond tips.',
    image: STUDIO_IMAGES.nail3dFloral,
    alt: '3D Botanical Blossom nails',
    featuredOnHome: true,
  },
  {
    id: 'coquette-ribbon-pearl',
    title: 'Coquette Ribbon Pearl',
    category: 'Custom',
    priceLabel: 'Sample est. $68',
    fromPrice: 'From $68',
    description:
      'Delicate hand-painted satin ribbon bows paired with micro pearls on soft pastel blush pink.',
    image: STUDIO_IMAGES.nailCoquetteBow,
    alt: 'Coquette Ribbon Pearl nails',
    featuredOnHome: true,
  },
  {
    id: 'lavender-mist-aura',
    title: 'Lavender Mist Aura',
    category: 'Minimal',
    priceLabel: 'Sample est. $58',
    fromPrice: 'From $58',
    description:
      'Soft airbrushed lavender-to-blush aura gradient sealed under high-shine non-wipe top coat.',
    image: STUDIO_IMAGES.nailLavenderAura,
    alt: 'Lavender Mist Aura nails',
    featuredOnHome: true,
  },
  {
    id: 'ivory-bridal-pearl',
    title: 'Ivory Bridal Pearl',
    category: 'Bridal',
    priceLabel: 'Sample est. $75',
    fromPrice: 'From $75',
    description:
      'Romantic bridal baby-boomer ivory ombre accented with hand-placed freshwater-style micro pearls.',
    image: STUDIO_IMAGES.nailBridalPearl,
    alt: 'Ivory Bridal Pearl nails',
  },
  {
    id: 'travertine-petal-set',
    title: 'Travertine Petal Set',
    category: '3D Art',
    priceLabel: 'Sample est. $70',
    fromPrice: 'From $70',
    description:
      'Sheer blush almond set with sculpted 3D florals and subtle shimmer accents.',
    image: STUDIO_IMAGES.heroNailArt,
    alt: 'Travertine Petal 3D floral nails',
  },
  {
    id: 'velvet-rose-french',
    title: 'Velvet Rose French',
    category: 'French',
    priceLabel: 'Sample est. $60',
    fromPrice: 'From $60',
    description:
      'Soft blush pink French tips paired with sheer neutral base, available in studio or press-on.',
    image: STUDIO_IMAGES.pressonAlmondCollection,
    alt: 'Velvet Rose French almond collection',
  },
];

export const HOME_FEATURED_GALLERY = [
  GALLERY_ITEMS[0],
  GALLERY_ITEMS[2],
  GALLERY_ITEMS[3],
  GALLERY_ITEMS[4],
];

export const AVAILABLE_SHAPES = ['Almond', 'Coffin', 'Square', 'Oval'] as const;
export const AVAILABLE_LENGTHS = ['Short', 'Medium', 'Long'] as const;

export interface PressOnProduct {
  id: string;
  name: string;
  category: 'Chrome' | 'Coquette' | 'French' | 'Bridal';
  price: number;
  priceDisplay: string;
  defaultShape: (typeof AVAILABLE_SHAPES)[number];
  defaultLength: (typeof AVAILABLE_LENGTHS)[number];
  shapeLength: string;
  sizingSummary: string;
  homeSummary: string;
  description: string;
  imagePrimary: string;
  imageSecondary: string;
  alt: string;
}

export const SHOP_CATEGORIES = [
  'All',
  'Chrome',
  'Coquette',
  'French',
  'Bridal',
] as const;

export type ShopCategoryFilter = (typeof SHOP_CATEGORIES)[number];

export const PRESS_ON_PRODUCTS: PressOnProduct[] = [
  {
    id: 'rose-glazed-chrome-set',
    name: 'Rose Glazed Chrome',
    category: 'Chrome',
    price: 48,
    priceDisplay: '$48',
    defaultShape: 'Almond',
    defaultLength: 'Medium',
    shapeLength: 'Almond · Medium',
    sizingSummary: 'XS, S, M, L or Custom Fit',
    homeSummary: 'Medium Almond · Prep Kit Included',
    description:
      'Glossy blush pink base dusted with imported pearl chrome powder. Hand-painted on salon-grade soft gel tips and reusable across multiple wears.',
    imagePrimary: STUDIO_IMAGES.nailPinkChrome,
    imageSecondary: STUDIO_IMAGES.pressonSetBox,
    alt: 'Rose Glazed Chrome press-on nails',
  },
  {
    id: 'coquette-ribbon-pearl-set',
    name: 'Coquette Ribbon Pearl',
    category: 'Coquette',
    price: 52,
    priceDisplay: '$52',
    defaultShape: 'Almond',
    defaultLength: 'Short',
    shapeLength: 'Almond · Short / Medium',
    sizingSummary: 'XS, S, M, L or Custom Fit',
    homeSummary: 'Short / Medium Almond · Prep Kit Included',
    description:
      'Hand-painted delicate ribbon bows and micro pearls over soft pastel pink. Sealed with high-gloss non-wipe gel top coat.',
    imagePrimary: STUDIO_IMAGES.nailCoquetteBow,
    imageSecondary: STUDIO_IMAGES.pressonAlmondCollection,
    alt: 'Coquette Ribbon Pearl press-on nails',
  },
  {
    id: 'micro-french-milk-set',
    name: 'Micro French Milk',
    category: 'French',
    price: 42,
    priceDisplay: '$42',
    defaultShape: 'Almond',
    defaultLength: 'Short',
    shapeLength: 'Almond · Short',
    sizingSummary: 'XS, S, M, L or Custom Fit',
    homeSummary: 'Short Almond · Everyday Classic',
    description:
      'Clean sheer milky rose base with razor-sharp micro ivory French tips. Effortlessly pairs with everyday and occasion outfits.',
    imagePrimary: STUDIO_IMAGES.nailFrenchTip,
    imageSecondary: STUDIO_IMAGES.pressonSetBox,
    alt: 'Micro French Milk press-on nails',
  },
  {
    id: 'ivory-bridal-pearl-set',
    name: 'Ivory Bridal Pearl',
    category: 'Bridal',
    price: 56,
    priceDisplay: '$56',
    defaultShape: 'Almond',
    defaultLength: 'Medium',
    shapeLength: 'Almond · Medium',
    sizingSummary: 'XS, S, M, L or Custom Fit',
    homeSummary: 'Medium Almond · Hand-Placed Pearls',
    description:
      'Soft ivory ombre with delicate micro pearls crafted for weddings, engagements, and milestone celebrations.',
    imagePrimary: STUDIO_IMAGES.nailBridalPearl,
    imageSecondary: STUDIO_IMAGES.pressonSetBox,
    alt: 'Ivory Bridal Pearl press-on nails',
  },
  {
    id: '3d-botanical-blossom-set',
    name: '3D Botanical Blossom',
    category: 'Coquette',
    price: 58,
    priceDisplay: '$58',
    defaultShape: 'Almond',
    defaultLength: 'Long',
    shapeLength: 'Almond · Medium / Long',
    sizingSummary: 'XS, S, M, L or Custom Fit',
    homeSummary: 'Medium / Long Almond · Sculpted 3D Petals',
    description:
      'Hand-sculpted 3D gel petals and pearl centers over sheer blush pink. Statement artistry made to order.',
    imagePrimary: STUDIO_IMAGES.nail3dFloral,
    imageSecondary: STUDIO_IMAGES.pressonAlmondCollection,
    alt: '3D Botanical Blossom press-on nails',
  },
  {
    id: 'lavender-mist-aura-set',
    name: 'Lavender Mist Aura',
    category: 'Chrome',
    price: 46,
    priceDisplay: '$46',
    defaultShape: 'Almond',
    defaultLength: 'Medium',
    shapeLength: 'Almond · Medium',
    sizingSummary: 'XS, S, M, L or Custom Fit',
    homeSummary: 'Medium Almond · Aura Airbrush Finish',
    description:
      'Dreamy pastel lavender and blush aura blend with mirror-gloss gel top coat for an airy, luminous finish.',
    imagePrimary: STUDIO_IMAGES.nailLavenderAura,
    imageSecondary: STUDIO_IMAGES.pressonSetBox,
    alt: 'Lavender Mist Aura press-on nails',
  },
];

export const HOME_TRENDING_SETS = [
  {
    id: 'silk-pearl-almond',
    productId: 'rose-glazed-chrome-set',
    name: 'Silk Pearl Almond',
    price: '$46',
    meta: 'Medium Almond · Prep Kit Included',
    image: STUDIO_IMAGES.pressonAlmondCollection,
    alt: 'Blush Almond Trio press-on collection',
  },
  {
    id: 'micro-french-milk-home',
    productId: 'micro-french-milk-set',
    name: 'Micro French Milk',
    price: '$42',
    meta: 'Short Almond · Everyday Classic',
    image: STUDIO_IMAGES.nailFrenchTip,
    alt: 'Micro French Milk press-on set',
  },
  {
    id: 'ivory-bridal-pearl-home',
    productId: 'ivory-bridal-pearl-set',
    name: 'Ivory Bridal Pearl',
    price: '$54',
    meta: 'Medium Almond · Hand-Placed Pearls',
    image: STUDIO_IMAGES.nailBridalPearl,
    alt: 'Ivory Bridal Pearl press-on set',
  },
];

export const PRESS_ON_KIT_ITEMS = [
  '10 hand-painted salon soft-gel nails',
  'Adhesive tabs & mini nail glue',
  'Prep buffer, alcohol pad & cuticle stick',
  'Reusable keepsake storage box',
] as const;

export const SIZING_CHART = [
  { size: 'XS', thumb: '14 mm', index: '11 mm', middle: '12 mm', ring: '11 mm', pinky: '9 mm' },
  { size: 'S', thumb: '15 mm', index: '12 mm', middle: '13 mm', ring: '12 mm', pinky: '10 mm' },
  { size: 'M', thumb: '16 mm', index: '13 mm', middle: '14 mm', ring: '13 mm', pinky: '11 mm' },
  { size: 'L', thumb: '18 mm', index: '14 mm', middle: '15 mm', ring: '14 mm', pinky: '12 mm' },
] as const;

export const PRESS_ON_SIZES = ['XS', 'S', 'M', 'L', 'Custom Fit'] as const;

/**
 * Placeholder client testimonials — replace with verified customer reviews before launch.
 */
export const STUDIO_TESTIMONIALS = [
  {
    id: 'sample-1',
    quote:
      'Sent a Pinterest screenshot on WhatsApp for my engagement shoot and the custom press-ons matched my dress down to the pearl sheen. Zero lifting for two weeks.',
    name: 'Sample Client A.',
    service: 'Custom Bridal Press-Ons',
  },
  {
    id: 'sample-2',
    quote:
      'The studio feels like stepping into a calm editorial apartment. My BIAB overlay lasted four full weeks without a single chip.',
    name: 'Sample Client B.',
    service: 'Studio Appointment',
  },
  {
    id: 'sample-3',
    quote:
      "I've already reused my Rose Glazed Chrome set three times! The sizing guide was super easy to follow and the fit is seamless.",
    name: 'Sample Client C.',
    service: 'Ready-Made Press-Ons',
  },
];

export const INSTAGRAM_STRIP = [
  { id: 'ig-1', image: STUDIO_IMAGES.nailPinkChrome, alt: 'Pink chrome studio set' },
  { id: 'ig-2', image: STUDIO_IMAGES.nailFrenchTip, alt: 'Micro French tip manicure' },
  { id: 'ig-3', image: STUDIO_IMAGES.nail3dFloral, alt: '3D floral nail art' },
  { id: 'ig-4', image: STUDIO_IMAGES.nailCoquetteBow, alt: 'Coquette ribbon bow nails' },
  { id: 'ig-5', image: STUDIO_IMAGES.nailLavenderAura, alt: 'Lavender aura gradient nails' },
  { id: 'ig-6', image: STUDIO_IMAGES.nailBridalPearl, alt: 'Ivory bridal pearl manicure' },
];

export const STUDIO_SERVICES = [
  {
    id: 'biab',
    name: 'Structured BIAB Manicure',
    price: 'From $55',
    optionValue: 'Structured BIAB Manicure (Sample est. From $55)',
    description:
      'Precision cuticle care, strengthening builder gel overlay, and sheer gloss or single colour.',
  },
  {
    id: 'gel-x',
    name: 'Gel-X Soft Extensions',
    price: 'From $68',
    optionValue: 'Gel-X Soft Extensions (Sample est. From $68)',
    description:
      'Lightweight full-cover soft gel extensions sculpted in your choice of Almond, Coffin, or Square.',
  },
  {
    id: 'nail-art',
    name: 'Signature Nail Art Add-On',
    price: '+$15 – $35',
    optionValue: 'Gel-X + Signature Nail Art (Sample est. From $85)',
    description:
      'Glazed chrome, micro French, aura airbrushing, coquette bows, or 3D sculpted botanical petals.',
  },
  {
    id: 'bridal',
    name: 'Bridal & Event Luxury Set',
    price: 'From $95',
    optionValue: 'Bridal & Event Luxury Set (Sample est. From $95)',
    description:
      'Extended 1-on-1 design consultation, custom pearl/floral detailing, and nourishing hand spa finish.',
  },
];

export const CUSTOM_INSPIRATIONS = [
  {
    id: 'inspo-coquette',
    title: 'Birthday Coquette Set',
    summary: 'Medium Almond · Blush & Satin Bows · Sample est. $68',
    image: STUDIO_IMAGES.nailCoquetteBow,
    alt: 'Custom Coquette Birthday Set',
    preset: {
      shape: 'Almond',
      length: 'Medium',
      colour: 'Soft Blush Pink',
      design: 'Coquette Bows',
      budget: '$60 – $80',
    },
  },
  {
    id: 'inspo-floral',
    title: '3D Botanical Bridal Set',
    summary: 'Long Almond · Sculpted Petals · Sample est. $78',
    image: STUDIO_IMAGES.nail3dFloral,
    alt: 'Custom 3D Botanical Bridal Set',
    preset: {
      shape: 'Almond',
      length: 'Long',
      colour: 'Milky Ivory',
      design: '3D Floral',
      budget: '$60 – $80',
    },
  },
  {
    id: 'inspo-lavender',
    title: 'Lavender Chrome Aura',
    summary: 'Short Almond · Airbrush & Chrome · Sample est. $62',
    image: STUDIO_IMAGES.nailLavenderAura,
    alt: 'Custom Lavender Chrome Aura Set',
    preset: {
      shape: 'Almond',
      length: 'Short',
      colour: 'Pastel Lavender',
      design: 'Aura Gradient',
      budget: '$60 – $80',
    },
  },
];

export const CUSTOM_BUILDER_OPTIONS = {
  shape: ['Almond', 'Coffin', 'Square', 'Stiletto', 'Oval'],
  length: ['Short', 'Medium', 'Long'],
  colour: ['Soft Blush Pink', 'Pastel Lavender', 'Milky Ivory', 'Pearl Chrome', 'Custom Mix'],
  design: ['3D Floral', 'Coquette Bows', 'Micro French', 'Aura Gradient', 'Bridal Pearls'],
  budget: ['$45 – $60', '$60 – $80', '$80+'],
} as const;
