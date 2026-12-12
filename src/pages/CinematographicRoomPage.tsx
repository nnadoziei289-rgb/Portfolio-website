import { useEffect, useState } from 'react';
import { ArrowLeft, Pause, Play, PlayCircle, ZoomIn } from 'lucide-react';
import { MediaImage } from '../components/MediaImage';
import { PageRoute, REEL_INTERVAL_MS, SITE_SHOWCASES } from '../data/portfolio';

interface CinematographicRoomPageProps {
  onNavigate: (route: PageRoute, options?: { keepTour?: boolean }) => void;
  onStartLiveTour: (startRoute?: PageRoute) => void;
  tourActive: boolean;
  zoomOpen: boolean;
}

const ROOM_BUTTON_STYLES = [
  'bg-[#C3C0FF] text-[#1D00A5] hover:opacity-90',
  'bg-[#6CD3F7] text-[#003543] hover:opacity-90',
  'bg-[#E0C292] text-[#3F2D0A] hover:opacity-90',
  'bg-[#25293C] text-[#DEE1FB] border border-[#464555] hover:border-[#34D399]',
] as const;

const ROOM_BADGE_STYLES = [
  'border-[#C3C0FF]/40 text-[#C3C0FF]',
  'border-[#6CD3F7]/40 text-[#6CD3F7]',
  'border-[#E0C292]/40 text-[#E0C292]',
  'border-[#34D399]/40 text-[#34D399]',
] as const;

