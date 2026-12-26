import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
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
