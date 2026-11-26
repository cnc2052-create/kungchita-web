import Link from "next/link";
import type { Release } from "@/lib/catalog";
import { Cover } from "./Cover";
import { PlayButton } from "./PlayButton";

export function ReleaseCard({ release, queue }: { release: Release; queue: Release[] }) {
  return (
    <Link href={`/music/${release.id}`} className="group block">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-white/5 [container-type:inline-size]">
        <Cover release={release} className="absolute inset-0 size-full transition duration-500 group-hover:scale-[1.03]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent opacity-0 transition group-hover:opacity-100" />
        {!release.released && (
          <span className="absolute right-3 top-3 rounded-full bg-ink/80 px-2.5 py-1 text-[10px] font-semibold tracking-[0.15em] text-lime">COMING SOON</span>
        )}
        <div className="absolute right-2 top-2 opacity-100 transition max-md:scale-75 md:bottom-3 md:right-3 md:top-auto md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
          <PlayButton track={release} queue={queue} />
        </div>
      </div>
      <p className="mt-3 truncate text-[15px] font-semibold text-paper">{release.title}</p>
      <p className="truncate text-xs tracking-wide text-gray">{release.artist}{release.style ? ` · ${release.style}` : ""}</p>
    </Link>
  );
}
