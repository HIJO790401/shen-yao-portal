import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import sharp from "sharp";
import { serveThumbnail } from "../worker/thumbnails.ts";
import {
  DEFAULT_DEVICE_SIZES,
  DEFAULT_IMAGE_SIZES,
  handleImageOptimization,
  isImageOptimizationPath,
} from "vinext/server/image-optimization";

test("the Worker routes both cached and current image URLs to the vinext optimizer", async () => {
  const worker = await readFile(new URL("../worker/index.ts", import.meta.url), "utf8");
  assert.match(worker, /if\s*\(isImageOptimizationPath\(url\.pathname\)\)/);
  const path = "/media/chenjingliupai-logo.jpg";
  const bytes = await readFile(new URL("../public" + path, import.meta.url));
  const widths = [...DEFAULT_DEVICE_SIZES, ...DEFAULT_IMAGE_SIZES];
  for (const route of ["/_vinext/image", "/_next/image"]) {
    assert.equal(isImageOptimizationPath(route), true);
    const url = new URL(route, "https://example.invalid");
    url.search = new URLSearchParams({ url: path, w: "128", q: "75" });
    const response = await handleImageOptimization(new Request(url), {
      fetchAsset: async (asset) => {
        assert.equal(asset, path);
        return new Response(bytes, { headers: { "Content-Type": "image/jpeg" } });
      },
    }, widths);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("content-type"), "image/jpeg");
    assert.deepEqual(Buffer.from(await response.arrayBuffer()), bytes);
  }
  assert.equal(isImageOptimizationPath(path), false);
});

const logo = "/media/chenjingliupai-logo.jpg";
function imageRequest(route, path = logo, width = 128, quality = 75) {
  const url = new URL(route, "https://example.invalid");
  url.search = new URLSearchParams({ url: path, w: String(width), q: String(quality) });
  return new Request(url);
}

test("without an Images binding both routes deliver the actual packaged thumbnail", async () => {
  const original = await readFile(new URL("../public" + logo, import.meta.url));
  const resized = await sharp(original).resize(128).jpeg().toBuffer();
  for (const route of ["/_next/image", "/_vinext/image"]) {
    const paths = [];
    const res = await serveThumbnail(imageRequest(route), async path => {
      paths.push(path);
      return new Response(resized, { headers: { "Content-Type": "image/jpeg" } });
    });
    assert.deepEqual(paths, ["/site-thumbnails/128" + logo]);
    assert.equal(res.status, 200);
    assert.equal(res.headers.get("x-content-type-options"), "nosniff");
    const info = await sharp(await res.arrayBuffer()).metadata();
    assert.deepEqual([info.width, info.height], [128, 128]);
  }
});

test("invalid image inputs are rejected before asset access", async () => {
  for (const params of [[logo, 127], [logo, 128, 101], ["https://example.invalid/x.jpg"],
                        ["/studio"], ["/api/media/cover.jpg"], ["/media/icon.svg"], ["/_next/image"]]) {
    const res = await serveThumbnail(imageRequest("/_next/image", ...params), async () => {
      assert.fail("unexpected asset lookup");
    });
    assert.ok(res.status >= 400 && res.status < 500);
  }
});

test("larger than source requests still return the original without enlargement", async () => {
  const bytes = await readFile(new URL("../public" + logo, import.meta.url));
  const res = await serveThumbnail(imageRequest("/_next/image", logo, 3840), async path =>
    path === logo ? new Response(bytes, { headers: { "Content-Type": "image/jpeg" } })
      : new Response(null, { status: 404 }));
  assert.deepEqual(Buffer.from(await res.arrayBuffer()), bytes);
});

test("transparent PNG sources use the matching WebP asset and preserve transparency", async () => {
  const path = "/media/example.png";
  const bytes = await sharp({
    create: { width: 128, height: 64, channels: 4, background: { r: 0, g: 0, b: 255, alpha: 0.5 } },
  }).webp().toBuffer();
  const paths = [];
  const res = await serveThumbnail(imageRequest("/_next/image", path), async target => {
    paths.push(target);
    return new Response(bytes, { headers: { "Content-Type": "image/webp" } });
  });
  assert.deepEqual(paths, ["/site-thumbnails/128/media/example.png.webp"]);
  assert.equal(res.headers.get("content-type"), "image/webp");
  assert.equal((await sharp(await res.arrayBuffer()).stats()).isOpaque, false);
});
