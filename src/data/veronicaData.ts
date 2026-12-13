export type VeronicaCategory = 'All' | 'Kitchen' | 'Workspace' | 'Home' | 'Carry';

export interface VeronicaProduct {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<VeronicaCategory, 'All'>;
  price: number;
  rating: number;
  reviews: number;
  badge: string | null;
  image: string;
  description: string;
  dimensions: string;
  material: string;
  finishes: string[];
  gallery: Array<{ src: string; alt: string }>;
}

export const VERONICA_HERO_IMAGE = '/src/assets/images/veronica_studio_hero_1797186410242.jpg';

export const VERONICA_PRODUCTS: VeronicaProduct[] = [
  {
    id: 'pour-over',
    title: 'Stoneware Pour-Over Set',
    subtitle: 'Matte slate ceramic • 600ml',
    category: 'Kitchen',
    price: 48.0,
    rating: 4.9,
    reviews: 128,
    badge: 'Bestseller',
    image: '/src/assets/images/veronica_pour_over.jpg',
    description:
      'Hand-finished stoneware dripper and carafe engineered for even thermal retention and clean morning brews.',
    dimensions: '14.5 × 12 × 21 cm',
    material: 'Kiln-fired matte stoneware & walnut collar',
    finishes: ['Matte Slate', 'Warm Sand', 'Obsidian'],
    gallery: [
      {
        src: '/src/assets/images/veronica_pour_over.jpg',
        alt: 'Stoneware Pour-Over Set in Matte Slate',
      },
      {
        src: '/src/assets/images/veronica_studio_hero_1797186410242.jpg',
        alt: 'Evening studio pour-over scene',
      },
      {
        src: '/src/assets/images/veronica_ceramic_mugs.jpg',
        alt: 'Paired speckled stoneware mugs',
      },
    ],
  },
  {
    id: 'desk-lamp',
    title: 'Halo Cordless Desk Lamp',
    subtitle: 'Anodized aluminum • 3-step dim',
    category: 'Workspace',
    price: 68.0,
    rating: 4.8,
    reviews: 94,
    badge: 'Top Rated',
    image: '/src/assets/images/veronica_desk_lamp.jpg',
    description:
      'Rechargeable warm-glow lamp with 36 hours of battery life and touch dimming for desks or bedside tables.',
    dimensions: '13 × 13 × 34 cm',
    material: 'Anodized aluminum & warm-diffuser dome',
    finishes: ['Anodized Slate', 'Brushed Brass', 'Chalk White'],
    gallery: [
      {
        src: '/src/assets/images/veronica_desk_lamp.jpg',
        alt: 'Halo Cordless Desk Lamp',
      },
      {
        src: '/src/assets/images/veronica_studio_hero_1797186410242.jpg',
        alt: 'Halo Cordless Desk Lamp ambient glow',
      },
    ],
  },
  {
    id: 'canvas-tote',
    title: 'Waxed Canvas Everyday Tote',
    subtitle: '18oz charcoal canvas • 16" laptop',
    category: 'Carry',
    price: 54.0,
    rating: 4.9,
    reviews: 210,
    badge: 'Daily Essential',
    image: '/src/assets/images/veronica_canvas_tote.jpg',
    description:
      'Water-resistant waxed cotton tote with full-grain leather handles, interior bottle sleeve, and zip pocket.',
    dimensions: '42 × 36 × 14 cm',
    material: '18oz dry-waxed cotton & saddle leather',
    finishes: ['Charcoal Wax', 'Field Olive', 'Deep Indigo'],
    gallery: [
      {
        src: '/src/assets/images/veronica_canvas_tote.jpg',
        alt: 'Waxed Canvas Everyday Tote',
      },
      {
        src: '/src/assets/images/veronica_carry_desk_1797186411369.jpg',
        alt: 'Waxed Canvas Everyday Tote studio flatlay',
      },
    ],
  },
  {
    id: 'ceramic-mug',
    title: 'Speckled Stoneware Mug Pair',
    subtitle: 'Terracotta & slate • Set of 2',
    category: 'Kitchen',
    price: 34.0,
    rating: 4.7,
    reviews: 76,
    badge: null,
    image: '/src/assets/images/veronica_ceramic_mugs.jpg',
    description:
      'Dishwasher-safe 12oz mugs with wide ergonomic handles and a tactile raw-clay foot.',
    dimensions: '9 × 9 × 10.5 cm (12oz)',
    material: 'Speckled stoneware with raw-clay foot',
    finishes: ['Terracotta & Slate', 'All Slate', 'Oatmeal'],
    gallery: [
      {
        src: '/src/assets/images/veronica_ceramic_mugs.jpg',
        alt: 'Speckled Stoneware Mug Pair',
      },
      {
        src: '/src/assets/images/veronica_pour_over.jpg',
        alt: 'Stoneware Mug paired with Pour-Over Set',
      },
    ],
  },
  {
    id: 'linen-throw',
    title: 'Belgian Waffle Linen Throw',
    subtitle: '100% washed flax • 50" x 70"',
    category: 'Home',
    price: 78.0,
    rating: 4.9,
    reviews: 63,
    badge: 'Cozy Pick',
    image: '/src/assets/images/veronica_linen_throw.jpg',
    description:
      'Breathable, pre-washed European flax throw with deep honeycomb texture that softens with every wash.',
    dimensions: '127 × 178 cm (50" × 70")',
    material: '100% OEKO-TEX washed Belgian flax',
    finishes: ['Dusk Indigo', 'Warm Oat', 'Clay Coral'],
    gallery: [
      {
        src: '/src/assets/images/veronica_linen_throw.jpg',
        alt: 'Belgian Waffle Linen Throw',
      },
      {
        src: '/src/assets/images/veronica_studio_hero_1797186410242.jpg',
        alt: 'Belgian Waffle Linen Throw in living space',
      },
    ],
  },
  {
    id: 'wireless-speaker',
    title: 'Tactile Knit Wireless Speaker',
    subtitle: '360° warm audio • USB-C',
    category: 'Workspace',
    price: 89.0,
    rating: 4.8,
    reviews: 112,
    badge: 'New',
    image: '/src/assets/images/veronica_wireless_speaker.jpg',
    description:
      'Compact acoustic-weave Bluetooth speaker with a machined brass volume dial and 18-hour playback.',
    dimensions: '15 × 15 × 11 cm • 680 g',
    material: 'Acoustic knit weave & machined brass dial',
    finishes: ['Graphite Knit', 'Heather Grey', 'Midnight'],
    gallery: [
      {
        src: '/src/assets/images/veronica_wireless_speaker.jpg',
        alt: 'Tactile Knit Wireless Speaker',
      },
      {
        src: '/src/assets/images/veronica_carry_desk_1797186411369.jpg',
        alt: 'Tactile Knit Wireless Speaker on slate desk',
      },
    ],
  },
];
