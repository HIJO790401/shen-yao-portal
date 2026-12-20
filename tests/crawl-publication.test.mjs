import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { stripTypeScriptTypes } from 'node:module';
import { publicRedirectTarget } from '../worker/public-redirects.ts';
import { functionContract } from '../app/function-contract-data.ts';
const source = path => readFile(new URL('../'+path,import.meta.url),'utf8');

test('verified legacy paths redirect exactly and preserve query and protocol',()=>{
 for(const [from,to] of [['/research','/zh/research'],['/research/hf2007-t0-path-legitimacy','/zh/research/hf2007-t0-path-legitimacy'],['/HOME','/zh']]) {
  assert.equal(publicRedirectTarget(new URL('https://silentschool.studio'+from+'?ref=archive&x=1')).href,'https://silentschool.studio'+to+'?ref=archive&x=1');
 }
 for(const path of ['/researchRESEARCH','/research/hf2007-t0-path-legitimacy/unknown','/zh/research/hf2007-t0-path-legitimacy','/en/research/hf2007-t0-path-legitimacy','/home','/HOME/child','/research/unknown','/zh/research','/en/research','/unknown','/api/auth','/studio']) {
  assert.equal(publicRedirectTarget(new URL('https://silentschool.studio'+path)),undefined,path);
 }
});

test('only exact www hostname canonicalizes; no loop or preview/auth host rewrite',()=>{
 assert.equal(publicRedirectTarget(new URL('http://www.silentschool.studio:8080/en/products?q=a%20b')).href,'https://silentschool.studio/en/products?q=a%20b');
 assert.equal(publicRedirectTarget(new URL('https://www.silentschool.studio/research?x=1')).href,'https://silentschool.studio/zh/research?x=1');
 for(const origin of ['https://silentschool.studio','https://www.silentschool.studio.example.com','https://preview.example.com','http://localhost:5173']) {
  assert.equal(publicRedirectTarget(new URL(origin+'/api/auth?x=1')),undefined);
 }
});

test('worker applies explicit permanent redirect while retaining security and default handler',async()=>{
 const worker=await source('worker/index.ts');
 assert.match(worker,/withSecurityHeaders\(Response\.redirect\(redirectTarget, 308\), url\)/);
 assert.match(worker,/withSecurityHeaders\(await handler\.fetch\(request, env, ctx\), url\)/);
});

test('sitemap dates track the function contract, GP3027 record and independent page revisions',async()=>{
 const ts=(await source('app/sitemap.ts')).replace(/^import .*;\r?\n/gm,'');
 const js=stripTypeScriptTypes(ts).replace('export const dynamic','const dynamic').replace('export default async function sitemap','async function sitemap');
 const evaluate=new Function('listPublishedMuseumEntries','listPublishedPosts','archiveMuseumItems','archiveReports','productFilms','siteOrigin','functionContract',js+'; return sitemap();');
 const entries=await evaluate(async()=>[{slug:'dated-exhibit',updated_at:'2026-10-20T04:05:06Z'}],async()=>[{slug:'dated-news',published_at:'2026-10-21T02:03:04Z'}],[],[],[],'https://silentschool.studio',functionContract);
 const revision=new Date(functionContract.lastModified).toISOString();
 assert.equal(revision,'2026-11-02T00:00:00.000Z');
 const updated=entries.filter(x=>x.lastModified===functionContract.lastModified).map(x=>new URL(x.url).pathname).sort();
 assert.deepEqual(updated,['/en/products','/en/products/deterministic-function-contract','/zh/products','/zh/products/deterministic-function-contract']);
 for(const locale of ['zh','en']) {
  assert.equal(entries.find(x=>new URL(x.url).pathname===`/${locale}`).lastModified,'2026-12-01');
  for(const path of ['research','resume','research/hf2007-t0-path-legitimacy']) {
   assert.equal(entries.find(x=>x.url.endsWith(`/${locale}/${path}`)).lastModified,'2026-12-01');
  }
  assert.equal(entries.find(x=>x.url.endsWith(`/${locale}/about`)).lastModified.toISOString(),'2026-10-28T17:13:16.000Z');
  assert.equal(entries.find(x=>x.url.endsWith(`/${locale}/news/dated-news`)).lastModified.toISOString(),'2026-10-21T02:03:04.000Z');
  assert.equal(entries.find(x=>x.url.endsWith(`/${locale}/news/museum/dated-exhibit`)).lastModified.toISOString(),'2026-10-20T04:05:06.000Z');
 }
 assert.doesNotMatch(ts,/new Date\(\)|Date\.now\(|process\.env/);
 assert.equal(entries.find(x=>x.url.endsWith('/zh/products/semantic-firewall-causal-system')).lastModified.toISOString(),'2026-12-15T08:35:00.000Z');
 assert.equal(entries.find(x=>x.url.endsWith('/zh/works')).lastModified.toISOString(),'2026-10-02T16:00:00.000Z');
});

test('llms guide includes bilingual public reference and preserves historical source identity',async()=>{
 const text=await source('app/llms.txt/route.ts');
 const section=text.split('## 沈耀語意防火牆｜確定性函式契約 DEMO')[1].split('## HF2007')[0];
 for(const token of ['v0.2.1','SERENE SCHOOL STUDIO','定義主體','Accountable definer','Permit','STOP','Recorded experimental replay','Non-commercial research','separate written authorization','/zh/products/deterministic-function-contract','/en/products/deterministic-function-contract','${history.release}','${fc.release}','${fc.demo}']) assert.ok(section.includes(token),token);
 assert.doesNotMatch(section,/STSC|Strategy Science|INFORMS/);
 assert.match(text,/historical English name "Silent School Studio"/);
});

test('launch film VideoObject uses verified YouTube upload timestamp and real creator page, not watch URL as content',async()=>{
 const text=await source('app/news/page.tsx');
 const block=text.split('const launchFilmSchema = {')[1].split('\n};')[0];
 const evidence=JSON.parse(await source('.pi1/tasks/20261026-crawl-metadata/evidence/youtube-uploadDate-evidence.json'));
 const date=evidence.metadata.find(x=>x.itemprop==='uploadDate').content;
 const duration=evidence.metadata.find(x=>x.itemprop==='duration').content;
 assert.equal(evidence.source,'https://www.youtube.com/watch?v=xROrsIHToIY');
 assert.ok(block.includes(`uploadDate: "${date}"`));
 assert.ok(block.includes(`duration: "${duration}"`));
 assert.match(block,/creator:.*"@type": "Person".*"@id": siteUrl\("\/#person"\).*name: "Wen-Yao Hsu".*url: siteUrl\("\/zh\/about"\)/);
 assert.doesNotMatch(block,/contentUrl:/);
 assert.match(block,/embedUrl: "https:\/\/www.youtube-nocookie.com\/embed\/xROrsIHToIY"/);
 assert.match(text,/url: siteUrl\(`\/\$\{locale\}\/about`\)/);
 assert.match(text,/JSON\.stringify\(localizedLaunchFilmSchema\)/);
});
