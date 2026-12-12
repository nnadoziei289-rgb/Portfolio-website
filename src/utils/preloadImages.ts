const LOADED_CACHE = new Set<string>();
const IN_FLIGHT_CACHE = new Set<string>();

export function isImageCached(src: string | undefined): boolean {
  return Boolean(src && LOADED_CACHE.has(src));
}

export function markImageCached(src: string | undefined): void {
  if (!src) return;
  LOADED_CACHE.add(src);
  IN_FLIGHT_CACHE.delete(src);
}

function loadSingleImage(src: string, highPriority: boolean): Promise<void> {
  if (!src || LOADED_CACHE.has(src) || IN_FLIGHT_CACHE.has(src)) {
    return Promise.resolve();
  }
  IN_FLIGHT_CACHE.add(src);

  return new Promise((resolve) => {
    const img = new Image();
    img.referrerPolicy = 'no-referrer';
    img.decoding = 'async';
    if (highPriority && 'fetchPriority' in img) {
      (img as HTMLImageElement & { fetchPriority?: string }).fetchPriority = 'high';
    }

    const done = (ok: boolean) => {
      IN_FLIGHT_CACHE.delete(src);
      if (ok) {
        LOADED_CACHE.add(src);
      }
      resolve();
    };

    img.onload = () => {
      if (typeof img.decode === 'function') {
        img
          .decode()
          .then(() => done(true))
          .catch(() => done(true));
      } else {
        done(true);
      }
    };
    img.onerror = () => done(false);
    img.src = src;
  });
}

/**
 * Warms a list of image URLs without blocking the main thread.
 * Loads the first `priorityCount` immediately, then drains the remainder in calm batches.
 */
export function preloadImageUrls(urls: readonly string[], priorityCount = 6): () => void {
  if (typeof window === 'undefined') return () => {};

  const unique = Array.from(new Set(urls.filter(Boolean)));
  const immediate = unique.slice(0, priorityCount);
  const rest = unique.slice(priorityCount);

  immediate.forEach((src) => {
    void loadSingleImage(src, true);
  });

  if (rest.length === 0) return () => {};

  let cancelled = false;
  let timerId: number | undefined;
  let cursor = 0;

  const pump = () => {
    if (cancelled || cursor >= rest.length) return;
    const batch = rest.slice(cursor, cursor + 4);
    cursor += 4;
    void Promise.all(batch.map((src) => loadSingleImage(src, false))).then(() => {
      if (!cancelled && cursor < rest.length) {
        timerId = window.setTimeout(pump, 50);
      }
    });
  };

  timerId = window.setTimeout(pump, 60);

  return () => {
    cancelled = true;
    if (timerId !== undefined) {
      window.clearTimeout(timerId);
    }
  };
}
