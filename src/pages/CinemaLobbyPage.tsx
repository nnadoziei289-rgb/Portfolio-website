import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  LayoutGrid,
  User,
} from 'lucide-react';
import {
  ArrowForwardIcon,
  Code2,
  Compass,
  Gauge,
  Globe,
  Handshake,
  Lightbulb,
  Pause,
  PenLine,
  Play,
  PlayCircle,
  Rocket,
  Sparkles,
  Terminal,
  TrendingUp,
} from '../components/Icons';
import { MediaImage } from '../components/MediaImage';
import {
  PageRoute,
  PORTRAIT_IMAGE,
  PORTRAIT_ORIGINAL,
  PROFILE_CYCLE_MS,
  REEL_INTERVAL_MS,
  SITE_SHOWCASES,
} from '../data/portfolio';
import { SIZZLE_STATIC } from '../data/sizzleData';

interface CinemaLobbyPageProps {
  onNavigate: (route: PageRoute, options?: { keepTour?: boolean }) => void;
  onStartLiveTour: (startRoute?: PageRoute) => void;
  tourActive: boolean;
  zoomOpen: boolean;
}

const PROFILE_TABS = [
  {
    id: 0,
    label: '1. Skills',
    activeClass:
      'profile-tab bg-[#D6D4FF] text-[#1A146B] shadow-[0_6px_20px_rgba(195,192,255,0.34)]',
    counterTint: 'text-[#C3C0FF]',
  },
  {
    id: 1,
    label: '2. Professional Characteristics',
    activeClass:
      'profile-tab bg-[#EAD0A4] text-[#3A2808] shadow-[0_6px_20px_rgba(224,194,146,0.32)]',
    counterTint: 'text-[#E0C292]',
  },
  {
    id: 2,
    label: '3. Tools',
    activeClass:
      'profile-tab bg-[#7EDBF9] text-[#023446] shadow-[0_6px_20px_rgba(108,211,247,0.32)]',
    counterTint: 'text-[#6CD3F7]',
  },
] as const;

const PROFILE_TAB_INACTIVE =
  'profile-tab text-[#D5DCF9] hover:text-white hover:bg-white/12';

const FILMSTRIP_BADGE_ACTIVE = [
  'text-[#DDD9FF]',
  'text-[#73FCE5]',
  'text-[#F3D5A5]',
  'text-[#7EE8B0]',
] as const;

const FILMSTRIP_ACCENT_CLASSES = [
  'liquid-accent-indigo',
  'liquid-accent-mint',
  'liquid-accent-gold',
  'liquid-accent-emerald',
] as const;

const SCENE_CTA_CLASSES = [
  'bg-[#C6C0FF] text-[#2600A1] hover:opacity-90',
  'bg-[#49FCDE] text-[#00382F] hover:opacity-90',
  'bg-[#E0C292] text-[#3F2D0A] hover:opacity-90',
  'bg-[#5CD995] text-[#00391D] hover:opacity-90',
] as const;

interface WorksMenuProps {
  onSelectProfile: () => void;
  onNavigate: (route: PageRoute) => void;
  align?: 'right' | 'left';
  placement?: 'below' | 'above';
  variant?: 'theatre' | 'topbar';
}

