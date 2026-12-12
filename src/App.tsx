import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { PageErrorBoundary } from './components/PageErrorBoundary';
import { PortfolioSwitcher, ZoomOverviewModal } from './components/PortfolioChrome';
import { ToastBanner } from './components/ToastBanner';
import {
  ALL_REEL_IMAGES,
  getTopSectionRoute,
  normalizeRoute,
  PageRoute,
  PORTRAIT_IMAGE,
  ROUTE_MAP,
  SITE_SHOWCASES,
  TOUR_STOPS,
  WIPE_DURATION_MS,
} from './data/portfolio';
import { CinemaLobbyPage } from './pages/CinemaLobbyPage';
import { preloadImageUrls } from './utils/preloadImages';

const loadCinematographicRoomPage = () => import('./pages/CinematographicRoomPage');
const loadVeronicaSellsPage = () => import('./pages/VeronicaSellsPage');
const loadFunnelMintPage = () => import('./pages/FunnelMintPage');
const loadSizzleHutPage = () => import('./pages/SizzleHutPage');
const loadAtelierEstatesPage = () => import('./pages/AtelierEstatesPage');

const CinematographicRoomPage = lazy(() =>
  loadCinematographicRoomPage().then((m) => ({ default: m.CinematographicRoomPage }))
);
const VeronicaSellsPage = lazy(() =>
  loadVeronicaSellsPage().then((m) => ({ default: m.VeronicaSellsPage }))
);
const FunnelMintPage = lazy(() =>
  loadFunnelMintPage().then((m) => ({ default: m.FunnelMintPage }))
);
const SizzleHutPage = lazy(() =>
  loadSizzleHutPage().then((m) => ({ default: m.SizzleHutPage }))
);
const AtelierEstatesPage = lazy(() =>
  loadAtelierEstatesPage().then((m) => ({ default: m.AtelierEstatesPage }))
);

const TOUR_SESSION_KEY = 'portfolio_tour_active';
const TOAST_DURATION_MS = 3800;
const SOCIAL_CARD_IMAGE = '/assets/portfolio-x-card.jpg';

function readInitialRoute(): PageRoute {
  if (typeof window === 'undefined') return '/';
  return normalizeRoute(window.location.pathname);
}

