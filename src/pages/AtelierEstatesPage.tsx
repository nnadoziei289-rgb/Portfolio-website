import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  Compass,
  Eye,
  LayoutGrid,
  MapPin,
  Menu,
  Minus,
  Moon,
  Pause,
  Play,
  Search,
  Sun,
  Sunrise,
  X,
} from 'lucide-react';
import { MediaImage } from '../components/MediaImage';
import {
  ATELIER_ADVISOR_IMAGE,
  ATELIER_RESIDENCES,
  AtelierResidence,
  EstateCollection,
  LightingMode,
} from '../data/atelierData';
import { PageRoute, REEL_INTERVAL_MS } from '../data/portfolio';
import { preloadImageUrls } from '../utils/preloadImages';

type Currency = 'USD' | 'EUR' | 'GBP';
type AreaUnit = 'sqft' | 'sqm';

interface AtelierEstatesPageProps {
  route: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onToast: (message: string) => void;
  onOverlayChange: (open: boolean) => void;
}

const CURRENCY_ORDER: Currency[] = ['USD', 'EUR', 'GBP'];
const CURRENCY_RATE: Record<Currency, number> = { USD: 1, EUR: 0.92, GBP: 0.79 };
const CURRENCY_SYMBOL: Record<Currency, string> = { USD: '$', EUR: '€', GBP: '£' };

const COLLECTIONS: EstateCollection[] = [
  'All',
  'Modernist Estates',
  'Waterfront Villas',
  'Sky Penthouses',
  'Architectural Land',
];

const LIGHTING_ORDER: LightingMode[] = ['daylight', 'golden', 'evening'];
const LIGHTING_META: Record<
  LightingMode,
  { label: string; filterClass: string; overlay: string }
> = {
  daylight: {
    label: 'Daylight',
    filterClass: 'lighting-daylight',
    overlay: 'transparent',
  },
  golden: {
    label: 'Golden Hour',
    filterClass: 'lighting-golden',
    overlay: 'linear-gradient(120deg, rgba(181,154,109,0.28), rgba(22,22,22,0.18))',
  },
  evening: {
    label: 'Evening',
    filterClass: 'lighting-evening',
    overlay: 'linear-gradient(180deg, rgba(14,20,38,0.42), rgba(22,22,22,0.52))',
  },
};

const ROOM_CAMERA_TRANSFORMS = [
  'scale(1.0) translate3d(0%, 0%, 0)',
  'scale(1.06) translate3d(-2%, -1%, 0)',
  'scale(1.08) translate3d(2%, -1%, 0)',
  'scale(1.07) translate3d(-1.5%, 1.5%, 0)',
  'scale(1.05) translate3d(1.5%, 0%, 0)',
];

