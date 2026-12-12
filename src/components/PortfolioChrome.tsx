import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Home,
  LayoutGrid,
  Pause,
  Play,
  PlayCircle,
  X,
} from 'lucide-react';
import {
  getTopSectionRoute,
  PageRoute,
  RouteMeta,
  TopSectionRoute,
  TOUR_STOPS,
} from '../data/portfolio';

const ACCENT_DOT_CLASS: Record<TopSectionRoute, string> = {
  '/': 'bg-[#C3C0FF]',
  '/cinema-room': 'bg-[#6CD3F7]',
  '/veronica-sells': 'bg-[#C3C0FF]',
  '/funnelmint': 'bg-[#49FCDE]',
  '/sizzle-hut': 'bg-[#EFC377]',
  '/atelier-estates': 'bg-[#5CD995]',
};

const ACCENT_TEXT_CLASS: Record<TopSectionRoute, string> = {
  '/': 'text-[#C3C0FF]',
  '/cinema-room': 'text-[#6CD3F7]',
  '/veronica-sells': 'text-[#C3C0FF]',
  '/funnelmint': 'text-[#49FCDE]',
  '/sizzle-hut': 'text-[#EFC377]',
  '/atelier-estates': 'text-[#5CD995]',
};

const ACCENT_BORDER_CLASS: Record<TopSectionRoute, string> = {
  '/': 'border-[#C3C0FF]/70',
  '/cinema-room': 'border-[#6CD3F7]/70',
  '/veronica-sells': 'border-[#C3C0FF]/70',
  '/funnelmint': 'border-[#49FCDE]/70',
  '/sizzle-hut': 'border-[#EFC377]/70',
  '/atelier-estates': 'border-[#5CD995]/70',
};

const DWELL_DURATION_CLASS: Record<number, string> = {
  3500: '[animation:tourDwellSweep_3500ms_linear_forwards]',
  4500: '[animation:tourDwellSweep_4500ms_linear_forwards]',
  5000: '[animation:tourDwellSweep_5000ms_linear_forwards]',
  5500: '[animation:tourDwellSweep_5500ms_linear_forwards]',
  6000: '[animation:tourDwellSweep_6000ms_linear_forwards]',
};

interface PortfolioSwitcherProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onOpenZoom: () => void;
  tourActive: boolean;
  tourPlaying: boolean;
  tourPausedByOverlay: boolean;
  tourStopIndex: number;
  currentStop: RouteMeta;
  dwellDurationMs: number;
  dwellRunId: number;
  onStartTour: () => void;
  onToggleTourPlay: () => void;
  onPrevStop: () => void;
  onNextStop: () => void;
  onExitTour: () => void;
}

