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
export const WIPE_DURATION_MS = 320; // Filmic cross-route wipe transition

// User's uploaded portrait with hallway background cleanly removed (transparent cutout PNG)
export const PORTRAIT_IMAGE = '/assets/uploads/nnadozie_portrait_cutout.png';
export const PORTRAIT_ORIGINAL = '/assets/aistudio/1796986385960_e8edf5.jpg_71d6cf06.jpeg';

export const FUNNELMINT_IMAGES = {
  hero: "https://lh3.googleusercontent.com/aida/ALJJyrAEpDPzepgMk_4UGWngl0LVQrj5HrZYgN200zXLPSJCJojwjCOHvzMGDikeo5oXJKFkIyhRvwO3NKRBHV5cN6YYJbiVyDIjqToyP8yeeHT73f6GldujrzIWBKHZ4tKawwWe-e0sQBJTnciNVHkVNYkmAFUX1eDk9Tjn8mNN--WsShEjx4-DqkCGBbJ2gWFNuWPnfmYhPRlZhTfGiIQBslBFsYkiROeNapPJb6z8qiwuhKIjdM5Y5w",
  pipeline: "https://lh3.googleusercontent.com/aida/ALJJyrC5oTUydcu9Efe-VdhBBbgprMWraeXAvzYJpWRG-NoE1fyhEPs_5-LCF9JBVasO2K5iR4YyF00iO1pH1Le-ey4uza5oOzEP8wFavhMF3LxgWWxwmbUJMsBO9DfnQnXTzKTuwlpn9qlPcIqG8v6hOJaROspmPQGfXM_gvlbEud7dTU0JJyHWVZ7GfSewkw1XN5-arRaAhSWauopP_UhdFM4491pHw5W5ESzIs9owKmn5rG1oZ60N1rYq",
} as const;

