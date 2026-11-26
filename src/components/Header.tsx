"use client";

import { BRAND, LOGO } from "@/lib/brand";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const NAV = [{ href: "/music", label: "MUSIC" }, { href: "/artists", label: "ARTISTS" }, { href: "/films", label: "FILMS" }];

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="font-display text-2xl tracking-tight text-lime" onClick={() => setOpen(false)}>{LOGO}</Link>
        <nav className="flex items-center gap-5 sm:gap-7">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href}
              className={`hidden text-[13px] font-medium tracking-[0.14em] transition sm:block ${path.startsWith(n.href) ? "text-lime" : "text-paper hover:text-lime"}`}>
              {n.label}
            </Link>
          ))}
          <button onClick={() => setOpen((v) => !v)} aria-label="메뉴" aria-expanded={open} className="grid size-9 place-items-center text-paper hover:text-lime">
            <svg width="22" height="14" viewBox="0 0 22 14" aria-hidden><rect y="1" width="22" height="1.6" fill="currentColor" /><rect x="8" y="11" width="14" height="1.6" fill="currentColor" /></svg>
          </button>
        </nav>
      </div>
      {open && (
        <div className="fixed inset-0 top-16 z-30 bg-ink/95 backdrop-blur-xl">
          <nav className="mx-auto flex max-w-7xl flex-col gap-2 px-4 pt-10 sm:px-6">
            {[{ href: "/", label: "HOME" }, ...NAV].map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)}
                className={`font-display text-[clamp(48px,12vw,120px)] leading-[0.95] ${path === n.href ? "text-lime" : "text-paper hover:text-lime"}`}>
                {n.label}
              </Link>
            ))}
            <p className="mt-10 text-sm text-gray">{BRAND.slogan}</p>
          </nav>
        </div>
      )}
    </header>
  );
}
