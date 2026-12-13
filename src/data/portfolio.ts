export type PageRoute =
  | '/'
  | '/cinema-room'
  | '/veronica-sells'
  | '/veronica-sells/product'
  | '/veronica-sells/checkout'
  | '/funnelmint'
  | '/sizzle-hut'
  | '/sizzle-hut/menu'
  | '/sizzle-hut/order'
  | '/sizzle-hut/reservations'
  | '/atelier-estates'
  | '/atelier-estates/catalog'
  | '/atelier-estates/compare'
  | '/atelier-estates/tour';

export type TopSectionRoute =
  | '/'
  | '/cinema-room'
  | '/veronica-sells'
  | '/funnelmint'
  | '/sizzle-hut'
  | '/atelier-estates';

export interface RouteMeta {
  route: TopSectionRoute;
  title: string;
  shortLabel: string;
  eyebrow: string;
  subtitle: string;
  description: string;
  backgroundColor: string;
  foregroundColor: string;
  accentColor: string;
  isDarkChrome: boolean;
  tourTargetId: string;
  tourCue: string;
  tourDwellMs: number;
  tourResumeMs: number;
}

// Exact timings from the uploaded design.md systems & Stitch HTML scripts
export const REEL_INTERVAL_MS = 2800; // Cinema Lobby & Parallel Screening Wall (2.8s)
export const PROFILE_CYCLE_MS = 3500; // Cinema Lobby Profile Menu auto-cycle (3.5s)
export const SIZZLE_CYCLE_MS = 1500; // Sizzle Hut parallel gallery, chefs & live kitchen tour (1.5s)
export const WIPE_DURATION_MS = 180; // Filmic cross-route wipe transition

// User's uploaded portrait with hallway background cleanly removed (transparent cutout PNG)
export const PORTRAIT_IMAGE = '/assets/uploads/nnadozie_portrait_cutout.png';
export const PORTRAIT_ORIGINAL = '/assets/aistudio/1796986385960_e8edf5.jpg_71d6cf06.jpeg';

export const FUNNELMINT_IMAGES = {
  hero: '/src/assets/images/funnelmint_telemetry_prism_1797186410077.jpg',
  pipeline: '/src/assets/images/funnelmint_pipeline_nodes.jpg',
} as const;