export const TOUR_STOPS: RouteMeta[] = [
  {
    route: '/',
    title: 'NNADOZIE IKENNA — Cinema Lobby Portfolio',
    shortLabel: 'Profile',
    eyebrow: 'LOBBY',
    subtitle: 'Profile & Reel',
    description:
      'Frosted Liquid UI Cinema Lobby featuring NNADOZIE IKENNA, auto-cycling Skills, Professional Characteristics, and Tools menu, and the 4-site screening theatre reel.',
    backgroundColor: '#0E1225',
    foregroundColor: '#DEE1FB',
    accentColor: '#C3C0FF',
    isDarkChrome: true,
    tourTargetId: 'cinema-theatre-wrapper',
    tourCue: 'Cinema Lobby · NNADOZIE IKENNA',
    tourDwellMs: 4500,
    tourResumeMs: 3500,
  },
  {
    route: '/cinema-room',
    title: 'Cinematographic Room — 4-Site Parallel Screening Wall',
    shortLabel: 'Cinema Room',
    eyebrow: '4-SITE WALL',
    subtitle: 'Parallel Screening',
    description:
      '2x2 parallel screening wall previewing Veronica Sells, FunnelMint, Sizzle Hut, and Atelier Estates cycling smoothly side by side.',
    backgroundColor: '#0E1225',
    foregroundColor: '#DEE1FB',
    accentColor: '#6CD3F7',
    isDarkChrome: true,
    tourTargetId: 'screening-wall',
    tourCue: 'Cinematographic Room · 4 Parallel Sites',
    tourDwellMs: 5500,
    tourResumeMs: 4500,
  },
  {
    route: '/veronica-sells',
    title: 'Veronica Sells — Everyday Objects, Thoughtfully Made',
    shortLabel: '1 · Veronica Sells',
    eyebrow: '01 · E-COMMERCE',
    subtitle: 'E-Commerce Storefront',
    description:
      'Nocturnal glass storefront with catalog filters, dedicated Product Detail gallery, slide-over shopping bag drawer, and full Checkout page.',
    backgroundColor: '#110F2F',
    foregroundColor: '#E3DFFF',
    accentColor: '#C6C0FF',
    isDarkChrome: true,
    tourTargetId: 'catalog',
    tourCue: 'Veronica Sells · E-Commerce Storefront',
    tourDwellMs: 5500,
    tourResumeMs: 4500,
  },
  {
    route: '/funnelmint',
    title: 'FunnelMint — Revenue & Conversion Intelligence',
    shortLabel: '2 · FunnelMint',
    eyebrow: '02 · SAAS',
    subtitle: 'SaaS Architecture',
    description:
      'Sub-second event ingestion, distributed edge telemetry pipeline, interactive use-case tabs, transparent scale pricing, and trial provisioning.',
    backgroundColor: '#0D1513',
    foregroundColor: '#DCE4E1',
    accentColor: '#49FCDE',
    isDarkChrome: true,
    tourTargetId: 'architecture',
    tourCue: 'FunnelMint · SaaS Architecture',
    tourDwellMs: 5500,
    tourResumeMs: 4500,
  },
  {
    route: '/sizzle-hut',
    title: 'Sizzle Hut — Wood-Fired Neighborhood Kitchen',
    shortLabel: '3 · Sizzle Hut',
    eyebrow: '03 · DINING',
    subtitle: 'Local Restaurant',
    description:
      'Editorial hearth kitchen with 1.5s parallel 9-dish & 6-chef showcases, 8-station live kitchen tour, interactive plate builder, full menu, online ordering, and table reservations.',
    backgroundColor: '#FFF8F5',
    foregroundColor: '#231A14',
    accentColor: '#D7755F',
    isDarkChrome: false,
    tourTargetId: 'kitchen-tour',
    tourCue: 'Sizzle Hut · Local Restaurant & Kitchen Tour',
    tourDwellMs: 5500,
    tourResumeMs: 4500,
  },
  {
    route: '/atelier-estates',
    title: 'Atelier Estates — Architectural Luxury Real Estate',
    shortLabel: '4 · Atelier Estates',
    eyebrow: '04 · ESTATES',
    subtitle: 'Luxury Real Estate',
    description:
      'Editorial luxury home, 6-residence split-map catalog, architectural comparison matrix, and full-screen 3D Virtual Tour Engine with Daylight, Golden Hour, and Evening modes.',
    backgroundColor: '#F9F8F6',
    foregroundColor: '#161616',
    accentColor: '#B59A6D',
    isDarkChrome: false,
    tourTargetId: 'collections',
    tourCue: 'Atelier Estates · Luxury Real Estate',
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
    categoryLabel: '01 · E-Commerce Storefront · 3 Views',
    roomBadge: '01 · E-COMMERCE',
    name: 'Veronica Sells',
    tagline: 'Nocturnal Glass Commerce',
    pagesLabel: 'Storefront · Product Detail · Checkout',
    lobbyDescription:
      'Catalog filters, quick-view modal, full Product Detail gallery, slide-over shopping bag drawer, and dedicated checkout with promo code EVERYDAY10.',
    wallDescription: 'Catalog filters, product detail, live bag drawer & checkout.',
    route: '/veronica-sells',
    accentHex: '#C6C0FF',
    buttonTextHex: '#2600A1',
    filmstripBorderClass: '!border-2 !border-[#C6C0FF]',
    filmstripTextClass: 'text-[#C6C0FF]',
    progressBgClass: 'bg-[#C6C0FF]',
    ambilightGradient:
      'radial-gradient(75% 65% at 50% 45%, rgba(112, 99, 236, 0.34), rgba(246, 144, 118, 0.14) 55%, transparent 80%)',
    fallbackGradient: 'from-[#110F2F] via-[#261D6B] to-[#4E3EC8]',
    heroImage: "https://lh3.googleusercontent.com/aida/ALJJyrCYmnNXbhcHaeLDkqHYJON1_zrqnNKm1TroLH9Y3LCSGISoRhlQCbxJvaXEfcRMTErlJGNhWVZsR7Gg5uv4bK4lfWAeUjtxjCzT3-W2u1llTiP2XkwIYx4hQ0r6vH-AJjOvxOS5GExeW30DY0WaNHjchyWa52faBrjH7qumfWffuI1AmrNMkTJ1s-oTauItRACUCwGagX4mKmXIeMEo3F96I3zZ96nWiGNQ3j1IkpwRhpAN1GJDJpnT",
    heroAlt: 'Veronica Sells — Everyday Objects Storefront',
    filmstripImage: "https://lh3.googleusercontent.com/aida/ALJJyrB3WYov4s3-24owmAAaubIEV7MKDAGHIYtAS-tDq7Nd5EkOJiCRAXkNFU3qrciWCfgNt5-tHqqCifxbrqYCVh_GJKCIsxI7lK9UtxKlrbWAA5-Ywa8JVAkKGkYaRmTg8f-346tHlPB8acMwt-xP46LZ6PfbpMA2r_pRAy9s8F_Kk8ckFzY9MfuzlOhimVGS18IRHY9dQdLxmu2jme-5JlQTB2EADGPjUOvt_zUjVqo3ZRnp",
    filmstripAlt: 'Veronica Sells — Featured Product Preview',
    images: [
      {
            "src": "https://lh3.googleusercontent.com/aida/ALJJyrCYmnNXbhcHaeLDkqHYJON1_zrqnNKm1TroLH9Y3LCSGISoRhlQCbxJvaXEfcRMTErlJGNhWVZsR7Gg5uv4bK4lfWAeUjtxjCzT3-W2u1llTiP2XkwIYx4hQ0r6vH-AJjOvxOS5GExeW30DY0WaNHjchyWa52faBrjH7qumfWffuI1AmrNMkTJ1s-oTauItRACUCwGagX4mKmXIeMEo3F96I3zZ96nWiGNQ3j1IkpwRhpAN1GJDJpnT",
            "alt": "Veronica Sells \u2014 Frame 1"
      },
      {
            "src": "https://lh3.googleusercontent.com/aida/ALJJyrB3WYov4s3-24owmAAaubIEV7MKDAGHIYtAS-tDq7Nd5EkOJiCRAXkNFU3qrciWCfgNt5-tHqqCifxbrqYCVh_GJKCIsxI7lK9UtxKlrbWAA5-Ywa8JVAkKGkYaRmTg8f-346tHlPB8acMwt-xP46LZ6PfbpMA2r_pRAy9s8F_Kk8ckFzY9MfuzlOhimVGS18IRHY9dQdLxmu2jme-5JlQTB2EADGPjUOvt_zUjVqo3ZRnp",
            "alt": "Veronica Sells \u2014 Frame 2"
      },
      {
            "src": "https://lh3.googleusercontent.com/aida/ALJJyrBqFl6Ya05P3qPaMAtIB4Hv0qzeJYvUlZjH-WfAs0Rz0MbYFbCTdHI2J2lSQYOv_pClnDb2KpV8q8qgd6iNA7p-JL2AFP4ezkITS5jjuzEmU0V05wJcv-23FTnOpmU53asF-KxTF6iJs8S-DwcXo1l1Zj74xEghsxG0wEgpCiQjo7nUkelqOIXm-ZgmX2O_d-N-A6ZpmR5lqNhrPmR5g02S-f-wfhiXh6GOnxHPUDYVHlk",
            "alt": "Veronica Sells \u2014 Frame 3"
      },
      {
            "src": "https://lh3.googleusercontent.com/aida/ALJJyrA9SeZXNWeHlvQo7QXBV8hFCxrnGU7cnEuQxnUzWjSNL6bjg4MC8uX-Aikp0frITBU69jwjn1TpF7qS8rhhtCvUBrRtBi8Y1YlYzTkx5wn545hOVRNW2XKydpVaAcNi3-Vn4MiPWFlgi4siF0gvw8kBc37qFrU0OmcLoRooobZXUDRyrWl3Tm0FwNz7EhLn4SdARDEJ3psd0MJBnU2WnKEQdtXbr3czyz67TZIW4M6gXi8g",
            "alt": "Veronica Sells \u2014 Frame 4"
      },
      {
            "src": "https://lh3.googleusercontent.com/aida/ALJJyrCTy8mAlsd_wDsxEo67fdPqK9SLv0zvSO82sJWnDQd3F78rtJOOo9MmqGBYh1qcM8kCIALZOt5rU9G1ZLWMP7EL220BHGP_jO9wHxK0_4tLl49zvYFqvYEH1Qfx3Gf_kbidhFtQ7b5oQeVgYEaKWfxhx21QJm8s4lhFnpqo8nq5jq1oG-W0v4iW8kPbMJNWV4aq7XpghDoiAhhAPufctDh1XC_hUtJ1aDbBkn-NsRUJX5KF",
            "alt": "Veronica Sells \u2014 Frame 5"
      },
      {
            "src": "https://lh3.googleusercontent.com/aida/ALJJyrBviKb8FEwDc0k0Txv3Spoa5d84s-qw2PNjIgF-3byCAkELShxoDaZzaQPEKBrXUITd0RPhqPN0eNlS0zg8jhxyga4lXS1b6p2nZPP5oVv25UJ8k-Zz7Ia6pLrtx764WqX98HRaMzZZ5KEy97_0unK6Zjqa-M6xdU0b7aSNYkWU_NrbKII95o0nrlyK0jBxpKx0ZL--z_5uVol331yzjmzFM6Kh6slA8ycFBIjCbjLv-vkh",
            "alt": "Veronica Sells \u2014 Frame 6"
      },
      {
            "src": "https://lh3.googleusercontent.com/aida/ALJJyrDejHpiaa6xGSzdwJCY9yLcb-b2qnr8SlIGGM5zQFk-07F4cLtnARVv9F8EUAZvHs_JlNhv_4VgLOv1e8ZNEP8kFi2Yc38hJv8KK9a3iSNu45SoydHOntQ2kUJVvSVlV9EIXlVIIgXBqXdFBrGePk0nU5Ydybhub_CTKqFj5SGIcHL4h2W2QYvkqCbuTZoIoqUNB0nJ0VdVzlxyIovN7r184UZdd8z_U1vYGiYg7SXvwMVd",
            "alt": "Veronica Sells \u2014 Frame 7"
      }
],
  },
  {
    index: 1,
    id: 'funnelmint',
    code: '02',
    categoryLabel: '02 · SaaS Architecture · Interactive',
    roomBadge: '02 · SAAS ARCHITECTURE',
    name: 'FunnelMint',
    tagline: 'Revenue & Conversion Intelligence',
    pagesLabel: 'Pipeline · Use Cases · Scale Pricing',
    lobbyDescription:
      'Distributed edge telemetry pipeline, interactive use-case architecture tabs, monthly/annual billing toggle, and trial signup.',
    wallDescription: 'Edge telemetry, use-case tabs, billing toggle & trial signup.',
    route: '/funnelmint',
    accentHex: '#49FCDE',
    buttonTextHex: '#00382F',
    filmstripBorderClass: '!border-2 !border-[#6CD3F7]',
    filmstripTextClass: 'text-[#6CD3F7]',
    progressBgClass: 'bg-[#6CD3F7]',
    ambilightGradient:
      'radial-gradient(75% 65% at 50% 45%, rgba(73, 252, 222, 0.28), rgba(17, 80, 69, 0.18) 55%, transparent 80%)',
    fallbackGradient: 'from-[#0D1513] via-[#103830] to-[#115045]',
    heroImage: "https://lh3.googleusercontent.com/aida/ALJJyrAEpDPzepgMk_4UGWngl0LVQrj5HrZYgN200zXLPSJCJojwjCOHvzMGDikeo5oXJKFkIyhRvwO3NKRBHV5cN6YYJbiVyDIjqToyP8yeeHT73f6GldujrzIWBKHZ4tKawwWe-e0sQBJTnciNVHkVNYkmAFUX1eDk9Tjn8mNN--WsShEjx4-DqkCGBbJ2gWFNuWPnfmYhPRlZhTfGiIQBslBFsYkiROeNapPJb6z8qiwuhKIjdM5Y5w",
    heroAlt: 'FunnelMint — SaaS Revenue & Conversion Intelligence',
    filmstripImage: "https://lh3.googleusercontent.com/aida/ALJJyrC5oTUydcu9Efe-VdhBBbgprMWraeXAvzYJpWRG-NoE1fyhEPs_5-LCF9JBVasO2K5iR4YyF00iO1pH1Le-ey4uza5oOzEP8wFavhMF3LxgWWxwmbUJMsBO9DfnQnXTzKTuwlpn9qlPcIqG8v6hOJaROspmPQGfXM_gvlbEud7dTU0JJyHWVZ7GfSewkw1XN5-arRaAhSWauopP_UhdFM4491pHw5W5ESzIs9owKmn5rG1oZ60N1rYq",
    filmstripAlt: 'FunnelMint — Distributed Edge Pipeline Architecture',
    images: [
      {
            "src": "https://lh3.googleusercontent.com/aida/ALJJyrAEpDPzepgMk_4UGWngl0LVQrj5HrZYgN200zXLPSJCJojwjCOHvzMGDikeo5oXJKFkIyhRvwO3NKRBHV5cN6YYJbiVyDIjqToyP8yeeHT73f6GldujrzIWBKHZ4tKawwWe-e0sQBJTnciNVHkVNYkmAFUX1eDk9Tjn8mNN--WsShEjx4-DqkCGBbJ2gWFNuWPnfmYhPRlZhTfGiIQBslBFsYkiROeNapPJb6z8qiwuhKIjdM5Y5w",
            "alt": "FunnelMint \u2014 Frame 1"
      },
      {
            "src": "https://lh3.googleusercontent.com/aida/ALJJyrC5oTUydcu9Efe-VdhBBbgprMWraeXAvzYJpWRG-NoE1fyhEPs_5-LCF9JBVasO2K5iR4YyF00iO1pH1Le-ey4uza5oOzEP8wFavhMF3LxgWWxwmbUJMsBO9DfnQnXTzKTuwlpn9qlPcIqG8v6hOJaROspmPQGfXM_gvlbEud7dTU0JJyHWVZ7GfSewkw1XN5-arRaAhSWauopP_UhdFM4491pHw5W5ESzIs9owKmn5rG1oZ60N1rYq",
            "alt": "FunnelMint \u2014 Frame 2"
      }
],
  },
  {
    index: 2,
    id: 'sizzle-hut',
    code: '03',
    categoryLabel: '03 · Local Restaurant · 4 Views',
    roomBadge: '03 · LOCAL BUSINESS',
    name: 'Sizzle Hut',
    tagline: 'Wood-Fired Neighborhood Kitchen',
    pagesLabel: 'Home · Full Menu · Order Online · Reservations',
    lobbyDescription:
      'Parallel 9-dish & 6-chef showcases (1.5s), 8-station live kitchen tour, interactive plate builder, full dietary-filtered menu, ordering, and seating reservations.',
    wallDescription: 'Live kitchen tour, plate builder, full menu & reservations.',
    route: '/sizzle-hut',
    accentHex: '#E0C292',
    buttonTextHex: '#3F2D0A',
    filmstripBorderClass: '!border-2 !border-[#E0C292]',
    filmstripTextClass: 'text-[#E0C292]',
    progressBgClass: 'bg-[#E0C292]',
    ambilightGradient:
      'radial-gradient(75% 65% at 50% 45%, rgba(215, 117, 95, 0.32), rgba(230, 153, 104, 0.16) 55%, transparent 80%)',
    fallbackGradient: 'from-[#2A1B12] via-[#5C1809] to-[#7A2E1D]',
    heroImage: "https://lh3.googleusercontent.com/aida/ALJJyrCvpSkGrhTcqJ-2fT6Jv-wqPso-s8X9zQxumikCIW_g18uuqRSDvzp5mjS3IFTd93t5F8yBXsviqoGb_TSgycCaaWvpoD_TrFSNgHa4H77StpGFl5B2SdexxrJLCh5pp3NtM2UrxzCsjwXSHpEfiNZ__337f8ljhvgysrxRJ5pAohcT3YII8Wvf_3YD3VUaEjf2EoJntAGj8feG0KoOTBWSZ-9-1w2E2J8_9z004wfeIqUDxGQhL-xf",
    heroAlt: 'Sizzle Hut — Wood-Fired Neighborhood Kitchen',
    filmstripImage: "https://lh3.googleusercontent.com/aida/ALJJyrBC-DNCCqn2a4RN1E7_pbp5rMsUlbtGVSul8eRLSJ1rNoX5KYahorjW4-eCaitNYBkt9OZQTIXx92zA2BrCDuXNuj2jUUYjd8Ayp9MPZLYV3UsbfiR8thtZ-1cnMAhlRshZ-_aApGBaF6rQXpjw9Oyh7oWISl1EJpMGeOfTJGxPpRvwBof0eYJvNgZHsNo8B74XFAJnvPxyLwJCDQtKP_Q8Cf-Nvo6sH8la8gjFkMEzSA3g",
    filmstripAlt: 'Sizzle Hut — Signature Dish Preview',
    images: [
      {
            "src": "https://lh3.googleusercontent.com/aida/ALJJyrCvpSkGrhTcqJ-2fT6Jv-wqPso-s8X9zQxumikCIW_g18uuqRSDvzp5mjS3IFTd93t5F8yBXsviqoGb_TSgycCaaWvpoD_TrFSNgHa4H77StpGFl5B2SdexxrJLCh5pp3NtM2UrxzCsjwXSHpEfiNZ__337f8ljhvgysrxRJ5pAohcT3YII8Wvf_3YD3VUaEjf2EoJntAGj8feG0KoOTBWSZ-9-1w2E2J8_9z004wfeIqUDxGQhL-xf",
            "alt": "Sizzle Hut \u2014 Frame 1"
      },
      {
            "src": "https://lh3.googleusercontent.com/aida/ALJJyrBC-DNCCqn2a4RN1E7_pbp5rMsUlbtGVSul8eRLSJ1rNoX5KYahorjW4-eCaitNYBkt9OZQTIXx92zA2BrCDuXNuj2jUUYjd8Ayp9MPZLYV3UsbfiR8thtZ-1cnMAhlRshZ-_aApGBaF6rQXpjw9Oyh7oWISl1EJpMGeOfTJGxPpRvwBof0eYJvNgZHsNo8B74XFAJnvPxyLwJCDQtKP_Q8Cf-Nvo6sH8la8gjFkMEzSA3g",
            "alt": "Sizzle Hut \u2014 Frame 2"
      },
      {
            "src": "https://lh3.googleusercontent.com/aida/ALJJyrB5eHnZ_eY3_-EO1D4n_f_I6_DKHH1wY87N_PlYmaUeYb5kSVxdgFpzx_FjVN4aw1UnujA3BY1CXvJDDfHUd70Xn36fajwOlcP5kqwaEmPInYHK1tPFI0hQwyC9_bOcmFD8ErgViA0pe0Oq9xAoR_Wt8s3_6y6ozN9ZTlyH8VPOW1TlIu4tmG0WGHMZYXuFtyZbm2D6AVISYXh4uKEPFRz3foazhxD6eY5p8KeNueZyuPnm",
            "alt": "Sizzle Hut \u2014 Frame 3"
      },
      {
            "src": "https://lh3.googleusercontent.com/aida/ALJJyrBgp8Nn1hI_RtFPzSl_imBvjSdCZgEy285Ny-sEp5cVV2WJByL2XC02Cfc7bLn5AqRbhHGS7dEo6knQrm65316PcCo5kbZnPBdIk4d6BvDE0_Vc-a3RunFs9ZvGJE--1OcJPAO7AqW4mF06ncQkDL-tQ0Ib1AB7D8xXseG6q2FExuJZdv3gv_fblHFQYWzWZIBIPVq5D3wrgTh2BiIXQVlZhVKL8P76q0OsoNucVsJGDMux",
            "alt": "Sizzle Hut \u2014 Frame 4"
      },
      {
            "src": "https://lh3.googleusercontent.com/aida/ALJJyrBerz1vppsLNwyMMstHd0qA2rAR4vSUC2bDild-ie_-uX_kznB1CKBVM7K1u01OYYo_7ZQFjluuvRaJr-1Y6r1gAuYSZwtCUcg5sOltEZur2DSHWA5PDUAbEl9b5byygu6U3EJF_b3E5-CQZk4G0wXC-59DbscPTygJTJdyhnmdUHbzxGrZ6FVbi3rSxYmwCSATJ0zqrWKw0JpW9PqPjjXtQ2S-QiwdDCyGWY40vjm8mBFK",
            "alt": "Sizzle Hut \u2014 Frame 5"
      }
],
  },
  {
    index: 3,
    id: 'atelier-estates',
    code: '04',
    categoryLabel: '04 · Luxury Real Estate · 4 Views',
    roomBadge: '04 · LUXURY REAL ESTATE',
    name: 'Atelier Estates',
    tagline: 'Architectural Luxury Real Estate',
    pagesLabel: 'Editorial Home · Split-Map Catalog · Compare · 3D Tour',
    lobbyDescription:
      'Editorial home, 6-residence split-map catalog, USD/EUR/GBP & unit toggles, side-by-side matrix, and 100vh Live 3D Virtual Tour Engine across 30 rooms.',
    wallDescription: 'Split-map catalog, comparison matrix & 30-room 3D tour engine.',
    route: '/atelier-estates',
    accentHex: '#5CD995',
    buttonTextHex: '#00391D',
    filmstripBorderClass: '!border-2 !border-[#34D399]',
    filmstripTextClass: 'text-[#34D399]',
    progressBgClass: 'bg-[#34D399]',
    ambilightGradient:
      'radial-gradient(75% 65% at 50% 45%, rgba(181, 154, 109, 0.30), rgba(113, 91, 52, 0.16) 55%, transparent 80%)',
    fallbackGradient: 'from-[#161616] via-[#322B1E] to-[#715B34]',
    heroImage: "https://lh3.googleusercontent.com/aida/ALJJyrApRDEEKfVFsljf_1-6ZJ0HKUG98MEZXWwvrBPOA5mKGHugu76OI8PWp97FK7JDUirT1fOMuxGOq_CBvDlsnOfTTNBUOBo90alnhDyKOj2qzacQHUSlJ5Jsh8eNccnx9hXXFHbJbf6R_zN8pHIp1EXh3YWhMtAFd2SmwoLgnZUIqXaDylPtSaXPhSVfvEOWk_8osGvcsKtAz1srd7kzIJZ9R5VRdoVrKW66W0HNI2g4TU3MKQw4RzN2Mww",
    heroAlt: 'Atelier Estates — Architectural Luxury Real Estate',
    filmstripImage: "https://lh3.googleusercontent.com/aida/ALJJyrAlcErLlNPn1yQZ856rhTj4X1pl7yqbEi2f1BnIq4m4NZkze3m_adPRmJQfwh6YTt3gpb0rtmFNwX-4fwHtZOqvGbFKb0BRka-tWgCd4u4H3s4aEGtS16fPJBnlAVdRw88XZwaUOWRBGRLifOMLbsB-BSC9pwVg5Mwi9ShdMNjjC4qa5t-UIeFQ_4w53Brc_r3C0zJs9opyuYDjx0k084ORPQRBnDmEt4MAf9GLQOxnDawE",
    filmstripAlt: 'Atelier Estates — Architectural Residence Preview',
    images: [
      {
            "src": "https://lh3.googleusercontent.com/aida/ALJJyrApRDEEKfVFsljf_1-6ZJ0HKUG98MEZXWwvrBPOA5mKGHugu76OI8PWp97FK7JDUirT1fOMuxGOq_CBvDlsnOfTTNBUOBo90alnhDyKOj2qzacQHUSlJ5Jsh8eNccnx9hXXFHbJbf6R_zN8pHIp1EXh3YWhMtAFd2SmwoLgnZUIqXaDylPtSaXPhSVfvEOWk_8osGvcsKtAz1srd7kzIJZ9R5VRdoVrKW66W0HNI2g4TU3MKQw4RzN2Mww",
            "alt": "Atelier Estates \u2014 Frame 1"
      },
      {
            "src": "https://lh3.googleusercontent.com/aida/ALJJyrAlcErLlNPn1yQZ856rhTj4X1pl7yqbEi2f1BnIq4m4NZkze3m_adPRmJQfwh6YTt3gpb0rtmFNwX-4fwHtZOqvGbFKb0BRka-tWgCd4u4H3s4aEGtS16fPJBnlAVdRw88XZwaUOWRBGRLifOMLbsB-BSC9pwVg5Mwi9ShdMNjjC4qa5t-UIeFQ_4w53Brc_r3C0zJs9opyuYDjx0k084ORPQRBnDmEt4MAf9GLQOxnDawE",
            "alt": "Atelier Estates \u2014 Frame 2"
      },
      {
            "src": "https://lh3.googleusercontent.com/aida/ALJJyrBz7_OownygOhpqMOCe8xl0fK47rR9zJwKaDXi7V5Tb2-XmI7iB1RRJj3IZDUXflaIndHwYMjReiwA46ZsrusZulBeS5hYIOq7iPL2URTth3jnq9qea9ov3n8ID7r8h3Ql8yXcNW8a2F6MWRmc9wWt9svyUd8OdMJ-uDp9c3vsLoMWb2xjm5ky1XoC6_ATK4ny6HgizZ5jeLLbeqQE0hYNY2VEnwYbJPO9GrZcHQa7ptVAE",
            "alt": "Atelier Estates \u2014 Frame 3"
      },
      {
            "src": "https://lh3.googleusercontent.com/aida/ALJJyrBJuQzhoT9Uup2WykmBNY8GEnpx-hb5_5aMewZfo2RykVTk7rcOqxhI78H2N88Z9VMadZ-miZKMY8zWoAubZAa_2s5XmdcXPOjyFN-qfPZe0aZzAQPSyem19UGcfjnu0KnZkAgV4Qu00jrGJW3CghXNfgj9UcCHeMeOG-XsvmJfaeQx8tCvjtkOhcqGOOG4IxYr7lv83dstRBLsOBGXX5UIiOws5Ti3iZ8BhmC-nwfe8pA",
            "alt": "Atelier Estates \u2014 Frame 4"
      },
      {
            "src": "https://lh3.googleusercontent.com/aida/ALJJyrAF079g3kJ6A4zzA2aHL8gv_0h1SNMR-hGPtsqyG5slB8ZdBKTbutuZ4pYkQnctfCQRIo1xlokhTbOc_MADG08YmeZK6Lt94F9IjjuwUbNlirVsxI7Cf4EI-lUQlLn-AeNuOH2yS90AWzCusgGB5o6PEB4d7eT1hfu5mX04FppSC4AYf8O3xbWh_nAUJpKzhEwayWkiKv2SStGDHSZ_eCRYxpSNz7ETp0MBSBh5C_gTyxsX",
            "alt": "Atelier Estates \u2014 Frame 5"
      }
],
  },
];

export const ALL_REEL_IMAGES: string[] = Array.from(
  new Set([PORTRAIT_IMAGE, ...SITE_SHOWCASES.flatMap((s) => s.images.map((img) => img.src))])
);
