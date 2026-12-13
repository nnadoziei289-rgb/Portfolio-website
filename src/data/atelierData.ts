export type EstateCollection =
  | 'All'
  | 'Modernist Estates'
  | 'Waterfront Villas'
  | 'Sky Penthouses'
  | 'Architectural Land';

export type LightingMode = 'daylight' | 'golden' | 'evening';

export interface AtelierRoom {
  id: string;
  label: string;
  dims: string;
  img: string;
  specTitle: string;
  specDesc: string;
}

export interface AtelierResidence {
  id: string;
  title: string;
  location: string;
  collection: Exclude<EstateCollection, 'All'>;
  priceUSD: number;
  sqft: number;
  lot: string;
  beds: number;
  baths: number;
  yearBuilt: number;
  style: string;
  hoaMonthly: number;
  taxMonthly: number;
  lutron: boolean;
  wineCellar: boolean;
  amenity: string;
  mapX: number;
  mapY: number;
  coords: string;
  liveTourReady: boolean;
  image: string;
  rooms: AtelierRoom[];
}

export const ATELIER_ADVISOR_IMAGE = '/src/assets/images/elena_vance_upscaled_1797067139501.jpg';

export const ATELIER_RESIDENCES: AtelierResidence[] = [
  {
    id: 'glass-pavilion',
    title: 'The Glass Pavilion',
    location: 'Beverly Hills, CA',
    collection: 'Modernist Estates',
    priceUSD: 6850000,
    sqft: 5800,
    lot: '0.54 Acres',
    beds: 5,
    baths: 6,
    yearBuilt: 2025,
    style: 'Warm Modernist Glass & Concrete',
    hoaMonthly: 0,
    taxMonthly: 6940,
    lutron: true,
    wineCellar: true,
    amenity: '75ft Infinity Pool',
    mapX: 26,
    mapY: 42,
    coords: '34.0901° N, 118.4065° W',
    liveTourReady: true,
    image: '/src/assets/images/atelier_glass_pavilion_1797186409030.jpg',
    rooms: [
      {
        id: 'exterior',
        label: '00 Exterior',
        dims: "120' × 85'",
        img: '/src/assets/images/atelier_glass_pavilion_1797186409030.jpg',
        specTitle: 'The Glass Pavilion Exterior',
        specDesc: 'Architectural concrete & glass facade • Curved staircase tower',
      },
      {
        id: 'parlor',
        label: '01 Parlor & Foyer',
        dims: "34' × 26'",
        img: '/src/assets/images/atelier_pavilion_atrium.jpg',
        specTitle: 'Curved Marble Foyer & Parlor',
        specDesc: 'Glass spiral staircase • Hand-honed travertine atrium',
      },
      {
        id: 'living',
        label: '02 Grand Living',
        dims: "32' × 24'",
        img: '/src/assets/images/atelier_hearth_living.jpg',
        specTitle: 'Open-Plan Marble Living Salon',
        specDesc: 'Fluted travertine hearth • Custom bouclé seating',
      },
      {
        id: 'kitchen',
        label: '03 Chef’s Kitchen',
        dims: "24' × 18'",
        img: '/src/assets/images/atelier_marble_kitchen.jpg',
        specTitle: 'Monolithic Calacatta Kitchen',
        specDesc: 'Rift-cut white oak millwork • Brushed brass pendant lighting',
      },
      {
        id: 'pool',
        label: '04 Swimming Pool',
        dims: "65' × 20'",
        img: '/src/assets/images/atelier_pavilion_pool.jpg',
        specTitle: 'Cantilevered Twilight Pool',
        specDesc: 'Zero-edge lap basin • Travertine sun deck',
      },
    ],
  },
  {
    id: 'villa-solis',
    title: 'Villa Solis Waterfront',
    location: 'Miami Beach, FL',
    collection: 'Waterfront Villas',
    priceUSD: 8400000,
    sqft: 7200,
    lot: '0.62 Acres',
    beds: 6,
    baths: 7.5,
    yearBuilt: 2024,
    style: 'Contemporary Coastal Villa',
    hoaMonthly: 450,
    taxMonthly: 8120,
    lutron: true,
    wineCellar: true,
    amenity: '80ft Deep-Water Dock & Pool',
    mapX: 74,
    mapY: 64,
    coords: '25.8103° N, 80.1304° W',
    liveTourReady: true,
    image: '/src/assets/images/atelier_waterfront_villa_1797186410974.jpg',
    rooms: [
      {
        id: 'exterior',
        label: '00 Exterior',
        dims: "140' × 90'",
        img: '/src/assets/images/atelier_waterfront_villa_1797186410974.jpg',
        specTitle: 'Villa Solis Architectural Facade',
        specDesc: 'Three-level limestone & cedar elevation • Illuminated bay entry',
      },
      {
        id: 'parlor',
        label: '01 Lakefront Parlor',
        dims: "36' × 26'",
        img: '/src/assets/images/atelier_bright_foyer.jpg',
        specTitle: 'Arched Waterfront Salon',
        specDesc: 'Calacatta marble flooring • Sheer linen bay drapery',
      },
      {
        id: 'living',
        label: '02 Grand Living',
        dims: "34' × 24'",
        img: '/src/assets/images/atelier_marble_salon_1797186410386.jpg',
        specTitle: 'Mediterranean Travertine Living',
        specDesc: 'Double-height glazing • Direct coastal sunset horizon',
      },
      {
        id: 'kitchen',
        label: '03 Chef’s Kitchen',
        dims: "26' × 18'",
        img: '/src/assets/images/atelier_marble_kitchen.jpg',
        specTitle: 'Book-Matched Quartzite Kitchen',
        specDesc: 'Integrated white oak columns • Brushed brass hardware',
      },
      {
        id: 'pool',
        label: '04 Swimming Pool',
        dims: "75' × 22'",
        img: '/src/assets/images/atelier_bay_pool.jpg',
        specTitle: 'Bayfront Infinity Pool & Dock',
        specDesc: 'Cantilevered oceanfront basin • Travertine sun deck',
      },
    ],
  },
  {
    id: 'skyline-penthouse',
    title: 'Skyline Penthouse 42B',
    location: 'Tribeca, New York',
    collection: 'Sky Penthouses',
    priceUSD: 5950000,
    sqft: 3450,
    lot: '1,200 sq ft Terrace',
    beds: 3,
    baths: 3.5,
    yearBuilt: 2023,
    style: 'Industrial Sky Loft Penthouse',
    hoaMonthly: 4280,
    taxMonthly: 5610,
    lutron: true,
    wineCellar: false,
    amenity: 'Private Roof Plunge Spa',
    mapX: 80,
    mapY: 28,
    coords: '40.7195° N, 74.0089° W',
    liveTourReady: true,
    image: '/src/assets/images/atelier_sky_penthouse.jpg',
    rooms: [
      {
        id: 'exterior',
        label: '00 Exterior',
        dims: "90' × 45'",
        img: '/src/assets/images/atelier_sky_penthouse.jpg',
        specTitle: 'Penthouse Tower Crown',
        specDesc: 'Full-floor limestone & cedar facade • Private upper terrace',
      },
      {
        id: 'parlor',
        label: '01 Sky Parlor',
        dims: "38' × 28'",
        img: '/src/assets/images/atelier_bright_foyer.jpg',
        specTitle: 'Tribeca Sky Parlor',
        specDesc: 'Marble gallery entry • Sculptural mirror alcove',
      },
      {
        id: 'living',
        label: '02 Sky Living Salon',
        dims: "32' × 24'",
        img: '/src/assets/images/atelier_hearth_living.jpg',
        specTitle: 'Manhattan Panorama Living',
        specDesc: 'Fluted travertine hearth • Custom bouclé seating',
      },
      {
        id: 'kitchen',
        label: '03 Chef’s Kitchen',
        dims: "22' × 16'",
        img: '/src/assets/images/atelier_marble_kitchen.jpg',
        specTitle: 'Smoked Oak Gallery Kitchen',
        specDesc: 'Brass-inlaid millwork • Calacatta waterfall island',
      },
      {
        id: 'pool',
        label: '04 Rooftop Pool',
        dims: "48' × 14'",
        img: '/src/assets/images/atelier_bay_pool.jpg',
        specTitle: 'Rooftop Infinity Lap Pool',
        specDesc: 'Twilight skyline views • Heated stone surround',
      },
    ],
  },
  {
    id: 'casa-travertino',
    title: 'Casa Travertino',
    location: 'Santa Barbara, CA',
    collection: 'Modernist Estates',
    priceUSD: 7250000,
    sqft: 6150,
    lot: '1.10 Acres',
    beds: 5,
    baths: 5.5,
    yearBuilt: 2024,
    style: 'Honed Travertine Courtyard Villa',
    hoaMonthly: 0,
    taxMonthly: 7280,
    lutron: true,
    wineCellar: true,
    amenity: 'Olive Grove & Lap Basin',
    mapX: 18,
    mapY: 52,
    coords: '34.4367° N, 119.6321° W',
    liveTourReady: true,
    image: '/src/assets/images/atelier_pavilion_atrium.jpg',
    rooms: [
      {
        id: 'exterior',
        label: '00 Exterior',
        dims: "110' × 75'",
        img: '/src/assets/images/atelier_pavilion_atrium.jpg',
        specTitle: 'Casa Travertino Exterior',
        specDesc: 'Honed travertine & glass architectural elevation • Olive grove',
      },
      {
        id: 'parlor',
        label: '01 Bright Foyer Parlor',
        dims: "30' × 22'",
        img: '/src/assets/images/atelier_bright_foyer.jpg',
        specTitle: 'Two-Story Modernist Parlor',
        specDesc: 'Calacatta foyer • Natural daylight gallery',
      },
      {
        id: 'living',
        label: '02 Grand Living',
        dims: "30' × 24'",
        img: '/src/assets/images/atelier_hearth_living.jpg',
        specTitle: 'Cedar-Soffit Great Room',
        specDesc: 'Floor-to-ceiling pocket doors • Travertine hearth',
      },
      {
        id: 'kitchen',
        label: '03 Chef’s Kitchen',
        dims: "24' × 18'",
        img: '/src/assets/images/atelier_marble_kitchen.jpg',
        specTitle: 'Limestone & White Oak Kitchen',
        specDesc: 'Walk-in prep pantry • Linear brass illumination',
      },
      {
        id: 'pool',
        label: '04 Courtyard Pool',
        dims: "55' × 18'",
        img: '/src/assets/images/atelier_pavilion_pool.jpg',
        specTitle: 'Travertine Courtyard Pool',
        specDesc: 'Shaded heritage oak canopy • Outdoor dining pavilion',
      },
    ],
  },
  {
    id: 'cliffside-timber',
    title: 'Cliffside Timber Retreat',
    location: 'Big Sur, CA',
    collection: 'Architectural Land',
    priceUSD: 9600000,
    sqft: 4850,
    lot: '4.80 Acres',
    beds: 4,
    baths: 4.5,
    yearBuilt: 2025,
    style: 'Cantilevered Cedar & Board-Formed Concrete',
    hoaMonthly: 0,
    taxMonthly: 9150,
    lutron: true,
    wineCellar: true,
    amenity: 'Pacific Overlook Thermal Spa',
    mapX: 15,
    mapY: 32,
    coords: '36.2704° N, 121.8081° W',
    liveTourReady: true,
    image: '/src/assets/images/atelier_marble_salon_1797186410386.jpg',
    rooms: [
      {
        id: 'exterior',
        label: '00 Exterior',
        dims: "130' × 80'",
        img: '/src/assets/images/atelier_waterfront_villa_1797186410974.jpg',
        specTitle: 'Coastal Bluff Exterior',
        specDesc: 'Warm cedar & stone facade • Pacific horizon overlook',
      },
      {
        id: 'parlor',
        label: '01 Atrium Parlor',
        dims: "30' × 22'",
        img: '/src/assets/images/atelier_pavilion_atrium.jpg',
        specTitle: 'Double-Height Grand Parlor',
        specDesc: 'Curved glass atrium • Honed travertine stair gallery',
      },
      {
        id: 'living',
        label: '02 Ocean Living Room',
        dims: "32' × 24'",
        img: '/src/assets/images/atelier_marble_salon_1797186410386.jpg',
        specTitle: 'Pacific Horizon Salon',
        specDesc: 'Floor-to-ceiling ocean sunset glazing • White oak joinery',
      },
      {
        id: 'kitchen',
        label: '03 Chef’s Kitchen',
        dims: "22' × 18'",
        img: '/src/assets/images/atelier_marble_kitchen.jpg',
        specTitle: 'Coastal Cedar & Marble Kitchen',
        specDesc: 'Custom oak cabinetry • Ocean-facing island',
      },
      {
        id: 'pool',
        label: '04 Cliffside Pool',
        dims: "52' × 16'",
        img: '/src/assets/images/atelier_bay_pool.jpg',
        specTitle: 'Cantilevered Coastal Pool',
        specDesc: 'Timber & concrete terrace • Ocean breeze lounge',
      },
    ],
  },
  {
    id: 'courtyard-residence',
    title: 'The Courtyard Residence',
    location: 'Aspen, CO',
    collection: 'Waterfront Villas',
    priceUSD: 11200000,
    sqft: 6900,
    lot: '0.88 Acres',
    beds: 6,
    baths: 6.5,
    yearBuilt: 2025,
    style: 'Alpine Limestone & Bronze Pavilion',
    hoaMonthly: 620,
    taxMonthly: 8940,
    lutron: true,
    wineCellar: true,
    amenity: 'Heated Reflection Pool & Ski Room',
    mapX: 44,
    mapY: 36,
    coords: '39.1911° N, 106.8175° W',
    liveTourReady: true,
    image: '/src/assets/images/atelier_pavilion_pool.jpg',
    rooms: [
      {
        id: 'exterior',
        label: '00 Exterior',
        dims: "115' × 70'",
        img: '/src/assets/images/atelier_glass_pavilion_1797186409030.jpg',
        specTitle: 'Courtyard Residence Exterior',
        specDesc: 'Board-formed concrete & travertine • Illuminated walkway',
      },
      {
        id: 'parlor',
        label: '01 Entry Parlor',
        dims: "28' × 22'",
        img: '/src/assets/images/atelier_bright_foyer.jpg',
        specTitle: 'Marble Gallery Parlor',
        specDesc: 'Sheer alpine daylight drapes • Arched mirror gallery',
      },
      {
        id: 'living',
        label: '02 Great Room',
        dims: "30' × 24'",
        img: '/src/assets/images/atelier_hearth_living.jpg',
        specTitle: 'Rammed-Earth Living Salon',
        specDesc: 'Pocket glass walls • Fluted travertine hearth',
      },
      {
        id: 'kitchen',
        label: '03 Chef’s Kitchen',
        dims: "22' × 18'",
        img: '/src/assets/images/atelier_marble_kitchen.jpg',
        specTitle: 'Alpine Modernist Kitchen',
        specDesc: 'Honed marble waterfall island • Oak millwork',
      },
      {
        id: 'pool',
        label: '04 Courtyard Pool',
        dims: "36' × 16'",
        img: '/src/assets/images/atelier_pavilion_pool.jpg',
        specTitle: 'Heated Reflection & Plunge Pool',
        specDesc: 'Courtyard limestone terrace • Outdoor dining pergola',
      },
    ],
  },
];
