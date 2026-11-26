import { BRAND } from "@/lib/brand";
import { PlayFirst } from "./PlayButton";
import type { Release } from "@/lib/catalog";

const HERO_MEDIA = process.env.HERO_MEDIA_URL; // optional brand-owned still or loop (.mp4/.webm/.jpg)

export function Hero({ queue }: { queue: Release[] }) {
  const isVideo = HERO_MEDIA && /\.(mp4|webm)(\?|$)/i.test(HERO_MEDIA);
  return (
    <section className="relative isolate flex min-h-[92svh] items-end overflow-hidden">
      <div className="grain absolute inset-0 -z-10 overflow-hidden bg-[#0d0f12]">
        {HERO_MEDIA ? (
          isVideo
            ? <video src={HERO_MEDIA} autoPlay muted loop playsInline className="absolute inset-0 size-full object-cover opacity-70" />
            // eslint-disable-next-line @next/next/no-img-element
            : <img src={HERO_MEDIA} alt="" className="absolute inset-0 size-full object-cover opacity-70" />
        ) : (
          <>
            <span className="bokeh left-[8%] top-[18%] size-[28vmax] bg-[#2b3cff]" />
            <span className="bokeh right-[6%] top-[8%] size-[22vmax] bg-[#DCFF39] [animation-delay:-6s] opacity-30" />
            <span className="bokeh bottom-[10%] left-[40%] size-[26vmax] bg-[#ff4d2e] [animation-delay:-11s] opacity-35" />
            <span className="bokeh bottom-[30%] right-[25%] size-[14vmax] bg-[#7fd1c7] [animation-delay:-3s] opacity-40" />
            {/* streetlight streaks */}
            <div className="absolute inset-0 opacity-25" style={{ backgroundImage: "repeating-linear-gradient(90deg, transparent 0 9vw, rgba(244,241,233,.06) 9vw calc(9vw + 2px))" }} />
          </>
        )}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,.75))]" />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-4 pb-16 pt-32 sm:px-6 sm:pb-24">
        <p className="mb-6 text-xs font-medium tracking-[0.35em] text-gray">{BRAND.nameKo} · {BRAND.tagline}</p>
        <h1 className="font-display text-[clamp(56px,13vw,200px)] leading-[0.95] tracking-[0.005em]">
          <span className="block text-lime">{BRAND.heroLine1}</span>
          <span className="block text-paper">{BRAND.heroLine2}</span>
        </h1>
        <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-lg font-medium text-paper sm:text-2xl">{BRAND.slogan}</p>
          <PlayFirst queue={queue} label="DISCOVER OUR MUSIC" />
        </div>
      </div>
    </section>
  );
}
