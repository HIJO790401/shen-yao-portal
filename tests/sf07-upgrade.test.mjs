import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { getDemoFixture } from "../app/demo-fixtures.ts";
import { CONTACT_EMAIL, buildContactMailto } from "../app/contact-mailto.ts";
import { SF07_CASES, SF07_BOUNDARY_EN, SF07_BOUNDARY_ZH, SF07_POSITIONING_ZH, SF07_POSITIONING_EN } from "../app/sf07-upgrade.ts";
const read = p => readFile(new URL(`../${p}`, import.meta.url), "utf8");

test("exactly seven fixed, bilingual cases with unique stable identifiers", () => {
  assert.equal(SF07_CASES.length, 7);
  assert.equal(new Set(SF07_CASES.map(c => c.id)).size, 7);
  assert.ok(SF07_CASES.every(c => [c.rule,c.design,c.scene].every(t => t.length === 2 && t.every(Boolean))));
});
test("device eligibility is not an authorized or confirmed device effect", () => {
  const c = SF07_CASES.find(c => c.id === "causal-mismatch");
  assert.match(c.scene[0], /不送裝置指令/);
  assert.match(c.scene[1], /no device command and no confirmed isolation/);
  assert.match(c.design[1], /without receiver confirmation/i);
});
test("display is synthetic, requests no credentials or location, and preserves the existing player", async () => {
  assert.match(SF07_BOUNDARY_ZH,/不索取帳密或定位/);
  assert.match(SF07_BOUNDARY_EN,/not a deployed security product/);
  const demo = await read("app/demo/[slug]/page.tsx");
  assert.match(demo,/film\.slug === "semantic-firewall-causal-system" && <SF07Upgrade demo/);
  assert.match(demo,/<ProductFilmStage film=\{film\}/);
  assert.equal(getDemoFixture("semantic-firewall-causal-system").kind, "causal");
});
test("public contact uses the studio mailbox without changing owner sign-in", async () => {
  assert.equal(CONTACT_EMAIL,"wenyao@silentschool.studio");
  for (const locale of ["zh","en"]) {
    assert.match(buildContactMailto({ locale,name:"Sample",replyEmail:"sample@example.com",topicLabel:"Test",subject:"",message:"Test" }),/^mailto:wenyao@silentschool\.studio\?/);
  }
  assert.match(await read("app/studio-auth.ts"),/ken0963521@gmail\.com/);
});

test("puts the exact bilingual positioning between the SF-07 badge and existing hero copy", async () => {
  assert.equal(SF07_POSITIONING_ZH, "帳號不等於人。只認本地收據與本人在場，不認遠端憑證。");
  assert.equal(SF07_POSITIONING_EN, "An account is not a person. Only a local receipt and the person's presence count; remote credentials do not.");
  const product = await read("app/products/semantic-firewall-causal-system/page.tsx");
  const demo = await read("app/demo/[slug]/page.tsx");
  const badge = "zh={SF07_SUBTITLE_ZH} en={SF07_SUBTITLE_EN}";
  const positioning = "zh={SF07_POSITIONING_ZH} en={SF07_POSITIONING_EN}";
  for (const [page, historical] of [[product, "登入成功，只確認你是誰。匯出前，還要核對工單。"], [demo, "zh={film.introZh} en={film.introEn}"]]) {
    const title = page.indexOf("<h1>");
    const badgeAt = page.indexOf(badge);
    const positioningAt = page.indexOf(positioning);
    assert.ok(title >= 0 && title < badgeAt && badgeAt < positioningAt && positioningAt < page.indexOf(historical));
  }
  assert.match(demo, /\{controlledExport && <p><strong><Lang zh=\{SF07_POSITIONING_ZH\} en=\{SF07_POSITIONING_EN\}/);
  assert.match(product, /Successful sign-in verifies who you are\. Each export needs its own approval\./);
});
