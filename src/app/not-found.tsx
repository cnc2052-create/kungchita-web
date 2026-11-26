import Link from "next/link";
export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70svh] max-w-7xl flex-col justify-center px-4 pt-28 sm:px-6">
      <p className="font-display text-[clamp(80px,18vw,240px)] leading-none text-lime">404</p>
      <p className="mt-4 text-lg">이 페이지는 너무 현실적이라 사라졌어요.</p>
      <Link href="/" className="mt-8 text-sm tracking-[0.18em] text-gray hover:text-lime">← HOME</Link>
    </div>
  );
}