export function AtelierEstatesPage({
  route,
  onNavigate,
  onToast,
  onOverlayChange,
}: AtelierEstatesPageProps) {
  const activeView: 'home' | 'catalog' | 'compare' | 'tour' =
    route === '/atelier-estates/catalog'
      ? 'catalog'
      : route === '/atelier-estates/compare'
        ? 'compare'
        : route === '/atelier-estates/tour'
          ? 'tour'
          : 'home';

  const [currency, setCurrency] = useState<Currency>('USD');
  const [unit, setUnit] = useState<AreaUnit>('sqft');
  const [lighting, setLighting] = useState<LightingMode>('daylight');

  const [collection, setCollection] = useState<EstateCollection>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [liveTourOnly, setLiveTourOnly] = useState(true);
  const [selectedMapId, setSelectedMapId] = useState<string>(ATELIER_RESIDENCES[0].id);
  const [showMobileMap, setShowMobileMap] = useState(false);

  const [savedIds, setSavedIds] = useState<string[]>([
    'glass-pavilion',
    'villa-solis',
    'skyline-penthouse',
  ]);

  // Live 3D Virtual Tour Engine state
  const [tourMode, setTourMode] = useState<'single' | 'all-live'>('single');
  const [tourHouseId, setTourHouseId] = useState<string>(ATELIER_RESIDENCES[0].id);
  const [tourRoomIdx, setTourRoomIdx] = useState<number>(0);
  const [tourAutoWalk, setTourAutoWalk] = useState<boolean>(true);
  const [hotspotOpen, setHotspotOpen] = useState<boolean>(true);
  const [allLiveTick, setAllLiveTick] = useState<number>(0);

  // Overlays
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [advisoryOpen, setAdvisoryOpen] = useState(false);
  const [advisoryResidence, setAdvisoryResidence] = useState<string>(ATELIER_RESIDENCES[0].title);
  const [advisoryName, setAdvisoryName] = useState('');
  const [advisoryEmail, setAdvisoryEmail] = useState('');
  const [advisoryMessage, setAdvisoryMessage] = useState('');
  const [advisorySent, setAdvisorySent] = useState(false);

  const hasOverlay = mobileMenuOpen || advisoryOpen;
  useEffect(() => {
    onOverlayChange(hasOverlay);
    return () => onOverlayChange(false);
  }, [hasOverlay, onOverlayChange]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (advisoryOpen) {
        event.stopPropagation();
        setAdvisoryOpen(false);
      } else if (mobileMenuOpen) {
        event.stopPropagation();
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [advisoryOpen, mobileMenuOpen]);

  // Preload & decode Atelier Estates hero, Elena Vance portrait, residence exteriors, and all 30 tour rooms
  useEffect(() => {
    return preloadImageUrls(
      [
        ATELIER_RESIDENCES[0].image,
        ATELIER_ADVISOR_IMAGE,
        ...ATELIER_RESIDENCES.map((r) => r.image),
        ...ATELIER_RESIDENCES.flatMap((r) => r.rooms.map((rm) => rm.img)),
      ],
      12
    );
  }, []);

  const activeTourHouse =
    ATELIER_RESIDENCES.find((r) => r.id === tourHouseId) ?? ATELIER_RESIDENCES[0];

  // Auto-walk interval inside the Live 3D Virtual Tour Engine
  useEffect(() => {
    if (activeView !== 'tour' || !tourAutoWalk || advisoryOpen) return;
    const id = window.setInterval(() => {
      if (tourMode === 'single') {
        setTourRoomIdx((idx) => (idx + 1) % activeTourHouse.rooms.length);
      } else {
        setAllLiveTick((t) => t + 1);
      }
    }, REEL_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [activeView, tourAutoWalk, tourMode, activeTourHouse.rooms.length, advisoryOpen]);

  const formatPrice = (priceUSD: number) => {
    const converted = Math.round(priceUSD * CURRENCY_RATE[currency]);
    return `${CURRENCY_SYMBOL[currency]}${converted.toLocaleString('en-US')}`;
  };

  const formatArea = (sqft: number) => {
    if (unit === 'sqm') {
      return `${Math.round(sqft * 0.092903).toLocaleString('en-US')} sq m`;
    }
    return `${sqft.toLocaleString('en-US')} sq ft`;
  };

  const formatPricePerArea = (priceUSD: number, sqft: number) => {
    const converted = priceUSD * CURRENCY_RATE[currency];
    const areaVal = unit === 'sqm' ? sqft * 0.092903 : sqft;
    return `${CURRENCY_SYMBOL[currency]}${Math.round(converted / areaVal).toLocaleString('en-US')} / ${
      unit === 'sqm' ? 'sq m' : 'sq ft'
    }`;
  };

  const cycleCurrency = () => {
    const next = CURRENCY_ORDER[(CURRENCY_ORDER.indexOf(currency) + 1) % CURRENCY_ORDER.length];
    setCurrency(next);
  };

  const cycleLighting = () => {
    const next = LIGHTING_ORDER[(LIGHTING_ORDER.indexOf(lighting) + 1) % LIGHTING_ORDER.length];
    setLighting(next);
  };

  const toggleSaved = (res: AtelierResidence) => {
    setSavedIds((prev) => {
      const exists = prev.includes(res.id);
      const next = exists ? prev.filter((id) => id !== res.id) : [...prev, res.id];
      onToast(
        exists
          ? `Removed ${res.title} from shortlist.`
          : `Saved ${res.title} to comparison shortlist.`
      );
      return next;
    });
  };

  const launchTour = (houseId: string, mode: 'single' | 'all-live' = 'single') => {
    setTourHouseId(houseId);
    setTourRoomIdx(0);
    setTourMode(mode);
    setTourAutoWalk(true);
    setMobileMenuOpen(false);
    if (route !== '/atelier-estates/tour') {
      onNavigate('/atelier-estates/tour');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openAdvisory = (residenceTitle: string) => {
    setAdvisoryResidence(residenceTitle);
    setAdvisorySent(false);
    setAdvisoryOpen(true);
  };

  const handleAdvisorySubmit = (event: FormEvent) => {
    event.preventDefault();
    setAdvisorySent(true);
    onToast(`Private advisory request registered for ${advisoryResidence}.`);
  };

  const filteredResidences = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ATELIER_RESIDENCES.filter((r) => {
      const colOk = collection === 'All' || r.collection === collection;
      const tourOk = !liveTourOnly || r.liveTourReady;
      const qOk =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.location.toLowerCase().includes(q) ||
        r.collection.toLowerCase().includes(q) ||
        r.style.toLowerCase().includes(q);
      return colOk && tourOk && qOk;
    });
  }, [collection, liveTourOnly, searchQuery]);

  const mapFocused =
    filteredResidences.find((r) => r.id === selectedMapId) ??
    filteredResidences[0] ??
    ATELIER_RESIDENCES[0];

  const comparedResidences = ATELIER_RESIDENCES.filter((r) => savedIds.includes(r.id));
  const lightCfg = LIGHTING_META[lighting];
  const LightIcon = lighting === 'daylight' ? Sun : lighting === 'golden' ? Sunrise : Moon;
  const isDarkNav = activeView === 'tour';

  return (
    <div
      data-theme="atelier"
      className={`min-h-screen w-full pb-28 ${
        isDarkNav ? 'bg-[#161616] text-[#F9F8F6]' : 'bg-[#F9F8F6] text-[#161616]'
      }`}
    >
      {/* Top Architectural Navigation */}
      <header
        className={`sticky top-0 z-40 backdrop-blur-md border-b ${
          isDarkNav
            ? 'bg-[#161616]/85 border-white/15 text-[#F9F8F6]'
            : 'bg-[#F9F8F6]/92 border-[#DCD6CC] text-[#161616]'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onNavigate('/atelier-estates')}
            className="flex items-center gap-2.5 text-left shrink-0"
          >
            <span className="w-2 h-2 bg-[#B59A6D]" aria-hidden="true" />
            <span className="t-headline text-2xl tracking-tight">Atelier Estates</span>
          </button>

          <nav aria-label="Atelier Estates pages" className="hidden lg:flex items-center gap-2 text-sm">
            {[
              { label: 'Home', route: '/atelier-estates' as PageRoute, id: 'home' },
              { label: 'Properties', route: '/atelier-estates/catalog' as PageRoute, id: 'catalog' },
              { label: 'Virtual Tours', route: '/atelier-estates/tour' as PageRoute, id: 'tour' },
              {
                label: `Compare (${savedIds.length})`,
                route: '/atelier-estates/compare' as PageRoute,
                id: 'compare',
              },
            ].map((item) => {
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.route)}
                  aria-current={active ? 'page' : undefined}
                  className={`px-3 py-2 min-h-[40px] border-b-2 transition-colors ${
                    active
                      ? 'border-[#B59A6D] font-semibold'
                      : isDarkNav
                        ? 'border-transparent text-white/85 hover:text-white'
                        : 'border-transparent text-[#2B2924] hover:text-[#161616]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={cycleCurrency}
              title="Switch display currency"
              className={`t-mono text-xs font-medium px-3 min-h-[38px] rounded-[3px] border transition-colors ${
                isDarkNav
                  ? 'border-white/30 bg-white/12 text-white hover:border-[#B59A6D]'
                  : 'border-[#C9C1B5] bg-[#EAE5DC] text-[#161616] hover:border-[#161616]'
              }`}
            >
              {CURRENCY_SYMBOL[currency]} {currency}
            </button>
            <button
              type="button"
              onClick={() => setUnit((u) => (u === 'sqft' ? 'sqm' : 'sqft'))}
              title="Switch area unit"
              className={`t-mono text-xs font-medium px-3 min-h-[38px] rounded-[3px] border transition-colors ${
                isDarkNav
                  ? 'border-white/30 bg-white/12 text-white hover:border-[#B59A6D]'
                  : 'border-[#C9C1B5] bg-[#EAE5DC] text-[#161616] hover:border-[#161616]'
              }`}
            >
              {unit === 'sqft' ? 'sq ft' : 'sq m'}
            </button>
            <button
              type="button"
              onClick={cycleLighting}
              title="Cycle lighting"
              className={`hidden sm:inline-flex items-center gap-1.5 text-xs font-medium px-3 min-h-[38px] rounded-[3px] border transition-colors ${
                isDarkNav
                  ? 'border-[#B59A6D]/70 bg-[#B59A6D]/22 text-white hover:bg-[#B59A6D]/32'
                  : 'border-[#C9C1B5] bg-white hover:border-[#B59A6D] text-[#161616]'
              }`}
            >
              <LightIcon className="w-3.5 h-3.5 text-[#B59A6D]" aria-hidden="true" />
              <span>{lightCfg.label}</span>
            </button>
            <button
              type="button"
              onClick={() => openAdvisory(activeTourHouse.title)}
              className={`hidden xl:inline-flex items-center px-4 min-h-[40px] rounded-[3px] text-xs font-semibold tracking-wide transition-colors ${
                isDarkNav
                  ? 'bg-[#B59A6D] text-[#161616] hover:opacity-92'
                  : 'bg-[#161616] text-[#F9F8F6] hover:bg-[#32302A]'
              }`}
            >
              Schedule Private Viewing
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle real estate navigation"
              className={`lg:hidden w-10 h-10 rounded-[3px] border flex items-center justify-center ${
                isDarkNav
                  ? 'border-white/30 bg-white/12 text-white'
                  : 'border-[#C9C1B5] bg-[#EAE5DC] text-[#161616]'
              }`}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div
            className={`lg:hidden border-t px-4 py-3 flex flex-col gap-1.5 panel-fade-up ${
              isDarkNav ? 'bg-[#161616] border-white/15' : 'bg-[#F9F8F6] border-[#DCD6CC]'
            }`}
          >
            {[
              { label: 'Home', route: '/atelier-estates' as PageRoute, id: 'home' },
              {
                label: 'Properties',
                route: '/atelier-estates/catalog' as PageRoute,
                id: 'catalog',
              },
              {
                label: 'Virtual Tours',
                route: '/atelier-estates/tour' as PageRoute,
                id: 'tour',
              },
              {
                label: `Compare Properties (${savedIds.length})`,
                route: '/atelier-estates/compare' as PageRoute,
                id: 'compare',
              },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigate(item.route);
                }}
                className={`w-full text-left px-3.5 py-2.5 min-h-[42px] rounded-[3px] text-sm ${
                  activeView === item.id
                    ? 'bg-[#B59A6D] text-[#161616] font-semibold'
                    : 'hover:bg-[#B59A6D]/15'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={cycleLighting}
              className="w-full text-left px-3.5 py-2.5 min-h-[40px] text-xs font-medium text-[#B59A6D] flex items-center gap-2"
            >
              <LightIcon className="w-3.5 h-3.5" />
              <span>Lighting: {lightCfg.label}</span>
            </button>
          </div>
        )}
      </header>

      {/* ===================================================================
          SUBPAGE 1 — EDITORIAL HOME
         =================================================================== */}
      {activeView === 'home' && (
        <main>
          {/* Full-bleed twilight flagship hero */}
          <section className="relative bg-[#161616] text-[#F9F8F6] overflow-hidden border-b border-[#DCD6CC]">
            <div className="absolute inset-0">
              <MediaImage
                src={ATELIER_RESIDENCES[0].image}
                alt="Cantilevered modernist glass and travertine residence"
                priority
                fallbackTone="atelier"
                fallbackLabel="Atelier Estates — Flagship Collection"
                className={`w-full h-full object-cover transition-all duration-500 ${lightCfg.filterClass}`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 transition-opacity duration-500"
                style={{ background: lightCfg.overlay }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#161616]/90 via-[#161616]/40 to-[#161616]/25"
              />
            </div>

            <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 pt-20 pb-14 sm:pt-28 sm:pb-20 flex flex-col gap-10">
              <div className="max-w-3xl flex flex-col gap-4">
                <span className="t-mono text-xs uppercase tracking-[0.22em] text-[#B59A6D]">
                  Private Architectural Advisory
                </span>
                <h1 className="t-display text-4xl sm:text-6xl lg:text-[68px] font-normal leading-[1.04] tracking-[-0.02em] text-[#F9F8F6]">
                  Residences of Quiet Architectural Permanence
                </h1>
                <p className="text-sm sm:text-base text-[#EAE5DC]/92 max-w-xl leading-relaxed">
                  Discover museum-grade estates in Beverly Hills, Miami Beach, Tribeca, Santa
                  Barbara, Big Sur, and Aspen with private virtual walkthroughs.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => launchTour('glass-pavilion', 'all-live')}
                    className="inline-flex items-center gap-2 px-6 py-3 min-h-[46px] rounded-[3px] bg-[#B59A6D] text-[#161616] text-xs sm:text-sm font-semibold hover:opacity-92 transition-opacity shadow-lg"
                  >
                    <Compass className="w-4 h-4" aria-hidden="true" />
                    <span>Explore Virtual Tours</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/atelier-estates/catalog')}
                    className="inline-flex items-center gap-2 px-6 py-3 min-h-[46px] rounded-[3px] bg-[#161616]/85 hover:bg-[#161616] border border-white/40 backdrop-blur-md text-white text-xs sm:text-sm font-semibold transition-colors shadow-lg"
                  >
                    <span>Browse Properties</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Frosted Glass Hero Omni-Search */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  onNavigate('/atelier-estates/catalog');
                }}
                className="rounded-[4px] bg-[#F9F8F6]/90 text-[#161616] backdrop-blur-xl border border-white/30 p-3 sm:p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-center shadow-[0_12px_32px_rgba(0,0,0,0.28)]"
              >
                <div className="md:col-span-4 relative">
                  <Search className="w-4 h-4 text-[#494740] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="City, residence, or architectural style"
                    className="w-full pl-9 pr-3 py-2.5 bg-white border border-[#DCD6CC] rounded-[2px] text-sm focus:border-[#161616] focus:outline-none"
                  />
                </div>
                <div className="md:col-span-3">
                  <select
                    aria-label="Filter architectural collection"
                    value={collection}
                    onChange={(e) => setCollection(e.target.value as EstateCollection)}
                    className="w-full px-3 py-2.5 bg-white border border-[#DCD6CC] rounded-[2px] text-sm focus:border-[#161616] focus:outline-none"
                  >
                    {COLLECTIONS.map((c) => (
                      <option key={c} value={c}>
                        {c === 'All' ? 'All Collections' : c}
                      </option>
                    ))}
                  </select>
                </div>
                <label className="md:col-span-3 flex items-center gap-2 text-xs font-medium text-[#161616] px-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={liveTourOnly}
                    onChange={(e) => setLiveTourOnly(e.target.checked)}
                    className="accent-[#161616] w-4 h-4"
                  />
                  <span>Virtual Tour Available</span>
                </label>
                <div className="md:col-span-2">
                  <button
                    type="submit"
                    className="w-full py-2.5 px-4 rounded-[2px] bg-[#161616] text-[#F9F8F6] text-xs font-semibold uppercase tracking-[0.08em] hover:bg-[#32302A] transition-colors"
                  >
                    Search ({filteredResidences.length})
                  </button>
                </div>
              </form>
            </div>
          </section>

          {/* Curated Collections */}
          <section
            id="collections"
            className="max-w-[1440px] mx-auto px-4 sm:px-8 py-16 border-b border-[#DCD6CC] scroll-mt-20 flex flex-col gap-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="t-mono text-xs uppercase tracking-[0.16em] text-[#715B34]">
                  Architectural Monograph
                </span>
                <h2 className="t-headline text-3xl sm:text-5xl font-normal text-[#161616] mt-1">
                  Curated Collections
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/atelier-estates/catalog')}
                className="self-start sm:self-auto text-xs font-semibold uppercase tracking-[0.12em] border-b border-[#161616] pb-1 hover:text-[#715B34] hover:border-[#715B34] transition-colors"
              >
                View All 6 Residences →
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ATELIER_RESIDENCES.slice(0, 3).map((res) => {
                const isSaved = savedIds.includes(res.id);
                return (
                  <article
                    key={res.id}
                    className="bg-white border border-[#DCD6CC] rounded-[3px] flex flex-col overflow-hidden"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#EAE5DC]">
                      <MediaImage
                        src={res.image}
                        alt={res.title}
                        priority
                        fallbackTone="atelier"
                        fallbackLabel={res.title}
                        className={`w-full h-full object-cover transition-all duration-500 ${lightCfg.filterClass}`}
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 pointer-events-none"
                        style={{ background: lightCfg.overlay }}
                      />
                      <button
                        type="button"
                        onClick={() => toggleSaved(res)}
                        aria-label={isSaved ? `Remove ${res.title} from shortlist` : `Save ${res.title}`}
                        className={`absolute top-3 right-3 w-9 h-9 rounded-full backdrop-blur-md border flex items-center justify-center transition-colors ${
                          isSaved
                            ? 'bg-[#B59A6D] text-[#161616] border-[#B59A6D]'
                            : 'bg-[#161616]/65 text-[#F9F8F6] border-white/25 hover:bg-[#161616]'
                        }`}
                      >
                        <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                      </button>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <span className="t-mono text-[11px] uppercase tracking-[0.12em] text-[#715B34]">
                          {res.location}
                        </span>
                        <h3 className="t-headline text-3xl font-normal text-[#161616] mt-0.5">
                          {res.title}
                        </h3>
                        <div className="flex items-baseline justify-between gap-2 pt-3 border-t border-[#DCD6CC] mt-3">
                          <span className="t-mono text-lg font-medium text-[#161616]">
                            {formatPrice(res.priceUSD)}
                          </span>
                          <span className="t-mono text-xs text-[#494740]">
                            {res.beds} Beds · {res.baths} Baths · {formatArea(res.sqft)}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => launchTour(res.id, 'single')}
                          className="flex-1 py-2.5 px-3 min-h-[40px] rounded-[3px] bg-[#161616] text-[#F9F8F6] text-xs font-semibold hover:bg-[#32302A] transition-colors"
                        >
                          Take Virtual Tour
                        </button>
                        <button
                          type="button"
                          onClick={() => openAdvisory(res.title)}
                          className="py-2.5 px-4 min-h-[40px] rounded-[3px] bg-[#EAE5DC] text-[#161616] border border-[#C9C1B5] text-xs font-semibold hover:border-[#161616] transition-colors"
                        >
                          Inquire
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Elena Vance Managing Partner Private Advisory */}
          <section className="max-w-[1440px] mx-auto px-4 sm:px-8 py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#EAE5DC] border border-[#DCD6CC] p-6 sm:p-12 rounded-[3px]">
              <div className="lg:col-span-4">
                <div className="aspect-[4/5] overflow-hidden border border-[#DCD6CC] bg-[#F5F0E7]">
                  <MediaImage
                    src={ATELIER_ADVISOR_IMAGE}
                    alt="Elena Vance, Managing Partner"
                    priority
                    fallbackTone="atelier"
                    fallbackLabel="Elena Vance · Managing Partner"
                    className="w-full h-full object-cover object-[50%_30%]"
                  />
                </div>
              </div>
              <div className="lg:col-span-8 flex flex-col gap-4">
                <span className="t-mono text-xs uppercase tracking-[0.16em] text-[#715B34]">
                  Private Wealth Advisory
                </span>
                <h2 className="t-headline text-3xl sm:text-5xl font-normal text-[#161616] leading-tight">
                  &ldquo;True architectural residences are collected with the same rigor as fine
                  sculpture.&rdquo;
                </h2>
                <p className="text-sm text-[#494740] max-w-2xl leading-relaxed">
                  <strong>Elena Vance, Managing Partner</strong> — Discreet buyer representation,
                  off-market dossier preparation, and private virtual viewings across North America
                  and Europe.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => openAdvisory('Private Portfolio Consultation')}
                    className="min-h-[44px] px-6 py-3 rounded-[3px] bg-[#161616] text-[#F9F8F6] text-xs font-semibold uppercase tracking-[0.1em] hover:bg-[#32302A] transition-colors"
                  >
                    Schedule Private Viewing
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('/atelier-estates/compare')}
                    className="min-h-[44px] inline-flex items-center gap-2 px-5 py-3 rounded-[3px] bg-[#F9F8F6] border border-[#161616] text-[#161616] text-xs font-semibold uppercase tracking-[0.08em] hover:bg-[#161616] hover:text-[#F9F8F6] transition-colors"
                  >
                    <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Compare Shortlist ({savedIds.length})</span>
                  </button>
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* ===================================================================
          SUBPAGE 2 — PROPERTY CATALOG & SPLIT-MAP SEARCH
         =================================================================== */}
      {activeView === 'catalog' && (
        <main className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-8 flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#DCD6CC] pb-5">
            <div>
              <span className="t-mono text-xs uppercase tracking-[0.16em] text-[#715B34]">
                Available Residences · {filteredResidences.length} Estates
              </span>
              <h1 className="t-display text-4xl sm:text-5xl font-normal text-[#161616] mt-1">
                Architectural Portfolio
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowMobileMap((v) => !v)}
                className="lg:hidden inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-[3px] bg-[#EAE5DC] border border-[#C9C1B5] text-xs font-semibold text-[#161616]"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>{showMobileMap ? 'Hide Map' : 'Show Map'}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/atelier-estates/compare')}
                className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-[3px] bg-[#161616] text-[#F9F8F6] text-xs font-semibold hover:bg-[#32302A] transition-colors"
              >
                <ArrowLeftRight className="w-3.5 h-3.5 text-[#B59A6D]" />
                <span>Compare Selected ({savedIds.length})</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {COLLECTIONS.map((col) => (
              <button
                key={col}
                type="button"
                onClick={() => setCollection(col)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                  collection === col
                    ? 'bg-[#161616] text-[#F9F8F6] border-[#161616]'
                    : 'bg-white text-[#494740] border-[#DCD6CC] hover:border-[#161616]'
                }`}
              >
                {col}
              </button>
            ))}
            <div className="relative ml-auto w-full sm:w-60">
              <Search className="w-3.5 h-3.5 text-[#494740] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by city or title..."
                className="w-full pl-8 pr-3 py-1.5 rounded-[3px] bg-white border border-[#DCD6CC] text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Property cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {filteredResidences.map((res) => {
                const isSaved = savedIds.includes(res.id);
                const isFocused = mapFocused.id === res.id;
                return (
                  <article
                    key={res.id}
                    onMouseEnter={() => setSelectedMapId(res.id)}
                    className={`bg-white border rounded-[3px] overflow-hidden flex flex-col transition-colors ${
                      isFocused ? 'border-[#161616]' : 'border-[#DCD6CC]'
                    }`}
                  >
                    <div className="relative aspect-[4/3] bg-[#EAE5DC]">
                      <MediaImage
                        src={res.image}
                        alt={res.title}
                        fallbackTone="atelier"
                        fallbackLabel={res.title}
                        className={`w-full h-full object-cover ${lightCfg.filterClass}`}
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 pointer-events-none"
                        style={{ background: lightCfg.overlay }}
                      />
                      <button
                        type="button"
                        onClick={() => toggleSaved(res)}
                        aria-label={`Toggle save ${res.title}`}
                        className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full border flex items-center justify-center ${
                          isSaved
                            ? 'bg-[#B59A6D] text-[#161616] border-[#B59A6D]'
                            : 'bg-[#161616]/65 text-white border-white/25'
                        }`}
                      >
                        <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                      </button>
                      <span className="t-mono text-[10px] px-2.5 py-1 bg-[#161616]/85 text-[#F2DEC0] absolute bottom-2.5 left-2.5">
                        Virtual Tour
                      </span>
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <span className="t-mono text-[10px] uppercase tracking-[0.12em] text-[#715B34]">
                          {res.location}
                        </span>
                        <h2 className="t-headline text-2xl font-normal text-[#161616]">
                          {res.title}
                        </h2>
                        <div className="t-mono text-sm font-medium text-[#161616] mt-1">
                          {formatPrice(res.priceUSD)}
                        </div>
                        <div className="t-mono text-[11px] text-[#494740]">
                          {res.beds} Beds · {res.baths} Baths · {formatArea(res.sqft)}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => launchTour(res.id, 'single')}
                        className="w-full py-2.5 min-h-[40px] rounded-[3px] bg-[#161616] text-[#F9F8F6] text-xs font-semibold hover:bg-[#32302A] transition-colors"
                      >
                        Take Virtual Tour
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Interactive Split-Map Spatial Locator */}
            <aside
              className={`lg:col-span-5 lg:sticky lg:top-24 ${
                showMobileMap ? 'block' : 'hidden lg:block'
              }`}
            >
              <div className="rounded-[3px] border border-[#DCD6CC] bg-[#EAE5DC] overflow-hidden">
                <div
                  className="relative h-80 sm:h-96 w-full"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(22,22,22,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(22,22,22,0.06) 1px, transparent 1px)',
                    backgroundSize: '32px 32px',
                  }}
                >
                  <span className="t-mono text-[10px] uppercase tracking-[0.16em] text-[#715B34] bg-[#F9F8F6]/95 border border-[#DCD6CC] px-2.5 py-1 absolute top-3 left-3">
                    Residence Locations
                  </span>
                  {filteredResidences.map((res) => {
                    const active = res.id === mapFocused.id;
                    return (
                      <button
                        key={res.id}
                        type="button"
                        onClick={() => setSelectedMapId(res.id)}
                        style={{ left: `${res.mapX}%`, top: `${res.mapY}%` }}
                        className={`t-mono absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 rounded-full text-[11px] font-medium border shadow-md transition-transform ${
                          active
                            ? 'bg-[#161616] text-[#B59A6D] border-[#B59A6D] scale-110 z-20'
                            : 'bg-[#F9F8F6] text-[#161616] border-[#161616]/40 hover:scale-105 z-10'
                        }`}
                      >
                        {CURRENCY_SYMBOL[currency]}
                        {((res.priceUSD * CURRENCY_RATE[currency]) / 1_000_000).toFixed(1)}M
                      </button>
                    );
                  })}
                </div>

                {/* Focused Pin Preview Card */}
                <div className="bg-white border-t border-[#DCD6CC] p-4 flex gap-4 items-center">
                  <div
                    key={mapFocused.id}
                    className="w-24 aspect-[4/3] bg-[#EAE5DC] shrink-0 overflow-hidden panel-fade-up"
                  >
                    <MediaImage
                      src={mapFocused.image}
                      alt={mapFocused.title}
                      fallbackTone="atelier"
                      fallbackLabel={mapFocused.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="t-mono text-[10px] text-[#715B34]">{mapFocused.location}</div>
                    <div className="t-headline text-xl text-[#161616] truncate">
                      {mapFocused.title}
                    </div>
                    <div className="t-mono text-xs text-[#494740]">
                      {formatPrice(mapFocused.priceUSD)} · {formatArea(mapFocused.sqft)}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => launchTour(mapFocused.id, 'single')}
                    className="px-4 py-2.5 min-h-[40px] rounded-[3px] bg-[#161616] text-[#B59A6D] text-xs font-semibold shrink-0 hover:bg-[#32302A] transition-colors"
                  >
                    Start Tour
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </main>
      )}

      {/* ===================================================================
          SUBPAGE 3 — SIDE-BY-SIDE PROPERTY COMPARISON MATRIX
         =================================================================== */}
      {activeView === 'compare' && (
        <main className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-10 flex flex-col gap-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#DCD6CC] pb-5">
            <div>
              <button
                type="button"
                onClick={() => onNavigate('/atelier-estates/catalog')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#715B34] hover:text-[#161616] mb-2"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Catalog</span>
              </button>
              <h1 className="t-display text-4xl sm:text-5xl font-normal text-[#161616]">
                Side-by-Side Property Comparison
              </h1>
            </div>
            <span className="t-mono text-xs uppercase tracking-[0.14em] text-[#715B34]">
              {comparedResidences.length} Shortlisted Residences
            </span>
          </div>

          {/* Quick toggle chips to include/exclude any of the 6 residences */}
          <div className="flex flex-wrap items-center gap-2">
            {ATELIER_RESIDENCES.map((res) => {
              const active = savedIds.includes(res.id);
              return (
                <button
                  key={res.id}
                  type="button"
                  onClick={() => toggleSaved(res)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                    active
                      ? 'bg-[#161616] text-[#B59A6D] border-[#161616]'
                      : 'bg-white text-[#494740] border-[#DCD6CC] hover:border-[#161616]'
                  }`}
                >
                  {active ? '✓ ' : '+ '}
                  {res.title}
                </button>
              );
            })}
          </div>

          {comparedResidences.length === 0 ? (
            <div className="bg-white border border-[#DCD6CC] p-12 text-center">
              <p className="text-sm text-[#494740]">
                Select one or more residences above to build the architectural matrix.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto bg-white border border-[#DCD6CC] rounded-[3px]">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#DCD6CC] bg-[#F5F0E7]">
                    <th className="p-5 w-52 t-mono text-xs uppercase tracking-[0.12em] text-[#715B34] align-bottom">
                      Specification
                    </th>
                    {comparedResidences.map((res) => (
                      <th key={res.id} className="p-5 border-l border-[#DCD6CC] align-top min-w-[220px]">
                        <div className="aspect-[4/3] mb-3 overflow-hidden bg-[#EAE5DC]">
                          <MediaImage
                            src={res.image}
                            alt={res.title}
                            fallbackTone="atelier"
                            fallbackLabel={res.title}
                            className={`w-full h-full object-cover ${lightCfg.filterClass}`}
                          />
                        </div>
                        <div className="t-mono text-[10px] uppercase tracking-[0.12em] text-[#715B34]">
                          {res.location}
                        </div>
                        <div className="t-headline text-2xl font-normal text-[#161616]">
                          {res.title}
                        </div>
                        <button
                          type="button"
                          onClick={() => launchTour(res.id, 'single')}
                          className="mt-3 w-full py-2.5 min-h-[40px] rounded-[3px] bg-[#161616] text-[#F9F8F6] text-xs font-semibold hover:bg-[#32302A] transition-colors"
                        >
                          Take Virtual Tour
                        </button>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    { label: 'Total Price', render: (r: AtelierResidence) => formatPrice(r.priceUSD), mono: true },
                    {
                      label: unit === 'sqm' ? 'Price / Sq M' : 'Price / Sq Ft',
                      render: (r: AtelierResidence) => formatPricePerArea(r.priceUSD, r.sqft),
                      mono: true,
                    },
                    {
                      label: 'Bedrooms / Bathrooms',
                      render: (r: AtelierResidence) => `${r.beds} Beds · ${r.baths} Baths`,
                      mono: true,
                    },
                    {
                      label: 'Interior & Lot',
                      render: (r: AtelierResidence) => `${formatArea(r.sqft)} · ${r.lot}`,
                      mono: true,
                    },
                    { label: 'Year Built', render: (r: AtelierResidence) => String(r.yearBuilt), mono: true },
                    { label: 'Architectural Style', render: (r: AtelierResidence) => r.style, mono: false },
                    {
                      label: 'Monthly HOA / Taxes',
                      render: (r: AtelierResidence) =>
                        `${formatPrice(r.hoaMonthly)} HOA · ${formatPrice(r.taxMonthly)} / mo Tax`,
                      mono: true,
                    },
                    {
                      label: 'Lutron Smart Lighting',
                      render: (r: AtelierResidence) =>
                        r.lutron ? (
                          <Check className="w-4 h-4 text-[#2E6F40]" aria-label="Included" />
                        ) : (
                          <Minus className="w-4 h-4 text-[#88726D]" aria-label="Not included" />
                        ),
                      mono: false,
                    },
                    {
                      label: 'Temperature Wine Cellar',
                      render: (r: AtelierResidence) =>
                        r.wineCellar ? (
                          <Check className="w-4 h-4 text-[#2E6F40]" aria-label="Included" />
                        ) : (
                          <Minus className="w-4 h-4 text-[#88726D]" aria-label="Not included" />
                        ),
                      mono: false,
                    },
                    {
                      label: 'Private Yacht Dock / Pool',
                      render: (r: AtelierResidence) => r.amenity,
                      mono: false,
                    },
                  ].map((row) => (
                    <tr key={row.label} className="border-b border-[#DCD6CC] last:border-b-0">
                      <th className="p-4 text-xs font-semibold text-[#494740] bg-[#F9F8F6]">
                        {row.label}
                      </th>
                      {comparedResidences.map((res) => (
                        <td
                          key={res.id}
                          className={`p-4 border-l border-[#DCD6CC] text-[#161616] ${
                            row.mono ? 't-mono text-xs' : 'text-xs'
                          }`}
                        >
                          {row.render(res)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </main>
      )}

      {/* ===================================================================
          SUBPAGE 4 — LIVE 3D VIRTUAL TOUR ENGINE (100vh Spatial Obsidian HUD)
         =================================================================== */}
      {activeView === 'tour' && (
        <main className="w-full min-h-[calc(100svh-4rem)] bg-[#161616] text-[#F9F8F6] flex flex-col">
          {/* Sub-toolbar */}
          <div className="max-w-[1440px] w-full mx-auto px-4 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-3 border-b border-white/15">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/atelier-estates/catalog')}
                className="inline-flex items-center gap-2 px-3.5 min-h-[40px] rounded-[3px] bg-white/12 hover:bg-white/22 border border-white/30 text-xs font-medium text-white transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Properties</span>
              </button>
              <div className="inline-flex rounded-full bg-white/10 p-1 border border-white/25">
                <button
                  type="button"
                  onClick={() => setTourMode('single')}
                  className={`px-3.5 min-h-[34px] rounded-full text-xs font-semibold transition-colors ${
                    tourMode === 'single' ? 'bg-[#B59A6D] text-[#161616]' : 'text-white hover:bg-white/10'
                  }`}
                >
                  Single Estate
                </button>
                <button
                  type="button"
                  onClick={() => setTourMode('all-live')}
                  className={`inline-flex items-center gap-1.5 px-3.5 min-h-[34px] rounded-full text-xs font-semibold transition-colors ${
                    tourMode === 'all-live' ? 'bg-[#B59A6D] text-[#161616]' : 'text-white hover:bg-white/10'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>All Estates</span>
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {LIGHTING_ORDER.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setLighting(m)}
                  className={`px-3.5 min-h-[38px] rounded-full text-xs font-medium border transition-colors ${
                    lighting === m
                      ? 'bg-[#B59A6D] border-[#B59A6D] text-[#161616] font-semibold'
                      : 'bg-white/10 border-white/28 text-white hover:bg-white/20'
                  }`}
                >
                  {LIGHTING_META[m].label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setTourAutoWalk((v) => !v)}
                className="inline-flex items-center gap-1.5 px-4 min-h-[38px] rounded-full bg-white/14 hover:bg-white/24 border border-white/32 text-xs font-semibold text-white transition-colors"
              >
                {tourAutoWalk ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{tourAutoWalk ? 'Pause Tour' : 'Auto-Walk'}</span>
              </button>
            </div>
          </div>

          {tourMode === 'all-live' ? (
            <section className="max-w-[1440px] w-full mx-auto px-4 sm:px-8 py-6 flex flex-col gap-5">
              <h1 className="t-headline text-3xl sm:text-4xl font-normal text-white">
                All Residences
              </h1>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {ATELIER_RESIDENCES.map((house, hIdx) => {
                  const rIdx = (allLiveTick + hIdx) % house.rooms.length;
                  const room = house.rooms[rIdx];
                  return (
                    <button
                      key={house.id}
                      type="button"
                      onClick={() => launchTour(house.id, 'single')}
                      className="group text-left rounded-[3px] overflow-hidden border border-white/20 hover:border-[#B59A6D] bg-[#24221D] transition-colors flex flex-col"
                    >
                      <div className="relative aspect-video overflow-hidden bg-[#1D1C16]">
                        <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                          {house.rooms.map((rm, rmIdx) => {
                            const isRoomActive = rmIdx === rIdx;
                            return (
                              <div
                                key={`${house.id}-${rm.id}`}
                                aria-hidden={!isRoomActive}
                                className={`absolute inset-0 will-change-[opacity,transform] transition-[opacity,transform] duration-700 ease-out ${
                                  isRoomActive
                                    ? 'opacity-100 scale-100 z-[5]'
                                    : 'opacity-0 scale-[1.03] z-0 pointer-events-none'
                                }`}
                              >
                                <MediaImage
                                  src={rm.img}
                                  alt={`${house.title} — ${rm.label}`}
                                  priority={rmIdx === 0 || isRoomActive}
                                  fallbackTone="atelier"
                                  fallbackLabel={`${house.title} · ${rm.label}`}
                                  className={`w-full h-full object-cover ${lightCfg.filterClass}`}
                                />
                              </div>
                            );
                          })}
                        </div>
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 z-10 pointer-events-none"
                          style={{ background: lightCfg.overlay }}
                        />
                        <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-[#161616]/90 via-transparent to-transparent" />
                        <span className="t-mono text-[11px] font-medium px-2.5 py-1 bg-[#161616]/85 text-[#F2DEC0] border border-[#B59A6D]/50 absolute top-2.5 left-2.5 z-20">
                          {room.label}
                        </span>
                        <div className="absolute inset-x-0 bottom-0 z-20 p-4 flex items-end justify-between gap-2">
                          <div>
                            <div className="t-headline text-2xl text-white leading-tight">
                              {house.title}
                            </div>
                            <div className="t-mono text-[11px] text-[#DEDAD1]">
                              {house.location} · {formatPrice(house.priceUSD)}
                            </div>
                          </div>
                          <span className="px-3 py-1.5 rounded-[3px] bg-[#B59A6D] text-[#161616] text-xs font-semibold shrink-0">
                            Tour →
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          ) : (
            <section className="max-w-[1440px] w-full mx-auto px-4 sm:px-8 py-5 flex flex-col gap-4 flex-1">
              {/* Residence selector strip */}
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                {ATELIER_RESIDENCES.map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => {
                      setTourHouseId(h.id);
                      setTourRoomIdx(0);
                    }}
                    className={`whitespace-nowrap shrink-0 px-4 min-h-[38px] rounded-[3px] text-xs border transition-colors ${
                      h.id === activeTourHouse.id
                        ? 'bg-[#B59A6D] text-[#161616] border-[#B59A6D] font-semibold'
                        : 'bg-[#24221D] text-white border-white/25 hover:border-[#B59A6D]'
                    }`}
                  >
                    {h.title}
                  </button>
                ))}
              </div>

              {/* Dual-layer spatial viewport */}
              <div className="relative w-full aspect-[16/10] sm:aspect-video max-h-[68vh] rounded-[4px] overflow-hidden border border-white/25 bg-[#1D1C16]">
                {activeTourHouse.rooms.map((room, idx) => {
                  const isActive = idx === tourRoomIdx;
                  return (
                    <div
                      key={`${activeTourHouse.id}-${room.id}`}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 will-change-[opacity] transition-opacity duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isActive ? 'opacity-100 z-[5]' : 'opacity-0 z-0 pointer-events-none'
                      }`}
                    >
                      <div
                        className="w-full h-full will-change-transform transition-transform duration-1000 ease-out"
                        style={{
                          transform: isActive
                            ? ROOM_CAMERA_TRANSFORMS[idx % ROOM_CAMERA_TRANSFORMS.length]
                            : 'scale(1.0)',
                        }}
                      >
                        <MediaImage
                          src={room.img}
                          alt={`${activeTourHouse.title} — ${room.specTitle}`}
                          priority={idx === 0 || isActive}
                          fallbackTone="atelier"
                          fallbackLabel={`${activeTourHouse.title} — ${room.specTitle}`}
                          className={`w-full h-full object-cover ${lightCfg.filterClass}`}
                        />
                      </div>
                    </div>
                  );
                })}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 z-10 pointer-events-none transition-all duration-500"
                  style={{ background: lightCfg.overlay }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-t from-[#161616]/90 via-transparent to-[#161616]/35"
                />

                {/* Top-left title & lighting HUD */}
                <div className="absolute top-4 left-4 z-20 rounded-[4px] bg-[#161616]/82 backdrop-blur-xl border border-white/25 px-4 py-2.5">
                  <div className="t-mono text-[10px] uppercase tracking-[0.14em] text-[#B59A6D]">
                    {activeTourHouse.collection} · {lightCfg.label}
                  </div>
                  <div className="t-headline text-2xl text-white leading-tight">
                    {activeTourHouse.title}
                  </div>
                  <div className="t-mono text-[11px] text-[#DEDAD1]">
                    {activeTourHouse.location} · {formatPrice(activeTourHouse.priceUSD)}
                  </div>
                </div>

                {/* Previous / Next Room buttons */}
                <button
                  type="button"
                  onClick={() => {
                    setTourAutoWalk(false);
                    setTourRoomIdx(
                      (idx) => (idx - 1 + activeTourHouse.rooms.length) % activeTourHouse.rooms.length
                    );
                  }}
                  aria-label="Previous room"
                  className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#161616]/82 hover:bg-[#161616] border-2 border-white/35 text-white flex items-center justify-center shadow-lg transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTourAutoWalk(false);
                    setTourRoomIdx((idx) => (idx + 1) % activeTourHouse.rooms.length);
                  }}
                  aria-label="Next room"
                  className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#161616]/82 hover:bg-[#161616] border-2 border-white/35 text-white flex items-center justify-center shadow-lg transition-colors"
                >
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                {/* Interactive room detail toggle */}
                <button
                  type="button"
                  onClick={() => setHotspotOpen((v) => !v)}
                  aria-label="Toggle room details"
                  title="Show or hide room details"
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#161616]/82 border-2 border-[#B59A6D] text-[#B59A6D] flex items-center justify-center shadow-xl hover:scale-110 transition-transform"
                >
                  <Eye className="w-4 h-4" />
                </button>

                {hotspotOpen && (
                  <div className="absolute bottom-20 left-4 sm:left-6 z-20 max-w-sm rounded-[4px] bg-[#161616]/88 backdrop-blur-xl border border-white/25 p-4 panel-fade-up">
                    <div className="flex items-center justify-between gap-2">
                      <span className="t-mono text-[10px] uppercase tracking-[0.14em] text-[#B59A6D]">
                        {activeTourHouse.rooms[tourRoomIdx].dims}
                      </span>
                      <button
                        type="button"
                        onClick={() => setHotspotOpen(false)}
                        aria-label="Hide details"
                        className="text-white/80 hover:text-white"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <h2 className="t-headline text-xl text-white mt-0.5">
                      {activeTourHouse.rooms[tourRoomIdx].specTitle}
                    </h2>
                    <p className="text-xs text-[#EAE5DC]/90 mt-1">
                      {activeTourHouse.rooms[tourRoomIdx].specDesc}
                    </p>
                  </div>
                )}

                {/* Bottom frosted-glass room-teleport dock */}
                <div className="absolute inset-x-0 bottom-3 px-4 z-20 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar rounded-full bg-[#161616]/88 backdrop-blur-xl border border-white/25 p-1.5">
                    {activeTourHouse.rooms.map((room, idx) => (
                      <button
                        key={room.id}
                        type="button"
                        onClick={() => {
                          setTourRoomIdx(idx);
                          setTourAutoWalk(false);
                        }}
                        className={`whitespace-nowrap shrink-0 px-3.5 min-h-[34px] rounded-full text-xs font-medium transition-colors ${
                          idx === tourRoomIdx
                            ? 'bg-[#B59A6D] text-[#161616] font-semibold'
                            : 'text-white hover:bg-white/15'
                        }`}
                      >
                        {room.label}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => openAdvisory(activeTourHouse.title)}
                    className="hidden md:inline-flex items-center shrink-0 px-5 min-h-[42px] rounded-full bg-[#F9F8F6] text-[#161616] text-xs font-semibold hover:bg-[#EAE5DC] shadow-lg transition-colors"
                  >
                    Schedule Private Viewing
                  </button>
                </div>
              </div>
            </section>
          )}
        </main>
      )}

      {/* Private Advisory Modal */}
      {advisoryOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Private architectural advisory inquiry"
          onClick={() => setAdvisoryOpen(false)}
          className="fixed inset-0 z-[76] bg-[#161616]/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-[3px] bg-[#F9F8F6] text-[#161616] border border-[#DCD6CC] p-6 sm:p-8 relative panel-fade-up"
          >
            <button
              type="button"
              onClick={() => setAdvisoryOpen(false)}
              aria-label="Close advisory form"
              className="absolute top-4 right-4 w-8 h-8 border border-[#DCD6CC] flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
            {advisorySent ? (
              <div className="text-center py-6 flex flex-col items-center gap-3">
                <CheckCircle2 className="w-10 h-10 text-[#2E6F40]" />
                <h2 className="t-headline text-3xl">Dossier Request Confirmed</h2>
                <p className="text-xs text-[#494740]">
                  Elena Vance&apos;s office has registered your confidential inquiry for{' '}
                  <strong>{advisoryResidence}</strong>.
                </p>
              </div>
            ) : (
              <form onSubmit={handleAdvisorySubmit} className="flex flex-col gap-4">
                <div>
                  <span className="t-mono text-[10px] uppercase tracking-[0.16em] text-[#715B34]">
                    Private Advisory · {advisoryResidence}
                  </span>
                  <h2 className="t-headline text-3xl mt-0.5">Schedule Private Viewing</h2>
                </div>
                <input
                  required
                  type="text"
                  value={advisoryName}
                  onChange={(e) => setAdvisoryName(e.target.value)}
                  placeholder="Principal or advisor full name"
                  className="px-3.5 py-2.5 bg-white border border-[#DCD6CC] text-sm"
                />
                <input
                  required
                  type="email"
                  value={advisoryEmail}
                  onChange={(e) => setAdvisoryEmail(e.target.value)}
                  placeholder="Confidential email address"
                  className="px-3.5 py-2.5 bg-white border border-[#DCD6CC] text-sm"
                />
                <textarea
                  rows={3}
                  value={advisoryMessage}
                  onChange={(e) => setAdvisoryMessage(e.target.value)}
                  placeholder="Preferred viewing dates, currency, or live architect briefing request..."
                  className="px-3.5 py-2.5 bg-white border border-[#DCD6CC] text-sm"
                />
                <button
                  type="submit"
                  className="py-3 bg-[#161616] text-[#F9F8F6] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#32302A]"
                >
                  Request Private Dossier
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
