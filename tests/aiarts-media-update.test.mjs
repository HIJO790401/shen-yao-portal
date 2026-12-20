import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync, existsSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("all six public author references use the current AI-ARTS artist route", () => {
  for (const file of ["app/page.tsx", "app/works/page.tsx", "app/components/SiteFooter.tsx", "app/layout.tsx", "app/resume/page.tsx", "app/llms.txt/route.ts"]) {
    assert.match(read(file), /https:\/\/ai-arts\.org\/artists\/shen-yao-888/);
    assert.doesNotMatch(read(file), /https:\/\/ai-arts\.org\/author\/shen-yao\//);
  }
});

test("the three original works remain distinct and live only in the works-page music section", () => {
  const works = read("app/works/page.tsx");
  for (const id of ["snvm6uBDuCQ", "ZHxYLB6CIO0", "Fsjl3BAvCsg"]) {
    assert.ok(works.includes(id));
    assert.ok(!read("app/page.tsx").includes(id));
  }
  assert.match(works, /id="music-animation"[\s\S]*newMusicWorks\.map[\s\S]*id="literature"/);
  assert.match(works, /https:\/\/www\.youtube\.com\/watch\?v=\$\{work.id\}/);
  for (const title of ["五軸歸源", "FIVE AXES RETURN", "交出結構", "Show Me the Structure", "model Bubble 人類幻覺進行曲", "Model Bubble: Human Hallucination March"]) assert.ok(works.includes(title));
  for (const asset of ["five-axes-return", "show-me-the-structure", "model-bubble"]) assert.ok(existsSync(new URL(`../public/media/works/${asset}.webp`, import.meta.url)));
});

test("locale metadata explicitly retains the root social image for both homepages", () => {
  const locale = read("app/[locale]/layout.tsx");
  assert.match(locale, /openGraph:.*images: \[\{ url: "\/og.png", width: 1200, height: 630/);
  assert.ok(existsSync(new URL("../public/og.png", import.meta.url)));
});
