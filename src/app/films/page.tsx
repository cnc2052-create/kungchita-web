import type { Metadata } from "next";
import { getCatalog } from "@/lib/catalog";
import { FilmCard } from "@/components/FilmCard";
import { Empty } from "@/components/Section";

export const revalidate = 300;
export const metadata: Metadata = { title: "Films" };

export default async function FilmsPage() {
  const { films } = await getCatalog();
  return (
    <div className="mx-auto max-w-7xl px-4 pb-20 pt-28 sm:px-6">
      <h1 className="font-display text-[clamp(64px,14vw,200px)] leading-[0.85]">Films</h1>
      <p className="mb-14 mt-4 text-gray">노래가 된 장면들.</p>
      {films.length === 0 ? <Empty title="Now shooting." body="첫 뮤직비디오를 준비하고 있어요." /> : (
        <div className="grid gap-x-6 gap-y-12 md:grid-cols-2">{films.map((f) => <FilmCard key={f.id} film={f} />)}</div>
      )}
    </div>
  );
}
