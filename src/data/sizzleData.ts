export interface SizzleGalleryDish {
  id: string;
  title: string;
  desc: string;
  price: number;
  image: string;
  alt: string;
}

export interface SizzleChef {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface SizzleKitchenStation {
  alt: string;
  chip: string;
  title: string;
  desc: string;
  image: string;
}

export interface SizzleTopping {
  id: string;
  name: string;
  note: string;
  price: number;
  image: string;
}

export type SizzleMenuCategory = 'all' | 'starters' | 'pasta' | 'grill' | 'desserts';

export interface SizzleMenuItem {
  id: string;
  title: string;
  category: Exclude<SizzleMenuCategory, 'all'>;
  diet: string[];
  price: number;
  desc: string;
  image: string;
}

export interface SizzleSeatingArea {
  id: string;
  name: string;
  capacity: string;
  desc: string;
  image: string;
}

export const SIZZLE_STATIC = {
  logo: '/assets/uploads/sizzle_hut_brand_logo.png',
  hero: '/src/assets/images/sizzle_hero_counter_1797067965484.jpg',
  crest: '/assets/uploads/sizzle_hut_brand_logo.png',
  plateBase: '/src/assets/images/sizzle_pasta_bench_1797068208112.jpg',
  guestEnjoying: '/src/assets/images/sizzle_patio_upscaled_1797067747315.jpg',
  diningRoom: '/src/assets/images/sizzle_patio_upscaled_1797067747315.jpg',
} as const;

export const SIZZLE_PLATE_BASES = [
  { id: 'spaghetti', name: 'Artisan Spaghetti', price: 16.0 },
  { id: 'hearth-bowl', name: 'Hearth Bowl', price: 15.0 },
  { id: 'flatbread', name: 'Flatbread', price: 14.0 },
] as const;

export const SIZZLE_GALLERY_DISHES: SizzleGalleryDish[] = [
  {
    id: 'spaghetti-al-pomodoro',
    title: 'Spaghetti al Pomodoro',
    desc: 'Swirled in charred San Marzano sauce with sweet basil and aged Parmigiano.',
    price: 22.0,
    image: '/src/assets/images/sizzle_pomodoro_upscaled_1797067742512.jpg',
    alt: 'Handmade Spaghetti al Pomodoro',
  },
  {
    id: 'oak-ember-ribeye',
    title: 'Oak-Ember Ribeye',
    desc: '14oz prime cut seared over white oak with rosemary jus and blistered tomatoes.',
    price: 48.0,
    image: '/src/assets/images/sizzle_ribeye_upscaled_1797067743074.jpg',
    alt: 'Oak-Ember Ribeye',
  },
  {
    id: 'chanterelle-flatbread',
    title: 'Chanterelle Flatbread',
    desc: '48-hour sourdough blistered in our brick oven with wild chanterelles and thyme.',
    price: 19.0,
    image: '/src/assets/images/sizzle_hearth_upscaled_1797067744547.jpg',
    alt: 'Chanterelle Flatbread',
  },
  {
    id: 'heirloom-burrata',
    title: 'Heirloom Burrata',
    desc: 'Creamy local burrata over blistered heirloom tomatoes, basil oil, and sea salt.',
    price: 18.0,
    image: '/src/assets/images/sizzle_harvest_bench_1797068209655.jpg',
    alt: 'Heirloom Burrata',
  },
  {
    id: 'wood-fired-truffle-lasagna',
    title: 'Wood-Fired Truffle Lasagna',
    desc: 'Delicate fresh pasta sheets layered with roasted wild mushrooms, truffle béchamel, and crisp Parmigiano edges.',
    price: 24.0,
    image: '/src/assets/images/sizzle_skillet_pass_1797068208279.jpg',
    alt: 'Wood-Fired Truffle Lasagna',
  },
  {
    id: 'herb-crusted-lamb-chops',
    title: 'Herb-Crusted Lamb Chops',
    desc: 'Double-cut pasture lamb rubbed in rosemary, garlic, and Calabrian chili seared over live coals.',
    price: 38.0,
    image: '/src/assets/images/sizzle_iron_grill_1797068211673.jpg',
    alt: 'Herb-Crusted Lamb Chops',
  },
  {
    id: 'hearth-roasted-pacific-sea-bass',
    title: 'Hearth-Roasted Pacific Sea Bass',
    desc: 'Crisp-skinned fillet roasted on cedar with Meyer lemon, capers, and braised fennel.',
    price: 34.0,
    image: '/src/assets/images/sizzle_oak_counter_1797067967064.jpg',
    alt: 'Hearth-Roasted Pacific Sea Bass',
  },
  {
    id: 'short-rib-pappardelle',
    title: 'Short Rib Pappardelle',
    desc: 'Eight-hour red-wine braised short rib tossed with wide egg ribbons and gremolata.',
    price: 28.0,
    image: '/src/assets/images/sizzle_pasta_bench_1797068208112.jpg',
    alt: 'Short Rib Pappardelle',
  },
  {
    id: 'roasted-fig-affogato',
    title: 'Roasted Fig Affogato',
    desc: 'Warm honey-charred black figs over fior di latte gelato drowned in double espresso.',
    price: 11.0,
    image: '/src/assets/images/sizzle_sourdough_proofing_1797068211527.jpg',
    alt: 'Roasted Fig Affogato',
  },
];

export const SIZZLE_CHEFS: SizzleChef[] = [
  {
    name: 'Chef Marco Bellini',
    role: 'Executive Chef & Founder',
    bio: '18 years tending live-fire kitchens from Emilia-Romagna to Portland. Leads our white-oak hearth program and seasonal tasting plates.',
    image: '/src/assets/images/sizzle_hero_upscaled_1797067743354.jpg',
  },
  {
    name: 'Chef Elena Vance',
    role: 'Head of Pasta & Dough',
    bio: 'Shapes 48-hour fermented sourdough flatbreads and pasture-egg ribbons by hand on our marble pasta bench every morning.',
    image: '/src/assets/images/sizzle_chef_upscaled_1797067746124.jpg',
  },
  {
    name: 'Chef Mateo Ortiz',
    role: 'Live-Fire Grill Master',
    bio: 'Controls ember heat across three oak-fueled iron grates to deliver crisp crusts and deep smoky warmth on every roast.',
    image: '/src/assets/images/sizzle_iron_grill_1797068211673.jpg',
  },
  {
    name: 'Chef Maria Conti',
    role: 'Sous Chef · Sauces & Provisions',
    bio: 'Simmers charred San Marzano pomodoro, truffle butter reductions, and small-batch basil pesto sourced from local farms.',
    image: '/src/assets/images/sizzle_harvest_bench_1797068209655.jpg',
  },
  {
    name: 'Chef Julian Reed',
    role: 'Pastry & Hearth Baker',
    bio: 'Crafts our roasted fig affogato, poached pear galette, and warm honey-thyme focaccia to close out your evening.',
    image: '/src/assets/images/sizzle_sourdough_proofing_1797068211527.jpg',
  },
  {
    name: 'Chef Nina Park',
    role: 'Beverage Director & Sommelier',
    bio: 'Curates small-producer Willamette Valley pinots, crisp Italian whites, and wood-charred citrus zero-proof aperitifs.',
    image: '/src/assets/images/sizzle_wine_cellar_1797068211547.jpg',
  },
];

export const SIZZLE_KITCHEN_TOUR: SizzleKitchenStation[] = [
  {
    alt: 'White-oak hearth fire',
    chip: '01 · Hearth',
    title: 'White-Oak Embers',
    desc: 'Seasoned Oregon oak burns down into glowing coals that give every roast and flatbread its signature smoky aroma.',
    image: '/src/assets/images/sizzle_hearth_upscaled_1797067744547.jpg',
  },
  {
    alt: 'Handmade pasta bench',
    chip: '02 · Pasta Bench',
    title: 'Morning Dough Table',
    desc: 'Golden pasture-raised egg yolks and stone-milled semolina are rolled into ribbons before every dinner service.',
    image: '/src/assets/images/sizzle_pasta_bench_1797068208112.jpg',
  },
  {
    alt: 'Copper skillet pass',
    chip: '03 · Skillet Pass',
    title: 'Copper Pan Finishing',
    desc: 'Pasta meets sauce in heavy copper skillets so every strand is glazed and steaming when it reaches your table.',
    image: '/src/assets/images/sizzle_skillet_pass_1797068208279.jpg',
  },
  {
    alt: 'Fresh herb and tomato harvest',
    chip: '04 · Harvest',
    title: 'Living Herbs & Produce',
    desc: 'Sweet basil, rosemary, and vine-ripened heirloom tomatoes harvested at peak ripeness for bright, crisp flavor.',
    image: '/src/assets/images/sizzle_harvest_bench_1797068209655.jpg',
  },
  {
    alt: 'Open flame iron grill',
    chip: '05 · Iron Grill',
    title: 'Live-Fire Searing',
    desc: 'Hand-cranked iron grates sear ribeye and lamb chops inches above live embers for a caramelized crust.',
    image: '/src/assets/images/sizzle_iron_grill_1797068211673.jpg',
  },
  {
    alt: 'Sourdough proofing boxes',
    chip: '06 · Proofing',
    title: '48-Hour Sourdough',
    desc: 'Slow-fermented dough rests in cedar proofing boxes for an airy, blistered flatbread crust.',
    image: '/src/assets/images/sizzle_sourdough_proofing_1797068211527.jpg',
  },
  {
    alt: 'Oak wine cellar',
    chip: '07 · Cellar',
    title: 'Willamette & Old World',
    desc: 'Over 140 bottles selected to pair effortlessly with smoky wood-fired mains and bright tomato sauces.',
    image: '/src/assets/images/sizzle_wine_cellar_1797068211547.jpg',
  },
  {
    alt: 'Chef counter dining',
    chip: '08 · Counter',
    title: 'Chef’s Oak Counter',
    desc: 'Eight front-row seats directly facing the open brick oven for a lively, aromatic dinner experience.',
    image: '/src/assets/images/sizzle_oak_counter_1797067967064.jpg',
  },
];

export const SIZZLE_TOPPINGS: SizzleTopping[] = [
  {
    id: 'charred-tomatoes',
    name: 'Charred Tomatoes',
    note: 'Sweet vine-ripened · GF, V',
    price: 2.5,
    image: '/src/assets/images/sizzle_harvest_bench_1797068209655.jpg',
  },
  {
    id: 'wild-chanterelles',
    name: 'Wild Chanterelles',
    note: 'Thyme & garlic roasted · GF, V',
    price: 4.0,
    image: '/src/assets/images/sizzle_hearth_upscaled_1797067744547.jpg',
  },
  {
    id: 'fresh-burrata',
    name: 'Fresh Burrata',
    note: 'Creamy stracciatella · GF, V',
    price: 4.5,
    image: '/src/assets/images/sizzle_pomodoro_upscaled_1797067742512.jpg',
  },
  {
    id: 'sweet-basil-pesto',
    name: 'Sweet Basil Pesto',
    note: 'Pine nut & olive oil · GF, V',
    price: 2.0,
    image: '/src/assets/images/sizzle_pasta_bench_1797068208112.jpg',
  },
  {
    id: 'rosemary-chicken',
    name: 'Rosemary Chicken',
    note: 'Oak-grilled free-range · GF',
    price: 6.0,
    image: '/src/assets/images/sizzle_iron_grill_1797068211673.jpg',
  },
  {
    id: 'calabrian-chili-oil',
    name: 'Calabrian Chili Oil',
    note: 'Slow-infused ember heat · GF, V',
    price: 1.5,
    image: '/src/assets/images/sizzle_skillet_pass_1797068208279.jpg',
  },
];

export const SIZZLE_MENU_ITEMS: SizzleMenuItem[] = [
  {
    id: 'ricotta-brown-butter-gnocchi',
    title: 'Ricotta Brown-Butter Gnocchi',
    category: 'pasta',
    diet: ['V'],
    price: 23.0,
    desc: "Hand-rolled potato & sheep's milk ricotta gnocchi with crispy sage and 24-month Parmigiano.",
    image: '/src/assets/images/sizzle_skillet_pass_1797068208279.jpg',
  },
  {
    id: 'wood-roasted-branzino',
    title: 'Wood-Roasted Branzino',
    category: 'grill',
    diet: ['GF'],
    price: 34.0,
    desc: 'Whole Mediterranean sea bass roasted over white oak with charred fennel, Meyer lemon, and thyme.',
    image: '/src/assets/images/sizzle_iron_grill_1797068211673.jpg',
  },
  {
    id: 'saffron-truffle-arancini',
    title: 'Saffron Truffle Arancini',
    category: 'starters',
    diet: ['V'],
    price: 15.0,
    desc: 'Crisp Carnaroli risotto spheres filled with smoked mozzarella over black truffle aioli.',
    image: '/src/assets/images/sizzle_harvest_bench_1797068209655.jpg',
  },
  {
    id: 'braised-short-rib-polenta',
    title: 'Braised Short Rib Polenta',
    category: 'grill',
    diet: ['GF'],
    price: 36.0,
    desc: '8-hour red wine braised beef short rib over creamy heirloom polenta with herb gremolata.',
    image: '/src/assets/images/sizzle_oak_counter_1797067967064.jpg',
  },
  {
    id: 'spaghetti-al-pomodoro',
    title: 'Spaghetti al Pomodoro',
    category: 'pasta',
    diet: ['V', 'Spicy'],
    price: 22.0,
    desc: 'Bronze-die spaghetti swirled in charred San Marzano sauce with sweet basil and Calabrian chili.',
    image: '/src/assets/images/sizzle_pomodoro_upscaled_1797067742512.jpg',
  },
  {
    id: 'oak-ember-ribeye',
    title: 'Oak-Ember Ribeye',
    category: 'grill',
    diet: ['GF'],
    price: 48.0,
    desc: '14oz dry-aged Oregon ribeye seared over live white oak with roasted marrow butter and sea salt.',
    image: '/src/assets/images/sizzle_ribeye_upscaled_1797067743074.jpg',
  },
  {
    id: 'chanterelle-flatbread',
    title: 'Chanterelle Flatbread',
    category: 'starters',
    diet: ['V'],
    price: 19.0,
    desc: '48-hour sourdough crust topped with wild Oregon chanterelles, fontina, and charred thyme.',
    image: '/src/assets/images/sizzle_hearth_upscaled_1797067744547.jpg',
  },
  {
    id: 'poached-pear-galette',
    title: 'Poached Pear Galette',
    category: 'desserts',
    diet: ['V'],
    price: 13.0,
    desc: 'Warm wood-fired Hood River pear tart with thyme honey drizzle and vanilla bean gelato.',
    image: '/src/assets/images/sizzle_sourdough_proofing_1797068211527.jpg',
  },
  {
    id: 'roasted-fig-affogato',
    title: 'Roasted Fig Affogato',
    category: 'desserts',
    diet: ['V', 'GF'],
    price: 11.0,
    desc: 'Sweet cream gelato drowned in hot double espresso with caramelized mission figs.',
    image: '/src/assets/images/sizzle_wine_cellar_1797068211547.jpg',
  },
];

export const SIZZLE_SEATING_AREAS: SizzleSeatingArea[] = [
  {
    id: 'hearth-room',
    name: 'Hearth Dining Room',
    capacity: '2–8 Guests',
    desc: 'Warm timber booths bathed in ambient pendant glow beside the main brick hearth.',
    image: '/src/assets/images/sizzle_hearth_upscaled_1797067744547.jpg',
  },
  {
    id: 'oak-counter',
    name: "Chef's Oak Counter",
    capacity: '1–4 Guests',
    desc: 'Front-row live-fire seating watching handmade pasta meet heavy copper skillets.',
    image: '/src/assets/images/sizzle_oak_counter_1797067967064.jpg',
  },
  {
    id: 'garden-patio',
    name: 'Heated Garden Patio',
    capacity: '2–12 Guests',
    desc: 'Covered cedar pergola strung with bistro lights, infrared heaters, and herb planters.',
    image: '/src/assets/images/sizzle_patio_upscaled_1797067747315.jpg',
  },
];
