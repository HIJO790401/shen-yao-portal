import assert from "node:assert/strict";
import test from "node:test";
import { internal, markup } from "../scripts/maintenance.mjs";

test("maintenance recognizes links, page fragments, frames and responsive assets", () => {
  const { links, ids } = markup(`<main id="demo"><a href="#demo">Demo</a>
    <script>const data='<a href="/ghost">'</script><!-- <img src="/fake"> -->
    <iframe src="/demos/film.html"></iframe>
    <source srcset="/a.jpg 128w, /b.jpg 384w"><img src="/c.jpg"></main>`);
  assert.deepEqual([...links], ["#demo", "/demos/film.html", "/a.jpg", "/b.jpg", "/c.jpg"]);
  assert.ok(ids.has("demo"));
  assert.deepEqual(internal("/media/sample.pdf#view=FitH", "/"), { path: "/media/sample.pdf", fragment: "" });
  assert.deepEqual(internal("#demo", "/zh/products"), { path: "/zh/products", fragment: "demo" });
  assert.equal(internal("/_vinext/image?url=%2Fa.jpg&amp;w=128", "/").path, "/_vinext/image?url=%2Fa.jpg&w=128");
});

test("maintenance skips private routes, credentials and off-site destinations", () => {
  for (const ref of ["//example.com/asset", "https://name@silentschool.studio/", "/studio", "/api/studio/posts", "/signin-with-chatgpt?returnTo=foo", "javascript:void(0)"]) {
    assert.equal(internal(ref, "/"), null);
  }
});