export const TOUR_STOPS: RouteMeta[] = [
  {
    route: '/',
    title: 'NNADOZIE IKENNA — Web Design & Frontend Engineering',
    shortLabel: 'Profile',
    eyebrow: 'PORTFOLIO',
    subtitle: 'Profile & Selected Works',
    description:
      'Web design and frontend engineering portfolio featuring core capabilities, tools, and four interactive websites.',
    backgroundColor: '#0E1225',
    foregroundColor: '#DEE1FB',
    accentColor: '#C3C0FF',
    isDarkChrome: true,
    tourTargetId: 'cinema-theatre-wrapper',
    tourCue: 'Profile · NNADOZIE IKENNA',
    tourDwellMs: 4500,
    tourResumeMs: 3500,
  },
  {
    route: '/cinema-room',
    title: 'Showcase Wall — Featured Websites',
    shortLabel: 'Showcase Wall',
    eyebrow: 'ALL PROJECTS',
    subtitle: 'Side-by-Side Previews',
    description:
      'Preview Veronica Sells, FunnelMint, Sizzle Hut, and Atelier Estates side by side before opening any site in full.',
    backgroundColor: '#0E1225',
    foregroundColor: '#DEE1FB',
    accentColor: '#6CD3F7',
    isDarkChrome: true,
    tourTargetId: 'screening-wall',
    tourCue: 'Showcase Wall · Four Websites',
    tourDwellMs: 5500,
    tourResumeMs: 4500,
  },
  {
    route: '/veronica-sells',
    title: 'Veronica Sells — Everyday Objects, Thoughtfully Made',
    shortLabel: 'Veronica Sells',
    eyebrow: 'E-COMMERCE',
    subtitle: 'Home & Studio Goods',
    description:
      'Kiln-fired ceramics, cordless lighting, and waxed canvas carry with product galleries, a shopping bag, and checkout.',
    backgroundColor: '#110F2F',
    foregroundColor: '#E3DFFF',
    accentColor: '#C6C0FF',
    isDarkChrome: true,
    tourTargetId: 'catalog',
    tourCue: 'Veronica Sells · Online Store',
    tourDwellMs: 5500,
    tourResumeMs: 4500,
  },
  {
    route: '/funnelmint',
    title: 'FunnelMint — Revenue & Conversion Intelligence',
    shortLabel: 'FunnelMint',
    eyebrow: 'SAAS PLATFORM',
    subtitle: 'Revenue Analytics',
    description:
      'Real-time product analytics, attribution workflows, team solutions, and transparent pricing plans.',
    backgroundColor: '#0D1513',
    foregroundColor: '#DCE4E1',
    accentColor: '#49FCDE',
    isDarkChrome: true,
    tourTargetId: 'architecture',
    tourCue: 'FunnelMint · Revenue Analytics',
    tourDwellMs: 5500,
    tourResumeMs: 4500,
  },
  {
    route: '/sizzle-hut',
    title: 'Sizzle Hut — Wood-Fired Neighborhood Kitchen',
    shortLabel: 'Sizzle Hut',
    eyebrow: 'RESTAURANT',
    subtitle: 'Wood-Fired Dining',
    description:
      'Neighborhood hearth kitchen featuring seasonal dishes, culinary chefs, custom plates, online ordering, and table booking.',
    backgroundColor: '#FFF8F5',
    foregroundColor: '#231A14',
    accentColor: '#D7755F',
    isDarkChrome: false,
    tourTargetId: 'kitchen-tour',
    tourCue: 'Sizzle Hut · Wood-Fired Kitchen',
    tourDwellMs: 5500,
    tourResumeMs: 4500,
  },
  {
    route: '/atelier-estates',
    title: 'Atelier Estates — Architectural Luxury Real Estate',
    shortLabel: 'Atelier Estates',
    eyebrow: 'REAL ESTATE',
    subtitle: 'Architectural Estates',
    description:
      'Museum-grade residences with property search, side-by-side comparison, and private virtual walkthroughs.',
    backgroundColor: '#F9F8F6',
    foregroundColor: '#161616',
    accentColor: '#B59A6D',
    isDarkChrome: false,
    tourTargetId: 'collections',
    tourCue: 'Atelier Estates · Virtual Tours',
    tourDwellMs: 6000,
    tourResumeMs: 5000,
  },
];

export const ROUTE_MAP: Record<TopSectionRoute, RouteMeta> = TOUR_STOPS.reduce(
  (acc, item) => {
    acc[item.route] = item;
    return acc;
  },
  {} as Record<TopSectionRoute, RouteMeta>
);

export function getTopSectionRoute(route: PageRoute): TopSectionRoute {
  if (route.startsWith('/veronica-sells')) return '/veronica-sells';
  if (route.startsWith('/sizzle-hut')) return '/sizzle-hut';
  if (route.startsWith('/atelier-estates')) return '/atelier-estates';
  if (route === '/cinema-room') return '/cinema-room';
  if (route === '/funnelmint') return '/funnelmint';
  return '/';
}

