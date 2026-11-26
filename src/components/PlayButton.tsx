"use client";

import Link from "next/link";
import type { Release } from "@/lib/catalog";
import { usePlayer } from "./Player";
import { PauseIcon, PlayIcon, PlayRing } from "./Icons";

export function PlayButton({ track, queue, variant = "round", label }: { track: Release; queue?: Release[]; variant?: "round" | "text"; label?: string }) {
  const { current, playing, play } = usePlayer();
  const active = current?.id === track.id && playing;
  if (!track.audio_url) {
    return variant === "text"
      ? <span className="inline-flex items-center gap-2 text-sm tracking-wide text-gray">COMING SOON</span>
      : null;
  }
  if (variant === "text") {
    return (
      <button onClick={() => play(track, queue)} className="group inline-flex items-center gap-2.5 text-sm font-medium tracking-[0.08em] text-paper hover:text-lime">
        <span className="text-lime"><PlayRing /></span>{active ? "PAUSE" : label ?? "PLAY"}
      </button>
    );
  }
  return (
    <button onClick={(e) => { e.preventDefault(); play(track, queue); }} aria-label={active ? `${track.title} 일시정지` : `${track.title} 재생`}
      className="grid size-12 place-items-center rounded-full bg-lime text-ink shadow-lg shadow-black/40 transition hover:scale-105">
      {active ? <PauseIcon /> : <PlayIcon />}
    </button>
  );
}

/** Lets a server page start a queue (e.g. "DISCOVER OUR MUSIC" plays the newest release). */
export function PlayFirst({ queue, label }: { queue: Release[]; label: string }) {
  const first = queue.find((t) => t.audio_url);
  if (!first) return <Link href="/music" className="inline-flex items-center gap-2.5 text-sm font-medium tracking-[0.08em] text-paper hover:text-lime"><span className="text-lime"><PlayRing /></span>{label}</Link>;
  return <PlayButton track={first} queue={queue} variant="text" label={label} />;
}
