import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
test("shared footer identifies both language audiences with the canonical studio and domain alias", () => {
  const footer = read("app/components/SiteFooter.tsx");
  assert.match(footer, /正式名稱：沉靜流派工作室（SERENE SCHOOL STUDIO）/);
  assert.match(footer, /Official name: SERENE SCHOOL STUDIO/);
  assert.match(footer, /silentschool\.studio 與既有 silentschool 網路識別均屬同一工作室/);
  assert.match(footer, /not a separate organization/);
  assert.match(footer, /許文耀／沈耀888π/);
  assert.match(footer, /Wen-Yao Hsu \/ Shen-Yao 888π/);
  assert.match(footer, /href="mailto:wenyao@silentschool\.studio">wenyao@silentschool\.studio/);
});
test("organization graph relates the canonical identity and web identifier aliases to the existing founder", () => {
  const layout = read("app/layout.tsx");
  assert.match(layout, /name: "SERENE SCHOOL STUDIO", alternateName: \["沉靜流派工作室", "silentschool"\]/);
  assert.match(layout, /existing silentschool web identifiers refer to this same studio/);
  assert.match(layout, /founder: \{ "@id": siteUrl\("\/#person"\) \}/);
});
test("historical reporting attribution remains preserved rather than rewritten", () => {
  assert.match(read("app/about/page.tsx"), /原文以 Silent School Studio/);
  assert.match(read("app/resume/page.tsx"), /報導使用歷史英文名稱 Silent School Studio/);
});

test("identity contact link remains readable and keyboard-visible on the live dark footer", () => {
  const css = read("app/components/site-chrome.module.css");
  assert.match(css, /\.footer \.footerIdentity a \{\s*color: #c5e8ff !important/);
  assert.match(css, /\.footer \.footerIdentity a:hover,[\s\S]*color: #fff !important/);
  assert.match(css, /\.footer \.footerIdentity a:focus-visible \{\s*outline: 2px solid #c5e8ff !important/);
});
