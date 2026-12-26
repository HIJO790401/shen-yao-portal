import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";
import { compileFunction } from "node:vm";
import * as jsx from "react/jsx-runtime";
import ts from "typescript";

// Run the real form callbacks, routes and SQL without logging in or contacting a Worker.
// Only the imports listed below can be resolved by the isolated TypeScript modules.
function load(file, imports, globals = {}) {
  const source = readFileSync(new URL("../" + file, import.meta.url), "utf8");
  const { outputText } = ts.transpileModule(source, {
    fileName: file,
    compilerOptions: {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.CommonJS,
      jsx: ts.JsxEmit.ReactJSX,
    },
  });
  const exports = {};
  const resolve = (name) => {
    assert.ok(Object.hasOwn(imports, name), "Unexpected import " + name);
    return imports[name];
  };
  const run = compileFunction(outputText, ["exports", "require", ...Object.keys(globals)], { filename: file });
  run(exports, resolve, ...Object.values(globals));
  return exports;
}

function memoryStorage(t) {
  const db = new DatabaseSync(":memory:");
  t.after(() => db.close());
  const files = new Map();
  const DB = {
    batch: (statements) => statements.map((s) => s.run()),
    prepare(sql) {
      let args = [];
      return {
        bind(...values) { args = values; return this; },
        all() { return { results: db.prepare(sql).all(...args) }; },
        first() { return db.prepare(sql).get(...args) ?? null; },
        run() {
          const { changes, lastInsertRowid } = db.prepare(sql).run(...args);
          return { meta: { changes, last_row_id: lastInsertRowid } };
        },
      };
    },
  };
  const MEDIA = {
    put(key, body, { httpMetadata }) {
      files.set(key, {
        body,
        httpEtag: "test",
        writeHttpMetadata(headers) { headers.set("content-type", httpMetadata.contentType); },
      });
    },
    get: (key) => files.get(key),
    delete: (key) => files.delete(key),
  };
  return { DB, MEDIA, files };
}

const origin = "https://studio.example";
const pixel = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=", "base64");

function studio(t) {
  const env = memoryStorage(t);
  const imports = {
    "cloudflare:workers": { env },
    "next/server": { NextResponse: Response },
    "@/app/studio-auth": { getStudioOwner: async () => ({ email: "editor@example.invalid" }) },
  };
  for (const name of ["app/studio-guard", "app/studio-image", "db/news", "db/museum", "db/media"]) {
    imports["@/" + name] = load(name + ".ts", imports);
  }
  const routes = new Map(["posts", "museum", "upload"].map((name) => [
    "/api/studio/" + name, load("app/api/studio/" + name + "/route.ts", imports),
  ]));
  const media = load("app/api/media/[...key]/route.ts", imports);
  const writes = [];
  async function request(path, init = {}) {
    const route = routes.get(path);
    const req = new Request(origin + path, init);
    req.headers.set("origin", origin);
    if (req.body) req.headers.set("content-length", (await req.clone().arrayBuffer()).byteLength);
    const response = await route[req.method](req);
    if (req.method !== "GET") {
      writes.push({ path, status: response.status, body: typeof init.body === "string" && JSON.parse(init.body) });
    }
    return response;
  }
  return {
    request, writes, files: env.files,
    news: imports["@/db/news"], museum: imports["@/db/museum"],
    readImage(url) {
      const key = url.slice("/api/media/".length).split("/");
      return media.GET(new Request(origin + url), { params: Promise.resolve({ key }) });
    },
  };
}

// Re-render the editor's JSX after each event. No browser or production session is used.
function editor(component, request) {
  const state = [];
  let cursor;
  const hooks = {
    useMemo: (read) => read(),
    useState(initial) {
      const index = cursor++;
      if (index === state.length) state.push(initial);
      return [state[index], (value) => {
        state[index] = typeof value === "function" ? value(state[index]) : value;
      }];
    },
  };
  const imports = { react: hooks, "react/jsx-runtime": jsx, "../components/VideoEmbed": {} };
  const Editor = load("app/studio/" + component + ".tsx", imports, { fetch: request, confirm: () => true })[component];
  function nodes(tag) {
    cursor = 0;
    const results = [];
    function visit(node) {
      if (Array.isArray(node)) return node.forEach(visit);
      if (!node?.props) return;
      if (node.type === tag) results.push(node.props);
      visit(node.props.children);
    }
    visit(Editor({ canSave: true, initialEntries: [], initialPosts: [] }));
    return results;
  }
  function field(label) {
    const match = nodes("label").find(({ children }) => String(children[0]).startsWith(label));
    return match.children[1].props;
  }
  return {
    change: (name, value) => field(name).onChange({ target: { value } }),
    upload: () => nodes("input").find((p) => p.type === "file").onChange({
      target: { files: [new File([pixel], "pixel.png", { type: "image/png" })] },
    }),
    publish: (yes) => nodes("input").filter((p) => p.type === "radio")[yes ? 1 : 0].onChange(),
    save: () => nodes("form")[0].onSubmit({ preventDefault() {} }),
    remove: () => nodes("button").find((p) => p.className === "delete-button").onClick(),
  };
}

for (const [component, route, listKey] of [
  ["StudioEditor", "posts", "posts"],
  ["MuseumEditor", "museum", "entries"],
]) {
  test(component + " creates, uploads, publishes, edits, unpublishes and deletes", async (t) => {
    const site = studio(t);
    const form = editor(component, site.request);
    const slug = "test-" + route;
    const path = "/api/studio/" + route;
    const list = async () => (await (await site.request(path)).json())[listKey];
    const find = route === "posts" ? site.news.findPublishedPost : site.museum.findPublishedMuseumEntry;
    // As in /studio, initialize both tables before cross-table cover cleanup.
    await site.news.listAllPosts();
    await site.museum.listAllMuseumEntries();
    const invalid = await site.request(path, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id: 0, title_zh: "Invalid ID", slug }),
    });
    assert.equal(invalid.status, 400);
    assert.deepEqual(await list(), []);

    form.change("中文標題", "Draft");
    form.change("網址代碼", slug);
    form.change("中文內文", "Synthetic body");
    await form.save();
    const create = site.writes.at(-1);
    assert.equal(Object.hasOwn(create.body, "id"), false);
    assert.equal(create.status, 200);
    const [draft] = await list();
    assert.ok(draft.id > 0);
    assert.equal(draft.status, "draft");
    assert.equal(await find(slug), null);

    await form.upload();
    assert.equal(site.writes.at(-1).path, "/api/studio/upload");
    assert.equal(site.writes.at(-1).status, 200);
    await form.save();
    assert.equal(site.writes.at(-1).body.id, draft.id);
    const [{ cover_url: url }] = await list();
    const image = await site.readImage(url);
    assert.equal(image.status, 200);
    assert.deepEqual(Buffer.from(await image.arrayBuffer()), pixel);
    assert.equal(await find(slug), null);

    form.publish(true);
    await form.save();
    assert.equal((await find(slug)).cover_url, url);
    form.change("中文標題", "Updated");
    await form.save();
    assert.equal((await find(slug)).title_zh, "Updated");
    assert.equal((await list()).length, 1);
    form.publish(false);
    await form.save();
    assert.equal(await find(slug), null);
    assert.equal((await list())[0].status, "draft");
    await form.remove();
    assert.deepEqual(site.writes.at(-1).body, { id: draft.id });
    assert.deepEqual(await list(), []);
    assert.equal((await site.readImage(url)).status, 404);
    assert.equal(site.files.size, 0);
  });
}
