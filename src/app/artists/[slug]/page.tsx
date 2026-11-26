import { BRAND } from "@/lib/brand";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCatalog } from "@/lib/catalog";
import { ReleaseCard } from "@/components/ReleaseCard";
import { SectionHead } from "@/components/Section";
import { PlayFirst } from "@/components/PlayButton";

export const revalidate = 300;
type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const a = (await getCatalog()).artists.find((x) => x.slug === decodeURIComponent(slug));
  return a ? { title: a.name } : {};
}

export default async function ArtistPage({ params }: P) {
  const { slug } = await params;
  const { artists, releases } = await getCatalog();
  const a = artists.find((x) => x.slug === decodeURIComponent(slug));
  if (!a) notFound();
  const songs = releases.filter((r) => a.release_ids.includes(r.id));
  const bg = a.color ?? "#DCFF39";
  return (
    <>
      <section className="relative flex min-h-[70svh] items-end overflow-hidden text-ink" style={{ background: bg }}>
        {a.image_url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={a.image_url} alt="" className="absolute inset-0 size-full object-cover mix-blend-multiply" />
        )}
        <div className="relative mx-auto w-full max-w-7xl px-4 pb-12 pt-28 sm:px-6">
          <p className="text-xs font-bold tracking-[0.3em]">{a.genre ?? `${BRAND.name} ARTIST`}</p>
          <h1 className="mt-2 font-display text-[clamp(72px,18vw,280px)] leading-[0.8]">{a.name}</h1>
          <div className="mt-8 rounded-full bg-ink px-5 py-3 inline-flex"><PlayFirst queue={songs} label={`PLAY ${a.name}`} /></div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionHead title="Songs" count={songs.length} />
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
          {songs.map((r) => <ReleaseCard key={r.id} release={r} queue={songs} />)}
        </div>
      </section>
    </>
  );
}
