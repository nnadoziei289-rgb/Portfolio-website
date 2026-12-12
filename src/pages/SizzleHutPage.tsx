import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flame,
  MapPin,
  Menu,
  Minus,
  Pause,
  Play,
  Plus,
  Search,
  ShoppingBag,
  Star,
  Trash2,
  Users,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { MediaImage } from '../components/MediaImage';
import { PageRoute, SIZZLE_CYCLE_MS } from '../data/portfolio';
import { preloadImageUrls } from '../utils/preloadImages';
import {
  SIZZLE_CHEFS,
  SIZZLE_GALLERY_DISHES,
  SIZZLE_KITCHEN_TOUR,
  SIZZLE_MENU_ITEMS,
  SIZZLE_PLATE_BASES,
  SIZZLE_SEATING_AREAS,
  SIZZLE_STATIC,
  SIZZLE_TOPPINGS,
  SizzleMenuCategory,
} from '../data/sizzleData';

interface TrayItem {
  id: string;
  name: string;
  price: number;
  qty: number;
  image: string;
  note?: string;
}

interface SizzleHutPageProps {
  route: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onToast: (message: string) => void;
  onOverlayChange: (open: boolean) => void;
}

const TRAY_KEY = 'sizzle_hut_tray_v2';
const TIME_SLOTS = ['5:00 PM', '5:45 PM', '6:30 PM', '7:15 PM', '8:00 PM', '8:45 PM'];
const PLATE_LAYER_OFFSETS = [
  '-translate-x-10 -translate-y-7 -rotate-6',
  'translate-x-9 -translate-y-6 rotate-12',
  '-translate-x-7 translate-y-7 rotate-6',
  'translate-x-8 translate-y-6 -rotate-12',
  'translate-x-0 -translate-y-11 rotate-3',
  'translate-x-0 translate-y-0 -rotate-3',
];

function loadInitialTray(): TrayItem[] {
  const fallback: TrayItem[] = [
    {
      id: SIZZLE_GALLERY_DISHES[4].id,
      name: SIZZLE_GALLERY_DISHES[4].title,
      price: SIZZLE_GALLERY_DISHES[4].price,
      qty: 1,
      image: SIZZLE_GALLERY_DISHES[4].image,
    },
    {
      id: SIZZLE_GALLERY_DISHES[3].id,
      name: SIZZLE_GALLERY_DISHES[3].title,
      price: SIZZLE_GALLERY_DISHES[3].price,
      qty: 1,
      image: SIZZLE_GALLERY_DISHES[3].image,
    },
  ];
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(TRAY_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Ignore storage error
  }
  return fallback;
}