function WorksMenuDropdown({
  onSelectProfile,
  onNavigate,
  align = 'right',
  placement = 'below',
  variant = 'theatre',
}: WorksMenuProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown, true);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown, true);
    };
  }, [open]);

  const positionClass = `${placement === 'above' ? 'bottom-full mb-3' : 'top-full mt-2.5'} ${
    align === 'right' ? 'right-0' : 'left-0'
  }`;

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={`inline-flex items-center gap-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${
          variant === 'theatre'
            ? open
              ? 'px-4 py-2 min-h-[42px] bg-[#C3C0FF] text-[#18008F] font-semibold border border-[#C3C0FF]'
              : 'px-4 py-2 min-h-[42px] bg-white/12 hover:bg-white/22 text-white border border-white/28 backdrop-blur-xl'
            : open
              ? 'px-4 py-2 min-h-[40px] bg-[#C3C0FF] text-[#18008F] font-semibold border border-[#C3C0FF]'
              : 'px-4 py-2 min-h-[40px] bg-white/12 hover:bg-white/22 text-white border border-white/28 backdrop-blur-xl'
        }`}
      >
        <LayoutGrid className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>My Works</span>
        <ChevronDown
          className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Profile and showcase websites"
          className={`works-popover-enter absolute ${positionClass} z-50 w-[min(92vw,370px)] rounded-3xl bg-[#10173A]/92 border border-white/28 shadow-[inset_0_1px_1px_rgba(255,255,255,0.48),0_28px_70px_rgba(3,6,22,0.84)] backdrop-blur-2xl backdrop-saturate-150 p-3.5 flex flex-col gap-2.5`}
        >
          <div className="flex items-center justify-between px-1.5 pb-1 border-b border-white/15">
            <span className="t-mono text-[10px] uppercase tracking-[0.18em] text-[#C3C0FF]">
              Profile &amp; Works
            </span>
            <span className="t-mono text-[10px] text-[#D0D7F7]">Choose a site</span>
          </div>

          {/* Profile & Showcase Wall row */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setOpen(false);
                onSelectProfile();
              }}
              className="flex items-center gap-2 px-3 py-2.5 rounded-2xl bg-gradient-to-br from-white/16 via-[#5C6EE6]/14 to-white/6 hover:from-white/24 hover:via-[#6E80F2]/20 border border-white/26 shadow-[inset_0_1px_1px_rgba(255,255,255,0.55)] backdrop-blur-xl text-left text-xs text-[#F4F6FF] transition-all"
            >
              <span className="liquid-icon-badge liquid-accent-indigo w-8 h-8 rounded-[11px] text-[#EAE8FF]">
                <User className="w-4 h-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <div className="font-medium truncate">My Profile</div>
                <div className="text-[10px] text-[#D3DAF8] truncate">Capabilities</div>
              </div>
            </button>
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setOpen(false);
                onNavigate('/cinema-room');
              }}
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-2xl bg-gradient-to-br from-white/16 via-[#6CD3F7]/14 to-white/6 hover:from-white/24 hover:via-[#6CD3F7]/22 border border-white/26 shadow-[inset_0_1px_1px_rgba(255,255,255,0.55)] backdrop-blur-xl text-left text-xs text-[#F4F6FF] transition-all"
            >
              <span className="liquid-icon-badge liquid-accent-cyan w-8 h-8 rounded-[11px] text-[#B5EEFF]">
                <LayoutGrid className="w-4 h-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <div className="font-medium truncate">Showcase Wall</div>
                <div className="text-[10px] text-[#CFD6F6] truncate">All 4 Projects</div>
              </div>
            </button>
          </div>

          <div className="pt-0.5 flex flex-col gap-2">
            {/* 1. Veronica Sells */}
            <button
              type="button"
              role="menuitem"
              data-theme="veronica"
              onClick={() => {
                setOpen(false);
                onNavigate('/veronica-sells');
              }}
              className="group w-full text-left rounded-2xl px-4 py-3 bg-gradient-to-r from-[#110F2F] via-[#1E1C3C] to-[#2B2466] border border-[#C6C0FF]/45 hover:border-[#C6C0FF] shadow-[0_6px_20px_rgba(17,15,47,0.45)] transition-all flex items-center justify-between gap-3"
            >
              <div className="min-w-0 flex flex-col gap-0.5">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FFB4A2]">
                  E-Commerce Storefront
                </span>
                <span className="t-headline text-lg font-bold leading-tight text-[#C6C0FF] truncate">
                  Veronica Sells
                </span>
                <span className="text-[11px] text-[#E3DFFF]/80 truncate">
                  Shop · Product Details · Checkout
                </span>
              </div>
              <span className="w-8 h-8 rounded-full bg-[#C6C0FF] text-[#2600A1] flex items-center justify-center shrink-0 group-hover:translate-x-0.5 transition-transform">
                <ArrowForwardIcon className="w-4 h-4" />
              </span>
            </button>

            {/* 2. FunnelMint — Emerald Obsidian SaaS (#0D1513, #49FCDE, Wix Madefor Display) */}
            <button
              type="button"
              role="menuitem"
              data-theme="funnelmint"
              onClick={() => {
                setOpen(false);
                onNavigate('/funnelmint');
              }}
              className="group w-full text-left rounded-xl px-4 py-3 bg-gradient-to-r from-[#0D1513] via-[#102621] to-[#114239] border border-[#49FCDE]/45 hover:border-[#49FCDE] shadow-[0_6px_20px_rgba(13,21,19,0.5)] transition-all flex items-center justify-between gap-3"
            >
              <div className="min-w-0 flex flex-col gap-0.5">
                <span className="t-mono text-[10px] uppercase tracking-[0.12em] text-[#49FCDE]/85">
                  SaaS Platform
                </span>
                <span className="t-headline text-lg font-semibold leading-tight text-[#DCE4E1] group-hover:text-[#49FCDE] transition-colors truncate">
                  FunnelMint
                </span>
                <span className="text-[11px] text-[#B7C9C3] truncate">
                  Analytics · Solutions · Pricing
                </span>
              </div>
              <span className="w-8 h-8 rounded-lg bg-[#49FCDE] text-[#00382F] flex items-center justify-center shrink-0 group-hover:translate-x-0.5 transition-transform">
                <ArrowForwardIcon className="w-4 h-4" />
              </span>
            </button>

            {/* 3. Sizzle Hut — Roasted Timber & Terracotta Ember (#2A1B12, #5C1809, #E69968) */}
            <button
              type="button"
              role="menuitem"
              data-theme="sizzle"
              onClick={() => {
                setOpen(false);
                onNavigate('/sizzle-hut');
              }}
              className="group w-full text-left rounded-xl px-4 py-3 bg-gradient-to-r from-[#2A1B12] via-[#5C1809] to-[#7A2E1D] border border-[#E69968]/50 hover:border-[#E69968] shadow-[0_6px_20px_rgba(42,27,18,0.45)] transition-all flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src={SIZZLE_STATIC.logo}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="w-9 h-9 rounded-full object-cover border border-[#E69968]/60 shrink-0"
                />
                <div className="min-w-0 flex flex-col">
                  <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#E69968]">
                    Wood-Fired Kitchen
                  </span>
                  <span className="t-headline text-xl font-bold leading-tight text-[#FFF8F5] truncate">
                    Sizzle Hut
                  </span>
                  <span className="text-[11px] text-[#F2DFD5]/85 truncate">
                    Menu · Order Online · Reservations
                  </span>
                </div>
              </div>
              <span className="w-8 h-8 rounded-[10px] bg-[#D7755F] text-[#1C110B] flex items-center justify-center shrink-0 group-hover:translate-x-0.5 transition-transform">
                <ArrowForwardIcon className="w-4 h-4" />
              </span>
            </button>

            {/* 4. Atelier Estates — Architectural Obsidian & Aged Brass (#161616, #B59A6D) */}
            <button
              type="button"
              role="menuitem"
              data-theme="atelier"
              onClick={() => {
                setOpen(false);
                onNavigate('/atelier-estates');
              }}
              className="group w-full text-left rounded-[4px] px-4 py-3 bg-gradient-to-r from-[#161616] via-[#24211B] to-[#342C1F] border border-[#B59A6D]/50 hover:border-[#B59A6D] shadow-[0_6px_20px_rgba(0,0,0,0.42)] transition-all flex items-center justify-between gap-3"
            >
              <div className="min-w-0 flex flex-col gap-0.5">
                <span className="t-mono text-[10px] uppercase tracking-[0.16em] text-[#B59A6D]">
                  Luxury Real Estate
                </span>
                <span className="t-headline text-[21px] font-normal leading-tight text-[#F9F8F6] truncate">
                  Atelier Estates
                </span>
                <span className="text-[11px] text-[#EAE5DC]/80 truncate">
                  Residences · Compare · Virtual Tours
                </span>
              </div>
              <span className="w-8 h-8 rounded-[3px] bg-[#B59A6D] text-[#161616] flex items-center justify-center shrink-0 group-hover:translate-x-0.5 transition-transform">
                <ArrowForwardIcon className="w-4 h-4" />
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function CinemaLobbyPage({
  onNavigate,
  onStartLiveTour,
  tourActive,
  zoomOpen,
}: CinemaLobbyPageProps) {
  const [currentScene, setCurrentScene] = useState(0);
  const [exitingScene, setExitingScene] = useState<number | null>(null);
  const [imageCursors, setImageCursors] = useState<number[]>([0, 0, 0, 0]);
  const visitedOnceRef = useRef<boolean[]>([true, false, false, false]);

  const [isReelPlaying, setIsReelPlaying] = useState(true);
  const [isTheatreHovered, setIsTheatreHovered] = useState(false);
  const [progressTick, setProgressTick] = useState(0);

  const [profileTab, setProfileTab] = useState(0);
  const [isProfileHovered, setIsProfileHovered] = useState(false);
  const [profileResetKey, setProfileResetKey] = useState(0);

  const effectiveReelRunning = isReelPlaying && !isTheatreHovered && !tourActive && !zoomOpen;

  const selectScene = useCallback((nextIndex: number, userTriggered: boolean) => {
    const normalized = ((nextIndex % 4) + 4) % 4;
    setCurrentScene((prev) => {
      if (prev !== normalized) {
        setExitingScene(prev);
      }
      return normalized;
    });

    if (visitedOnceRef.current[normalized]) {
      setImageCursors((prev) => {
        const updated = [...prev];
        const poolLen = SITE_SHOWCASES[normalized].images.length;
        updated[normalized] = (updated[normalized] + 1) % poolLen;
        return updated;
      });
    } else {
      visitedOnceRef.current[normalized] = true;
    }

    setProgressTick((t) => t + 1);

    if (userTriggered) {
      setIsReelPlaying(false);
    }
  }, []);

  // Featured reel auto-transition interval
  useEffect(() => {
    if (!effectiveReelRunning) return;
    const id = window.setInterval(() => {
      setCurrentScene((prev) => {
        const next = (prev + 1) % 4;
        setExitingScene(prev);
        if (visitedOnceRef.current[next]) {
          setImageCursors((cursors) => {
            const updated = [...cursors];
            updated[next] = (updated[next] + 1) % SITE_SHOWCASES[next].images.length;
            return updated;
          });
        } else {
          visitedOnceRef.current[next] = true;
        }
        return next;
      });
      setProgressTick((t) => t + 1);
    }, REEL_INTERVAL_MS);

    return () => window.clearInterval(id);
  }, [effectiveReelRunning]);

  // Profile capabilities auto-cycle interval with hover pause & manual reset
  useEffect(() => {
    if (isProfileHovered || zoomOpen) return;
    const id = window.setInterval(() => {
      setProfileTab((prev) => (prev + 1) % 3);
    }, PROFILE_CYCLE_MS);

    return () => window.clearInterval(id);
  }, [isProfileHovered, zoomOpen, profileResetKey]);

  // Keyboard Left/Right scene navigation when Guided Tour & Directory are closed
  useEffect(() => {
    if (tourActive || zoomOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) {
        return;
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        selectScene(currentScene + 1, true);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        selectScene(currentScene - 1, true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [tourActive, zoomOpen, currentScene, selectScene]);

  const toggleReel = () => {
    setIsReelPlaying((prev) => {
      const next = !prev;
      if (next) setProgressTick((t) => t + 1);
      return next;
    });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const activeSite = SITE_SHOWCASES[currentScene];

  return (
    <div
      data-theme="lobby"
      className="min-h-screen w-full bg-[#0E1225] text-[#DEE1FB] pb-28 relative overflow-x-clip"
    >
      {/* Subtle sticky obsidian glass header */}
      <header className="sticky top-0 z-40 w-full bg-[#0E1225]/78 backdrop-blur-xl border-b border-white/8">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => scrollToSection('profile-hero')}
            className="flex items-center gap-2.5 text-left min-w-0"
          >
            <span className="w-2 h-2 rounded-full bg-[#34D399] shrink-0" aria-hidden="true" />
            <span className="t-headline text-lg sm:text-xl font-bold tracking-tight text-[#DEE1FB] truncate">
              NNADOZIE IKENNA
            </span>
          </button>

          <nav
            aria-label="Portfolio sections"
            className="hidden md:flex items-center gap-1.5"
          >
            <button
              type="button"
              onClick={() => scrollToSection('profile-hero')}
              className="px-3.5 py-2 min-h-[40px] rounded-full text-sm font-medium text-[#EEF0FF] hover:text-white hover:bg-white/12 transition-colors"
            >
              Profile
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('profile-menu-section')}
              className="px-3.5 py-2 min-h-[40px] rounded-full text-sm font-medium text-[#EEF0FF] hover:text-white hover:bg-white/12 transition-colors"
            >
              Skills &amp; Tools
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('cinema-theatre-wrapper')}
              className="px-3.5 py-2 min-h-[40px] rounded-full text-sm font-medium text-[#EEF0FF] hover:text-white hover:bg-white/12 transition-colors"
            >
              Featured Websites
            </button>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <WorksMenuDropdown
              variant="topbar"
              align="right"
              placement="below"
              onSelectProfile={() => scrollToSection('profile-hero')}
              onNavigate={(route) => onNavigate(route)}
            />
            <button
              type="button"
              onClick={() => onStartLiveTour('/')}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-full text-xs sm:text-sm font-semibold bg-[#6CD3F7] text-[#032632] hover:bg-[#8BE0FB] transition-colors shadow-sm"
            >
              <PlayCircle className="w-4 h-4" aria-hidden="true" />
              <span>Guided Tour</span>
            </button>
          </div>
        </div>
      </header>

      {/* =====================================================================
          1. TOP — FULL-SCREEN CLEAN PORTRAIT HERO
         ===================================================================== */}
      <section
        id="profile-hero"
        aria-label="NNADOZIE IKENNA Profile"
        className="relative w-full min-h-[calc(100svh-4rem)] flex flex-col justify-between overflow-hidden border-b border-white/8"
      >
        {/* Atmospheric nocturnal studio glow behind transparent cutout portrait */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(48% 58% at 50% 64%, rgba(99,112,224,0.26) 0%, rgba(108,211,247,0.12) 40%, rgba(14,18,37,0) 74%), linear-gradient(180deg, #0A0E24 0%, #111738 48%, #0E1225 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-[#0E1225] via-[#0E1225]/65 to-transparent"
        />

        <div className="relative z-10 max-w-[1360px] w-full mx-auto px-4 sm:px-6 flex-1 flex flex-col justify-between pt-7 sm:pt-9 pb-8 lg:pb-0">
          {/* Top centered name, occupation & description directly above the portrait */}
          <div className="flex flex-col items-center text-center gap-3 max-w-3xl mx-auto">
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#34D399]/14 border border-[#34D399]/45 text-[#4EEBA9] text-xs font-medium">
                <span className="w-2 h-2 rounded-full bg-[#34D399]" aria-hidden="true" />
                <span>Available for new projects</span>
              </div>
              <span className="t-mono text-[11px] uppercase tracking-[0.22em] text-[#E0C292]">
                Design &amp; Engineering Portfolio
              </span>
            </div>

            <div className="flex flex-col items-center gap-1.5">
              <h1 className="t-display text-4xl sm:text-5xl lg:text-6xl xl:text-[68px] font-bold leading-[1.04] tracking-[-0.02em] text-[#DEE1FB]">
                NNADOZIE IKENNA
              </h1>
              <p className="text-base sm:text-lg lg:text-xl text-[#6CD3F7]">
                Web Developer &amp; UI/UX Engineer
              </p>
            </div>

            <p className="text-sm sm:text-[15px] text-[#C7C4D8] leading-relaxed max-w-[52ch]">
              I design and build fast, responsive websites and interactive digital experiences
              crafted to turn everyday visitors into loyal customers.
            </p>
          </div>

          {/* Static transparent portrait directly underneath, flanked cleanly at base on desktop */}
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 items-end gap-6 lg:gap-4 mt-5 sm:mt-6">
            {/* Left glassy proof stats */}
            <div className="relative isolate lg:col-span-4 order-2 lg:order-1 flex flex-col items-center lg:items-start lg:pb-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 lg:left-0 lg:translate-x-0 w-96 h-40 opacity-65 -z-10"
                style={{
                  background:
                    'radial-gradient(closest-side, rgba(116,134,255,0.38) 0%, rgba(108,211,247,0.18) 55%, transparent 100%)',
                }}
              />
              <div className="grid grid-cols-3 gap-2.5 w-full max-w-md lg:max-w-sm">
                <div className="lovable-card liquid-accent-indigo rounded-2xl! px-3 py-3.5 text-center">
                  <div className="t-title tabular-nums tracking-tight text-xl sm:text-2xl text-[#DEDCFF]">
                    04
                  </div>
                  <div className="text-[11px] text-[#CFD6F6] mt-0.5">Live Sites</div>
                </div>
                <div className="lovable-card liquid-accent-cyan rounded-2xl! px-3 py-3.5 text-center">
                  <div className="t-title tabular-nums tracking-tight text-xl sm:text-2xl text-[#82DDFB]">
                    100%
                  </div>
                  <div className="text-[11px] text-[#CFD6F6] mt-0.5">Responsive</div>
                </div>
                <div className="lovable-card liquid-accent-gold rounded-2xl! px-3 py-3.5 text-center">
                  <div className="t-title tabular-nums tracking-tight text-xl sm:text-2xl text-[#F0D4A6]">
                    12+
                  </div>
                  <div className="text-[11px] text-[#CFD6F6] mt-0.5">Pages Built</div>
                </div>
              </div>
            </div>

            {/* Center full-height transparent portrait cutout (100% rock-steady static) */}
            <div className="lg:col-span-4 order-1 lg:order-2 flex items-end justify-center self-stretch">
              <div className="portrait-card-static relative flex items-end justify-center w-full h-[52svh] sm:h-[60svh] lg:h-[calc(100svh-18.5rem)] min-h-[340px] max-h-[720px]">
                <MediaImage
                  src={PORTRAIT_IMAGE}
                  fallbackSrc={PORTRAIT_ORIGINAL}
                  alt="NNADOZIE IKENNA — Full-body studio portrait in black tailored suit"
                  fallbackTone="lobby"
                  priority
                  fetchPriority="high"
                  className="h-full w-auto max-w-full object-contain object-bottom drop-shadow-[0_24px_48px_rgba(0,0,0,0.62)] select-none"
                />
              </div>
            </div>

            {/* Right primary actions */}
            <div className="lg:col-span-4 order-3 flex flex-col gap-3.5 items-center lg:items-end text-center lg:text-right lg:pb-10">
              <div className="flex flex-wrap items-center justify-center lg:justify-end gap-3 w-full">
                <button
                  type="button"
                  onClick={() => onStartLiveTour('/')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] rounded-full bg-[#C3C0FF] text-[#18008F] text-sm font-semibold hover:opacity-92 transition-opacity shadow-[0_10px_30px_rgba(195,192,255,0.34)]"
                >
                  <PlayCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Start Guided Tour</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/cinema-room')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] rounded-full bg-white/14 hover:bg-white/24 text-white border border-white/30 text-sm font-medium backdrop-blur-xl transition-colors"
                >
                  <span>Browse All Projects</span>
                  <ArrowForwardIcon className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => scrollToSection('profile-menu-section')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium text-[#E5E8FF] hover:text-[#6CD3F7] bg-white/8 hover:bg-white/14 border border-white/15 transition-colors"
              >
                <span>Explore Skills &amp; Tools</span>
                <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. MIDDLE — SKILLS, PROFESSIONAL CHARACTERISTICS & TOOLS MENU (3.5s)
         ===================================================================== */}
      <main className="max-w-[1360px] mx-auto px-4 sm:px-6 flex flex-col gap-16 sm:gap-20 pt-14 sm:pt-20">
        <section
          id="profile-menu-section"
          aria-labelledby="profile-menu-heading"
          onMouseEnter={() => setIsProfileHovered(true)}
          onMouseLeave={() => setIsProfileHovered(false)}
          className="relative isolate scroll-mt-24 flex flex-col gap-6"
        >
          {/* Soft luminous radial glows behind the grid (zero Gaussian blur pass) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-12 bottom-0 -z-10 overflow-visible"
          >
            <div
              className="absolute left-[2%] top-[6%] w-96 h-72 transition-opacity duration-500"
              style={{
                background:
                  profileTab === 0
                    ? 'radial-gradient(closest-side, rgba(116, 130, 255, 0.32), transparent)'
                    : profileTab === 1
                      ? 'radial-gradient(closest-side, rgba(224, 194, 146, 0.26), transparent)'
                      : 'radial-gradient(closest-side, rgba(108, 211, 247, 0.30), transparent)',
              }}
            />
            <div
              className="absolute left-[38%] top-[22%] w-[26rem] h-64"
              style={{
                background: 'radial-gradient(closest-side, rgba(82, 102, 232, 0.26), transparent)',
              }}
            />
            <div
              className="absolute right-[2%] top-[4%] w-80 h-68 transition-opacity duration-500"
              style={{
                background:
                  profileTab === 0
                    ? 'radial-gradient(closest-side, rgba(108, 211, 247, 0.22), transparent)'
                    : profileTab === 1
                      ? 'radial-gradient(closest-side, rgba(126, 138, 252, 0.28), transparent)'
                      : 'radial-gradient(closest-side, rgba(136, 144, 255, 0.30), transparent)',
              }}
            />
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <span className="t-mono text-xs uppercase tracking-[0.2em] text-[#6CD3F7]">
                Capabilities
              </span>
              <h2
                id="profile-menu-heading"
                className="t-headline text-3xl sm:text-4xl font-semibold text-[#DEE1FB]"
              >
                Skills, Characteristics <span className="t-body font-normal">&amp;</span> Tools
              </h2>
            </div>

            <div className="flex items-center gap-3 self-start md:self-auto">
              <span
                className={`t-title tabular-nums text-sm px-3 py-1 rounded-full bg-white/12 border border-white/25 shadow-[inset_0_1px_1px_rgba(255,255,255,0.55)] backdrop-blur-xl ${PROFILE_TABS[profileTab].counterTint}`}
              >
                0{profileTab + 1} / 03
              </span>
            </div>
          </div>

          {/* Interactive 3-Tab Pill Switcher — Single-Line Horizontal Bar */}
          <div
            role="tablist"
            aria-label="Profile capabilities menu"
            className={`lovable-card rounded-full! p-1 sm:p-1.5 inline-flex flex-nowrap items-center gap-1 sm:gap-1.5 self-start max-w-full overflow-x-auto! overflow-y-hidden! no-scrollbar ${
              profileTab === 0
                ? 'liquid-accent-indigo'
                : profileTab === 1
                  ? 'liquid-accent-gold'
                  : 'liquid-accent-cyan'
            }`}
          >
            {PROFILE_TABS.map((tab) => {
              const selected = profileTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setProfileTab(tab.id);
                    setProfileResetKey((k) => k + 1);
                  }}
                  className={`whitespace-nowrap shrink-0 px-3 sm:px-5 py-2 sm:py-2.5 rounded-full text-[11px] sm:text-sm font-normal ${
                    selected ? tab.activeClass : PROFILE_TAB_INACTIVE
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Animated Staggered Upward Entrance Panels */}
          <div className="min-h-[210px]">
            {profileTab === 0 && (
              <div
                key="tab-skills"
                role="tabpanel"
                aria-label="Skills"
                className="profile-panel-enter grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
              >
                <article className="glide-card lovable-card liquid-accent-indigo p-6 flex flex-col gap-4">
                  <div className="liquid-icon-badge w-12 h-12 rounded-[16px] text-[#ECEBFF]">
                    <PenLine className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-lg text-[#F2F4FF]">Modern Website Design</h3>
                    <p className="text-sm text-[#CFD6F6] leading-relaxed">
                      Clean typography, expressive brand hierarchies, and tactile glass surfaces
                      tailored to each business instead of one-size-fits-all templates.
                    </p>
                  </div>
                </article>

                <article className="glide-card lovable-card liquid-accent-indigo p-6 flex flex-col gap-4">
                  <div className="liquid-icon-badge w-12 h-12 rounded-[16px] text-[#ECEBFF]">
                    <Gauge className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-lg text-[#F2F4FF]">
                      High-Performance Frontend Engineering
                    </h3>
                    <p className="text-sm text-[#CFD6F6] leading-relaxed">
                      Smooth animations, fast initial page load, and responsive layouts built cleanly
                      from mobile phones to widescreen displays.
                    </p>
                  </div>
                </article>

                <article className="glide-card lovable-card liquid-accent-indigo p-6 flex flex-col gap-4">
                  <div className="liquid-icon-badge w-12 h-12 rounded-[16px] text-[#ECEBFF]">
                    <TrendingUp className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-lg text-[#F2F4FF]">Turning Visitors into Customers</h3>
                    <p className="text-sm text-[#CFD6F6] leading-relaxed">
                      Focused user journeys with clear calls to action, frictionless checkout bags,
                      table bookings, and transparent pricing flows.
                    </p>
                  </div>
                </article>

                <article className="glide-card lovable-card liquid-accent-indigo p-6 flex flex-col gap-4">
                  <div className="liquid-icon-badge w-12 h-12 rounded-[16px] text-[#ECEBFF]">
                    <Compass className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-lg text-[#F2F4FF]">Brand Positioning</h3>
                    <p className="text-sm text-[#CFD6F6] leading-relaxed">
                      Translating a company&apos;s distinct voice into cohesive color systems,
                      interactive storytelling, and memorable product framing.
                    </p>
                  </div>
                </article>
              </div>
            )}

            {profileTab === 1 && (
              <div
                key="tab-characteristics"
                role="tabpanel"
                aria-label="Professional Characteristics"
                className="profile-panel-enter grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5"
              >
                <article className="glide-card lovable-card liquid-accent-gold p-6 flex flex-col gap-4">
                  <div className="liquid-icon-badge w-12 h-12 rounded-[16px] text-[#F9E6C4]">
                    <Rocket className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-lg text-[#F2F4FF]">Rapid Iteration</h3>
                    <p className="text-sm text-[#CFD6F6] leading-relaxed">
                      Moving quickly from concept to clickable interactive prototypes so design
                      decisions are refined against real screens early.
                    </p>
                  </div>
                </article>

                <article className="glide-card lovable-card liquid-accent-gold p-6 flex flex-col gap-4">
                  <div className="liquid-icon-badge w-12 h-12 rounded-[16px] text-[#F9E6C4]">
                    <Lightbulb className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-lg text-[#F2F4FF]">Systems Thinking</h3>
                    <p className="text-sm text-[#CFD6F6] leading-relaxed">
                      Designing isolated, reusable color, spacing, typography, and state systems so
                      every feature stays predictable as projects grow.
                    </p>
                  </div>
                </article>

                <article className="glide-card lovable-card liquid-accent-gold p-6 flex flex-col gap-4">
                  <div className="liquid-icon-badge w-12 h-12 rounded-[16px] text-[#F9E6C4]">
                    <Handshake className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-lg text-[#F2F4FF]">Dependable Delivery</h3>
                    <p className="text-sm text-[#CFD6F6] leading-relaxed">
                      Clear communication, attention to edge cases and polish, and production-ready
                      code delivered cleanly on schedule.
                    </p>
                  </div>
                </article>
              </div>
            )}

            {profileTab === 2 && (
              <div
                key="tab-tools"
                role="tabpanel"
                aria-label="Tools"
                className="profile-panel-enter grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5"
              >
                <article className="glide-card lovable-card liquid-accent-cyan p-6 flex flex-col gap-4">
                  <div className="liquid-icon-badge w-12 h-12 rounded-[16px] text-[#B8EFFF]">
                    <Code2 className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-lg text-[#F2F4FF]">HTML, CSS &amp; JavaScript</h3>
                    <p className="text-sm text-[#CFD6F6] leading-relaxed">
                      Semantic markup, modern Tailwind CSS layout architecture, TypeScript, and
                      accessible client-side interactivity.
                    </p>
                  </div>
                </article>

                <article className="glide-card lovable-card liquid-accent-cyan p-6 flex flex-col gap-4">
                  <div className="liquid-icon-badge w-12 h-12 rounded-[16px] text-[#B8EFFF]">
                    <Terminal className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-lg text-[#F2F4FF]">VS Code</h3>
                    <p className="text-sm text-[#CFD6F6] leading-relaxed">
                      Daily development workspace for structured component authoring, version
                      control, bundling checks, and production hardening.
                    </p>
                  </div>
                </article>

                <article className="glide-card lovable-card liquid-accent-cyan p-6 flex flex-col gap-4">
                  <div className="liquid-icon-badge w-12 h-12 rounded-[16px] text-[#B8EFFF]">
                    <Sparkles className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-lg text-[#F2F4FF]">Google AI &amp; Stitch</h3>
                    <p className="text-sm text-[#CFD6F6] leading-relaxed">
                      Rapid UI exploration, multi-page design systems, and iterative layout studies
                      translated faithfully into live web applications.
                    </p>
                  </div>
                </article>
              </div>
            )}
          </div>
        </section>

        {/* =====================================================================
            3. BOTTOM — FEATURED 4-WEBSITE SCREENING THEATRE REEL
               (Theatre Lights button removed & replaced by themed My Works menu)
           ===================================================================== */}
        <section
          id="cinema-theatre-wrapper"
          aria-labelledby="screening-theatre-heading"
          className="relative isolate scroll-mt-24 flex flex-col gap-5"
        >
          {/* Ambilight per-site radial back-glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-8 -inset-y-10 -z-10"
          >
            {SITE_SHOWCASES.map((site, idx) => (
              <div
                key={site.id}
                className="ambilight-layer absolute inset-0 rounded-[40px]"
                style={{
                  background: site.ambilightGradient,
                  opacity: currentScene === idx ? 1 : 0,
                }}
              />
            ))}
          </div>

          {/* Featured Websites Header Controls */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="t-mono text-xs uppercase tracking-[0.18em] text-[#E0C292]">
                  Selected Projects · 0{currentScene + 1} / 04
                </span>
              </div>
              <h2
                id="screening-theatre-heading"
                className="t-headline text-3xl sm:text-4xl font-semibold text-[#DEE1FB]"
              >
                Featured Websites
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={toggleReel}
                className="inline-flex items-center gap-2 px-4 py-2 min-h-[42px] rounded-full bg-white/12 hover:bg-white/22 border border-white/28 text-xs sm:text-sm font-medium text-white backdrop-blur-xl transition-colors"
              >
                {isReelPlaying ? (
                  <>
                    <Pause className="w-4 h-4 text-[#6CD3F7]" aria-hidden="true" />
                    <span>Pause Preview</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 text-[#34D399]" aria-hidden="true" />
                    <span>Play Preview</span>
                  </>
                )}
              </button>

              <WorksMenuDropdown
                variant="theatre"
                align="right"
                placement="below"
                onSelectProfile={() => scrollToSection('profile-hero')}
                onNavigate={(route) => onNavigate(route)}
              />

              <button
                type="button"
                onClick={() => onNavigate('/cinema-room')}
                className="inline-flex items-center gap-2 px-4 py-2 min-h-[42px] rounded-full bg-[#6CD3F7] hover:bg-[#8BE0FB] text-xs sm:text-sm font-semibold text-[#032632] transition-colors shadow-sm"
              >
                <Globe className="w-4 h-4" aria-hidden="true" />
                <span>View All Projects</span>
              </button>
            </div>
          </div>

          {/* Main 16:9 Screening Theatre Stage */}
          <div
            id="cinema-theatre-frame"
            onMouseEnter={() => setIsTheatreHovered(true)}
            onMouseLeave={() => setIsTheatreHovered(false)}
            className={`lovable-card liquid-stage ${FILMSTRIP_ACCENT_CLASSES[currentScene]} bg-[#0B1026]! bg-none! relative w-full aspect-[16/10] sm:aspect-video overflow-hidden border-[#B8C2FF]/38 shadow-[0_28px_80px_rgba(0,0,0,0.62)]`}
          >
            {SITE_SHOWCASES.map((site, idx) => {
              const isActive = currentScene === idx;
              const isExiting = exitingScene === idx && !isActive;
              const frameCursor = imageCursors[idx] ?? 0;
              const tone =
                idx === 0
                  ? 'veronica'
                  : idx === 1
                    ? 'funnelmint'
                    : idx === 2
                      ? 'sizzle'
                      : 'atelier';

              return (
                <div
                  key={site.id}
                  data-cinema-scene={idx}
                  aria-hidden={!isActive}
                  className={`cinema-scene ${
                    isActive ? 'is-active' : isExiting ? 'is-exiting' : ''
                  }`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${site.fallbackGradient}`}>
                    {site.images.map((frame, frameIdx) => {
                      const isFrameVisible = frameIdx === frameCursor;
                      return (
                        <div
                          key={frame.src}
                          aria-hidden={!isFrameVisible}
                          className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                            isFrameVisible ? 'opacity-100 z-[2]' : 'opacity-0 z-[1] pointer-events-none'
                          }`}
                        >
                          <MediaImage
                            src={frame.src}
                            alt={frame.alt}
                            fallbackTone={tone}
                            fallbackLabel={`${site.name} — ${site.tagline}`}
                            priority={frameIdx === 0 || (isActive && isFrameVisible)}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      );
                    })}
                  </div>

                  {/* Readability scrim over lower third */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 z-[3] bg-gradient-to-t from-[#090D1F]/94 via-[#090D1F]/42 to-[#090D1F]/18"
                  />

                  <div className="relative z-[4] h-full flex items-end">
                    <div className="w-full p-5 sm:p-8 lg:p-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div className="flex flex-col gap-1.5 max-w-2xl">
                      <span className="t-mono text-[11px] uppercase tracking-[0.16em] text-[#DEE1FB]/85">
                        {site.categoryLabel}
                      </span>
                      <h3 className="t-headline text-2xl sm:text-4xl lg:text-[42px] font-bold leading-tight text-white">
                        {site.name}
                      </h3>
                      <p className="text-xs sm:text-sm lg:text-base text-[#DEE1FB]/88 leading-relaxed">
                        {site.lobbyDescription}
                      </p>
                      <span className="t-mono text-[11px] text-[#6CD3F7] pt-0.5">
                        {site.pagesLabel}
                      </span>
                    </div>

                    <button
                      type="button"
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => onNavigate(site.route)}
                      className={`self-start md:self-end shrink-0 inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-full text-sm font-semibold shadow-xl transition-opacity ${SCENE_CTA_CLASSES[idx]}`}
                    >
                      <span>Visit Website</span>
                      <ArrowForwardIcon className="w-4 h-4" />
                    </button>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Subtle Left / Right manual step controls */}
            <button
              type="button"
              onClick={() => selectScene(currentScene - 1, true)}
              aria-label="Previous project"
              className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#090D1F]/86 hover:bg-[#090D1F] border-2 border-white/35 backdrop-blur-md text-white flex items-center justify-center transition-colors shadow-lg"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => selectScene(currentScene + 1, true)}
              aria-label="Next project"
              className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#090D1F]/86 hover:bg-[#090D1F] border-2 border-white/35 backdrop-blur-md text-white flex items-center justify-center transition-colors shadow-lg"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            {/* Bottom 2.8s Linear Progress Strip */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 z-20 h-[3px] bg-white/12"
            >
              {effectiveReelRunning && (
                <div
                  key={`${currentScene}-${progressTick}`}
                  className={`reel-progress-bar is-running-2800 h-full w-full ${activeSite.progressBgClass}`}
                />
              )}
            </div>
          </div>

          {/* 4-Item Project Selector */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {SITE_SHOWCASES.map((site, idx) => {
              const isActive = currentScene === idx;
              const tone =
                idx === 0
                  ? 'veronica'
                  : idx === 1
                    ? 'funnelmint'
                    : idx === 2
                      ? 'sizzle'
                      : 'atelier';
              return (
                <button
                  key={site.id}
                  type="button"
                  onClick={() => selectScene(idx, true)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`lovable-card ${FILMSTRIP_ACCENT_CLASSES[idx]} rounded-2xl! p-2.5 text-left flex items-center gap-3 transition-all ${
                    isActive
                      ? 'ring-1 ring-[#D8DAFF]/85 border-[#E8EAFF]/70! shadow-[0_14px_34px_rgba(120,132,238,0.28)] opacity-100'
                      : 'opacity-85 hover:opacity-100'
                  }`}
                >
                  <div className="relative w-20 aspect-video rounded-xl overflow-hidden shrink-0 bg-[#18204F] ring-1 ring-white/30 shadow-[0_8px_18px_-4px_rgba(3,6,22,0.6)]">
                    <MediaImage
                      src={site.filmstripImage}
                      alt={site.filmstripAlt}
                      fallbackTone={tone}
                      fallbackLabel={site.code}
                      priority
                      className="w-full h-full object-cover"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.55)] bg-gradient-to-br from-white/18 via-transparent to-transparent"
                    />
                  </div>
                  <div className="min-w-0 flex flex-col">
                    <span
                      className={`t-mono text-[10px] font-medium tracking-[0.14em] uppercase ${
                        isActive ? FILMSTRIP_BADGE_ACTIVE[idx] : 'text-[#BCC5EE]'
                      }`}
                    >
                      {site.roomBadge}
                    </span>
                    <span className="text-sm font-medium text-[#F2F4FF] truncate">{site.name}</span>
                    <span className="text-[11px] text-[#C5CEF2] truncate">
                      {site.tagline}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
