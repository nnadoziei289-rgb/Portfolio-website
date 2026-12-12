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
        aria-label="Guided Live Tour controls"
        className="portfolio-chrome fixed bottom-4 left-1/2 -translate-x-1/2 z-[70] max-w-[95vw]"
      >
        <div className="relative overflow-hidden rounded-full bg-[#090D1F]/95 backdrop-blur-2xl border border-[#6CD3F7]/55 shadow-[0_18px_50px_rgba(0,0,0,0.68)] px-3 sm:px-4 py-2 flex items-center gap-2 sm:gap-3 text-[#DEE1FB]">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className={`w-2 h-2 rounded-full shrink-0 ${
                isRunning ? 'bg-[#6CD3F7] animate-pulse' : 'bg-[#EFC377]'
              }`}
              aria-hidden="true"
            />
            <span className="portfolio-chrome-mono text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#6CD3F7]/15 text-[#6CD3F7] border border-[#6CD3F7]/35 shrink-0">
              {tourStopIndex + 1} / {TOUR_STOPS.length}
            </span>
            <span className="text-xs sm:text-sm text-[#DEE1FB] truncate max-w-[34vw] sm:max-w-[260px]">
              {currentStop.tourCue}
            </span>
            {!isRunning && (
              <span className="hidden md:inline text-[11px] portfolio-chrome-mono text-[#EFC377] shrink-0">
                {tourPausedByOverlay ? 'Paused · Overlay' : 'Paused'}
              </span>
            )}
          </div>

          <span className="h-4 w-px bg-[#464555]/85 shrink-0" aria-hidden="true" />

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={onPrevStop}
              aria-label="Previous tour stop"
              title="Previous stop (Left Arrow)"
              className="w-8 h-8 rounded-full flex items-center justify-center text-[#DEE1FB]/90 hover:text-white hover:bg-white/12 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onToggleTourPlay}
              aria-label={tourPlaying ? 'Pause guided tour' : 'Resume guided tour'}
              title={tourPlaying ? 'Pause tour' : 'Resume tour'}
              className="w-8 h-8 rounded-full flex items-center justify-center bg-[#C3C0FF] text-[#1D00A5] hover:opacity-90 transition-opacity"
            >
              {tourPlaying ? (
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Play className="w-3.5 h-3.5 translate-x-[0.5px]" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={onNextStop}
              aria-label={isLastStop ? 'Loop back to Cinema Lobby' : 'Next tour stop'}
              title={isLastStop ? 'Loop to Lobby (Right Arrow)' : 'Next stop (Right Arrow)'}
              className="w-8 h-8 rounded-full flex items-center justify-center text-[#DEE1FB]/90 hover:text-white hover:bg-white/12 transition-colors"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onExitTour}
              aria-label="Skip and exit guided tour"
              title="Exit Live Tour (Esc)"
              className="ml-0.5 inline-flex items-center gap-1 px-2.5 h-8 rounded-full text-xs text-[#C7C4D8] hover:text-white hover:bg-white/12 border border-[#464555]/75 transition-colors"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Exit</span>
            </button>
          </div>

          <div
            className="absolute inset-x-0 bottom-0 h-[2px] bg-white/10 pointer-events-none"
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
      aria-label="Portfolio stage switcher"
      className="portfolio-chrome fixed bottom-4 left-1/2 -translate-x-1/2 z-[70] max-w-[96vw]"
    >
      <div className="flex items-center gap-1 rounded-full bg-[#090D1F]/90 backdrop-blur-2xl border border-[#464555]/85 shadow-[0_14px_42px_rgba(0,0,0,0.58)] p-1.5 overflow-x-auto no-scrollbar">
        {TOUR_STOPS.map((stop) => {
          const isActive = stop.route === getTopSectionRoute(activeRoute);
          return (
            <button
              key={stop.route}
              type="button"
              onClick={() => onNavigate(stop.route)}
              aria-current={isActive ? 'page' : undefined}
              className={`whitespace-nowrap shrink-0 px-3 py-1.5 rounded-full text-xs transition-colors flex items-center gap-1.5 ${
                isActive
                  ? 'bg-[#C3C0FF] text-[#1D00A5] font-medium shadow-sm'
                  : 'text-[#DEE1FB]/85 hover:text-white hover:bg-white/10'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                  isActive ? 'bg-[#1D00A5]' : ACCENT_DOT_CLASS[stop.route]
                }`}
                aria-hidden="true"
              />
              <span>{stop.shortLabel}</span>
            </button>
          );
        })}

        <span className="h-5 w-px bg-[#464555]/80 mx-1 shrink-0" aria-hidden="true" />

        <button
          type="button"
          onClick={onOpenZoom}
          title="Zoom Out Overview (Press Z)"
          className="whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs text-[#DEE1FB]/90 hover:text-white hover:bg-white/10 transition-colors"
        >
          <LayoutGrid className="w-3.5 h-3.5 text-[#C7C4D8]" aria-hidden="true" />
          <span>Zoom Out</span>
        </button>

        <button
          type="button"
          onClick={onStartTour}
          className="whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs bg-[#6CD3F7]/15 text-[#6CD3F7] border border-[#6CD3F7]/40 hover:bg-[#6CD3F7]/25 transition-colors"
        >
          <PlayCircle className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Live Tour</span>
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
      className="portfolio-chrome fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 bg-[#070A17]/82 backdrop-blur-xl overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="zoom-overview-panel w-full max-w-5xl rounded-3xl bg-[#0E1225]/96 border border-[#464555]/85 shadow-[0_28px_80px_rgba(0,0,0,0.72)] p-5 sm:p-8 text-[#DEE1FB] my-auto flex flex-col gap-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-white/10 pb-5">
          <div className="flex flex-col gap-1">
            <span className="portfolio-chrome-mono text-[11px] tracking-[0.18em] uppercase text-[#6CD3F7] inline-flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Spatial Overview · Shortcut Z</span>
            </span>
            <h2
              id="zoom-overview-title"
              className="portfolio-chrome-headline text-2xl sm:text-3xl font-semibold text-[#DEE1FB]"
            >
              NNADOZIE IKENNA — 6-Stage Screening Map
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {activeRoute !== '/' && (
              <button
                type="button"
                onClick={() => onSelectRoute('/')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs bg-white/6 hover:bg-white/12 border border-white/15 text-[#DEE1FB] transition-colors"
              >
                <Home className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Return to Lobby</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs bg-[#C3C0FF] text-[#1D00A5] font-medium hover:opacity-90 transition-opacity"
            >
              <span>Resume Site</span>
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
                    ? `bg-[#191F38] ${ACCENT_BORDER_CLASS[stop.route]} shadow-[0_0_28px_rgba(108,211,247,0.14)]`
                    : 'bg-[#14192E]/90 border-white/10 hover:border-white/30 hover:bg-[#1A203A]'
                }`}
              >
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`portfolio-chrome-mono text-[11px] tracking-[0.14em] uppercase ${ACCENT_TEXT_CLASS[stop.route]}`}
                    >
                      {stop.eyebrow}
                    </span>
                    <span className="portfolio-chrome-mono text-[11px] text-[#9A9AB2]">
                      0{index + 1} / 0{TOUR_STOPS.length}
                    </span>
                  </div>
                  <h3 className="portfolio-chrome-headline text-xl font-semibold text-[#DEE1FB]">
                    {stop.shortLabel}
                  </h3>
                  <p className="text-xs text-[#C7C4D8] leading-relaxed line-clamp-3">
                    {stop.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-white/8 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-[#9A9AB2]">
                    <span
                      className={`w-2 h-2 rounded-full ${ACCENT_DOT_CLASS[stop.route]}`}
                      aria-hidden="true"
                    />
                    <span>{stop.subtitle}</span>
                  </span>
                  <span
                    className={`font-medium ${
                      isActive
                        ? 'text-[#6CD3F7]'
                        : 'text-[#DEE1FB] group-hover:translate-x-0.5 transition-transform'
                    }`}
                  >
                    {isActive ? 'Focused' : 'Zoom In →'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1 text-xs text-[#A9A8C0]">
          <span>
            Each showcase website runs inside an isolated typography, color, and state namespace.
          </span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onStartTour();
            }}
            className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#6CD3F7]/15 text-[#6CD3F7] border border-[#6CD3F7]/40 hover:bg-[#6CD3F7]/25 transition-colors"
          >
            <PlayCircle className="w-4 h-4" aria-hidden="true" />
            <span>Launch Guided Live Tour (1 / {TOUR_STOPS.length})</span>
          </button>
        </div>
      </div>
    </div>
  );
}
