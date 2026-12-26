import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const projectRoot = new URL("../", import.meta.url);

async function source(path) {
  return readFile(new URL(path, projectRoot), "utf8");
}

test("SCBKR public copy stays aligned with the 2.3.3 Store release", async () => {
  const [home, showcase, products, detail, localizedMetadata, discovery] = await Promise.all([
    source("app/site-data.ts"),
    source("app/showcase-data.ts"),
    source("app/product-audit-data.ts"),
    source("app/demo/[slug]/page.tsx"),
    source("app/[locale]/demo/[slug]/page.tsx"),
    source("app/llms.txt/route.ts"),
  ]);
  const publicCopy = home + showcase + products + detail + localizedMetadata + discovery;

  assert.doesNotMatch(publicCopy, /2\.3\.[012] FREE/);
  for (const content of [home, showcase, products, detail, localizedMetadata, discovery]) {
    assert.match(content, /2\.3\.3/);
  }
  assert.match(detail, /相似檢索只召回候選/);
  assert.match(detail, /未定義觸發條件的舊規則不會自動啟用/);
  assert.match(detail, /過期或不可追溯的草稿停止入庫/);
  assert.match(products, /legacy rules without applicability triggers remain candidates/i);
  assert.match(discovery, /similarity retrieval suggests candidates but does not activate a rule/i);
  assert.match(detail, /官網的 SCBKR 動畫仍依站主指示暫緩/);
});

test("SCBKR distinguishes reply checks from proposed workflow integrations in both languages", async () => {
  const [detail, catalog, products, discovery] = await Promise.all([
    source("app/demo/[slug]/page.tsx"),
    source("app/product-audit-data.ts"),
    source("app/products/page.tsx"),
    source("app/llms.txt/route.ts"),
  ]);
  for (const phrase of ["免費版", "Free edition", "商業合作", "Commercial projects", "偵測到違規就攔下", "returns uncertain cases", "不會代你簽核或執行外部操作", "cannot approve or execute external actions", "費用依服務商規定", "provider fees", "核准後改過稿", "edited draft", "mailto:wenyao@silentschool.studio?subject=SCBKR"]) {
    assert.ok(detail.includes(phrase), phrase);
  }
  assert.match(products, /比較免費版與商業合作/);
  assert.match(products, /COMPARE FREE AND CUSTOM OPTIONS/);
  assert.match(catalog, /雙方先選一項流程試做/);
  assert.match(discovery, /agreed per project/);
  for (const content of [detail, discovery, catalog]) {
    assert.doesNotMatch(content, /100%|zero errors|零誤判|guaranteed compliance|保證正確/i);
  }
});
