import { BRAND } from "@/lib/brand";
import type { Metadata } from "next";
import Link from "next/link";
import { getCatalog } from "@/lib/catalog";
import { Empty } from "@/components/Section";

export const revalidate = 300;
export const metadata: Metadata = { title: "Artists" };

/** Each artist gets one solid color field and their name, big. */
export default async function ArtistsPage() {
  const { artists } = await getCatalog();
  return (
    <div className="pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h1 className="font-display text-[clamp(64px,14vw,200px)] leading-[0.85]">Artists</h1>
        <p className="mb-14 mt-4 text-gray">{BRAND.nameKo}의 목소리들.</p>
      </div>
      {artists.length === 0 ? <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6"><Empty title="Coming soon." body="첫 아티스트를 곧 소개할게요." /></div> : (
        <div className="grid sm:grid-cols-2">
          {artists.map((a, i) => {
            const bg = a.color ?? (i % 2 ? "#F4F1E9" : "#DCFF39");
            return (
              <Link key={a.slug} href={`/artists/${a.slug}`} className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden p-6 text-ink sm:p-10" style={{ background: bg }}>
                {a.image_url && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={a.image_url} alt="" className="absolute inset-0 size-full object-cover mix-blend-multiply transition duration-700 group-hover:scale-105" />
                )}
                <span className="relative text-xs font-bold tracking-[0.3em]">{a.genre ?? BRAND.name} · {a.release_ids.length} SONGS</span>
                <span className="relative mt-2 font-display text-[clamp(48px,9vw,140px)] leading-[0.85]">{a.name}</span>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
