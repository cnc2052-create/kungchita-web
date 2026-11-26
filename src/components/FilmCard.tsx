"use client";

import { useState } from "react";
import type { Film } from "@/lib/catalog";
import { PlayRing } from "./Icons";

/** Click-to-load YouTube (privacy-enhanced domain): no third-party requests until the visitor presses play. */
export function FilmCard({ film }: { film: Film }) {
  const [on, setOn] = useState(false);
  return (
    <figure>
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-black">
        {on ? (
          <iframe className="absolute inset-0 size-full" src={`https://www.youtube-nocookie.com/embed/${film.youtube_video_id}?autoplay=1&rel=0`}
            title={film.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
        ) : (
          <button onClick={() => setOn(true)} className="group absolute inset-0" aria-label={`${film.title} 뮤직비디오 재생`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`https://i.ytimg.com/vi/${film.youtube_video_id}/hqdefault.jpg`} alt="" className="size-full object-cover opacity-80 transition group-hover:opacity-100" loading="lazy" />
            <span className="absolute inset-0 grid place-items-center text-lime [&_svg]:size-16"><PlayRing /></span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 flex items-baseline justify-between gap-4">
        <span className="font-semibold">{film.title}</span>
        {film.artist && <span className="text-xs tracking-wide text-gray">{film.artist}</span>}
      </figcaption>
    </figure>
  );
}