export function normalizeRoute(pathname: string): PageRoute {
  const clean = pathname.trim().toLowerCase().replace(/\/+$/, '') || '/';
  if (clean === '/' || clean.includes('cinemalobby') || clean.includes('page-1')) return '/';
  if (clean === '/cinema-room' || clean.includes('cinematographicroom') || clean.includes('page-6')) {
    return '/cinema-room';
  }
  if (clean === '/veronica-sells/product' || clean.includes('veronica_sells_product_detail')) {
    return '/veronica-sells/product';
  }
  if (clean === '/veronica-sells/checkout' || clean.includes('veronica_sells_checkout')) {
    return '/veronica-sells/checkout';
  }
  if (clean.startsWith('/veronica-sells') || clean.includes('veronica') || clean.includes('page-2')) {
    return '/veronica-sells';
  }
  if (clean.startsWith('/funnelmint') || clean.includes('page-3')) return '/funnelmint';
  if (clean === '/sizzle-hut/menu' || clean.includes('interactive_menu')) return '/sizzle-hut/menu';
  if (clean === '/sizzle-hut/order' || clean.includes('online_ordering')) return '/sizzle-hut/order';
  if (clean === '/sizzle-hut/reservations' || clean.includes('table_reservations')) {
    return '/sizzle-hut/reservations';
  }
  if (clean.startsWith('/sizzle-hut') || clean.includes('sizzle') || clean.includes('page-4')) {
    return '/sizzle-hut';
  }
  if (clean === '/atelier-estates/catalog' || clean.includes('property_catalog')) {
    return '/atelier-estates/catalog';
  }
  if (clean === '/atelier-estates/compare' || clean.includes('property_comparison')) {
    return '/atelier-estates/compare';
  }
  if (clean === '/atelier-estates/tour' || clean.includes('virtual_tour_engine')) {
    return '/atelier-estates/tour';
  }
  if (clean.startsWith('/atelier-estates') || clean.includes('atelier') || clean.includes('page-5')) {
    return '/atelier-estates';
  }
  return '/';
}

export interface SiteShowcase {
  index: number;
  id: string;
  code: string;
  categoryLabel: string;
  roomBadge: string;
  name: string;
  tagline: string;
  pagesLabel: string;
  lobbyDescription: string;
  wallDescription: string;
  route: TopSectionRoute;
  accentHex: string;
  buttonTextHex: string;
  filmstripBorderClass: string;
  filmstripTextClass: string;
  progressBgClass: string;
  ambilightGradient: string;
  fallbackGradient: string;
  heroImage: string;
  heroAlt: string;
  filmstripImage: string;
  filmstripAlt: string;
  images: Array<{ src: string; alt: string }>;
}

