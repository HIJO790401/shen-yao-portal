import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { functionContract as fc, historicalFunctionContract as history, baselineFunctionContract as baseline, case13 } from "../app/function-contract-data.ts";
import { homeManifesto } from "../app/home-manifesto-data.ts";
const source = path => readFile(new URL("../"+path,import.meta.url),"utf8");
test("function reference keeps bilingual owner definition, measured outcome distinctions and valuation",()=>{
 assert.equal(fc.version,"v0.4.0");
 assert.equal(baseline.version,"v0.3.0");
 assert.equal(fc.standard,"PIG v0.4");
 assert.equal(history.version,"v0.2.1");
 assert.equal(history.pricing.length,2);
 for(const item of [fc.title,fc.lead,fc.summary,fc.boundary,fc.definition,fc.evidence,fc.valuation,fc.challenge,fc.privateScope,fc.license,...fc.chain]){
  assert.ok(item.zh.length>4); assert.ok(item.en.length>4);
 }
 assert.match(fc.definition.zh,/提供主體/);
 assert.match(fc.summary.en,/including permits and refusals/);
 assert.match(fc.summary.en,/EXECUTION_UNKNOWN/);
 assert.equal(fc.modelRecords.reduce((n,r)=>n+r.complete,0),639);
 assert.equal(fc.modelRecords.reduce((n,r)=>n+r.unknown,0),1);
 assert.match(fc.valuation.en,/638 matched same-model/);
 assert.match(fc.valuation.en,/higher total usage and historical reference cost/);
 assert.match(fc.valuation.en,/not zero/);
 assert.match(history.valuation.en,/entire batch of 12/);
 assert.match(history.valuation.en,/not a paid API receipt/);
 assert.match(history.valuation.en,/Q4_K_M and remote bf16/);
 assert.match(fc.license.en,/separate written permission/);
 assert.equal(fc.release,case13.source);
 assert.match(baseline.release,/releases\/tag\/v0.3.0$/);
 assert.match(fc.demo,/\/demo\/case13\/$/);
 assert.match(baseline.demo,/\/demo\/v04\/\?v=0.3.0$/);
 assert.match(history.release,/releases\/tag\/v0.2.1$/);
 assert.match(history.archive,/23668108$/);
 assert.equal(fc.archive,"https://doi.org/10.5281/zenodo.23789030");
 assert.notEqual(fc.archive,history.archive);
 assert.doesNotMatch(JSON.stringify(fc),/STSC|Strategy Science|INFORMS|1GIRZHP/);
});
test("homepage uses the approved short statement while About retains its complete statement",async()=>{
 const home=await source("app/page.tsx");
 assert.match(home,/homeManifesto/);
 assert.equal(homeManifesto.lead.zh,"我不反對算力，我反對把算力當成確定性工具。");
 assert.equal(homeManifesto.paragraphs.length,5);
 assert.equal(homeManifesto.paragraphs[0].zh,"判決的有效性不依賴模型。模型可用於輸入轉換與表述，其輸出受契約約束，不得改變判詞，亦不得取得判決效力。");
 assert.match(homeManifesto.paragraphs[0].en,/neither alter the verdict nor acquire adjudicative authority/);
 assert.match(homeManifesto.paragraphs[3].zh,/音樂、動畫與書寫/);
 assert.match(await source("app/manifesto-data.ts"),/計算機可以做到一加一等於二/);
 assert.match(await source("app/about/page.tsx"),/homeManifesto\.paragraphs/);
 const component=await source("app/components/FunctionContractEvidence.tsx");
 assert.match(component,/history\.pricing/);
 assert.match(component,/href=\{history\.release\}/);
 assert.match(component,/href=\{fc\.archive\}/);
 assert.match(component,/href=\{history\.archive\}/);
 assert.match(component,/Zenodo 封存 · v0\.4\.0 \/ Case13/);
 assert.match(component,/Zenodo archive · v0\.4\.0 \/ Case13/);
 assert.match(component,/fc\.title/);
 assert.match(await source("app/llms.txt/route.ts"),/Current pinned source commit \(not a new release\/tag\): \$\{fc\.release\}/);
});
test("public evidence placement preserves previous product and research records",async()=>{
 const home=await source("app/page.tsx");
 assert.ok(home.indexOf('id="manifesto"')<home.indexOf("<FunctionContractEvidence"));
 assert.ok(home.indexOf("<FunctionContractEvidence")<home.indexOf('id="about"'));
 const products=await source("app/product-audit-data.ts");
 assert.ok(products.indexOf('code: "SF-08"')<products.indexOf('code: "SF-07"'));
 const research=await source("app/[locale]/research/page.tsx");
 assert.match(research,/<FunctionContractEvidence research/);
 assert.match(research,/hf2007ResearchRoute/);
 assert.match(research,/numberOfItems: 3/);
 assert.match(research,/gp3027Research/);
});
test("new detail routes and evidence do not introduce visitor inference or external embeds",async()=>{
 const component=await source("app/components/FunctionContractEvidence.tsx");
 assert.doesNotMatch(component,/<iframe|<input|<textarea|fetch\(/);
 assert.match(component,/href="\/#contact"/);
 const route=await source("app/[locale]/products/deterministic-function-contract/page.tsx");
 assert.match(route,/localizedAlternates\(locale,fc.path\)/);
 assert.match(await source("app/sitemap.ts"),/\/products\/deterministic-function-contract/);
});

test("Case13 preserves source, subject, real-model and public/private distinctions",()=>{
 assert.equal(case13.version,"v0.4.0");
 assert.match(case13.source,/e13d2359d3ba91098b2a38bb62a397ccf54de6b3$/);
 assert.match(case13.article,/anthropic.com\/research\/agents-judgment-calls$/);
 assert.equal(case13.outcomes.length,4);
 assert.equal(case13.outcomes[0].verdict,"VOID / CLOSURE_INCOMPLETE");
 assert.equal(case13.outcomes[2].verdict,"STOP_0 / TARGET_MISMATCH");
 assert.match(case13.evidence.en,/16 runs, 32 real model returns/);
 assert.match(case13.scope.en,/B uses synthetic acceptance data/);
 assert.match(case13.boundary.en,/whitelisted summaries, not full private Host receipts/);
 assert.match(case13.pairing.en,/whole receipts are not identical/);
 assert.match(fc.platformNote.en,/no new release\/tag is claimed/);
 for(const field of [case13.title,case13.lead,case13.evidence,case13.questions,case13.authority,case13.scope,case13.pairing,case13.boundary]){assert.ok(field.zh);assert.ok(field.en);}
});
