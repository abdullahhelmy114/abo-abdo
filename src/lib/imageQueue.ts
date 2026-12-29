// Single-request dish image pack loader using useSyncExternalStore-compatible subscriptions.
// Loads all 25 dish WebP data URIs in 1 HTTP request (/images/dishes-pack.json)
// so 30+ menu cards and cart thumbnails render instantaneously without hitting proxy burst limits.

const PACK_URL = "/images/dishes-pack.json";
const resolvedUrls = new Map<string, string>();
const listeners = new Set<() => void>();

let packPromise: Promise<void> | null = null;
let packLoaded = false;

function notifyAll() {
  for (const fn of listeners) {
    fn();
  }
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

async function loadPack(): Promise<void> {
  if (typeof window === "undefined" || packLoaded) return;
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const url = attempt === 0 ? PACK_URL : `${PACK_URL}?retry=${attempt}`;
      const res = await window.fetch(url);
      if (res.ok) {
        const data = (await res.json()) as Record<string, string>;
        for (const [k, v] of Object.entries(data)) {
          resolvedUrls.set(k, v);
        }
        packLoaded = true;
        notifyAll();
        return;
      }
    } catch {
      // Transient error; retry after short backoff
    }
    await sleep(400 * (attempt + 1));
  }
  // Fallback: allow direct image paths if pack could not be fetched
  packLoaded = true;
  notifyAll();
}

export function ensureDishPackLoaded(): void {
  if (typeof window === "undefined" || packLoaded) return;
  if (!packPromise) {
    packPromise = loadPack();
  }
}

export function subscribeDishImage(listener: () => void): () => void {
  ensureDishPackLoaded();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getDishImageSnapshot(src: string): string | null {
  const packed = resolvedUrls.get(src);
  if (packed) return packed;
  if (packLoaded) return src;
  return null;
}

export function getDishImageServerSnapshot(): string | null {
  return null;
}
