import type { Catalog, Release } from "./catalog";

/**
 * PREVIEW ONLY (SOREAL_DEMO=1). Placeholder songs so the design and the player can be reviewed before
 * the first real release. Audio is a synthetic test tone generated for this repo, not music.
 */
const r = (id: string, title: string, artist: string, slug: string, style: string, day: string, released: boolean, lyrics: string): Release => ({
  id, title, artist, artist_slug: slug, style, language: "ko", released, released_at: released ? `2026-${day}T09:00:00Z` : null,
  approved_at: `2026-${day}T09:00:00Z`, duration_ms: 30000, lyrics,
  audio_url: released ? `/demo/${id}.mp3` : null, cover_url: null, store_links: {}, ai_disclosure: "작곡 AI 생성 (Suno).",
});

export const DEMO_CATALOG: Catalog = {
  source: "demo",
  releases: [
    r("demo-1", "40대도 불안하구나", "KOONGCHITA", "koongchita", "Lo-fi Ballad", "11-20", true, "[Verse]\n출근길 버스 창에 비친 얼굴\n괜찮은 척하는 게 제일 익숙해\n\n[Chorus]\n마흔이 돼도 불안하구나\n어른이 되면 다 알 줄 알았는데"),
    r("demo-2", "올라 올라 다 올라", "KOONGCHITA", "koongchita", "K-Hiphop", "11-12", true, "[Verse]\n월세도 올라 장바구니도 올라\n내 월급만 제자리 그대로\n\n[Chorus]\n올라 올라 다 올라\n나만 빼고 다 올라"),
    r("demo-3", "인스타 그 안의 스타", "KOONGCHITA", "koongchita", "City Pop", "11-03", true, "[Verse]\n필터 세 번 거친 오늘의 나\n좋아요 숫자로 버틴 하루\n\n[Chorus]\n인스타 그 안의 스타\n화면 밖의 나는 누구야"),
    r("demo-4", "퇴근은 내일의 출근", "KOONGCHITA", "koongchita", "Indie Rock", "11-28", false, "[Verse]\n불 꺼진 사무실 마지막 사람\n\n[Chorus]\n퇴근은 내일의 출근"),
  ],
  films: [],
  artists: [{ slug: "koongchita", name: "KOONGCHITA", color: "#DCFF39", genre: "Real-life Pop", image_url: null, release_ids: ["demo-1", "demo-2", "demo-3", "demo-4"] }],
};