export function SizzleHutPage({
  route,
  onNavigate,
  onToast,
  onOverlayChange,
}: SizzleHutPageProps) {
  const activeView: 'home' | 'menu' | 'order' | 'reservations' =
    route === '/sizzle-hut/menu'
      ? 'menu'
      : route === '/sizzle-hut/order'
        ? 'order'
        : route === '/sizzle-hut/reservations'
          ? 'reservations'
          : 'home';

  const [tray, setTray] = useState<TrayItem[]>(loadInitialTray);
  const [trayOpen, setTrayOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Home: Parallel 9-Dish Gallery & 6-Chef Carousel (1500ms per sizzle_hut_design_system.md)
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [chefIdx, setChefIdx] = useState(0);
  const [galleryPlaying, setGalleryPlaying] = useState(true);
  const [galleryHovered, setGalleryHovered] = useState(false);

  // Home: Live Kitchen Tour (8 stations, 1500ms left-to-right rotation)
  const [tourIdx, setTourIdx] = useState(0);
  const [tourPlaying, setTourPlaying] = useState(true);
  const [tourHovered, setTourHovered] = useState(false);

  // Home: Interactive Hearth Plate Builder
  const [selectedBaseId, setSelectedBaseId] = useState<string>(SIZZLE_PLATE_BASES[0].id);
  const [selectedToppingIds, setSelectedToppingIds] = useState<string[]>([
    SIZZLE_TOPPINGS[0].id,
    SIZZLE_TOPPINGS[2].id,
  ]);

  // Home: Catering inquiry
  const [cateringName, setCateringName] = useState('');
  const [cateringEmail, setCateringEmail] = useState('');
  const [cateringGuests, setCateringGuests] = useState('25–50 Guests');
  const [cateringNote, setCateringNote] = useState('');
  const [cateringSent, setCateringSent] = useState(false);

  // Interactive Menu subpage filters
  const [menuCategory, setMenuCategory] = useState<SizzleMenuCategory>('all');
  const [menuDiet, setMenuDiet] = useState<string | null>(null);
  const [menuSearch, setMenuSearch] = useState('');

  // Online Ordering subpage state
  const [fulfillment, setFulfillment] = useState<'pickup' | 'delivery'>('pickup');
  const [orderName, setOrderName] = useState('');
  const [orderPhone, setOrderPhone] = useState('');
  const [orderAddress, setOrderAddress] = useState('');
  const [orderTime, setOrderTime] = useState('ASAP (15–20 min)');
  const [orderFiredCode, setOrderFiredCode] = useState<string | null>(null);

  // Table Reservations subpage state
  const [seatId, setSeatId] = useState(SIZZLE_SEATING_AREAS[0].id);
  const [resDate, setResDate] = useState('2026-12-18');
  const [resTime, setResTime] = useState('7:15 PM');
  const [resGuests, setResGuests] = useState('4 Guests');
  const [resName, setResName] = useState('');
  const [resEmail, setResEmail] = useState('');
  const [resNotes, setResNotes] = useState('');
  const [resConfirmed, setResConfirmed] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(TRAY_KEY, JSON.stringify(tray));
    } catch {
      // Ignore storage error
    }
  }, [tray]);

  // Preload & decode Sizzle Hut hero, carousel dishes, chefs, kitchen tour, toppings, menu, and seating photos
  useEffect(() => {
    return preloadImageUrls(
      [
        SIZZLE_STATIC.hero,
        SIZZLE_GALLERY_DISHES[0].image,
        SIZZLE_CHEFS[0].image,
        SIZZLE_KITCHEN_TOUR[0].image,
        SIZZLE_STATIC.plateBase,
        SIZZLE_STATIC.diningRoom,
        ...SIZZLE_GALLERY_DISHES.map((d) => d.image),
        ...SIZZLE_CHEFS.map((c) => c.image),
        ...SIZZLE_KITCHEN_TOUR.map((k) => k.image),
        ...SIZZLE_TOPPINGS.map((t) => t.image),
        ...SIZZLE_MENU_ITEMS.map((m) => m.image),
        ...SIZZLE_SEATING_AREAS.map((a) => a.image),
      ],
      12
    );
  }, []);

  const hasOverlay = trayOpen || mobileMenuOpen;
  useEffect(() => {
    onOverlayChange(hasOverlay);
    return () => onOverlayChange(false);
  }, [hasOverlay, onOverlayChange]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (trayOpen) {
        event.stopPropagation();
        setTrayOpen(false);
      } else if (mobileMenuOpen) {
        event.stopPropagation();
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [trayOpen, mobileMenuOpen]);

  // 1.5s parallel dish gallery & chef carousel timer (strictly cleaned up)
  useEffect(() => {
    if (activeView !== 'home' || !galleryPlaying || galleryHovered) return;
    const id = window.setInterval(() => {
      setGalleryIdx((i) => (i + 1) % SIZZLE_GALLERY_DISHES.length);
      setChefIdx((i) => (i + 1) % SIZZLE_CHEFS.length);
    }, SIZZLE_CYCLE_MS);
    return () => window.clearInterval(id);
  }, [activeView, galleryPlaying, galleryHovered]);

  // 1.5s live open kitchen tour rotation (strictly cleaned up)
  useEffect(() => {
    if (activeView !== 'home' || !tourPlaying || tourHovered) return;
    const id = window.setInterval(() => {
      setTourIdx((i) => (i + 1) % SIZZLE_KITCHEN_TOUR.length);
    }, SIZZLE_CYCLE_MS);
    return () => window.clearInterval(id);
  }, [activeView, tourPlaying, tourHovered]);

  const selectedBase =
    SIZZLE_PLATE_BASES.find((b) => b.id === selectedBaseId) ?? SIZZLE_PLATE_BASES[0];
  const selectedToppings = SIZZLE_TOPPINGS.filter((t) => selectedToppingIds.includes(t.id));
  const customPlatePrice =
    selectedBase.price + selectedToppings.reduce((sum, t) => sum + t.price, 0);

  const toggleTopping = (id: string) => {
    setSelectedToppingIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addToTray = (item: Omit<TrayItem, 'qty'>) => {
    setTray((prev) => {
      const match = prev.find((t) => t.id === item.id);
      if (match) {
        return prev.map((t) => (t.id === item.id ? { ...t, qty: t.qty + 1 } : t));
      }
      return [...prev, { ...item, qty: 1 }];
    });
    setOrderFiredCode(null);
    onToast(`Added ${item.name} to your order tray.`);
  };

  const updateTrayQty = (id: string, delta: number) => {
    setTray((prev) =>
      prev
        .map((t) => (t.id === id ? { ...t, qty: t.qty + delta } : t))
        .filter((t) => t.qty > 0)
    );
  };

  const removeFromTray = (id: string, name: string) => {
    setTray((prev) => prev.filter((t) => t.id !== id));
    onToast(`Removed ${name} from your order tray.`);
  };

  const trayCount = tray.reduce((sum, i) => sum + i.qty, 0);
  const traySubtotal = tray.reduce((sum, i) => sum + i.price * i.qty, 0);
  const deliveryFee = fulfillment === 'delivery' && traySubtotal > 0 ? 4.5 : 0;
  const tax = traySubtotal * 0.08;
  const trayTotal = traySubtotal + deliveryFee + tax;

  const filteredMenu = useMemo(() => {
    const q = menuSearch.trim().toLowerCase();
    return SIZZLE_MENU_ITEMS.filter((item) => {
      const catOk = menuCategory === 'all' || item.category === menuCategory;
      const dietOk = !menuDiet || item.diet.includes(menuDiet);
      const qOk =
        !q || item.title.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q);
      return catOk && dietOk && qOk;
    });
  }, [menuCategory, menuDiet, menuSearch]);

  const activeSeat = SIZZLE_SEATING_AREAS.find((s) => s.id === seatId) ?? SIZZLE_SEATING_AREAS[0];
  const activeDish = SIZZLE_GALLERY_DISHES[galleryIdx];
  const activeChef = SIZZLE_CHEFS[chefIdx];
  const activeStation = SIZZLE_KITCHEN_TOUR[tourIdx];

  const handleFireOrder = (event: FormEvent) => {
    event.preventDefault();
    if (tray.length === 0) {
      onToast('Your tray is empty — add dishes from the menu first.');
      return;
    }
    const code = `SH-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderFiredCode(code);
    setTray([]);
    onToast(`Order #${code} fired to our white-oak brick oven.`);
  };

  const handleReserveSubmit = (event: FormEvent) => {
    event.preventDefault();
    setResConfirmed(true);
    onToast(`Table reserved at ${activeSeat.name} for ${resGuests} at ${resTime}.`);
  };

  const handleCateringSubmit = (event: FormEvent) => {
    event.preventDefault();
    setCateringSent(true);
    onToast(`Catering inquiry received for ${cateringGuests}.`);
  };

  return (
    <div data-theme="sizzle" className="min-h-screen w-full bg-[#FFF8F5] text-[#231A14] pb-28">
      {/* Sticky Warm Parchment Glass Header with real uploaded Sizzle Hut brand crest */}
      <header className="sticky top-0 z-40 bg-[#FFF8F5]/90 backdrop-blur-md border-b border-[#DBC1BB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('/sizzle-hut')}
            className="flex items-center gap-2.5 text-left shrink-0"
          >
            <img
              src={SIZZLE_STATIC.logo}
              alt="Sizzle Hut brand logo"
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-full object-cover border border-[#DBC1BB]"
            />
            <span className="t-headline text-2xl font-bold text-[#5C1809] tracking-tight">
              Sizzle Hut
            </span>
          </button>

          <nav aria-label="Sizzle Hut navigation" className="hidden md:flex items-center gap-1.5">
            {[
              { label: 'Home', route: '/sizzle-hut' as PageRoute, id: 'home' },
              { label: 'Menu', route: '/sizzle-hut/menu' as PageRoute, id: 'menu' },
              { label: 'Order Online', route: '/sizzle-hut/order' as PageRoute, id: 'order' },
              {
                label: 'Reservations',
                route: '/sizzle-hut/reservations' as PageRoute,
                id: 'reservations',
              },
            ].map((item) => {
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.route)}
                  aria-current={active ? 'page' : undefined}
                  className={`px-4 py-2 min-h-[40px] rounded-[10px] text-sm font-bold transition-colors ${
                    active
                      ? 'bg-[#5C1809] text-[#FFF8F5] shadow-sm'
                      : 'text-[#3B2A26] hover:text-[#5C1809] hover:bg-[#FDEAE0]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setTrayOpen(true)}
              aria-label={`Open order tray with ${trayCount} items`}
              className="inline-flex items-center gap-2 px-4 min-h-[42px] rounded-full bg-[#FDEAE0] hover:bg-[#FECDB7] border border-[#C69A91] text-[#5C1809] text-sm font-bold transition-colors"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Tray</span>
              <span className="t-mono text-xs px-1.5 py-0.5 rounded-full bg-[#5C1809] text-[#FFF8F5]">
                {trayCount}
              </span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/sizzle-hut/reservations')}
              className="hidden sm:inline-flex items-center gap-1.5 px-5 min-h-[42px] rounded-[10px] bg-[#5C1809] hover:bg-[#7A2E1D] text-[#FFF8F5] text-sm font-bold transition-colors shadow-sm"
            >
              <span>Reserve a Table</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle restaurant menu"
              className="md:hidden w-10 h-10 rounded-[10px] bg-[#FDEAE0] border border-[#C69A91] flex items-center justify-center text-[#5C1809]"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#DBC1BB] bg-[#FFF8F5] px-4 py-3 flex flex-col gap-1.5 panel-fade-up">
            {[
              { label: 'Home', route: '/sizzle-hut' as PageRoute, id: 'home' },
              { label: 'Menu', route: '/sizzle-hut/menu' as PageRoute, id: 'menu' },
              { label: 'Order Online', route: '/sizzle-hut/order' as PageRoute, id: 'order' },
              {
                label: 'Reservations',
                route: '/sizzle-hut/reservations' as PageRoute,
                id: 'reservations',
              },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigate(item.route);
                }}
                className={`w-full text-left px-4 py-2.5 min-h-[42px] rounded-[10px] text-sm font-bold ${
                  activeView === item.id
                    ? 'bg-[#5C1809] text-[#FFF8F5]'
                    : 'text-[#231A14] hover:bg-[#FDEAE0]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* ===================================================================
          SUBPAGE 1 — EDITORIAL HEARTH HOME
         =================================================================== */}
      {activeView === 'home' && (
        <main>
          {/* Roasted Timber Hero */}
          <section className="relative bg-[#2A1B12] text-[#FFF8F5] overflow-hidden border-b border-[#55423E]">
            <div className="absolute inset-0">
              <div className="w-full h-full opacity-75">
                <MediaImage
                  src={SIZZLE_STATIC.hero}
                  alt="Roasted oak wood-fired kitchen counter with heirloom tomatoes, fresh pasta, and evening garden walkway"
                  priority
                  fallbackTone="sizzle"
                  fallbackLabel="Sizzle Hut — Wood-Fired Neighborhood Kitchen"
                  className="w-full h-full object-cover"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#1C110B]/92 via-[#2A1B12]/60 to-[#1C110B]/22"
              />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 flex flex-col gap-5">
                <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-[#1C110B]/75 backdrop-blur-md border border-[#E69968]/40 text-[#E69968] text-xs font-bold uppercase tracking-[0.14em]">
                  <Flame className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Oregon White-Oak Brick Oven · Open Daily</span>
                </div>
                <h1 className="t-display text-4xl sm:text-6xl font-bold leading-[1.06] tracking-[-0.015em] text-[#FFF8F5]">
                  Grown for Flavour, Fired Over White Oak
                </h1>
                <p className="text-base sm:text-lg text-[#F2DFD5]/90 max-w-2xl leading-relaxed">
                  48-hour fermented sourdough, pasture-raised egg pasta rolled every morning, and
                  heirloom harvests finished over glowing oak embers in the heart of our
                  neighborhood.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => onNavigate('/sizzle-hut/menu')}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-[10px] bg-[#D7755F] hover:bg-[#c6634d] text-[#1C110B] text-sm font-bold transition-colors"
                  >
                    <span>Explore Full Menu</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      document
                        .getElementById('plate-builder')
                        ?.scrollIntoView({ behavior: 'smooth' })
                    }
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] bg-[#FFF8F5]/12 hover:bg-[#FFF8F5]/20 border border-[#FFF8F5]/30 backdrop-blur-md text-[#FFF8F5] text-sm font-bold transition-colors"
                  >
                    <UtensilsCrossed className="w-4 h-4" aria-hidden="true" />
                    <span>Build Your Plate</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/sizzle-hut/reservations')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] bg-[#FFF8F5] text-[#5C1809] text-sm font-bold hover:bg-[#FFF1EA] transition-colors"
                  >
                    <span>Reserve a Table</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-4 hidden lg:flex justify-end">
                <div className="p-4 rounded-full bg-[#FFF8F5]/92 border-2 border-[#E69968]/60 shadow-2xl">
                  <img
                    src={SIZZLE_STATIC.logo}
                    alt="Sizzle Hut Restaurant Crest"
                    referrerPolicy="no-referrer"
                    className="w-44 h-44 rounded-full object-cover"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Parallel Auto-Scrolling 9-Dish Gallery & 6-Chef Carousel (1500ms) */}
          <section
            onMouseEnter={() => setGalleryHovered(true)}
            onMouseLeave={() => setGalleryHovered(false)}
            className="max-w-7xl mx-auto px-4 sm:px-6 py-16 border-b border-[#DBC1BB] flex flex-col gap-8"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="t-mono text-xs uppercase tracking-[0.14em] text-[#7A2E1D]">
                  Now Serving · Chef&apos;s Selection
                </span>
                <h2 className="t-headline text-3xl sm:text-4xl font-bold text-[#231A14] mt-1">
                  Crafted in Motion, Served Piping Hot
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setGalleryIdx(
                      (i) => (i - 1 + SIZZLE_GALLERY_DISHES.length) % SIZZLE_GALLERY_DISHES.length
                    );
                    setChefIdx((i) => (i - 1 + SIZZLE_CHEFS.length) % SIZZLE_CHEFS.length);
                  }}
                  aria-label="Previous dish and chef"
                  className="w-11 h-11 rounded-full bg-white border border-[#C69A91] hover:border-[#5C1809] flex items-center justify-center text-[#5C1809] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setGalleryPlaying((p) => !p)}
                  className="inline-flex items-center gap-1.5 px-4 min-h-[42px] rounded-full bg-white border border-[#C69A91] hover:border-[#5C1809] text-xs font-bold text-[#5C1809] transition-colors"
                >
                  {galleryPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{galleryPlaying ? 'Pause' : 'Play'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setGalleryIdx((i) => (i + 1) % SIZZLE_GALLERY_DISHES.length);
                    setChefIdx((i) => (i + 1) % SIZZLE_CHEFS.length);
                  }}
                  aria-label="Next dish and chef"
                  className="w-11 h-11 rounded-full bg-white border border-[#C69A91] hover:border-[#5C1809] flex items-center justify-center text-[#5C1809] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* 9-Dish sliding track */}
              <div className="lg:col-span-7 rounded-2xl bg-white border border-[#DBC1BB] overflow-hidden shadow-[0_8px_24px_-6px_rgba(35,26,20,0.08)] flex flex-col">
                <div className="relative aspect-[16/10] overflow-hidden bg-[#2A1B12]">
                  {SIZZLE_GALLERY_DISHES.map((dish, idx) => {
                    const isActive = idx === galleryIdx;
                    return (
                      <div
                        key={dish.id}
                        aria-hidden={!isActive}
                        className={`absolute inset-0 will-change-[opacity,transform] transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isActive
                            ? 'opacity-100 scale-100 z-10'
                            : 'opacity-0 scale-[1.03] z-0 pointer-events-none'
                        }`}
                      >
                        <MediaImage
                          src={dish.image}
                          alt={dish.alt}
                          priority={idx === 0 || isActive}
                          fallbackTone="sizzle"
                          fallbackLabel={dish.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    );
                  })}
                  <span className="t-mono text-xs px-3 py-1 rounded-full bg-[#1C110B]/80 text-[#FFF8F5] backdrop-blur-md absolute top-3 left-3 z-20">
                    0{galleryIdx + 1} / 0{SIZZLE_GALLERY_DISHES.length}
                  </span>
                </div>
                <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="t-headline text-2xl font-bold text-[#231A14]">
                        {activeDish.title}
                      </h3>
                      <span className="t-mono text-base font-bold text-[#5C1809]">
                        ${activeDish.price.toFixed(2)}
                      </span>
                    </div>
                    <p className="text-sm text-[#55423E] mt-1">{activeDish.desc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      addToTray({
                        id: activeDish.id,
                        name: activeDish.title,
                        price: activeDish.price,
                        image: activeDish.image,
                      })
                    }
                    className="self-start sm:self-center shrink-0 px-5 py-2.5 min-h-[42px] rounded-[10px] bg-[#5C1809] hover:bg-[#7A2E1D] text-[#FFF8F5] text-xs font-bold transition-colors"
                  >
                    Add to Order
                  </button>
                </div>
              </div>

              {/* Culinary Team track */}
              <div className="lg:col-span-5 rounded-2xl bg-[#FFF1EA] border border-[#DBC1BB] overflow-hidden flex flex-col justify-between">
                <div className="relative aspect-[4/3] lg:aspect-[16/11] overflow-hidden bg-[#2A1B12]">
                  {SIZZLE_CHEFS.map((chef, idx) => {
                    const isActive = idx === chefIdx;
                    return (
                      <div
                        key={chef.name}
                        aria-hidden={!isActive}
                        className={`absolute inset-0 will-change-[opacity,transform] transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isActive
                            ? 'opacity-100 scale-100 z-10'
                            : 'opacity-0 scale-[1.03] z-0 pointer-events-none'
                        }`}
                      >
                        <MediaImage
                          src={chef.image}
                          alt={chef.name}
                          priority={idx === 0 || isActive}
                          fallbackTone="sizzle"
                          fallbackLabel={chef.name}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    );
                  })}
                  <span className="t-mono text-[11px] px-3 py-1 rounded-full bg-[#1C110B]/85 text-[#F6DFB9] backdrop-blur-md absolute top-3 left-3 z-20">
                    Culinary Team · 0{chefIdx + 1} / 0{SIZZLE_CHEFS.length}
                  </span>
                </div>
                <div className="p-5 sm:p-6 flex flex-col gap-3">
                  <div>
                    <h3 className="t-headline text-2xl font-bold text-[#231A14]">
                      {activeChef.name}
                    </h3>
                    <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#7A2E1D]">
                      {activeChef.role}
                    </p>
                    <p className="text-sm text-[#55423E] mt-1.5 leading-relaxed">{activeChef.bio}</p>
                  </div>
                  <div className="flex items-center gap-1.5 pt-1">
                    {SIZZLE_CHEFS.map((chef, i) => (
                      <button
                        key={chef.name}
                        type="button"
                        aria-label={`Show ${chef.name}`}
                        onClick={() => setChefIdx(i)}
                        className={`h-2 rounded-full transition-all ${
                          chefIdx === i ? 'w-7 bg-[#5C1809]' : 'w-2 bg-[#DBC1BB] hover:bg-[#88726D]'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Live Tour of Our Open Kitchen (8 Stations, 1500ms) */}
          <section
            id="kitchen-tour"
            onMouseEnter={() => setTourHovered(true)}
            onMouseLeave={() => setTourHovered(false)}
            className="bg-[#2A1B12] text-[#FFF8F5] py-16 border-b border-[#55423E] scroll-mt-20"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="t-mono text-xs uppercase tracking-[0.16em] text-[#E69968]">
                    Inside Our Kitchen
                  </span>
                  <h2 className="t-headline text-3xl sm:text-4xl font-bold text-[#FFF8F5] mt-1">
                    Our Open-Flame Stations
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setTourPlaying((p) => !p)}
                  className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-full bg-white/15 hover:bg-white/25 border border-white/35 text-xs font-bold text-white transition-colors"
                >
                  {tourPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{tourPlaying ? 'Pause Preview' : 'Play Preview'}</span>
                </button>
              </div>

              <div className="relative rounded-2xl overflow-hidden border border-[#55423E] aspect-[16/9] max-h-[500px] bg-[#1C110B]">
                {SIZZLE_KITCHEN_TOUR.map((station, idx) => {
                  const isActive = idx === tourIdx;
                  return (
                    <div
                      key={station.chip}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 will-change-[opacity,transform] transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive
                          ? 'opacity-100 scale-100 z-[5]'
                          : 'opacity-0 scale-[1.03] z-0 pointer-events-none'
                      }`}
                    >
                      <MediaImage
                        src={station.image}
                        alt={station.alt}
                        priority={idx === 0 || isActive}
                        fallbackTone="sizzle"
                        fallbackLabel={station.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  );
                })}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-[#1C110B]/92 via-[#1C110B]/25 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 z-20 p-6 sm:p-8 flex flex-col gap-1">
                  <span className="t-mono text-xs text-[#E69968] uppercase tracking-[0.14em]">
                    {activeStation.chip}
                  </span>
                  <h3 className="t-headline text-2xl sm:text-3xl font-bold text-white">
                    {activeStation.title}
                  </h3>
                  <p className="text-sm text-[#F2DFD5]/90 max-w-2xl">{activeStation.desc}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {SIZZLE_KITCHEN_TOUR.map((station, i) => (
                  <button
                    key={station.chip}
                    type="button"
                    onClick={() => setTourIdx(i)}
                    className={`px-4 py-2 min-h-[38px] rounded-full text-xs font-bold border transition-colors ${
                      tourIdx === i
                        ? 'bg-[#D7755F] text-[#1C110B] border-[#D7755F]'
                        : 'bg-white/12 text-white border-white/20 hover:bg-white/22'
                    }`}
                  >
                    {station.chip}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Interactive Hearth Plate Builder */}
          <section id="plate-builder" className="max-w-7xl mx-auto px-4 sm:px-6 py-16 border-b border-[#DBC1BB] scroll-mt-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 flex flex-col items-center gap-4">
                <div className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-full overflow-hidden border-4 border-[#DBC1BB] shadow-[0_18px_40px_rgba(35,26,20,0.16)] bg-white flex items-center justify-center">
                  <MediaImage
                    src={SIZZLE_STATIC.plateBase}
                    alt="Artisan ceramic dinner plate"
                    fallbackTone="atelier"
                    fallbackLabel={selectedBase.name}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  {selectedToppings.map((topping, idx) => (
                    <div
                      key={topping.id}
                      className={`ingredient-drop absolute w-24 h-24 rounded-full overflow-hidden border-2 border-[#FFF8F5] shadow-lg ${
                        PLATE_LAYER_OFFSETS[idx % PLATE_LAYER_OFFSETS.length]
                      }`}
                    >
                      <MediaImage
                        src={topping.image}
                        alt={topping.name}
                        fallbackTone="sizzle"
                        fallbackLabel={topping.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
                <div className="text-center">
                  <div className="t-headline text-2xl font-bold text-[#231A14]">
                    {selectedBase.name}
                  </div>
                  <p className="text-xs text-[#55423E]">
                    {selectedToppings.length > 0
                      ? selectedToppings.map((t) => t.name).join(' · ')
                      : 'Tap toppings to compose your plate'}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col gap-5">
                <div>
                  <span className="t-mono text-xs uppercase tracking-[0.14em] text-[#7A2E1D]">
                    Interactive Plate Builder
                  </span>
                  <h2 className="t-headline text-3xl sm:text-4xl font-bold text-[#231A14] mt-1">
                    Compose Your Own Hearth Plate
                  </h2>
                </div>

                <div className="inline-flex flex-wrap gap-2 bg-[#FDEAE0] p-1.5 rounded-full self-start border border-[#DBC1BB]">
                  {SIZZLE_PLATE_BASES.map((base) => (
                    <button
                      key={base.id}
                      type="button"
                      onClick={() => setSelectedBaseId(base.id)}
                      className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors ${
                        selectedBaseId === base.id
                          ? 'bg-[#5C1809] text-[#FFF8F5]'
                          : 'text-[#55423E] hover:text-[#231A14]'
                      }`}
                    >
                      {base.name} (${base.price})
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SIZZLE_TOPPINGS.map((topping) => {
                    const active = selectedToppingIds.includes(topping.id);
                    return (
                      <button
                        key={topping.id}
                        type="button"
                        onClick={() => toggleTopping(topping.id)}
                        className={`text-left p-3 rounded-xl border transition-all flex items-center gap-3 ${
                          active
                            ? 'bg-[#FDEAE0] border-[#5C1809] shadow-sm'
                            : 'bg-white border-[#DBC1BB] hover:border-[#7A2E1D]'
                        }`}
                      >
                        <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 bg-[#2A1B12]">
                          <MediaImage
                            src={topping.image}
                            alt={topping.name}
                            fallbackTone="sizzle"
                            fallbackLabel={topping.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-bold text-[#231A14] truncate">
                            {topping.name}
                          </div>
                          <div className="text-[11px] text-[#55423E]">{topping.note}</div>
                        </div>
                        <span className="t-mono text-xs font-bold text-[#5C1809] shrink-0">
                          +${topping.price.toFixed(2)}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#DBC1BB]">
                  <div>
                    <span className="text-xs text-[#55423E]">Custom plate total</span>
                    <div className="t-mono text-2xl font-bold text-[#5C1809]">
                      ${customPlatePrice.toFixed(2)}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      addToTray({
                        id: `custom-${selectedBase.id}-${selectedToppingIds.slice().sort().join('-')}`,
                        name: `Custom ${selectedBase.name}`,
                        price: customPlatePrice,
                        image: SIZZLE_STATIC.plateBase,
                        note: selectedToppings.map((t) => t.name).join(', '),
                      });
                      setTrayOpen(true);
                    }}
                    className="px-6 py-3 rounded-[10px] bg-[#5C1809] hover:bg-[#7A2E1D] text-[#FFF8F5] text-sm font-bold transition-colors"
                  >
                    Add Custom Plate to Tray
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Ways to Dine + Catering & Location */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 flex flex-col gap-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                {
                  title: 'Dine Beside the Hearth',
                  desc: 'Reserve booths in our timber dining room, front-row counter seats, or heated patio.',
                  cta: 'Reserve a Table →',
                  action: () => onNavigate('/sizzle-hut/reservations'),
                },
                {
                  title: 'Pickup & Local Delivery',
                  desc: 'Freshly blistered sourdough flatbreads and handmade pasta ready in 15–20 minutes.',
                  cta: 'Build Pickup Order →',
                  action: () => onNavigate('/sizzle-hut/order'),
                },
                {
                  title: 'Neighborhood Full Menu',
                  desc: 'Browse all 9 wood-fired dishes with vegetarian, gluten-free, and spicy filter chips.',
                  cta: 'Explore Full Menu →',
                  action: () => onNavigate('/sizzle-hut/menu'),
                },
              ].map((card) => (
                <button
                  key={card.title}
                  type="button"
                  onClick={card.action}
                  className="text-left rounded-2xl bg-white border border-[#DBC1BB] hover:border-[#5C1809] p-6 flex flex-col justify-between gap-4 transition-colors shadow-[0_8px_24px_-6px_rgba(35,26,20,0.06)]"
                >
                  <div>
                    <h3 className="t-headline text-2xl font-bold text-[#231A14]">{card.title}</h3>
                    <p className="text-sm text-[#55423E] mt-1.5 leading-relaxed">{card.desc}</p>
                  </div>
                  <span className="text-sm font-bold text-[#5C1809]">{card.cta}</span>
                </button>
              ))}
            </div>

            {/* Neighborhood reviews */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                {
                  quote:
                    'Watching them slide chanterelle flatbread straight from the white-oak coals while sipping pinot at the counter is our favorite Friday night.',
                  author: 'Hannah L. · Pearl District',
                },
                {
                  quote:
                    'The wood-fired truffle lasagna has crisp lacy edges and deep smoky flavor. Ready right on time for pickup too.',
                  author: 'David O. · Nob Hill',
                },
                {
                  quote:
                    'Warm service, genuine neighborhood pricing, and that roasted fig affogato closes the meal effortlessly.',
                  author: 'Claire M. · Goose Hollow',
                },
              ].map((rev) => (
                <blockquote
                  key={rev.author}
                  className="rounded-2xl bg-[#FFF1EA] border border-[#DBC1BB] p-5 flex flex-col justify-between gap-3"
                >
                  <div className="flex gap-0.5 text-[#D7755F]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="text-sm text-[#231A14] leading-relaxed">&ldquo;{rev.quote}&rdquo;</p>
                  <footer className="text-xs font-bold text-[#7A2E1D]">{rev.author}</footer>
                </blockquote>
              ))}
            </div>

            {/* Location & Catering inquiry */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-5 rounded-2xl overflow-hidden bg-white border border-[#DBC1BB] flex flex-col">
                <div className="aspect-[16/10] bg-[#2A1B12]">
                  <MediaImage
                    src={SIZZLE_STATIC.diningRoom}
                    alt="Sizzle Hut warm evening dining room with pendant lights"
                    fallbackTone="sizzle"
                    fallbackLabel="Sizzle Hut Dining Room"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex flex-col gap-3 text-sm">
                  <h3 className="t-headline text-2xl font-bold text-[#231A14]">
                    Location &amp; Kitchen Hours
                  </h3>
                  <p className="flex items-center gap-2 text-[#55423E]">
                    <MapPin className="w-4 h-4 text-[#5C1809] shrink-0" />
                    <span>742 NW Glisan St, Portland, OR 97209</span>
                  </p>
                  <p className="flex items-center gap-2 text-[#55423E]">
                    <Clock className="w-4 h-4 text-[#5C1809] shrink-0" />
                    <span className="t-mono text-xs">Daily · 11:30 AM – 10:30 PM</span>
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 rounded-2xl bg-[#FDEAE0] border border-[#DBC1BB] p-6 sm:p-8 flex flex-col justify-center">
                {cateringSent ? (
                  <div className="text-center flex flex-col items-center gap-3 py-6 panel-fade-up">
                    <CheckCircle2 className="w-10 h-10 text-[#2E6F40]" />
                    <h3 className="t-headline text-3xl font-bold text-[#231A14]">
                      Catering Inquiry Sent
                    </h3>
                    <p className="text-sm text-[#55423E]">
                      Chef Marco&apos;s team will reply with a seasonal wood-fired menu for{' '}
                      {cateringGuests}.
                    </p>
                    <button
                      type="button"
                      onClick={() => setCateringSent(false)}
                      className="px-5 py-2 rounded-[10px] bg-[#5C1809] text-[#FFF8F5] text-xs font-bold"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleCateringSubmit} className="flex flex-col gap-4">
                    <h3 className="t-headline text-2xl sm:text-3xl font-bold text-[#231A14]">
                      Quick Catering &amp; Event Inquiry
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input
                        required
                        type="text"
                        value={cateringName}
                        onChange={(e) => setCateringName(e.target.value)}
                        placeholder="Your name"
                        className="px-3.5 py-2.5 rounded-[10px] bg-white border border-[#DBC1BB] text-sm"
                      />
                      <input
                        required
                        type="email"
                        value={cateringEmail}
                        onChange={(e) => setCateringEmail(e.target.value)}
                        placeholder="Email address"
                        className="px-3.5 py-2.5 rounded-[10px] bg-white border border-[#DBC1BB] text-sm"
                      />
                      <select
                        value={cateringGuests}
                        onChange={(e) => setCateringGuests(e.target.value)}
                        className="px-3.5 py-2.5 rounded-[10px] bg-white border border-[#DBC1BB] text-sm"
                      >
                        <option>15–25 Guests</option>
                        <option>25–50 Guests</option>
                        <option>50–100 Guests</option>
                        <option>100+ Private Buyout</option>
                      </select>
                    </div>
                    <textarea
                      rows={2}
                      value={cateringNote}
                      onChange={(e) => setCateringNote(e.target.value)}
                      placeholder="Event date, dietary requests, or favorite hearth plates..."
                      className="px-3.5 py-2.5 rounded-[10px] bg-white border border-[#DBC1BB] text-sm"
                    />
                    <button
                      type="submit"
                      className="self-start px-6 py-3 rounded-[10px] bg-[#5C1809] hover:bg-[#7A2E1D] text-[#FFF8F5] text-sm font-bold transition-colors"
                    >
                      Send Catering Inquiry
                    </button>
                  </form>
                )}
              </div>
            </div>
          </section>
        </main>
      )}

      {/* ===================================================================
          SUBPAGE 2 — INTERACTIVE MENU
         =================================================================== */}
      {activeView === 'menu' && (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="t-mono text-xs uppercase tracking-[0.14em] text-[#7A2E1D]">
                Seasonal Menu · {filteredMenu.length} Dishes
              </span>
              <h1 className="t-display text-4xl sm:text-5xl font-bold text-[#231A14] mt-1">
                Wood-Fired Dishes, Crafted to Order
              </h1>
            </div>
            <div className="relative w-full md:w-64">
              <Search className="w-4 h-4 text-[#88726D] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={menuSearch}
                onChange={(e) => setMenuSearch(e.target.value)}
                placeholder="Search gnocchi, ribeye..."
                className="w-full pl-10 pr-4 py-2.5 rounded-[10px] bg-white border border-[#DBC1BB] text-sm"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {(['all', 'starters', 'pasta', 'grill', 'desserts'] as SizzleMenuCategory[]).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setMenuCategory(cat)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold capitalize transition-colors ${
                      menuCategory === cat
                        ? 'bg-[#5C1809] text-[#FFF8F5]'
                        : 'bg-white border border-[#DBC1BB] text-[#55423E] hover:border-[#5C1809]'
                    }`}
                  >
                    {cat === 'all' ? 'All Dishes' : cat}
                  </button>
                )
              )}
            </div>
            <div className="flex items-center gap-2">
              {['V', 'GF', 'Spicy'].map((tag) => {
                const active = menuDiet === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setMenuDiet(active ? null : tag)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                      active
                        ? 'bg-[#2E6F40] text-white border-[#2E6F40]'
                        : 'bg-[#FFF1EA] text-[#55423E] border-[#DBC1BB]'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredMenu.length === 0 ? (
            <div className="rounded-2xl bg-white border border-[#DBC1BB] p-12 text-center flex flex-col items-center gap-3">
              <p className="font-bold text-[#231A14]">No dishes match your active filters.</p>
              <button
                type="button"
                onClick={() => {
                  setMenuCategory('all');
                  setMenuDiet(null);
                  setMenuSearch('');
                }}
                className="px-5 py-2.5 rounded-[10px] bg-[#5C1809] text-[#FFF8F5] text-sm font-bold"
              >
                Show All Dishes
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMenu.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl bg-white border border-[#DBC1BB] overflow-hidden shadow-[0_8px_24px_-6px_rgba(35,26,20,0.08)] flex flex-col"
                >
                  <div className="relative aspect-[4/3] bg-[#2A1B12]">
                    <MediaImage
                      src={item.image}
                      alt={item.title}
                      fallbackTone="sizzle"
                      fallbackLabel={item.title}
                      className="w-full h-full object-cover"
                    />
                    {item.diet.length > 0 && (
                      <div className="absolute top-3 left-3 flex gap-1">
                        {item.diet.map((d) => (
                          <span
                            key={d}
                            className="px-2 py-0.5 rounded-full bg-[#2E6F40] text-white text-[10px] font-bold"
                          >
                            {d}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h2 className="t-headline text-2xl font-bold text-[#231A14] leading-tight">
                          {item.title}
                        </h2>
                        <span className="t-mono text-sm font-bold text-[#5C1809] shrink-0">
                          ${item.price.toFixed(2)}
                        </span>
                      </div>
                      <p className="text-sm text-[#55423E] mt-1.5 leading-relaxed">{item.desc}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        addToTray({
                          id: item.id,
                          name: item.title,
                          price: item.price,
                          image: item.image,
                        })
                      }
                      className="w-full py-2.5 min-h-[42px] rounded-[10px] bg-[#5C1809] hover:bg-[#7A2E1D] text-[#FFF8F5] text-sm font-bold transition-colors"
                    >
                      Add to Order
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </main>
      )}

      {/* ===================================================================
          SUBPAGE 3 — ONLINE ORDERING & CHECKOUT
         =================================================================== */}
      {activeView === 'order' && (
        <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 flex flex-col gap-6">
          <button
            type="button"
            onClick={() => onNavigate('/sizzle-hut/menu')}
            className="self-start inline-flex items-center gap-1.5 text-sm font-bold text-[#5C1809] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Menu</span>
          </button>

          {orderFiredCode ? (
            <section className="rounded-2xl bg-white border border-[#2E6F40] p-10 text-center flex flex-col items-center gap-3 panel-fade-up">
              <CheckCircle2 className="w-12 h-12 text-[#2E6F40]" />
              <span className="t-mono text-xs uppercase tracking-[0.16em] text-[#2E6F40]">
                Ticket #{orderFiredCode}
              </span>
              <h1 className="t-headline text-4xl font-bold text-[#231A14]">
                Order Fired to Our Kitchen!
              </h1>
              <p className="text-sm text-[#55423E] max-w-md">
                {fulfillment === 'pickup'
                  ? `Your ${orderTime} pickup order is on the oak line at 742 NW Glisan St.`
                  : `Your delivery order is firing now and heading to ${orderAddress || 'your door'}.`}
              </p>
              <button
                type="button"
                onClick={() => {
                  setOrderFiredCode(null);
                  onNavigate('/sizzle-hut/menu');
                }}
                className="mt-2 px-6 py-3 rounded-[10px] bg-[#5C1809] text-[#FFF8F5] text-sm font-bold"
              >
                Order More Dishes
              </button>
            </section>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <form
                onSubmit={handleFireOrder}
                className="lg:col-span-7 rounded-2xl bg-white border border-[#DBC1BB] p-6 sm:p-8 flex flex-col gap-6"
              >
                <div className="flex flex-col gap-3">
                  <h1 className="t-headline text-3xl font-bold text-[#231A14]">
                    1. Pickup or Local Delivery
                  </h1>
                  <div className="grid grid-cols-2 gap-3">
                    {(['pickup', 'delivery'] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setFulfillment(mode)}
                        className={`p-4 rounded-[10px] border text-left transition-colors ${
                          fulfillment === mode
                            ? 'bg-[#FDEAE0] border-[#5C1809]'
                            : 'bg-[#FFF8F5] border-[#DBC1BB]'
                        }`}
                      >
                        <div className="font-bold text-sm capitalize text-[#231A14]">
                          {mode === 'pickup' ? 'Counter Pickup' : 'Local Delivery'}
                        </div>
                        <div className="t-mono text-xs text-[#7A2E1D] mt-0.5">
                          {mode === 'pickup' ? 'Free · 15–20 min' : '$4.50 · 30–40 min'}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <h2 className="t-headline text-2xl font-bold text-[#231A14]">
                    2. Guest &amp; Payment Details
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      required
                      type="text"
                      value={orderName}
                      onChange={(e) => setOrderName(e.target.value)}
                      placeholder="Guest full name"
                      className="px-3.5 py-2.5 rounded-[10px] bg-[#FFF8F5] border border-[#DBC1BB] text-sm"
                    />
                    <input
                      required
                      type="tel"
                      value={orderPhone}
                      onChange={(e) => setOrderPhone(e.target.value)}
                      placeholder="Mobile number for SMS alert"
                      className="px-3.5 py-2.5 rounded-[10px] bg-[#FFF8F5] border border-[#DBC1BB] text-sm"
                    />
                  </div>
                  {fulfillment === 'delivery' && (
                    <input
                      required
                      type="text"
                      value={orderAddress}
                      onChange={(e) => setOrderAddress(e.target.value)}
                      placeholder="Delivery street address & buzzer"
                      className="px-3.5 py-2.5 rounded-[10px] bg-[#FFF8F5] border border-[#DBC1BB] text-sm"
                    />
                  )}
                  <select
                    value={orderTime}
                    onChange={(e) => setOrderTime(e.target.value)}
                    className="px-3.5 py-2.5 rounded-[10px] bg-[#FFF8F5] border border-[#DBC1BB] text-sm"
                  >
                    <option>ASAP (15–20 min)</option>
                    <option>Today · 6:00 PM</option>
                    <option>Today · 7:00 PM</option>
                    <option>Today · 8:00 PM</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={tray.length === 0}
                  className="w-full py-3.5 rounded-[10px] bg-[#5C1809] hover:bg-[#7A2E1D] text-[#FFF8F5] text-sm font-bold disabled:opacity-40 transition-colors"
                >
                  Fire Order to Kitchen · ${trayTotal.toFixed(2)}
                </button>
              </form>

              <aside className="lg:col-span-5 rounded-2xl bg-[#FFF1EA] border border-[#DBC1BB] p-6 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <h2 className="t-headline text-2xl font-bold text-[#231A14]">Your Order Tray</h2>
                  <button
                    type="button"
                    onClick={() => onNavigate('/sizzle-hut/menu')}
                    className="text-xs font-bold text-[#5C1809] hover:underline"
                  >
                    + Add Dishes
                  </button>
                </div>
                {tray.length === 0 ? (
                  <p className="text-sm text-[#55423E]">No dishes in your tray yet.</p>
                ) : (
                  <ul className="flex flex-col gap-3">
                    {tray.map((item) => (
                      <li
                        key={item.id}
                        className="flex items-center gap-3 p-2.5 rounded-xl bg-white border border-[#DBC1BB]"
                      >
                        <div className="w-14 h-12 rounded-lg overflow-hidden shrink-0 bg-[#2A1B12]">
                          <MediaImage
                            src={item.image}
                            alt={item.name}
                            fallbackTone="sizzle"
                            fallbackLabel={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-bold truncate">{item.name}</div>
                          <div className="t-mono text-xs text-[#7A2E1D]">
                            ${(item.price * item.qty).toFixed(2)}
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => updateTrayQty(item.id, -1)}
                            className="w-7 h-7 rounded-full bg-[#FDEAE0] flex items-center justify-center"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="t-mono text-xs w-5 text-center">{item.qty}</span>
                          <button
                            type="button"
                            onClick={() => updateTrayQty(item.id, 1)}
                            className="w-7 h-7 rounded-full bg-[#FDEAE0] flex items-center justify-center"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
                <dl className="border-t border-[#DBC1BB] pt-3 flex flex-col gap-1.5 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-[#55423E]">Subtotal</dt>
                    <dd className="t-mono">${traySubtotal.toFixed(2)}</dd>
                  </div>
                  {deliveryFee > 0 && (
                    <div className="flex justify-between">
                      <dt className="text-[#55423E]">Delivery</dt>
                      <dd className="t-mono">${deliveryFee.toFixed(2)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <dt className="text-[#55423E]">Estimated Tax</dt>
                    <dd className="t-mono">${tax.toFixed(2)}</dd>
                  </div>
                  <div className="flex justify-between font-bold text-base border-t border-[#DBC1BB] pt-2 mt-1 text-[#5C1809]">
                    <dt>Total</dt>
                    <dd className="t-mono">${trayTotal.toFixed(2)}</dd>
                  </div>
                </dl>
              </aside>
            </div>
          )}
        </main>
      )}

      {/* ===================================================================
          SUBPAGE 4 — TABLE RESERVATIONS
         =================================================================== */}
      {activeView === 'reservations' && (
        <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 flex flex-col gap-8">
          <div>
            <span className="t-mono text-xs uppercase tracking-[0.14em] text-[#7A2E1D]">
              Reservations · Instant Confirmation
            </span>
            <h1 className="t-display text-4xl sm:text-5xl font-bold text-[#231A14] mt-1">
              Reserve Your Table Beside the Hearth
            </h1>
          </div>

          {resConfirmed ? (
            <section className="rounded-2xl bg-white border border-[#2E6F40] p-10 text-center flex flex-col items-center gap-3 panel-fade-up">
              <CheckCircle2 className="w-12 h-12 text-[#2E6F40]" />
              <h2 className="t-headline text-4xl font-bold text-[#231A14]">We&apos;ll Save Your Seats</h2>
              <p className="text-sm text-[#55423E]">
                {resGuests} · <strong>{activeSeat.name}</strong> ·{' '}
                <span className="t-mono">
                  {resDate} at {resTime}
                </span>
              </p>
              <button
                type="button"
                onClick={() => setResConfirmed(false)}
                className="mt-2 px-6 py-2.5 rounded-[10px] bg-[#5C1809] text-[#FFF8F5] text-sm font-bold"
              >
                Modify Reservation
              </button>
            </section>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <form onSubmit={handleReserveSubmit} className="lg:col-span-8 flex flex-col gap-8">
                <div className="flex flex-col gap-3">
                  <h2 className="t-headline text-2xl font-bold text-[#231A14]">
                    1. Select Your Seating Area
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {SIZZLE_SEATING_AREAS.map((area) => {
                      const active = area.id === seatId;
                      return (
                        <button
                          key={area.id}
                          type="button"
                          onClick={() => setSeatId(area.id)}
                          className={`text-left rounded-2xl overflow-hidden border transition-all bg-white ${
                            active
                              ? 'border-2 border-[#5C1809] shadow-md'
                              : 'border-[#DBC1BB] hover:border-[#7A2E1D]'
                          }`}
                        >
                          <div className="aspect-[4/3] bg-[#2A1B12]">
                            <MediaImage
                              src={area.image}
                              alt={area.name}
                              fallbackTone="sizzle"
                              fallbackLabel={area.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="p-3.5">
                            <div className="font-bold text-sm text-[#231A14]">{area.name}</div>
                            <div className="t-mono text-[11px] text-[#7A2E1D]">{area.capacity}</div>
                            <p className="text-xs text-[#55423E] mt-1 leading-snug">{area.desc}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="rounded-2xl bg-white border border-[#DBC1BB] p-6 flex flex-col gap-4">
                  <h2 className="t-headline text-2xl font-bold text-[#231A14]">
                    2. Choose Date, Time &amp; Guest Details
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="text-xs font-bold text-[#55423E] flex flex-col gap-1">
                      Date
                      <input
                        type="date"
                        value={resDate}
                        onChange={(e) => setResDate(e.target.value)}
                        className="px-3.5 py-2.5 rounded-[10px] bg-[#FFF8F5] border border-[#DBC1BB] text-sm font-normal text-[#231A14]"
                      />
                    </label>
                    <label className="text-xs font-bold text-[#55423E] flex flex-col gap-1">
                      Party size
                      <select
                        value={resGuests}
                        onChange={(e) => setResGuests(e.target.value)}
                        className="px-3.5 py-2.5 rounded-[10px] bg-[#FFF8F5] border border-[#DBC1BB] text-sm font-normal text-[#231A14]"
                      >
                        {['1 Guest', '2 Guests', '3 Guests', '4 Guests', '6 Guests', '8 Guests'].map(
                          (g) => (
                            <option key={g}>{g}</option>
                          )
                        )}
                      </select>
                    </label>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setResTime(slot)}
                        className={`t-mono px-4 py-2 rounded-full text-xs font-bold border transition-colors ${
                          resTime === slot
                            ? 'bg-[#5C1809] text-[#FFF8F5] border-[#5C1809]'
                            : 'bg-[#FFF8F5] text-[#231A14] border-[#DBC1BB] hover:border-[#5C1809]'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <input
                      required
                      type="text"
                      value={resName}
                      onChange={(e) => setResName(e.target.value)}
                      placeholder="Full name"
                      className="px-3.5 py-2.5 rounded-[10px] bg-[#FFF8F5] border border-[#DBC1BB] text-sm"
                    />
                    <input
                      required
                      type="email"
                      value={resEmail}
                      onChange={(e) => setResEmail(e.target.value)}
                      placeholder="Email for confirmation"
                      className="px-3.5 py-2.5 rounded-[10px] bg-[#FFF8F5] border border-[#DBC1BB] text-sm"
                    />
                  </div>
                  <input
                    type="text"
                    value={resNotes}
                    onChange={(e) => setResNotes(e.target.value)}
                    placeholder="Occasion or dietary notes (optional)"
                    className="px-3.5 py-2.5 rounded-[10px] bg-[#FFF8F5] border border-[#DBC1BB] text-sm"
                  />
                  <button
                    type="submit"
                    className="self-start px-6 py-3 rounded-[10px] bg-[#5C1809] hover:bg-[#7A2E1D] text-[#FFF8F5] text-sm font-bold transition-colors"
                  >
                    Confirm Table Reservation
                  </button>
                </div>
              </form>

              <aside className="lg:col-span-4 rounded-2xl bg-[#FFF1EA] border border-[#DBC1BB] p-6 flex flex-col gap-3">
                <h3 className="t-headline text-2xl font-bold text-[#231A14]">Reservation Summary</h3>
                <div className="text-sm flex items-center gap-2 text-[#231A14]">
                  <UtensilsCrossed className="w-4 h-4 text-[#5C1809]" />
                  <span>{activeSeat.name}</span>
                </div>
                <div className="text-sm flex items-center gap-2 text-[#231A14]">
                  <Calendar className="w-4 h-4 text-[#5C1809]" />
                  <span className="t-mono text-xs">{resDate}</span>
                </div>
                <div className="text-sm flex items-center gap-2 text-[#231A14]">
                  <Clock className="w-4 h-4 text-[#5C1809]" />
                  <span className="t-mono text-xs">{resTime}</span>
                </div>
                <div className="text-sm flex items-center gap-2 text-[#231A14]">
                  <Users className="w-4 h-4 text-[#5C1809]" />
                  <span>{resGuests}</span>
                </div>
              </aside>
            </div>
          )}
        </main>
      )}

      {/* Slide-Over Order Tray Drawer */}
      {trayOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Order tray"
          onClick={() => setTrayOpen(false)}
          className="fixed inset-0 z-[76] bg-[#1C110B]/70 backdrop-blur-sm flex justify-end"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md h-full bg-[#FFF8F5] border-l border-[#DBC1BB] p-6 flex flex-col gap-4 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#DBC1BB] pb-3">
              <h2 className="t-headline text-2xl font-bold text-[#5C1809]">
                Your Order Tray ({trayCount})
              </h2>
              <button
                type="button"
                onClick={() => setTrayOpen(false)}
                aria-label="Close order tray"
                className="w-9 h-9 rounded-full bg-[#FDEAE0] flex items-center justify-center text-[#5C1809]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto flex flex-col gap-3">
              {tray.length === 0 ? (
                <p className="my-auto text-center text-sm text-[#55423E]">
                  Your tray is empty — explore our wood-fired menu.
                </p>
              ) : (
                tray.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3 p-3 rounded-xl bg-white border border-[#DBC1BB]"
                  >
                    <div className="w-16 h-14 rounded-lg overflow-hidden shrink-0 bg-[#2A1B12]">
                      <MediaImage
                        src={item.image}
                        alt={item.name}
                        fallbackTone="sizzle"
                        fallbackLabel={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div className="text-sm font-bold text-[#231A14] truncate">{item.name}</div>
                        <button
                          type="button"
                          onClick={() => removeFromTray(item.id, item.name)}
                          aria-label={`Remove ${item.name}`}
                          className="text-[#88726D] hover:text-[#BA1A1A]"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      {item.note && (
                        <p className="text-[11px] text-[#55423E] line-clamp-1">{item.note}</p>
                      )}
                      <div className="flex items-center justify-between pt-2">
                        <div className="inline-flex items-center rounded-full bg-[#FDEAE0] border border-[#DBC1BB]">
                          <button
                            type="button"
                            onClick={() => updateTrayQty(item.id, -1)}
                            className="w-7 h-7 flex items-center justify-center"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="t-mono text-xs w-6 text-center">{item.qty}</span>
                          <button
                            type="button"
                            onClick={() => updateTrayQty(item.id, 1)}
                            className="w-7 h-7 flex items-center justify-center"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="t-mono text-sm font-bold text-[#5C1809]">
                          ${(item.price * item.qty).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="border-t border-[#DBC1BB] pt-4 flex flex-col gap-3">
              <div className="flex justify-between text-sm">
                <span className="text-[#55423E]">Subtotal</span>
                <span className="t-mono text-lg font-bold text-[#5C1809]">
                  ${traySubtotal.toFixed(2)}
                </span>
              </div>
              <button
                type="button"
                disabled={tray.length === 0}
                onClick={() => {
                  setTrayOpen(false);
                  onNavigate('/sizzle-hut/order');
                }}
                className="w-full py-3 rounded-[10px] bg-[#5C1809] hover:bg-[#7A2E1D] text-[#FFF8F5] text-sm font-bold disabled:opacity-40 transition-colors"
              >
                Continue to Online Checkout →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
