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
  '/veronica-sells': 'bg-[#C6C0FF]',
  '/funnelmint': 'bg-[#49FCDE]',
  '/sizzle-hut': 'bg-[#D7755F]',
  '/atelier-estates': 'bg-[#B59A6D]',
};

const ACCENT_TEXT_CLASS: Record<TopSectionRoute, string> = {
  '/': 'text-[#C3C0FF]',
  '/cinema-room': 'text-[#6CD3F7]',
  '/veronica-sells': 'text-[#C6C0FF]',
  '/funnelmint': 'text-[#49FCDE]',
  '/sizzle-hut': 'text-[#E69968]',
  '/atelier-estates': 'text-[#B59A6D]',
};

const ACCENT_BORDER_CLASS: Record<TopSectionRoute, string> = {
  '/': 'border-[#C3C0FF]/70',
  '/cinema-room': 'border-[#6CD3F7]/70',
  '/veronica-sells': 'border-[#C6C0FF]/70',
  '/funnelmint': 'border-[#49FCDE]/70',
  '/sizzle-hut': 'border-[#D7755F]/80',
  '/atelier-estates': 'border-[#B59A6D]/80',
};

const DWELL_DURATION_CLASS: Record<number, string> = {
  3500: '[animation:tourDwellSweep_3500ms_linear_forwards]',
  4500: '[animation:tourDwellSweep_4500ms_linear_forwards]',
  5000: '[animation:tourDwellSweep_5000ms_linear_forwards]',
  5500: '[animation:tourDwellSweep_5500ms_linear_forwards]',
  6000: '[animation:tourDwellSweep_6000ms_linear_forwards]',
};

interface SwitcherTheme {
  bar: string;
  activeBtn: string;
  activeDot: string;
  inactiveBtn: string;
  divider: string;
  allPagesBtn: string;
  allPagesIcon: string;
  tourBtn: string;
  tourBar: string;
  tourPulseRunning: string;
  tourPulsePaused: string;
  tourBadge: string;
  tourCueText: string;
  tourPausedText: string;
  tourStepBtn: string;
  tourPlayBtn: string;
  tourExitBtn: string;
  tourTrack: string;
  tourFill: string;
}

