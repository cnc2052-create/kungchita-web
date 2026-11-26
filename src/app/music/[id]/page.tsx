import { BRAND } from "@/lib/brand";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCatalog, fmtDate } from "@/lib/catalog";
import { Cover } from "@/components/Cover";
import { PlayButton } from "@/components/PlayButton";
import { FilmCard } from "@/components/FilmCard";

export const revalidate = 300;

type P = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { id } = await params;
  const r = (await getCatalog()).releases.find((x) => x.id === id);
  return r ? { title: `${r.title} · ${r.artist}`, description: `${r.artist} - ${r.title}. ${BRAND.slogan}` } : {};
}

const STORE_LABEL: Record<string, string> = { spotify: "Spotify", apple_music: "Apple Music", youtube_music: "YouTube Music", melon: "Melon", genie: "Genie", bugs: "Bugs", vibe: "VIBE", flo: "FLO" };

export default async function ReleasePage({ params }: P) {
  const { id } = await params;
  const { releases, films } = await getCatalog();
  const r = releases.find((x) => x.id === id);
  if (!r) notFound();
  const film = films.find((f) => f.release_id === r.id);
  const more = releases.filter((x) => x.id !== r.id && x.artist_slug === r.artist_slug).slice(0, 4);
  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-28 sm:px-6">
      <div className="grid gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-16">
        <div className="relative aspect-square overflow-hidden rounded-2xl [container-type:inline-size]">
          <Cover release={r} className="absolute inset-0 size-full" />
        </div>
        <div className="flex flex-col">
          <Link href={`/artists/${r.artist_slug}`} className="text-sm font-medium tracking-[0.2em] text-lime hover:underline">{r.artist}</Link>
          <h1 className="mt-3 text-[clamp(36px,6vw,80px)] font-black leading-[1.02] tracking-tight" style={{ wordBreak: "keep-all" }}>{r.title}</h1>
          <p className="mt-4 text-sm text-gray">
            {[r.style, r.released ? fmtDate(r.released_at) : "COMING SOON"].filter(Boolean).join(" · ")}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <PlayButton track={r} queue={releases} variant="text" label="PLAY" />
            {Object.entries(r.store_links).map(([k, url]) => (
              <a key={k} href={url} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/20 px-4 py-2 text-xs tracking-wide hover:border-lime hover:text-lime">
                {STORE_LABEL[k] ?? k}
              </a>
            ))}
          </div>
          {r.lyrics && (
            <div className="mt-12 border-t border-white/10 pt-8">
              <p className="mb-5 text-xs font-medium tracking-[0.25em] text-gray">LYRICS</p>
              <div className="space-y-6 text-[17px] leading-relaxed text-paper/90">
                {r.lyrics.split(/\n\s*\n/).map((block, i) => (
                  <p key={i} className="whitespace-pre-line">{block.replace(/^\[[^\]]+\]\n?/, "")}</p>
                ))}
              </div>
            </div>
          )}
          <p className="mt-10 text-xs text-gray">{r.ai_disclosure}</p>
        </div>
      </div>
      {film && <div className="mt-20"><FilmCard film={film} /></div>}
      {more.length > 0 && (
        <div className="mt-20">
          <p className="mb-6 font-display text-3xl">More from {r.artist}</p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {more.map((m) => (
              <Link key={m.id} href={`/music/${m.id}`} className="group">
                <div className="relative aspect-square overflow-hidden rounded-xl [container-type:inline-size]"><Cover release={m} className="absolute inset-0 size-full" /></div>
                <p className="mt-2 truncate text-sm font-semibold group-hover:text-lime">{m.title}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
