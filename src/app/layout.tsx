import { BRAND, LOGO } from "@/lib/brand";
import type { Metadata, Viewport } from "next";
import { Anton, Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { PlayerProvider } from "@/components/Player";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton", display: "swap" });
const kr = Noto_Sans_KR({ weight: ["400", "500", "700", "900"], subsets: ["latin"], variable: "--font-kr", display: "swap" });

const SITE = process.env.SITE_URL ?? "https://soreal-web.netlify.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: `${LOGO} ${BRAND.nameKo}`, template: `%s | ${LOGO}` },
  description: `${BRAND.heroLine1} ${BRAND.heroLine2} ${BRAND.slogan}`,
  openGraph: { title: `${LOGO} ${BRAND.nameKo}`, description: BRAND.slogan, siteName: LOGO, locale: "ko_KR", type: "website" },
  robots: process.env.SITE_PUBLIC === "true" ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#151515" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={`${anton.variable} ${kr.variable}`}>
      <body className="min-h-dvh font-sans">
        <PlayerProvider>
          <Header />
          <main className="pb-[76px]">{children}</main>
          <footer className="border-t border-white/10 pb-28 pt-12">
            <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:flex-row sm:items-end sm:justify-between sm:px-6">
              <div>
                <p className="font-display text-4xl text-lime">{LOGO}</p>
                <p className="mt-2 text-sm text-gray">{BRAND.slogan}</p>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-gray">
                {BRAND.nameKo}의 음악은 AI로 작곡하고, 사람이 듣고 골라 발표합니다. All songs are AI-composed and curated by {BRAND.label}.
                <br />© {new Date().getFullYear()} {BRAND.label}. All rights reserved.
              </p>
            </div>
          </footer>
        </PlayerProvider>
      </body>
    </html>
  );
}