function readInitialTourActive(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('tour') === '1') return true;
    return window.sessionStorage.getItem(TOUR_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

function writeTourSession(active: boolean) {
  try {
    if (active) {
      window.sessionStorage.setItem(TOUR_SESSION_KEY, '1');
    } else {
      window.sessionStorage.removeItem(TOUR_SESSION_KEY);
    }
  } catch {
    // Ignore storage restrictions
  }
}

function clearAllTourSpotlights() {
  if (typeof document === 'undefined') return;
  document.querySelectorAll('.tour-spotlight-target').forEach((el) => {
    el.classList.remove('tour-spotlight-target');
  });
}

function setMetaTag(attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

function setCanonicalLink(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function buildUrl(route: PageRoute, keepTour: boolean): string {
  return keepTour ? `${route}?tour=1` : route;
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(readInitialRoute);
  const [isWiping, setIsWiping] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [pageOverlayOpen, setPageOverlayOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [tourActive, setTourActive] = useState<boolean>(readInitialTourActive);
  const [tourPlaying, setTourPlaying] = useState<boolean>(true);
  const [useResumeDwell, setUseResumeDwell] = useState<boolean>(false);
  const [dwellRunId, setDwellRunId] = useState<number>(0);

  const wipeTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const tourTimerRef = useRef<number | null>(null);
  const spotlightTimerRef = useRef<number | null>(null);
  const prevOverlayOpenRef = useRef<boolean>(false);
  const isWipingRef = useRef<boolean>(false);
  const routeRef = useRef<PageRoute>(route);
  const tourActiveRef = useRef<boolean>(tourActive);

  routeRef.current = route;
  tourActiveRef.current = tourActive;

  const topSection = getTopSectionRoute(route);
  const activeMeta = ROUTE_MAP[topSection] ?? TOUR_STOPS[0];
  const tourStopIndex = Math.max(
    0,
    TOUR_STOPS.findIndex((stop) => stop.route === topSection)
  );
  const currentStop = TOUR_STOPS[tourStopIndex] ?? TOUR_STOPS[0];
  const dwellDurationMs = useResumeDwell ? currentStop.tourResumeMs : currentStop.tourDwellMs;

  const isAtelierDarkTour = route === '/atelier-estates/tour';
  const effectiveBg = isAtelierDarkTour ? '#161616' : activeMeta.backgroundColor;
  const effectiveFg = isAtelierDarkTour ? '#F9F8F6' : activeMeta.foregroundColor;

  const showToast = useCallback((message: string) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToastMessage(message);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, TOAST_DURATION_MS);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToastMessage(null);
  }, []);

  const navigateWithWipe = useCallback(
    (targetRoute: PageRoute, options?: { keepTour?: boolean; resumeDwell?: boolean }) => {
      const keepTour = Boolean(options?.keepTour);
      const resumeDwell = Boolean(options?.resumeDwell);

      setZoomOpen(false);

      if (!keepTour && tourActiveRef.current) {
        if (tourTimerRef.current !== null) {
          window.clearTimeout(tourTimerRef.current);
          tourTimerRef.current = null;
        }
        if (spotlightTimerRef.current !== null) {
          window.clearTimeout(spotlightTimerRef.current);
          spotlightTimerRef.current = null;
        }
        clearAllTourSpotlights();
        setTourActive(false);
        setTourPlaying(true);
        writeTourSession(false);
      }

      if (targetRoute === routeRef.current) {
        const desiredUrl = buildUrl(targetRoute, keepTour);
        if (window.location.pathname + window.location.search !== desiredUrl) {
          window.history.replaceState({ route: targetRoute }, '', desiredUrl);
        }
        if (keepTour) {
          setUseResumeDwell(resumeDwell);
          setDwellRunId((n) => n + 1);
        }
        return;
      }

      // Fast, state-preserving swap when moving between subpages of the SAME showcase website
      if (getTopSectionRoute(targetRoute) === getTopSectionRoute(routeRef.current)) {
        clearAllTourSpotlights();
        setPageOverlayOpen(false);
        setRoute(targetRoute);
        try {
          window.history.pushState({ route: targetRoute }, '', buildUrl(targetRoute, keepTour));
        } catch {
          // Ignore restricted history contexts
        }
        document.body.style.overflow = '';
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (isWipingRef.current && wipeTimerRef.current !== null) {
        window.clearTimeout(wipeTimerRef.current);
        wipeTimerRef.current = null;
      }

      clearAllTourSpotlights();
      isWipingRef.current = true;
      setIsWiping(true);

      wipeTimerRef.current = window.setTimeout(() => {
        wipeTimerRef.current = null;
        isWipingRef.current = false;
        setPageOverlayOpen(false);
        setRoute(targetRoute);
        setUseResumeDwell(resumeDwell);
        if (keepTour) {
          setDwellRunId((n) => n + 1);
        }

        try {
          window.history.pushState({ route: targetRoute }, '', buildUrl(targetRoute, keepTour));
        } catch {
          // Ignore restricted history contexts
        }

        document.body.style.overflow = '';
        window.scrollTo({ top: 0, behavior: 'auto' });
        setIsWiping(false);
      }, WIPE_DURATION_MS);
    },
    []
  );

  const exitLiveTour = useCallback(
    (notify = true) => {
      if (tourTimerRef.current !== null) {
        window.clearTimeout(tourTimerRef.current);
        tourTimerRef.current = null;
      }
      if (spotlightTimerRef.current !== null) {
        window.clearTimeout(spotlightTimerRef.current);
        spotlightTimerRef.current = null;
      }
      clearAllTourSpotlights();
      setTourActive(false);
      setTourPlaying(true);
      setUseResumeDwell(false);
      writeTourSession(false);
      document.body.style.overflow = '';

      const cleanUrl = routeRef.current;
      if (window.location.pathname + window.location.search !== cleanUrl) {
        try {
          window.history.replaceState({ route: cleanUrl }, '', cleanUrl);
        } catch {
          // Ignore restricted history contexts
        }
      }

      if (notify) {
        showToast('Exited guided tour.');
      }
    },
    [showToast]
  );

  const startLiveTour = useCallback(
    (startRoute: PageRoute = '/') => {
      setZoomOpen(false);
      setTourActive(true);
      setTourPlaying(true);
      setUseResumeDwell(false);
      setDwellRunId((n) => n + 1);
      writeTourSession(true);

      if (startRoute !== routeRef.current) {
        navigateWithWipe(startRoute, { keepTour: true, resumeDwell: false });
      } else {
        try {
          window.history.replaceState({ route: startRoute }, '', buildUrl(startRoute, true));
        } catch {
          // Ignore restricted history contexts
        }
      }
    },
    [navigateWithWipe]
  );

  const stepTourNext = useCallback(() => {
    const currentIndex = TOUR_STOPS.findIndex(
      (stop) => stop.route === getTopSectionRoute(routeRef.current)
    );
    const nextIndex = (currentIndex + 1) % TOUR_STOPS.length;
    if (currentIndex >= TOUR_STOPS.length - 1) {
      // Loops cleanly back to Lobby (matching cinema_lobby_liquid_ui_design_system.md)
      navigateWithWipe(TOUR_STOPS[nextIndex].route, { keepTour: true, resumeDwell: false });
      return;
    }
    navigateWithWipe(TOUR_STOPS[nextIndex].route, { keepTour: true, resumeDwell: false });
  }, [navigateWithWipe]);

  const stepTourPrev = useCallback(() => {
    const currentIndex = TOUR_STOPS.findIndex(
      (stop) => stop.route === getTopSectionRoute(routeRef.current)
    );
    const prevIndex = (currentIndex - 1 + TOUR_STOPS.length) % TOUR_STOPS.length;
    navigateWithWipe(TOUR_STOPS[prevIndex].route, { keepTour: true, resumeDwell: false });
  }, [navigateWithWipe]);

  const toggleTourPlay = useCallback(() => {
    setTourPlaying((prev) => {
      const next = !prev;
      if (next) {
        setUseResumeDwell(true);
        setDwellRunId((n) => n + 1);
      }
      return next;
    });
  }, []);

  // Normalize URLs & sync browser Back/Forward
  useEffect(() => {
    const normalized = normalizeRoute(window.location.pathname);
    if (window.location.pathname !== normalized) {
      try {
        window.history.replaceState(
          { route: normalized },
          '',
          buildUrl(normalized, tourActiveRef.current)
        );
      } catch {
        // Ignore restricted history contexts
      }
    }

    const handlePopState = () => {
      if (wipeTimerRef.current !== null) {
        window.clearTimeout(wipeTimerRef.current);
        wipeTimerRef.current = null;
        isWipingRef.current = false;
        setIsWiping(false);
      }
      clearAllTourSpotlights();
      document.body.style.overflow = '';
      setZoomOpen(false);
      setPageOverlayOpen(false);
      setRoute(normalizeRoute(window.location.pathname));
      const urlHasTour = new URLSearchParams(window.location.search).get('tour') === '1';
      if (!urlHasTour && tourActiveRef.current) {
        setTourActive(false);
        writeTourSession(false);
      } else if (urlHasTour) {
        setTourActive(true);
        setDwellRunId((n) => n + 1);
        writeTourSession(true);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Prioritize above-the-fold lobby assets first, then quietly prefetch secondary route chunks & images on idle
  useEffect(() => {
    const immediateLobbyImages = [
      PORTRAIT_IMAGE,
      SITE_SHOWCASES[0].heroImage,
      ...SITE_SHOWCASES.map((s) => s.filmstripImage),
    ];
    const cancelImmediate = preloadImageUrls(immediateLobbyImages, immediateLobbyImages.length);
    let cancelIdleImages: (() => void) | undefined;
    let cancelled = false;

    const timerId = window.setTimeout(() => {
      if (cancelled) return;
      void Promise.all([
        loadCinematographicRoomPage(),
        loadVeronicaSellsPage(),
        loadFunnelMintPage(),
        loadSizzleHutPage(),
        loadAtelierEstatesPage(),
      ]);

      void Promise.all([import('./data/sizzleData'), import('./data/atelierData')]).then(
        ([sizzleMod, atelierMod]) => {
          if (cancelled) return;
          cancelIdleImages = preloadImageUrls(
            [
              ...ALL_REEL_IMAGES,
              sizzleMod.SIZZLE_STATIC.hero,
              sizzleMod.SIZZLE_GALLERY_DISHES[0].image,
              sizzleMod.SIZZLE_CHEFS[0].image,
              sizzleMod.SIZZLE_KITCHEN_TOUR[0].image,
              atelierMod.ATELIER_ADVISOR_IMAGE,
              ...atelierMod.ATELIER_RESIDENCES.map((r) => r.image),
            ],
            4
          );
        }
      );
    }, 650);

    return () => {
      cancelled = true;
      cancelImmediate();
      window.clearTimeout(timerId);
      cancelIdleImages?.();
    };
  }, []);

  // Unmount timer/DOM cleanup
  useEffect(() => {
    return () => {
      if (wipeTimerRef.current !== null) window.clearTimeout(wipeTimerRef.current);
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
      if (tourTimerRef.current !== null) window.clearTimeout(tourTimerRef.current);
      if (spotlightTimerRef.current !== null) window.clearTimeout(spotlightTimerRef.current);
      clearAllTourSpotlights();
      document.body.style.overflow = '';
    };
  }, []);

  // Sync root ground colors (prevents whitebody flash) & SEO tags
  useEffect(() => {
    document.documentElement.style.backgroundColor = effectiveBg;
    document.body.style.backgroundColor = effectiveBg;
    document.body.style.color = effectiveFg;

    document.title = activeMeta.title;
    setMetaTag('name', 'description', activeMeta.description);
    setMetaTag('name', 'theme-color', effectiveBg);

    const origin = window.location.origin;
    const canonicalUrl = `${origin}${route}`;
    const absoluteImage = `${origin}${SOCIAL_CARD_IMAGE}`;

    setCanonicalLink(canonicalUrl);
    setMetaTag('property', 'og:title', activeMeta.title);
    setMetaTag('property', 'og:description', activeMeta.description);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:image', absoluteImage);
    setMetaTag('property', 'og:image:secure_url', absoluteImage);
    setMetaTag('name', 'twitter:title', activeMeta.title);
    setMetaTag('name', 'twitter:description', activeMeta.description);
    setMetaTag('name', 'twitter:image', absoluteImage);
  }, [activeMeta, effectiveBg, effectiveFg, route]);

  useEffect(() => {
    if (!zoomOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [zoomOpen]);

  useEffect(() => {
    const wasOpen = prevOverlayOpenRef.current;
    prevOverlayOpenRef.current = pageOverlayOpen;
    if (wasOpen && !pageOverlayOpen && tourActive && tourPlaying) {
      setUseResumeDwell(true);
      setDwellRunId((n) => n + 1);
    }
  }, [pageOverlayOpen, tourActive, tourPlaying]);

  useEffect(() => {
    if (!tourActive || !tourPlaying || zoomOpen || pageOverlayOpen || isWiping) {
      if (tourTimerRef.current !== null) {
        window.clearTimeout(tourTimerRef.current);
        tourTimerRef.current = null;
      }
      return;
    }

    tourTimerRef.current = window.setTimeout(() => {
      tourTimerRef.current = null;
      stepTourNext();
    }, dwellDurationMs);

    return () => {
      if (tourTimerRef.current !== null) {
        window.clearTimeout(tourTimerRef.current);
        tourTimerRef.current = null;
      }
    };
  }, [
    tourActive,
    tourPlaying,
    zoomOpen,
    pageOverlayOpen,
    isWiping,
    route,
    dwellDurationMs,
    dwellRunId,
    stepTourNext,
  ]);

  useEffect(() => {
    clearAllTourSpotlights();
    if (!tourActive || isWiping || zoomOpen) return;

    const targetId = currentStop.tourTargetId;
    const shouldScroll = topSection !== '/cinema-room';

    spotlightTimerRef.current = window.setTimeout(() => {
      spotlightTimerRef.current = null;
      const target = document.getElementById(targetId);
      if (!target) return;
      target.classList.add('tour-spotlight-target');
      if (shouldScroll) {
        const rect = target.getBoundingClientRect();
        const block = rect.height > window.innerHeight * 0.72 ? 'start' : 'center';
        target.scrollIntoView({ behavior: 'smooth', block });
      }
    }, 360);

    return () => {
      if (spotlightTimerRef.current !== null) {
        window.clearTimeout(spotlightTimerRef.current);
        spotlightTimerRef.current = null;
      }
      clearAllTourSpotlights();
    };
  }, [tourActive, isWiping, zoomOpen, route, topSection, currentStop.tourTargetId]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName;
      const isEditable =
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        Boolean(target?.isContentEditable);

      if (event.key === 'Escape') {
        if (zoomOpen) {
          event.preventDefault();
          setZoomOpen(false);
          return;
        }
        if (tourActiveRef.current) {
          event.preventDefault();
          exitLiveTour(true);
        }
        return;
      }

      if (isEditable || event.metaKey || event.ctrlKey || event.altKey) return;

      if (event.key === 'z' || event.key === 'Z') {
        if (!pageOverlayOpen) {
          event.preventDefault();
          setZoomOpen((prev) => !prev);
        }
        return;
      }

      if (tourActiveRef.current && !zoomOpen && !pageOverlayOpen) {
        if (event.key === 'ArrowRight') {
          event.preventDefault();
          stepTourNext();
        } else if (event.key === 'ArrowLeft') {
          event.preventDefault();
          stepTourPrev();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [zoomOpen, pageOverlayOpen, exitLiveTour, stepTourNext, stepTourPrev]);

  const handleResetToHome = useCallback(() => {
    navigateWithWipe('/', { keepTour: false });
  }, [navigateWithWipe]);

  const handleSubNavigate = useCallback(
    (nextRoute: PageRoute) => {
      navigateWithWipe(nextRoute, { keepTour: false });
    },
    [navigateWithWipe]
  );

  const renderActivePage = () => {
    switch (topSection) {
      case '/':
        return (
          <CinemaLobbyPage
            onNavigate={navigateWithWipe}
            onStartLiveTour={startLiveTour}
            tourActive={tourActive}
            zoomOpen={zoomOpen}
          />
        );
      case '/cinema-room':
        return (
          <CinematographicRoomPage
            onNavigate={navigateWithWipe}
            onStartLiveTour={startLiveTour}
            tourActive={tourActive}
            zoomOpen={zoomOpen}
          />
        );
      case '/veronica-sells':
        return (
          <VeronicaSellsPage
            route={route}
            onNavigate={handleSubNavigate}
            onToast={showToast}
            onOverlayChange={setPageOverlayOpen}
          />
        );
      case '/funnelmint':
        return <FunnelMintPage onToast={showToast} onOverlayChange={setPageOverlayOpen} />;
      case '/sizzle-hut':
        return (
          <SizzleHutPage
            route={route}
            onNavigate={handleSubNavigate}
            onToast={showToast}
            onOverlayChange={setPageOverlayOpen}
          />
        );
      case '/atelier-estates':
        return (
          <AtelierEstatesPage
            route={route}
            onNavigate={handleSubNavigate}
            onToast={showToast}
            onOverlayChange={setPageOverlayOpen}
          />
        );
      default:
        return (
          <CinemaLobbyPage
            onNavigate={navigateWithWipe}
            onStartLiveTour={startLiveTour}
            tourActive={tourActive}
            zoomOpen={zoomOpen}
          />
        );
    }
  };

  return (
    <PageErrorBoundary pageLabel="Portfolio Application" onResetToHome={handleResetToHome}>
      <div className="relative min-h-screen w-full overflow-x-clip">
        <div
          className={`stage-shell min-h-screen w-full ${zoomOpen ? 'is-zoomed-out' : ''} ${
            isWiping ? 'is-wiping-out' : ''
          }`}
          aria-hidden={zoomOpen || undefined}
        >
          <PageErrorBoundary
            key={topSection}
            pageLabel={activeMeta.shortLabel}
            onResetToHome={handleResetToHome}
          >
            <div key={topSection} className="page-enter min-h-screen w-full">
              <Suspense
                fallback={
                  <div
                    className="min-h-screen w-full"
                    style={{ backgroundColor: effectiveBg }}
                    aria-busy="true"
                  />
                }
              >
                {renderActivePage()}
              </Suspense>
            </div>
          </PageErrorBoundary>
        </div>

        <div
          id="filmic-curtain"
          aria-hidden="true"
          className={`filmic-curtain fixed inset-0 z-[78] bg-[#070A17] pointer-events-none ${
            isWiping ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <ToastBanner
          message={toastMessage}
          onDismiss={dismissToast}
          tone={activeMeta.isDarkChrome || isAtelierDarkTour ? 'dark' : 'light'}
        />

        <PortfolioSwitcher
          activeRoute={topSection}
          currentRoute={route}
          onNavigate={(nextRoute) => navigateWithWipe(nextRoute, { keepTour: false })}
          onOpenZoom={() => setZoomOpen(true)}
          tourActive={tourActive}
          tourPlaying={tourPlaying}
          tourPausedByOverlay={pageOverlayOpen || zoomOpen || isWiping}
          tourStopIndex={tourStopIndex}
          currentStop={currentStop}
          dwellDurationMs={dwellDurationMs}
          dwellRunId={dwellRunId}
          onStartTour={() => startLiveTour('/')}
          onToggleTourPlay={toggleTourPlay}
          onPrevStop={stepTourPrev}
          onNextStop={stepTourNext}
          onExitTour={() => exitLiveTour(true)}
        />

        <ZoomOverviewModal
          open={zoomOpen}
          activeRoute={topSection}
          onSelectRoute={(nextRoute) => navigateWithWipe(nextRoute, { keepTour: false })}
          onClose={() => setZoomOpen(false)}
          onStartTour={() => startLiveTour('/')}
        />
      </div>
    </PageErrorBoundary>
  );
}
