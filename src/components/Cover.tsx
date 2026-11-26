import { BRAND, LOGO } from "@/lib/brand";
import type { Release } from "@/lib/catalog";

const PALETTES = [
  ["#DCFF39", "#151515"], ["#F4F1E9", "#151515"], ["#2B2B2B", "#DCFF39"], ["#3A4BFF", "#F4F1E9"], ["#FF5A36", "#151515"], ["#9BB7A8", "#151515"],
];

function hash(s: string) { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h); }

/** Real cover from the studio when there is one; otherwise a typographic SO REAL cover (no stock or third-party images). */
export function Cover({ release, className = "", small = false }: { release: Pick<Release, "id" | "title" | "cover_url" | "artist">; className?: string; small?: boolean }) {
  if (release.cover_url) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={release.cover_url} alt={`${release.title} 커버`} className={`object-cover ${className}`} loading="lazy" />;
  }
  const h = hash(release.id);
  const [bg, fg] = PALETTES[h % PALETTES.length];
  const variant = h % 3;
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: bg, color: fg }} role="img" aria-label={`${release.title} 커버`}>
      {variant === 0 && <div className="absolute -right-1/4 -top-1/4 size-[90%] rounded-full opacity-90" style={{ background: fg === "#151515" ? "#151515" : "#DCFF39", mixBlendMode: "multiply" }} />}
      {variant === 1 && <div className="absolute inset-0" style={{ backgroundImage: `repeating-linear-gradient(0deg, ${fg}22 0 2px, transparent 2px 14px)` }} />}
      {variant === 2 && <div className="absolute inset-x-0 bottom-0 h-1/2" style={{ background: `linear-gradient(transparent, ${fg}33)` }} />}
      {!small && (
        <div className="absolute inset-0 flex flex-col justify-between p-[7%]">
          <span className="font-display text-[clamp(10px,2.6cqw,14px)] tracking-[0.2em]">{LOGO}</span>
          <span className="font-display text-[clamp(18px,11cqw,64px)] leading-[0.95] break-keep" style={{ wordBreak: "keep-all" }}>{release.title}</span>
        </div>
      )}
      {small && <span className="absolute inset-0 grid place-items-center font-display text-[10px]">{BRAND.short}</span>}
    </div>
  );
}
