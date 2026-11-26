import { BRAND } from "@/lib/brand";
/**
 * Data comes ONLY from the AI MUSIC STUDIO public catalog (read-only, no keys):
 *   GET {STUDIO_URL}/api/public/catalog
 * The studio decides what is public (owner-approved + rights-approved + non-test; full audio only after release).
 * This site never talks to the studio database and holds no secrets, so the two stay independent.
 */
export type Release = {
  id: string;
  title: string;
  artist: string;
  artist_slug: string;
  style: string | null;
  language: string | null;
  released: boolean;
  released_at: string | null;
  approved_at: string | null;
  duration_ms: number | null;
  lyrics: string | null;
  audio_url: string | null;
  cover_url: string | null;
  store_links: Record<string, string>;
  ai_disclosure: string;
};

export type Film = { id: string; release_id: string; title: string; artist: string | null; youtube_video_id: string; published_at: string | null };
export type Artist = { slug: string; name: string; color: string | null; genre: string | null; image_url: string | null; release_ids: string[] };
export type Catalog = { releases: Release[]; films: Film[]; artists: Artist[]; source: "studio" | "demo" | "offline" };

export const STUDIO_URL = (process.env.STUDIO_URL ?? "https://ai-music-studio-app.netlify.app").replace(/\/+$/, "");
const DEMO = process.env.SOREAL_DEMO === "1";
const REVALIDATE_SEC = 300;

const EMPTY: Catalog = { releases: [], films: [], artists: [], source: "offline" };

/** Keep only well-formed rows; anything unexpected from the API is dropped rather than rendered. */
export function sanitizeCatalog(raw: unknown): Omit<Catalog, "source"> {
  const o = (raw ?? {}) as { releases?: unknown; films?: unknown; artists?: unknown };
  const arr = (v: unknown) => (Array.isArray(v) ? v : []);
  const str = (v: unknown) => (typeof v === "string" ? v : null);
  const httpUrl = (v: unknown) => { const s = str(v); return s && /^https:\/\//.test(s) ? s : null; };
  const releases: Release[] = arr(o.releases).flatMap((r) => {
    const x = r as Record<string, unknown>;
    if (!str(x.id) || !str(x.title)) return [];
    const links = Object.fromEntries(Object.entries((x.store_links ?? {}) as Record<string, unknown>).filter(([, v]) => httpUrl(v)).map(([k, v]) => [k, v as string]));
    return [{
      id: x.id as string, title: x.title as string, artist: str(x.artist) ?? BRAND.name, artist_slug: str(x.artist_slug) ?? "so-real",
      style: str(x.style), language: str(x.language), released: x.released === true && !!httpUrl(x.audio_url),
      released_at: str(x.released_at), approved_at: str(x.approved_at), duration_ms: typeof x.duration_ms === "number" ? x.duration_ms : null,
      lyrics: str(x.lyrics), audio_url: httpUrl(x.audio_url), cover_url: httpUrl(x.cover_url), store_links: links,
      ai_disclosure: str(x.ai_disclosure) ?? "작곡 AI 생성 (Suno).",
    }];
  });
  const films: Film[] = arr(o.films).flatMap((f) => {
    const x = f as Record<string, unknown>;
    const vid = str(x.youtube_video_id);
    if (!vid || !/^[\w-]{6,20}$/.test(vid)) return [];
    return [{ id: vid, release_id: str(x.release_id) ?? "", title: str(x.title) ?? "", artist: str(x.artist), youtube_video_id: vid, published_at: str(x.published_at) }];
  });
  const artists: Artist[] = arr(o.artists).flatMap((a) => {
    const x = a as Record<string, unknown>;
    if (!str(x.slug) || !str(x.name)) return [];
    const color = str(x.color);
    return [{ slug: x.slug as string, name: x.name as string, color: color && /^#[0-9a-f]{3,8}$/i.test(color) ? color : null, genre: str(x.genre), image_url: httpUrl(x.image_url), release_ids: arr(x.release_ids).filter((i): i is string => typeof i === "string") }];
  });
  return { releases, films, artists };
}

export async function getCatalog(): Promise<Catalog> {
  if (DEMO) return (await import("./demo")).DEMO_CATALOG;
  try {
    const res = await fetch(`${STUDIO_URL}/api/public/catalog`, { next: { revalidate: REVALIDATE_SEC } });
    if (!res.ok) return EMPTY;
    return { ...sanitizeCatalog(await res.json()), source: "studio" };
  } catch {
    return EMPTY;
  }
}

export const fmtTime = (sec: number) => {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  return `${m}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;
};

export const fmtDate = (iso: string | null) => (iso ? iso.slice(0, 10).replace(/-/g, ".") : "");
