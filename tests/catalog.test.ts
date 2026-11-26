import { test } from "node:test";
import assert from "node:assert/strict";
import { sanitizeCatalog, fmtTime } from "../src/lib/catalog";

test("drops malformed rows and non-https media", () => {
  const c = sanitizeCatalog({
    releases: [
      { id: "a", title: "곡", released: true, audio_url: "https://x/a", cover_url: "javascript:alert(1)", store_links: { spotify: "https://s", evil: "http://x" } },
      { id: "b" },
      { id: "c", title: "미발매", released: true, audio_url: null },
    ],
    films: [{ youtube_video_id: "dQw4w9WgXcQ" }, { youtube_video_id: "bad id\"><script>" }],
    artists: [{ slug: "so-real", name: "SO REAL", color: "red;background:url(x)" }],
  });
  assert.equal(c.releases.length, 2);
  assert.equal(c.releases[0].cover_url, null);
  assert.deepEqual(c.releases[0].store_links, { spotify: "https://s" });
  assert.equal(c.releases[1].released, false, "no audio means not playable");
  assert.equal(c.films.length, 1);
  assert.equal(c.artists[0].color, null);
});

test("handles garbage input", () => {
  assert.deepEqual(sanitizeCatalog(null), { releases: [], films: [], artists: [] });
});

test("time format", () => { assert.equal(fmtTime(65), "1:05"); assert.equal(fmtTime(NaN), "0:00"); });
