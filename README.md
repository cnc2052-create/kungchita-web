# KOONGCHITA official homepage (kungchita-web)

Public site for 쿵치타 (KOONGCHITA ENTERTAINMENT). Separate from AI MUSIC STUDIO (the internal tool): no shared DB, no keys.
Releases, artists and films come from the studio's read-only `GET {STUDIO_URL}/api/public/catalog`
(owner-approved + rights-approved + non-test songs; full audio only after an actual release).

- Persistent bottom player lives in the root layout, so music keeps playing across MUSIC / ARTISTS / FILMS.
- Brand words: `src/lib/brand.ts` or Netlify env `NEXT_PUBLIC_BRAND_*` (rename = env change + redeploy).
- Env: `STUDIO_URL` (default https://ai-music-studio-app.netlify.app), `SITE_URL`, `SITE_PUBLIC=true` to allow search indexing,
  `HERO_MEDIA_URL` (optional brand-owned hero image/video), `SOREAL_DEMO=1` for preview data only.
- Never use third-party photos or cover art. Covers without art get a generated typographic cover.

`npm test`, `npx tsc --noEmit`, `npm run lint`, `npm run build`.
