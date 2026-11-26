import { BRAND } from "@/lib/brand";
import Link from "next/link";
import { getCatalog } from "@/lib/catalog";
import { Hero } from "@/components/Hero";
import { ReleaseCard } from "@/components/ReleaseCard";
import { Empty, SectionHead } from "@/components/Section";
import { FilmCard } from "@/components/FilmCard";

export const revalidate = 300;

export default async function Home() {
  const { releases, films, artists } = await getCatalog();
  const latest = releases.slice(0, 8);
  return (
    <>
      <Hero queue={releases} />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionHead title="Latest releases" href={releases.length > 8 ? "/music" : undefined} count={releases.length || undefined} />
        {latest.length ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
            {latest.map((r) => <ReleaseCard key={r.id} release={r} queue={releases} />)}
          </div>
        ) : (
          <Empty title="First drop soon." body="첫 번째 현실 공감 노래를 준비하고 있어요." />
        )}
      </section>

      <section className="border-y border-white/10 bg-lime text-ink">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
          <p className="text-xs font-bold tracking-[0.3em]">MANIFESTO</p>
          <p className="mt-6 max-w-4xl text-[clamp(26px,4.2vw,56px)] font-black leading-[1.15] tracking-tight" style={{ wordBreak: "keep-all" }}>
            {BRAND.manifesto}
          </p>
          <p className="mt-6 font-display text-2xl">{BRAND.manifestoEn}</p>
        </div>
      </section>

      {films.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <SectionHead title="Films" href="/films" count={films.length} />
          <div className="grid gap-6 md:grid-cols-2">{films.slice(0, 2).map((f) => <FilmCard key={f.id} film={f} />)}</div>
        </section>
      )}

      {artists.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <SectionHead title="Artists" href="/artists" />
          <div className="flex flex-wrap gap-x-8 gap-y-2">
            {artists.map((a) => (
              <Link key={a.slug} href={`/artists/${a.slug}`} className="font-display text-[clamp(40px,8vw,120px)] leading-[0.95] text-paper transition hover:text-lime">
                {a.name}
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
