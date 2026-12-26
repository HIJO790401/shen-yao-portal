// Anonymous reads only. The maintenance runner does not install or fix packages.
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";

const live = "https://silentschool.studio";
const origin = process.argv.includes("--local") ? "http://127.0.0.1:4282" : live;
const failures = new Set();
const external = new Set();
const refs = new Map();
const anchors = new Map();
const fragments = [];
const demos = new Map();
const ready = [...readFileSync(new URL("../app/showcase-data.ts", import.meta.url), "utf8")
  .matchAll(/\bslug: "([\w-]+)"[^\n]*?status: "ready"/g)].map(m => m[1]);
const languages = ["zh", "en"];

export function internal(raw, base) {
  const url = new URL(raw.replaceAll("&amp;", "&"), origin + base);
  if (![origin, live].includes(url.origin) || url.username || url.password) return null;
  const path = url.pathname;
  // Do not follow sign-in, administrative or other API links.
  if (/^\/(?:api|studio|signin-with-chatgpt|signout|auth)(\/|$)/i.test(path)) return null;
  // PDF viewers interpret #view=FitH and #page=N locally as display instructions.
  const pdfView = /\.pdf$/i.test(path) && /^#(?:view|page|zoom|nameddest)=/i.test(url.hash);
  return { path: path + (/^\/_(next|vinext)\/image$/.test(path) ? url.search : ""),
    fragment: pdfView ? "" : decodeURIComponent(url.hash.slice(1)) };
}

