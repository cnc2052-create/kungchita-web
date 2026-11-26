"use client";

import { BRAND, LOGO } from "@/lib/brand";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import type { Release } from "@/lib/catalog";
import { fmtTime } from "@/lib/catalog";
import { Cover } from "./Cover";
import { PauseIcon, PlayIcon, NextIcon, PrevIcon } from "./Icons";

type Ctx = {
  current: Release | null;
  playing: boolean;
  play: (track: Release, queue?: Release[]) => void;
  toggle: () => void;
};

const PlayerCtx = createContext<Ctx | null>(null);
export const usePlayer = () => {
  const c = useContext(PlayerCtx);
  if (!c) throw new Error("usePlayer outside PlayerProvider");
  return c;
};

/** Deterministic pseudo-waveform for a track (decorative; real audio analysis would need CORS on storage). */
export function bars(seed: string, n: number) {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return Array.from({ length: n }, (_, i) => {
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    const env = 0.55 + 0.45 * Math.sin((i / n) * Math.PI);
    return Math.max(0.12, ((h >>> 0) % 1000) / 1000 * env);
  });
}

/**
 * Lives in the root layout, so the <audio> element survives client-side navigation
 * and music keeps playing while visitors move between MUSIC / ARTISTS / FILMS.
 */
export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const audio = useRef<HTMLAudioElement | null>(null);
  const [queue, setQueue] = useState<Release[]>([]);
  const [current, setCurrent] = useState<Release | null>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const load = useCallback((t: Release) => {
    const a = audio.current;
    if (!a || !t.audio_url) return;
    setCurrent(t);
    setTime(0);
    a.src = t.audio_url;
    a.play().catch(() => setPlaying(false));
  }, []);

  const play = useCallback((t: Release, q?: Release[]) => {
    if (!t.audio_url) return;
    if (q) setQueue(q.filter((x) => x.audio_url));
    if (current?.id === t.id && audio.current) {
      if (audio.current.paused) audio.current.play().catch(() => {});
      else audio.current.pause();
      return;
    }
    load(t);
  }, [current, load]);

  const toggle = useCallback(() => {
    const a = audio.current;
    if (!a || !current) return;
    if (a.paused) a.play().catch(() => {}); else a.pause();
  }, [current]);

  const step = useCallback((dir: 1 | -1) => {
    if (!current || !queue.length) return;
    if (dir === -1 && audio.current && audio.current.currentTime > 3) { audio.current.currentTime = 0; return; }
    const i = queue.findIndex((x) => x.id === current.id);
    const next = queue[(i + dir + queue.length) % queue.length];
    if (next) load(next);
  }, [current, queue, load]);

  useEffect(() => {
    if (!current || typeof navigator === "undefined" || !("mediaSession" in navigator)) return;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: current.title, artist: current.artist, album: BRAND.name,
      artwork: current.cover_url ? [{ src: current.cover_url, sizes: "512x512" }] : [],
    });
    navigator.mediaSession.setActionHandler("previoustrack", () => step(-1));
    navigator.mediaSession.setActionHandler("nexttrack", () => step(1));
  }, [current, step]);

  const value = useMemo(() => ({ current, playing, play, toggle }), [current, playing, play, toggle]);

  return (
    <PlayerCtx.Provider value={value}>
      {children}
      <audio
        ref={audio}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={() => (queue.length > 1 ? step(1) : setPlaying(false))}
      />
      <PlayerBar current={current} playing={playing} time={time} duration={duration}
        onToggle={toggle} onPrev={() => step(-1)} onNext={() => step(1)}
        onSeek={(f) => { if (audio.current && duration) audio.current.currentTime = f * duration; }} />
    </PlayerCtx.Provider>
  );
}

function PlayerBar(p: { current: Release | null; playing: boolean; time: number; duration: number; onToggle: () => void; onPrev: () => void; onNext: () => void; onSeek: (f: number) => void }) {
  const { current } = p;
  const progress = p.duration ? p.time / p.duration : 0;
  const wave = useMemo(() => bars(current?.id ?? "brand", 72), [current?.id]);
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-ink/90 backdrop-blur-xl" role="region" aria-label="음악 플레이어">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center gap-3 px-4 sm:gap-5 sm:px-6">
        <button onClick={p.onToggle} disabled={!current} aria-label={p.playing ? "일시정지" : "재생"}
          className="grid size-11 shrink-0 place-items-center rounded-full bg-lime text-ink transition hover:scale-105 disabled:opacity-40">
          {p.playing ? <PauseIcon /> : <PlayIcon />}
        </button>
        {current ? (
          <Link href={`/music/${current.id}`} className="flex min-w-0 items-center gap-3">
            <Cover release={current} className="size-11 shrink-0 rounded-md" small />
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold text-paper">{current.title}</span>
              <span className="block truncate text-xs tracking-wide text-gray">{current.artist}</span>
            </span>
          </Link>
        ) : (
          <span className="min-w-0 truncate text-sm text-gray">
            <span className="font-display text-paper">{LOGO}</span> 곡을 골라 재생해 보세요
          </span>
        )}
        <div className="hidden flex-1 items-center gap-3 md:flex">
          <span className="w-10 text-right text-xs tabular-nums text-gray">{fmtTime(p.time)}</span>
          <div
            className="flex h-9 flex-1 cursor-pointer items-center gap-[3px]"
            role="slider" aria-label="재생 위치" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)} tabIndex={0}
            onClick={(e) => { const r = e.currentTarget.getBoundingClientRect(); p.onSeek((e.clientX - r.left) / r.width); }}
            onKeyDown={(e) => { if (e.key === "ArrowRight") p.onSeek(Math.min(1, progress + 0.05)); if (e.key === "ArrowLeft") p.onSeek(Math.max(0, progress - 0.05)); }}
          >
            {wave.map((h, i) => (
              <span key={i} className={`flex-1 rounded-full transition-colors ${i / wave.length < progress ? "bg-lime" : "bg-white/25"} ${p.playing && current ? "wave-live" : ""}`}
                style={{ height: `${Math.round(h * 100)}%`, animationDelay: `${(i % 9) * 90}ms` }} />
            ))}
          </div>
          <span className="w-10 text-xs tabular-nums text-gray">{fmtTime(p.duration)}</span>
        </div>
        <div className="ml-auto flex items-center gap-1 md:ml-0">
          <button onClick={p.onPrev} disabled={!current} aria-label="이전 곡" className="grid size-9 place-items-center rounded-full text-paper hover:text-lime disabled:opacity-30"><PrevIcon /></button>
          <button onClick={p.onNext} disabled={!current} aria-label="다음 곡" className="grid size-9 place-items-center rounded-full text-paper hover:text-lime disabled:opacity-30"><NextIcon /></button>
        </div>
      </div>
      <div className="h-[2px] bg-white/5 md:hidden"><div className="h-full bg-lime" style={{ width: `${progress * 100}%` }} /></div>
    </div>
  );
}
