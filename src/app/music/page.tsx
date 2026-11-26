import type { Metadata } from "next";
import Link from "next/link";
import { getCatalog, fmtDate, fmtTime } from "@/lib/catalog";
import { ReleaseCard } from "@/components/ReleaseCard";
import { Empty, SectionHead } from "@/components/Section";
import { PlayButton } from "@/components/PlayButton";

export const revalidate = 300;
export const metadata: Metadata = { title: "Music" };

export default async function MusicPage() {
  const { releases } = await getCatalog();
  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-28 sm:px-6">
      <h1 className="font-display text-[clamp(64px,14vw,200px)] leading-[0.85]">Music</h1>
      <p className="mb-14 mt-4 text-gray">현실을 그대로 옮긴 노래들.</p>
      {releases.length === 0 ? <Empty title="First drop soon." body="첫 번째 노래를 준비하고 있어요." /> : (
        <>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
            {releases.map((r) => <ReleaseCard key={r.id} release={r} queue={releases} />)}
          </div>
          <div className="mt-24">
            <SectionHead title="Tracklist" count={releases.length} />
            <ol className="divide-y divide-white/10">
              {releases.map((r, i) => (
                <li key={r.id} className="flex items-center gap-4 py-4">
                  <span className="w-6 text-right text-sm tabular-nums text-gray">{String(i + 1).padStart(2, "0")}</span>
                  <Link href={`/music/${r.id}`} className="min-w-0 flex-1">
                    <span className="block truncate font-semibold hover:text-lime">{r.title}</span>
                    <span className="block truncate text-xs text-gray">{r.artist}{r.style ? ` · ${r.style}` : ""}</span>
                  </Link>
                  <span className="hidden text-xs tabular-nums text-gray sm:block">{r.released ? fmtDate(r.released_at) : "COMING SOON"}</span>
                  <span className="hidden w-12 text-right text-xs tabular-nums text-gray sm:block">{r.duration_ms ? fmtTime(r.duration_ms / 1000) : ""}</span>
                  <div className="w-12"><PlayButton track={r} queue={releases} /></div>
                </li>
              ))}
            </ol>
          </div>
        </>
      )}
    </div>
  );
}
