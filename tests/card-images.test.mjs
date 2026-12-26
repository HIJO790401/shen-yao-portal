import assert from "node:assert/strict";
import test from "node:test";
import { readdir } from "node:fs/promises";
import sharp from "sharp";
import { cardSrcSet } from "../app/components/card-images.ts";
import { widths } from "../worker/thumbnails.ts";

test("responsive cards use supported widths, without upscaling, and finish with the original", async () => {
  let cards = 0;
  for (const filename of await readdir("public/media", { recursive: true })) {
    const src = "/media/" + filename.replaceAll("\\", "/");
    const set = cardSrcSet(src);
    if (!set) continue;
    const { width } = await sharp("public" + src).metadata();
    const entries = set.split(", ");
    assert.equal(entries.pop(), src + " " + width + "w");
    let last = 0;
    for (const entry of entries) {
      const [href, descriptor] = entry.split(" ");
      const { pathname, searchParams } = new URL(href, "https://example.org/");
      const w = Number(searchParams.get("w"));
      assert.equal(pathname, "/_vinext/image");
      assert.equal(searchParams.get("url"), src);
      assert.equal(searchParams.get("q"), "75");
      assert.equal(descriptor, w + "w");
      assert.ok(widths.includes(w) && w > last && w < width);
      last = w;
    }
    assert.ok(last > 0);
    cards++;
  }
  assert.equal(cards, 24);
});

test("unlisted, external and CMS images retain the original", () => {
  for (const src of ["/api/studio/media/cover.jpg", "https://example.org/image.png", "/media/other.svg", "/media/anchors-v3/../other.webp"]) {
    assert.equal(cardSrcSet(src), undefined);
  }
});