export function markup(html) {
  // Match the site's quoted, server-rendered attributes. Never execute scripts or follow serialized data.
  const document = html.replace(/<!--[\s\S]*?-->|<(script|style|template)\b[^>]*>[\s\S]*?<\/\1>/gi, "");
  const ids = new Set(), links = new Set();
  for (const [, tag, attrs] of document.matchAll(/<([a-z][\w-]*)\b((?:"[^"]*"|'[^']*'|[^>"'])*)>/gi)) {
    const a = Object.fromEntries([...attrs.matchAll(/\s([\w-]+)=["']([^"']*)["']/g)].map(m => [m[1], m[2]]));
    if (a.id) ids.add(a.id);
    if (tag === "a" && a.href) links.add(a.href);
    if (["img", "video", "source", "audio", "iframe"].includes(tag)) {
      if (a.src) links.add(a.src);
      if (a.poster) links.add(a.poster);
      if (a.srcset && !a.srcset.startsWith("data:")) {
        for (const choice of a.srcset.split(",")) links.add(choice.trim().split(/\s/)[0]);
      }
    }
  }
  return { document, ids, links };
}

async function read(path, redirects = 0) {
  if (redirects > 4 || !path.startsWith("/") || new URL(origin + path).origin !== origin) throw Error("invalid redirect");
  const response = await fetch(origin + path, { redirect: "manual", credentials: "omit", signal: AbortSignal.timeout(20000) });
  if (response.status >= 300 && response.status < 400) {
    await response.body?.cancel();
    const next = response.headers.get("location");
    const target = next && internal(next, path);
    if (!target) throw Error("unexpected destination");
    return read(target.path, redirects + 1);
  }
  const mime = response.headers.get("content-type") || "";
  if (response.status !== 200 || (/^\/_(vinext|next)\/image\?/.test(path) && !mime.startsWith("image/"))) {
    await response.body?.cancel();
    throw Error("HTTP " + response.status + " or invalid media");
  }
  if (/html|xml/.test(mime)) return response.text();
  await response.body?.cancel();
  return null;
}

function enqueue(path, source) {
  if (refs.size > 650) throw Error("crawl limit exceeded");
  if (!refs.has(path)) refs.set(path, source);
}

async function check(path) {
  const html = await read(path);
  if (html === null) {
    if (/^\/(zh|en)(\/|$)|\.html$/.test(path)) throw Error("missing HTML");
    return;
  }
  const { document, ids, links } = markup(html);
  anchors.set(path, ids);
  for (const link of links) {
    if (!link || /^(mailto:|tel:|data:|blob:)/i.test(link)) continue;
    const target = internal(link, path);
    if (!target) {
      if (/^https?:\/\//i.test(link)) external.add(link);
      continue;
    }
    enqueue(target.path, path);
    if (target.fragment) fragments.push([path, target.path, target.fragment]);
  }
  for (const lang of languages) {
    const base = "/" + lang + "/demo/";
    if (path === "/" + lang + "/products") {
      for (const slug of [...ready, "scbkr", "authorization-replay"]) {
        if (!links.has(base + slug)) failures.add(path + " missing " + slug);
      }
    }
    if (path.startsWith(base)) {
      const slug = path.slice(base.length);
      if (ready.includes(slug)) demos.set(path, /AUTO\s*\/\s*NO INPUT/.test(document) && /<button\b/.test(document));
      if (slug === "mcp-operation-authorization") demos.set(path, ids.has("mcp-demo-token") && ids.has("mcp-demo-grant"));
      if (slug === "authorization-replay") demos.set(path, links.has("/demos/authorization-replay-" + lang + ".html"));
    }
  }
}

async function crawl() {
  const sitemap = await read("/sitemap.xml");
  const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)];
  if (!listed.length) throw Error("empty sitemap");
  for (const [, href] of listed) {
    const target = internal(href, "/");
    if (!target) throw Error("unexpected sitemap URL");
    enqueue(target.path, "sitemap");
  }
  for (const lang of languages) {
    enqueue("/" + lang + "/products", "catalog");
    for (const slug of [...ready, "mcp-operation-authorization", "authorization-replay"]) {
      enqueue("/" + lang + "/demo/" + slug, "demo");
    }
  }
  const pending = refs.keys();
  while (true) {
    const batch = Array.from({ length: 3 }, () => pending.next().value).filter(Boolean);
    if (!batch.length) break;
    await Promise.all(batch.map(async path => {
      try { await check(path); }
      catch (err) {
        failures.add(refs.get(path).split("?")[0] + " -> " + path.split("?")[0] + " " +
          (/^(HTTP |missing HTML|crawl limit)/.test(err.message) ? err.message : err.name));
      }
    }));
  }
  for (const [from, path, id] of fragments) {
    if (!anchors.get(path)?.has(id) && id !== "top") failures.add(from + " -> " + path + "#" + id);
  }
  for (const [path, ok] of demos) if (!ok) failures.add("Demo " + path);
  if (ready.length !== 15 || demos.size !== 34) failures.add("Unexpected demo inventory");
  console.log(JSON.stringify({ origin, sitemap: listed.length, targets: refs.size, html: anchors.size,
    fragments: fragments.length, demos: [...demos.values()].filter(Boolean).length, externalExcluded: external.size }));
}

function audit(mode) {
  const args = [process.env.npm_execpath, "audit", "--json", "--fetch-retries=1"];
  if (mode === "production") args.push("--omit=dev");
  const result = spawnSync(process.execPath, args, { encoding: "utf8", timeout: 90000, windowsHide: true });
  const data = JSON.parse(result.stdout);
  const counts = data.metadata?.vulnerabilities;
  if (result.status !== 0 || counts?.total !== 0) failures.add("npm audit " + mode);
  console.log(mode, counts, Object.keys(data.vulnerabilities ?? {}));
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  for (const mode of ["production", "all"]) {
    try { audit(mode); } catch { failures.add("audit unavailable " + mode); }
  }
  const result = spawnSync(process.execPath, ["--test", "--test-concurrency=1",
    "tests/mcp-authorization-demo.test.mjs", "tests/semantic-firewall-causal-system.test.mjs",
    "tests/sf07-upgrade.test.mjs", "tests/maintenance.test.mjs"], { stdio: "inherit", timeout: 60000, windowsHide: true });
  if (result.status !== 0) failures.add("local demo or checker tests");
  try { await crawl(); } catch (err) { failures.add("incomplete crawl " + err.name); }
  if (failures.size) {
    console.error("Failed checks", failures.size, [...failures].slice(0, 25));
    process.exitCode = 1;
  }
}