export function PortfolioSwitcher({
  activeRoute,
  onNavigate,
  onOpenZoom,
  tourActive,
  tourPlaying,
  tourPausedByOverlay,
  tourStopIndex,
  currentStop,
  dwellDurationMs,
  dwellRunId,
  onStartTour,
  onToggleTourPlay,
  onPrevStop,
  onNextStop,
  onExitTour,
}: PortfolioSwitcherProps) {
  if (tourActive) {
    const isRunning = tourPlaying && !tourPausedByOverlay;
    const isLastStop = tourStopIndex === TOUR_STOPS.length - 1;
    const durationClass =
      DWELL_DURATION_CLASS[dwellDurationMs] ?? '[animation:tourDwellSweep_5500ms_linear_forwards]';

    return (
      <nav
        aria-label="Guided tour controls"
        className="portfolio-chrome fixed bottom-4 left-1/2 -translate-x-1/2 z-[70] max-w-[95vw]"
      >
        <div className="relative overflow-hidden rounded-full bg-[#090D1F]/96 backdrop-blur-2xl border-2 border-[#6CD3F7]/75 shadow-[0_20px_56px_rgba(0,0,0,0.78)] px-3.5 sm:px-5 py-2 flex items-center gap-2.5 sm:gap-3.5 text-white">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                isRunning ? 'bg-[#6CD3F7] animate-pulse' : 'bg-[#EFC377]'
              }`}
              aria-hidden="true"
            />
            <span className="portfolio-chrome-mono text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#6CD3F7] text-[#032632] shrink-0">
              Stop {tourStopIndex + 1} of {TOUR_STOPS.length}
            </span>
            <span className="text-xs sm:text-sm font-medium text-white truncate max-w-[30vw] sm:max-w-[240px]">
              {currentStop.tourCue}
            </span>
            {!isRunning && (
              <span className="hidden md:inline text-xs font-medium text-[#EFC377] shrink-0">
                Paused
              </span>
            )}
          </div>

          <span className="h-5 w-px bg-white/20 shrink-0" aria-hidden="true" />

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onPrevStop}
              aria-label="Previous tour stop"
              title="Previous stop"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-white/10 border border-white/25 text-white hover:bg-white/22 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onToggleTourPlay}
              aria-label={tourPlaying ? 'Pause tour' : 'Resume tour'}
              title={tourPlaying ? 'Pause tour' : 'Resume tour'}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-[#C3C0FF] text-[#18008F] shadow-md hover:opacity-92 transition-opacity"
            >
              {tourPlaying ? (
                <Pause className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Play className="w-4 h-4 translate-x-[0.5px]" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={onNextStop}
              aria-label={isLastStop ? 'Back to Profile' : 'Next tour stop'}
              title={isLastStop ? 'Back to Profile' : 'Next stop'}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-white/10 border border-white/25 text-white hover:bg-white/22 transition-colors"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onExitTour}
              aria-label="Exit guided tour"
              title="Exit Tour"
              className="ml-0.5 inline-flex items-center gap-1.5 px-3.5 h-9 sm:h-10 rounded-full text-xs font-semibold text-white bg-white/12 hover:bg-white/24 border border-white/30 transition-colors"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Exit</span>
            </button>
          </div>

          <div
            className="absolute inset-x-0 bottom-0 h-[3px] bg-white/12 pointer-events-none"
            aria-hidden="true"
          >
            <div
              key={`${currentStop.route}-${dwellRunId}-${dwellDurationMs}`}
              className={`tour-dwell-bar h-full w-full bg-[#6CD3F7] ${durationClass} ${
                isRunning ? '[animation-play-state:running]' : '[animation-play-state:paused]'
              }`}
            />
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav
      aria-label="Portfolio navigation"
      className="portfolio-chrome fixed bottom-4 left-1/2 -translate-x-1/2 z-[70] max-w-[96vw]"
    >
      <div className="flex items-center gap-1.5 rounded-full bg-[#090D1F]/94 backdrop-blur-2xl border border-white/25 shadow-[0_18px_50px_rgba(0,0,0,0.72)] p-1.5 sm:p-2 overflow-x-auto no-scrollbar">
        {TOUR_STOPS.map((stop) => {
          const isActive = stop.route === getTopSectionRoute(activeRoute);
          return (
            <button
              key={stop.route}
              type="button"
              onClick={() => onNavigate(stop.route)}
              aria-current={isActive ? 'page' : undefined}
              className={`whitespace-nowrap shrink-0 px-3.5 py-2 min-h-[38px] rounded-full text-xs sm:text-[13px] transition-colors flex items-center gap-2 ${
                isActive
                  ? 'bg-[#C3C0FF] text-[#18008F] font-semibold shadow-sm'
                  : 'text-[#EEF0FF] font-medium hover:text-white hover:bg-white/15'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${
                  isActive ? 'bg-[#18008F]' : ACCENT_DOT_CLASS[stop.route]
                }`}
                aria-hidden="true"
              />
              <span>{stop.shortLabel}</span>
            </button>
          );
        })}

        <span className="h-5 w-px bg-white/20 mx-0.5 shrink-0" aria-hidden="true" />

        <button
          type="button"
          onClick={onOpenZoom}
          title="View all pages"
          className="whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] rounded-full text-xs sm:text-[13px] font-medium bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-colors"
        >
          <LayoutGrid className="w-3.5 h-3.5 text-[#C3C0FF]" aria-hidden="true" />
          <span>All Pages</span>
        </button>

        <button
          type="button"
          onClick={onStartTour}
          className="whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 px-4 py-2 min-h-[38px] rounded-full text-xs sm:text-[13px] font-semibold bg-[#6CD3F7] text-[#032632] hover:bg-[#8BE0FB] transition-colors shadow-sm"
        >
          <PlayCircle className="w-4 h-4" aria-hidden="true" />
          <span>Guided Tour</span>
        </button>
      </div>
    </nav>
  );
}

interface ZoomOverviewModalProps {
  open: boolean;
  activeRoute: PageRoute;
  onSelectRoute: (route: PageRoute) => void;
  onClose: () => void;
  onStartTour: () => void;
}

export function ZoomOverviewModal({
  open,
  activeRoute,
  onSelectRoute,
  onClose,
  onStartTour,
}: ZoomOverviewModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="zoom-overview-title"
      className="portfolio-chrome fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 bg-[#070A17]/84 backdrop-blur-xl overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="zoom-overview-panel w-full max-w-5xl rounded-3xl bg-[#0E1225]/96 border border-white/20 shadow-[0_28px_80px_rgba(0,0,0,0.75)] p-5 sm:p-8 text-[#DEE1FB] my-auto flex flex-col gap-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-white/12 pb-5">
          <div className="flex flex-col gap-1">
            <span className="portfolio-chrome-mono text-[11px] tracking-[0.18em] uppercase text-[#6CD3F7] inline-flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Site Directory</span>
            </span>
            <h2
              id="zoom-overview-title"
              className="portfolio-chrome-headline text-2xl sm:text-3xl font-semibold text-white"
            >
              NNADOZIE IKENNA — Portfolio &amp; Websites
            </h2>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {activeRoute !== '/' && (
              <button
                type="button"
                onClick={() => onSelectRoute('/')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[40px] rounded-full text-xs font-medium bg-white/10 hover:bg-white/18 border border-white/25 text-white transition-colors"
              >
                <Home className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Profile Home</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 min-h-[40px] rounded-full text-xs bg-[#C3C0FF] text-[#18008F] font-semibold hover:opacity-92 transition-opacity"
            >
              <span>Close</span>
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {TOUR_STOPS.map((stop, index) => {
            const isActive = stop.route === getTopSectionRoute(activeRoute);
            return (
              <button
                key={stop.route}
                type="button"
                onClick={() => {
                  if (isActive) {
                    onClose();
                  } else {
                    onSelectRoute(stop.route);
                  }
                }}
                className={`group text-left rounded-2xl p-5 border transition-all flex flex-col justify-between gap-4 min-h-[172px] ${
                  isActive
                    ? `bg-[#191F38] ${ACCENT_BORDER_CLASS[stop.route]} shadow-[0_0_28px_rgba(108,211,247,0.16)]`
                    : 'bg-[#14192E]/95 border-white/14 hover:border-white/38 hover:bg-[#1A203A]'
                }`}
              >
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`portfolio-chrome-mono text-[11px] tracking-[0.14em] uppercase ${ACCENT_TEXT_CLASS[stop.route]}`}
                    >
                      {stop.eyebrow}
                    </span>
                    <span className="portfolio-chrome-mono text-[11px] text-[#B8BCD4]">
                      0{index + 1} / 0{TOUR_STOPS.length}
                    </span>
                  </div>
                  <h3 className="portfolio-chrome-headline text-xl font-semibold text-white">
                    {stop.shortLabel}
                  </h3>
                  <p className="text-xs text-[#D5DAF2] leading-relaxed line-clamp-3">
                    {stop.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2.5 border-t border-white/10 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-[#C2C6DF]">
                    <span
                      className={`w-2 h-2 rounded-full ${ACCENT_DOT_CLASS[stop.route]}`}
                      aria-hidden="true"
                    />
                    <span>{stop.subtitle}</span>
                  </span>
                  <span
                    className={`font-semibold ${
                      isActive
                        ? 'text-[#6CD3F7]'
                        : 'text-white group-hover:translate-x-0.5 transition-transform'
                    }`}
                  >
                    {isActive ? 'Current' : 'Open Site →'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1 text-xs text-[#C7CBE3]">
          <span>Select any project above to explore its pages, or take a guided walkthrough.</span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onStartTour();
            }}
            className="self-start sm:self-auto inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] rounded-full bg-[#6CD3F7] text-[#032632] font-semibold hover:bg-[#8BE0FB] transition-colors"
          >
            <PlayCircle className="w-4 h-4" aria-hidden="true" />
            <span>Start Guided Tour</span>
          </button>
        </div>
      </div>
    </div>
  );
}