function getSwitcherTheme(activeRoute: PageRoute): SwitcherTheme {
  const top = getTopSectionRoute(activeRoute);

  if (top === '/sizzle-hut') {
    return {
      bar: 'bg-[#FFF8F5]/95 border-[#C69A91] text-[#231A14] shadow-[0_18px_48px_rgba(42,27,18,0.22)]',
      activeBtn: 'bg-[#5C1809] text-[#FFF8F5] font-semibold shadow-sm',
      activeDot: 'bg-[#E69968]',
      inactiveBtn: 'text-[#3B2A26] font-medium hover:text-[#5C1809] hover:bg-[#FDEAE0]',
      divider: 'bg-[#DBC1BB]',
      allPagesBtn:
        'bg-[#FDEAE0] hover:bg-[#FECDB7] border border-[#C69A91] text-[#5C1809]',
      allPagesIcon: 'text-[#7A2E1D]',
      tourBtn: 'bg-[#D7755F] text-[#1C110B] hover:bg-[#C6634D]',
      tourBar:
        'bg-[#2A1B12]/96 border-2 border-[#E69968]/75 shadow-[0_20px_56px_rgba(28,17,11,0.72)] text-[#FFF8F5]',
      tourPulseRunning: 'bg-[#E69968] animate-pulse',
      tourPulsePaused: 'bg-[#D7755F]',
      tourBadge: 'bg-[#E69968] text-[#1C110B]',
      tourCueText: 'text-[#FFF8F5]',
      tourPausedText: 'text-[#E69968]',
      tourStepBtn: 'bg-white/10 border border-[#E69968]/35 text-[#FFF8F5] hover:bg-white/20',
      tourPlayBtn: 'bg-[#5C1809] border border-[#E69968]/60 text-[#FFF8F5]',
      tourExitBtn: 'text-[#FFF8F5] bg-white/12 hover:bg-white/22 border border-[#E69968]/40',
      tourTrack: 'bg-white/14',
      tourFill: 'bg-[#E69968]',
    };
  }

  if (top === '/atelier-estates') {
    if (activeRoute === '/atelier-estates/tour') {
      return {
        bar: 'bg-[#161616]/95 border-[#B59A6D]/55 text-[#F9F8F6] shadow-[0_18px_50px_rgba(0,0,0,0.72)]',
        activeBtn: 'bg-[#B59A6D] text-[#161616] font-semibold shadow-sm',
        activeDot: 'bg-[#161616]',
        inactiveBtn: 'text-[#EAE5DC] font-medium hover:text-white hover:bg-white/14',
        divider: 'bg-white/20',
        allPagesBtn:
          'bg-white/10 hover:bg-white/20 border border-white/25 text-[#F9F8F6]',
        allPagesIcon: 'text-[#B59A6D]',
        tourBtn: 'bg-[#B59A6D] text-[#161616] hover:bg-[#C6AC7E]',
        tourBar:
          'bg-[#161616]/96 border-2 border-[#B59A6D]/80 shadow-[0_20px_56px_rgba(0,0,0,0.78)] text-[#F9F8F6]',
        tourPulseRunning: 'bg-[#B59A6D] animate-pulse',
        tourPulsePaused: 'bg-[#EAE5DC]',
        tourBadge: 'bg-[#B59A6D] text-[#161616]',
        tourCueText: 'text-[#F9F8F6]',
        tourPausedText: 'text-[#B59A6D]',
        tourStepBtn: 'bg-white/10 border border-white/25 text-[#F9F8F6] hover:bg-white/22',
        tourPlayBtn: 'bg-[#F9F8F6] text-[#161616]',
        tourExitBtn: 'text-[#F9F8F6] bg-white/12 hover:bg-white/22 border border-white/30',
        tourTrack: 'bg-white/14',
        tourFill: 'bg-[#B59A6D]',
      };
    }

    return {
      bar: 'bg-[#F9F8F6]/95 border-[#C9C1B5] text-[#161616] shadow-[0_18px_48px_rgba(22,22,22,0.16)]',
      activeBtn: 'bg-[#161616] text-[#B59A6D] font-semibold shadow-sm',
      activeDot: 'bg-[#B59A6D]',
      inactiveBtn: 'text-[#2B2924] font-medium hover:text-[#161616] hover:bg-[#EAE5DC]',
      divider: 'bg-[#DCD6CC]',
      allPagesBtn:
        'bg-[#EAE5DC] hover:bg-[#DFD8CB] border border-[#C9C1B5] text-[#161616]',
      allPagesIcon: 'text-[#715B34]',
      tourBtn: 'bg-[#B59A6D] text-[#161616] hover:bg-[#A5885B]',
      tourBar:
        'bg-[#F9F8F6]/96 border-2 border-[#B59A6D] shadow-[0_20px_56px_rgba(22,22,22,0.22)] text-[#161616]',
      tourPulseRunning: 'bg-[#B59A6D] animate-pulse',
      tourPulsePaused: 'bg-[#715B34]',
      tourBadge: 'bg-[#161616] text-[#B59A6D]',
      tourCueText: 'text-[#161616]',
      tourPausedText: 'text-[#715B34]',
      tourStepBtn: 'bg-[#EAE5DC] border border-[#C9C1B5] text-[#161616] hover:bg-[#DFD8CB]',
      tourPlayBtn: 'bg-[#B59A6D] text-[#161616]',
      tourExitBtn: 'text-[#161616] bg-[#EAE5DC] hover:bg-[#DFD8CB] border border-[#C9C1B5]',
      tourTrack: 'bg-[#DCD6CC]',
      tourFill: 'bg-[#B59A6D]',
    };
  }

  if (top === '/veronica-sells') {
    return {
      bar: 'bg-[#1A1837]/94 border-[#C6C0FF]/40 text-[#E3DFFF] shadow-[0_18px_50px_rgba(12,9,42,0.72)]',
      activeBtn: 'bg-[#C6C0FF] text-[#18008F] font-semibold shadow-sm',
      activeDot: 'bg-[#18008F]',
      inactiveBtn: 'text-[#EAE7FF] font-medium hover:text-white hover:bg-white/14',
      divider: 'bg-[#474554]/80',
      allPagesBtn:
        'bg-[#282647] hover:bg-[#36345C] border border-[#6C698A] text-[#E3DFFF]',
      allPagesIcon: 'text-[#C6C0FF]',
      tourBtn: 'bg-[#FFB4A2] text-[#5C1908] hover:bg-[#FFC4B5]',
      tourBar:
        'bg-[#1A1837]/96 border-2 border-[#C6C0FF]/70 shadow-[0_20px_56px_rgba(12,9,42,0.82)] text-[#E3DFFF]',
      tourPulseRunning: 'bg-[#FFB4A2] animate-pulse',
      tourPulsePaused: 'bg-[#C6C0FF]',
      tourBadge: 'bg-[#C6C0FF] text-[#18008F]',
      tourCueText: 'text-[#E3DFFF]',
      tourPausedText: 'text-[#FFB4A2]',
      tourStepBtn: 'bg-[#282647] border border-[#6C698A] text-[#E3DFFF] hover:bg-[#36345C]',
      tourPlayBtn: 'bg-[#FFB4A2] text-[#5C1908]',
      tourExitBtn: 'text-[#E3DFFF] bg-[#282647] hover:bg-[#36345C] border border-[#6C698A]',
      tourTrack: 'bg-white/12',
      tourFill: 'bg-[#FFB4A2]',
    };
  }

  if (top === '/funnelmint') {
    return {
      bar: 'bg-[#151D1B]/94 border-[#49FCDE]/40 text-[#DCE4E1] shadow-[0_18px_50px_rgba(8,16,14,0.75)]',
      activeBtn: 'bg-[#49FCDE] text-[#00382F] font-semibold shadow-sm',
      activeDot: 'bg-[#00382F]',
      inactiveBtn: 'text-[#DCE4E1] font-medium hover:text-[#49FCDE] hover:bg-white/10',
      divider: 'bg-[#3B4A46]',
      allPagesBtn:
        'bg-[#19211F] hover:bg-[#242C29] border border-[#3B4A46] text-[#DCE4E1]',
      allPagesIcon: 'text-[#49FCDE]',
      tourBtn: 'bg-[#49FCDE] text-[#00382F] hover:bg-[#6BFFE7]',
      tourBar:
        'bg-[#151D1B]/96 border-2 border-[#49FCDE]/75 shadow-[0_20px_56px_rgba(8,16,14,0.84)] text-[#DCE4E1]',
      tourPulseRunning: 'bg-[#49FCDE] animate-pulse',
      tourPulsePaused: 'bg-[#2EE59D]',
      tourBadge: 'bg-[#49FCDE] text-[#00382F]',
      tourCueText: 'text-[#DCE4E1]',
      tourPausedText: 'text-[#49FCDE]',
      tourStepBtn: 'bg-[#19211F] border border-[#3B4A46] text-[#DCE4E1] hover:bg-[#242C29]',
      tourPlayBtn: 'bg-[#49FCDE] text-[#00382F]',
      tourExitBtn: 'text-[#DCE4E1] bg-[#19211F] hover:bg-[#242C29] border border-[#3B4A46]',
      tourTrack: 'bg-white/12',
      tourFill: 'bg-[#49FCDE]',
    };
  }

  return {
    bar: 'bg-[#090D1F]/94 border-white/25 text-[#EEF0FF] shadow-[0_18px_50px_rgba(0,0,0,0.72)]',
    activeBtn: 'bg-[#C3C0FF] text-[#18008F] font-semibold shadow-sm',
    activeDot: 'bg-[#18008F]',
    inactiveBtn: 'text-[#EEF0FF] font-medium hover:text-white hover:bg-white/15',
    divider: 'bg-white/20',
    allPagesBtn:
      'bg-white/10 hover:bg-white/20 border border-white/20 text-white',
    allPagesIcon: 'text-[#C3C0FF]',
    tourBtn: 'bg-[#6CD3F7] text-[#032632] hover:bg-[#8BE0FB]',
    tourBar:
      'bg-[#090D1F]/96 border-2 border-[#6CD3F7]/75 shadow-[0_20px_56px_rgba(0,0,0,0.78)] text-white',
    tourPulseRunning: 'bg-[#6CD3F7] animate-pulse',
    tourPulsePaused: 'bg-[#EFC377]',
    tourBadge: 'bg-[#6CD3F7] text-[#032632]',
    tourCueText: 'text-white',
    tourPausedText: 'text-[#EFC377]',
    tourStepBtn: 'bg-white/10 border border-white/25 text-white hover:bg-white/22',
    tourPlayBtn: 'bg-[#C3C0FF] text-[#18008F]',
    tourExitBtn: 'text-white bg-white/12 hover:bg-white/24 border border-white/30',
    tourTrack: 'bg-white/12',
    tourFill: 'bg-[#6CD3F7]',
  };
}

