import { useEffect, useRef, useState } from 'react';
import { isImageCached, markImageCached } from '../utils/preloadImages';

export type MediaFallbackTone =
  | 'lobby'
  | 'veronica'
  | 'funnelmint'
  | 'sizzle'
  | 'atelier'
  | 'indigo'
  | 'mint'
  | 'terracotta'
  | 'brass'
  | 'dark'
  | 'warm';

export interface MediaImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTone?: MediaFallbackTone;
  fallbackLabel?: string;
  fallbackTitle?: string;
  fallbackSrc?: string;
  priority?: boolean;
  loading?: 'eager' | 'lazy';
  decoding?: 'async' | 'sync' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
  style?: React.CSSProperties;
}

const TONE_CLASSES: Record<MediaFallbackTone, string> = {
  lobby:
    'bg-gradient-to-br from-[#161B2D] via-[#1B1F38] to-[#0E1225] text-[#DEE1FB] border border-white/10',
  dark:
    'bg-gradient-to-br from-[#161B2D] via-[#1B1F38] to-[#0E1225] text-[#DEE1FB] border border-white/10',
  veronica:
    'bg-gradient-to-br from-[#1A1837] via-[#261D6B] to-[#110F2F] text-[#E3DFFF] border border-[#C6C0FF]/25',
  indigo:
    'bg-gradient-to-br from-[#1A1837] via-[#261D6B] to-[#110F2F] text-[#E3DFFF] border border-[#C6C0FF]/25',
  funnelmint:
    'bg-gradient-to-br from-[#0F2420] via-[#113D34] to-[#0D1513] text-[#DCE4E1] border border-[#49FCDE]/25',
  mint:
    'bg-gradient-to-br from-[#0F2420] via-[#113D34] to-[#0D1513] text-[#DCE4E1] border border-[#49FCDE]/25',
  sizzle:
    'bg-gradient-to-br from-[#2A1B12] via-[#5C1809] to-[#1C110B] text-[#FFF8F5] border border-[#E69968]/25',
  terracotta:
    'bg-gradient-to-br from-[#2A1B12] via-[#5C1809] to-[#1C110B] text-[#FFF8F5] border border-[#E69968]/25',
  atelier:
    'bg-gradient-to-br from-[#EAE5DC] via-[#DFD8CB] to-[#F5F0E7] text-[#161616] border border-[#DCD6CC]',
  brass:
    'bg-gradient-to-br from-[#EAE5DC] via-[#DFD8CB] to-[#F5F0E7] text-[#161616] border border-[#DCD6CC]',
  warm:
    'bg-gradient-to-br from-[#2A1B12] via-[#5C1809] to-[#1C110B] text-[#FFF8F5] border border-[#E69968]/25',
};

const TONE_ACCENT: Record<MediaFallbackTone, string> = {
  lobby: 'bg-[#6CD3F7]',
  dark: 'bg-[#6CD3F7]',
  veronica: 'bg-[#C6C0FF]',
  indigo: 'bg-[#C6C0FF]',
  funnelmint: 'bg-[#49FCDE]',
  mint: 'bg-[#49FCDE]',
  sizzle: 'bg-[#E69968]',
  terracotta: 'bg-[#E69968]',
  atelier: 'bg-[#B59A6D]',
  brass: 'bg-[#B59A6D]',
  warm: 'bg-[#E69968]',
};

export function MediaImage({
  src,
  alt,
  className = '',
  fallbackTone = 'lobby',
  fallbackLabel,
  fallbackTitle,
  fallbackSrc,
  priority,
  loading = 'eager',
  decoding = 'async',
  fetchPriority,
  style,
}: MediaImageProps) {
  const [activeSrc, setActiveSrc] = useState(src);
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(() => isImageCached(src));
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setActiveSrc(src);
    setFailed(false);
    setLoaded(isImageCached(src));
  }, [src]);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      markImageCached(activeSrc);
      setLoaded(true);
    }
  }, [activeSrc]);

  if (failed || !activeSrc) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center text-center p-4 select-none ${TONE_CLASSES[fallbackTone]} ${className}`}
      >
        <span
          className={`w-6 h-0.5 rounded-full mb-2.5 opacity-85 ${TONE_ACCENT[fallbackTone]}`}
          aria-hidden="true"
        />
        <span className="text-xs font-medium tracking-wide leading-snug max-w-[26ch] line-clamp-2 opacity-90">
          {fallbackLabel || fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      ref={imgRef}
      src={activeSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : loading}
      decoding={priority ? 'sync' : decoding}
      fetchPriority={priority ? 'high' : fetchPriority}
      style={style}
      onLoad={() => {
        markImageCached(activeSrc);
        setLoaded(true);
      }}
      onError={() => {
        if (fallbackSrc && activeSrc !== fallbackSrc) {
          setActiveSrc(fallbackSrc);
          setLoaded(isImageCached(fallbackSrc));
        } else {
          setFailed(true);
        }
      }}
      className={`${
        /\btransition-/.test(className) ? '' : 'transition-opacity duration-300 ease-out '
      }${priority || loaded ? 'opacity-100' : 'opacity-0'} ${className}`}
    />
  );
}
