import Link from "next/link";

export function SectionHead({ title, href, count }: { title: string; href?: string; count?: number }) {
  return (
    <div className="mb-8 flex items-end justify-between border-b border-white/10 pb-4">
      <h2 className="font-display text-[clamp(32px,5vw,64px)] leading-none">
        {title}{typeof count === "number" && <sup className="ml-2 align-top font-sans text-sm font-medium text-lime">{count}</sup>}
      </h2>
      {href && <Link href={href} className="text-xs font-medium tracking-[0.18em] text-gray hover:text-lime">VIEW ALL →</Link>}
    </div>
  );
}

export function Empty({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-white/15 px-6 py-16 text-center">
      <p className="font-display text-3xl text-lime">{title}</p>
      <p className="mt-3 text-sm text-gray">{body}</p>
    </div>
  );
}