export const SITE_SHOWCASES: SiteShowcase[] = [
  {
    index: 0,
    id: 'veronica-sells',
    code: '01',
    categoryLabel: 'E-Commerce Storefront',
    roomBadge: 'E-Commerce',
    name: 'Veronica Sells',
    tagline: 'Everyday Home & Studio Goods',
    pagesLabel: 'Shop · Product Details · Checkout',
    lobbyDescription:
      'Durable kiln-fired ceramics, cordless warm lighting, and waxed canvas carry with effortless browsing and fast checkout.',
    wallDescription: 'Curated home goods, product galleries, shopping bag, and checkout.',
    route: '/veronica-sells',
    accentHex: '#C6C0FF',
    buttonTextHex: '#2600A1',
    filmstripBorderClass: '!border-2 !border-[#C6C0FF]',
    filmstripTextClass: 'text-[#C6C0FF]',
    progressBgClass: 'bg-[#C6C0FF]',
    ambilightGradient:
      'radial-gradient(75% 65% at 50% 45%, rgba(112, 99, 236, 0.34), rgba(246, 144, 118, 0.14) 55%, transparent 80%)',
    fallbackGradient: 'from-[#110F2F] via-[#261D6B] to-[#4E3EC8]',
    heroImage: '/src/assets/images/veronica_studio_hero_1797186410242.jpg',
    heroAlt: 'Veronica Sells — Everyday Objects Storefront',
    filmstripImage: '/src/assets/images/veronica_pour_over.jpg',
    filmstripAlt: 'Veronica Sells — Featured Product Preview',
    images: [
      {
        src: '/src/assets/images/veronica_studio_hero_1797186410242.jpg',
        alt: 'Veronica Sells — Home Collection',
      },
      {
        src: '/src/assets/images/veronica_pour_over.jpg',
        alt: 'Veronica Sells — Ceramics',
      },
      {
        src: '/src/assets/images/veronica_desk_lamp.jpg',
        alt: 'Veronica Sells — Lighting',
      },
      {
        src: '/src/assets/images/veronica_carry_desk_1797186411369.jpg',
        alt: 'Veronica Sells — Workspace',
      },
      {
        src: '/src/assets/images/veronica_canvas_tote.jpg',
        alt: 'Veronica Sells — Carry Goods',
      },
      {
        src: '/src/assets/images/veronica_ceramic_mugs.jpg',
        alt: 'Veronica Sells — Tableware',
      },
      {
        src: '/src/assets/images/veronica_linen_throw.jpg',
        alt: 'Veronica Sells — Studio Essentials',
      },
    ],
  },
  {
    index: 1,
    id: 'funnelmint',
    code: '02',
    categoryLabel: 'SaaS Platform',
    roomBadge: 'SaaS Analytics',
    name: 'FunnelMint',
    tagline: 'Revenue & Conversion Intelligence',
    pagesLabel: 'Overview · Solutions · Pricing',
    lobbyDescription:
      'Real-time product attribution, enterprise security, and flexible pricing built for growing revenue and engineering teams.',
    wallDescription: 'Real-time attribution, team workflows, and transparent pricing.',
    route: '/funnelmint',
    accentHex: '#49FCDE',
    buttonTextHex: '#00382F',
    filmstripBorderClass: '!border-2 !border-[#6CD3F7]',
    filmstripTextClass: 'text-[#6CD3F7]',
    progressBgClass: 'bg-[#6CD3F7]',
    ambilightGradient:
      'radial-gradient(75% 65% at 50% 45%, rgba(73, 252, 222, 0.28), rgba(17, 80, 69, 0.18) 55%, transparent 80%)',
    fallbackGradient: 'from-[#0D1513] via-[#103830] to-[#115045]',
    heroImage: '/src/assets/images/funnelmint_telemetry_prism_1797186410077.jpg',
    heroAlt: 'FunnelMint — SaaS Revenue & Conversion Intelligence',
    filmstripImage: '/src/assets/images/funnelmint_pipeline_nodes.jpg',
    filmstripAlt: 'FunnelMint — Revenue Attribution Overview',
    images: [
      {
        src: '/src/assets/images/funnelmint_telemetry_prism_1797186410077.jpg',
        alt: 'FunnelMint — Analytics Engine',
      },
      {
        src: '/src/assets/images/funnelmint_pipeline_nodes.jpg',
        alt: 'FunnelMint — Data Pipeline',
      },
    ],
  },
  {
    index: 2,
    id: 'sizzle-hut',
    code: '03',
    categoryLabel: 'Neighborhood Restaurant',
    roomBadge: 'Restaurant',
    name: 'Sizzle Hut',
    tagline: 'Wood-Fired Neighborhood Kitchen',
    pagesLabel: 'Menu · Build a Plate · Order Online · Reservations',
    lobbyDescription:
      '48-hour sourdough flatbreads, handmade pasta, custom hearth plates, and evening dining fired over Oregon white oak.',
    wallDescription: 'Seasonal menu, open kitchen, online ordering, and table booking.',
    route: '/sizzle-hut',
    accentHex: '#E0C292',
    buttonTextHex: '#3F2D0A',
    filmstripBorderClass: '!border-2 !border-[#E0C292]',
    filmstripTextClass: 'text-[#E0C292]',
    progressBgClass: 'bg-[#E0C292]',
    ambilightGradient:
      'radial-gradient(75% 65% at 50% 45%, rgba(215, 117, 95, 0.32), rgba(230, 153, 104, 0.16) 55%, transparent 80%)',
    fallbackGradient: 'from-[#2A1B12] via-[#5C1809] to-[#7A2E1D]',
    heroImage: "/src/assets/images/sizzle_hero_counter_1797067965484.jpg",
    heroAlt: 'Sizzle Hut — Wood-Fired Neighborhood Kitchen',
    filmstripImage: "/src/assets/images/sizzle_pomodoro_upscaled_1797067742512.jpg",
    filmstripAlt: 'Sizzle Hut — Signature Dish Preview',
    images: [
      {
            "src": "/src/assets/images/sizzle_hero_counter_1797067965484.jpg",
            "alt": "Sizzle Hut \u2014 Evening Courtyard & Brick Oven"
      },
      {
            "src": "/src/assets/images/sizzle_pomodoro_upscaled_1797067742512.jpg",
            "alt": "Sizzle Hut \u2014 Spaghetti al Pomodoro"
      },
      {
            "src": "/src/assets/images/sizzle_ribeye_upscaled_1797067743074.jpg",
            "alt": "Sizzle Hut \u2014 Oak-Ember Ribeye"
      },
      {
            "src": "/src/assets/images/sizzle_hearth_upscaled_1797067744547.jpg",
            "alt": "Sizzle Hut \u2014 Open Brick Hearth"
      },
      {
            "src": "/src/assets/images/sizzle_patio_upscaled_1797067747315.jpg",
            "alt": "Sizzle Hut \u2014 Courtyard Terrace Dining"
      }
],
  },
  {
    index: 3,
    id: 'atelier-estates',
    code: '04',
    categoryLabel: 'Luxury Real Estate',
    roomBadge: 'Real Estate',
    name: 'Atelier Estates',
    tagline: 'Architectural Luxury Real Estate',
    pagesLabel: 'Residences · Portfolio · Compare · Virtual Tours',
    lobbyDescription:
      'Museum-grade coastal and urban residences with private virtual walkthroughs, lighting previews, and side-by-side comparisons.',
    wallDescription: 'Architectural residences, comparison tools, and virtual tours.',
    route: '/atelier-estates',
    accentHex: '#5CD995',
    buttonTextHex: '#00391D',
    filmstripBorderClass: '!border-2 !border-[#34D399]',
    filmstripTextClass: 'text-[#34D399]',
    progressBgClass: 'bg-[#34D399]',
    ambilightGradient:
      'radial-gradient(75% 65% at 50% 45%, rgba(181, 154, 109, 0.30), rgba(113, 91, 52, 0.16) 55%, transparent 80%)',
    fallbackGradient: 'from-[#161616] via-[#322B1E] to-[#715B34]',
    heroImage: '/src/assets/images/atelier_glass_pavilion_1797186409030.jpg',
    heroAlt: 'Atelier Estates — Architectural Luxury Real Estate',
    filmstripImage: '/src/assets/images/atelier_marble_salon_1797186410386.jpg',
    filmstripAlt: 'Atelier Estates — Architectural Residence Preview',
    images: [
      {
        src: '/src/assets/images/atelier_glass_pavilion_1797186409030.jpg',
        alt: 'Atelier Estates — Exterior',
      },
      {
        src: '/src/assets/images/atelier_marble_salon_1797186410386.jpg',
        alt: 'Atelier Estates — Great Room',
      },
      {
        src: '/src/assets/images/atelier_waterfront_villa_1797186410974.jpg',
        alt: 'Atelier Estates — Waterfront Terrace',
      },
      {
        src: '/src/assets/images/atelier_hearth_living.jpg',
        alt: 'Atelier Estates — Living Salon',
      },
      {
        src: '/src/assets/images/atelier_pavilion_atrium.jpg',
        alt: 'Atelier Estates — Gallery',
      },
    ],
  },
];

export const ALL_REEL_IMAGES: string[] = Array.from(
  new Set([PORTRAIT_IMAGE, ...SITE_SHOWCASES.flatMap((s) => s.images.map((img) => img.src))])
);
