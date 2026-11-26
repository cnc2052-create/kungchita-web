/**
 * Every brand word on the site comes from here, so a rename (e.g. SO REAL → new name) is one env change
 * in Netlify (NEXT_PUBLIC_BRAND_*) or one edit in this file. No other file hard-codes the brand.
 */
const env = (v: string | undefined, d: string) => (v && v.trim() ? v : d);

export const BRAND = {
  name: env(process.env.NEXT_PUBLIC_BRAND_NAME, "SO REAL"),
  nameKo: env(process.env.NEXT_PUBLIC_BRAND_NAME_KO, "쏘리얼"),
  label: env(process.env.NEXT_PUBLIC_BRAND_LABEL, "SO REAL"),
  slogan: env(process.env.NEXT_PUBLIC_BRAND_SLOGAN, "너무 현실적이라 노래가 되었다."),
  heroLine1: env(process.env.NEXT_PUBLIC_BRAND_HERO_1, "Real life."),
  heroLine2: env(process.env.NEXT_PUBLIC_BRAND_HERO_2, "Real music."),
  short: env(process.env.NEXT_PUBLIC_BRAND_SHORT, "SR."),
  manifesto: env(process.env.NEXT_PUBLIC_BRAND_MANIFESTO, "월세, 야근, 불안, 그리고 작은 위로. 우리가 매일 겪는 장면이 그대로 노래가 됩니다."),
  manifestoEn: env(process.env.NEXT_PUBLIC_BRAND_MANIFESTO_EN, "Too real not to be a song."),
};

/** Logo text, e.g. "SO REAL." */
export const LOGO = `${BRAND.name}.`;