export function CinematographicRoomPage({
  onNavigate,
  onStartLiveTour,
  tourActive,
  zoomOpen,
}: CinematographicRoomPageProps) {
  const [cursors, setCursors] = useState<[number, number, number, number]>([0, 0, 0, 0]);
  const [prevCursors, setPrevCursors] = useState<[number | null, number | null, number | null, number | null]>([
    null,
    null,
    null,
    null,
  ]);
  const [isReelEnabled, setIsReelEnabled] = useState(true);
  const [isWallHovered, setIsWallHovered] = useState(false);
  const [tick, setTick] = useState(0);

  const running = isReelEnabled && !isWallHovered && !tourActive && !zoomOpen;

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setCursors((curr) => {
        setPrevCursors([curr[0], curr[1], curr[2], curr[3]]);
        return [
          (curr[0] + 1) % SITE_SHOWCASES[0].images.length,
          (curr[1] + 1) % SITE_SHOWCASES[1].images.length,
          (curr[2] + 1) % SITE_SHOWCASES[2].images.length,
          (curr[3] + 1) % SITE_SHOWCASES[3].images.length,
        ];
      });
      setTick((t) => t + 1);
    }, REEL_INTERVAL_MS);

    return () => window.clearInterval(id);
  }, [running]);

  const statusText = tourActive
    ? 'Paused for Live Tour'
    : !isReelEnabled
      ? 'Reel Paused'
      : isWallHovered
        ? 'Paused on hover'
        : 'Playing';

  return (
    <div
      data-theme="cinema-room"
      className="relative min-h-screen w-full overflow-x-clip bg-[#0E1225] text-[#DEE1FB] selection:bg-[#C3C0FF] selection:text-[#1D00A5]"
    >
      {/* Ambient Liquid Depth */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="absolute -top-44 left-1/4 w-[760px] h-[460px] rounded-full bg-[#4F46E5]/20 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[580px] h-[380px] rounded-full bg-[#269DBE]/15 blur-3xl" />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col justify-between pb-28 page-enter">
        {/* Top Bar */}
        <header className="w-full max-w-[1360px] mx-auto px-4 md:px-6 pt-6 pb-2 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 min-h-10 rounded-full bg-[#1B1F31]/85 border border-[#464555]/70 text-[#C7C4D8] hover:text-[#DEE1FB] hover:border-[#C3C0FF] t-label text-[12px] transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Profile Lobby</span>
            </button>
            <span className="t-mono text-[13px] text-[#6CD3F7] hidden sm:inline whitespace-nowrap">
              CINEMATOGRAPHIC ROOM · 4 PARALLEL SCREENINGS
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="t-label text-[11px] text-[#C7C4D8] hidden sm:inline whitespace-nowrap">
              {statusText}
            </span>
            <button
              type="button"
              onClick={() => {
                setIsReelEnabled((prev) => !prev);
                setTick((t) => t + 1);
              }}
              aria-label={isReelEnabled ? 'Pause cinema reel' : 'Play cinema reel'}
              aria-pressed={!isReelEnabled}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 min-h-10 rounded-full bg-[#1B1F31]/85 border border-[#464555]/70 text-[#DEE1FB] hover:border-[#6CD3F7] t-label text-[12px] transition-colors whitespace-nowrap"
            >
              {isReelEnabled ? (
                <Pause className="w-4 h-4 text-[#6CD3F7] shrink-0" aria-hidden="true" />
              ) : (
                <Play className="w-4 h-4 text-[#6CD3F7] shrink-0" aria-hidden="true" />
              )}
              <span>{isReelEnabled ? 'Pause Reel' : 'Play Reel'}</span>
            </button>
            <button
              type="button"
              onClick={() => onStartLiveTour('/cinema-room')}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 min-h-10 rounded-full bg-[#C3C0FF] text-[#1D00A5] t-label text-[14px] hover:bg-[#4D44E3] hover:text-[#DEE1FB] transition-colors whitespace-nowrap"
            >
              <PlayCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Start Live Tour</span>
            </button>
          </div>
        </header>

        {/* Main 4-Website Parallel Screening Wall */}
        <main className="w-full max-w-[1360px] mx-auto px-4 md:px-6 py-4 flex-1 flex flex-col justify-center gap-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-2">
            <div>
              <span className="t-label text-[12px] text-[#E0C292] uppercase tracking-wider">
                NNADOZIE IKENNA · SCREENING THEATRE
              </span>
              <h1 className="t-display text-[28px] leading-[34px] md:text-[42px] md:leading-[48px] font-bold tracking-[-0.02em] text-[#DEE1FB] text-balance mt-1">
                Four Independent Worlds, Playing in Parallel.
              </h1>
            </div>
            <p className="t-body text-[14px] leading-[22px] text-[#C7C4D8] max-w-md">
              Explore all four websites side by side. Hover any frame to pause, or zoom in to view
              the full site.
            </p>
          </div>

          <section
            id="screening-wall"
            aria-label="Parallel Website Screening Wall"
            onMouseEnter={() => setIsWallHovered(true)}
            onMouseLeave={() => setIsWallHovered(false)}
            className="screening-wall grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {SITE_SHOWCASES.map((site) => {
              const activeIdx = cursors[site.index];
              const prevIdx = prevCursors[site.index];
              const frameNum = String(activeIdx + 1).padStart(2, '0');
              const frameTot = String(site.images.length).padStart(2, '0');

              return (
                <article
                  key={site.id}
                  data-room-index={site.index}
                  className="room-card group relative aspect-[16/10] rounded-3xl overflow-hidden border border-[#464555]/80 hover:border-white/30 bg-[#090D1F]"
                >
                  {site.images.map((frame, i) => {
                    const isActive = i === activeIdx;
                    const isExiting = i === prevIdx && prevIdx !== activeIdx;
                    if (!isActive && !isExiting) return null;

                    return (
                      <div
                        key={frame.src}
                        className={`cinema-scene ${isActive ? 'is-active' : 'is-exiting'}`}
                      >
                        <MediaImage
                          src={frame.src}
                          alt={frame.alt}
                          fallbackTitle={site.name}
                          fallbackTone={
                            site.index === 1 ? 'mint' : site.index === 2 ? 'warm' : 'dark'
                          }
                          priority={i === 0}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    );
                  })}

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#090D1F] via-[#090D1F]/45 to-transparent pointer-events-none z-[5]"
                  />

                  <div className="relative z-10 h-full p-5 sm:p-6 flex flex-col justify-between">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`px-3.5 py-1 rounded-full bg-[#090D1F]/80 backdrop-blur-md border t-mono text-[12px] whitespace-nowrap ${ROOM_BADGE_STYLES[site.index]}`}
                      >
                        {site.roomBadge}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-[#090D1F]/78 backdrop-blur-md t-mono text-[11px] text-[#DEE1FB] tabular-nums whitespace-nowrap">
                        FRAME {frameNum} / {frameTot}
                      </span>
                    </div>

                    <div className="flex items-end justify-between gap-4">
                      <div className="min-w-0">
                        <h2 className="t-headline text-[24px] sm:text-[26px] font-semibold text-[#DEE1FB] leading-tight">
                          {site.name}
                        </h2>
                        <p className="t-body text-[13px] sm:text-[14px] leading-[20px] text-[#C7C4D8] mt-0.5">
                          {site.wallDescription}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onNavigate(site.route)}
                        className={`shrink-0 inline-flex items-center gap-1.5 px-4 py-2 min-h-10 rounded-full t-label text-[12px] font-medium transition-all active:scale-[0.98] whitespace-nowrap ${ROOM_BUTTON_STYLES[site.index]}`}
                      >
                        <span>Zoom In</span>
                        <ZoomIn className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div aria-hidden="true" className="absolute bottom-0 inset-x-0 h-1 bg-white/10 z-20">
                    <div
                      key={`${site.id}-${tick}-${running ? 'run' : 'stop'}`}
                      className={`reel-progress-bar h-full w-full ${site.progressBgClass} ${
                        running ? 'is-running-2800' : ''
                      }`}
                    />
                  </div>
                </article>
              );
            })}
          </section>
        </main>
      </div>
    </div>
  );
}