interface PortfolioSwitcherProps {
  activeRoute: PageRoute;
  currentRoute?: PageRoute;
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
  currentRoute,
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
  const theme = getSwitcherTheme(currentRoute ?? activeRoute);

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
        <div
          className={`relative overflow-hidden rounded-full backdrop-blur-2xl px-3.5 sm:px-5 py-2 flex items-center gap-2.5 sm:gap-3.5 transition-colors duration-300 ${theme.tourBar}`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <span
              className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                isRunning ? theme.tourPulseRunning : theme.tourPulsePaused
              }`}
              aria-hidden="true"
            />
            <span
              className={`portfolio-chrome-mono text-[11px] font-semibold px-2.5 py-1 rounded-full shrink-0 ${theme.tourBadge}`}
            >
              Stop {tourStopIndex + 1} of {TOUR_STOPS.length}
            </span>
            <span
              className={`text-xs sm:text-sm font-medium truncate max-w-[30vw] sm:max-w-[240px] ${theme.tourCueText}`}
            >
              {currentStop.tourCue}
            </span>
            {!isRunning && (
              <span className={`hidden md:inline text-xs font-medium shrink-0 ${theme.tourPausedText}`}>
                Paused
              </span>
            )}
          </div>

          <span className={`h-5 w-px shrink-0 ${theme.divider}`} aria-hidden="true" />

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onPrevStop}
              aria-label="Previous tour stop"
              title="Previous stop"
              className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-colors ${theme.tourStepBtn}`}
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onToggleTourPlay}
              aria-label={tourPlaying ? 'Pause tour' : 'Resume tour'}
              title={tourPlaying ? 'Pause tour' : 'Resume tour'}
              className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shadow-md hover:opacity-92 transition-opacity ${theme.tourPlayBtn}`}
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
              className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-colors ${theme.tourStepBtn}`}
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onExitTour}
              aria-label="Exit guided tour"
              title="Exit Tour"
              className={`ml-0.5 inline-flex items-center gap-1.5 px-3.5 h-9 sm:h-10 rounded-full text-xs font-semibold transition-colors ${theme.tourExitBtn}`}
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Exit</span>
            </button>
          </div>

          <div
            className={`absolute inset-x-0 bottom-0 h-[3px] pointer-events-none ${theme.tourTrack}`}
            aria-hidden="true"
          >
            <div
              key={`${currentStop.route}-${dwellRunId}-${dwellDurationMs}`}
              className={`tour-dwell-bar h-full w-full ${theme.tourFill} ${durationClass} ${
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
      <div
        className={`flex items-center gap-1.5 rounded-full backdrop-blur-2xl border p-1.5 sm:p-2 overflow-x-auto no-scrollbar transition-colors duration-300 ${theme.bar}`}
      >
        {TOUR_STOPS.map((stop) => {
          const isActive = stop.route === getTopSectionRoute(activeRoute);
          return (
            <button
              key={stop.route}
              type="button"
              onClick={() => onNavigate(stop.route)}
              aria-current={isActive ? 'page' : undefined}
              className={`whitespace-nowrap shrink-0 px-3.5 py-2 min-h-[38px] rounded-full text-xs sm:text-[13px] transition-colors flex items-center gap-2 ${
                isActive ? theme.activeBtn : theme.inactiveBtn
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${
                  isActive ? theme.activeDot : ACCENT_DOT_CLASS[stop.route]
                }`}
                aria-hidden="true"
              />
              <span>{stop.shortLabel}</span>
            </button>
          );
        })}

        <span className={`h-5 w-px mx-0.5 shrink-0 ${theme.divider}`} aria-hidden="true" />

        <button
          type="button"
          onClick={onOpenZoom}
          title="View all pages"
          className={`whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] rounded-full text-xs sm:text-[13px] font-medium transition-colors ${theme.allPagesBtn}`}
        >
          <LayoutGrid className={`w-3.5 h-3.5 ${theme.allPagesIcon}`} aria-hidden="true" />
          <span>All Pages</span>
        </button>

        <button
          type="button"
          onClick={onStartTour}
          className={`whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 px-4 py-2 min-h-[38px] rounded-full text-xs sm:text-[13px] font-semibold transition-colors shadow-sm ${theme.tourBtn}`}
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
              NNADOZIE IKENNA — Portfolio <span className="portfolio-chrome font-normal">&amp;</span>{' '}
              Websites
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
