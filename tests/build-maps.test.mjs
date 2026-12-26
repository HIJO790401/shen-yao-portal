import assert from "node:assert/strict";
import { SourceMap } from "node:module";
import { test } from "node:test";
import { rscBuildMaps } from "../build/rsc-build-maps.ts";

const token = "virtual:vite-rsc/assets-manifest";
const prefix =
  'import * as __viteRscAsyncHooks from "node:async_hooks";' +
  "globalThis.AsyncLocalStorage = __viteRscAsyncHooks.AsyncLocalStorage;";
const chunk = { fileName: "_next/static/app.js" };

test("manifest replacements preserve original columns after repeated edits", async () => {
  const plugin = {
    name: "rsc:" + token,
    renderChunk(code) {
      return { code: code.replaceAll(token, "../../__vite_rsc_assets_manifest.js") };
    },
  };
  rscBuildMaps("0.5.41").configResolved({ plugins: [plugin] });
  const code = `import "${token}";keep();import "${token}";last();`;
  const result = await plugin.renderChunk(code, chunk);
  const map = new SourceMap(result.map);
  for (const label of ["keep", "last"]) {
    const location = map.findEntry(0, result.code.indexOf(label));
    assert.equal(location.originalColumn, code.indexOf(label));
    assert.equal(location.originalLine, 0);
  }
});

test("inserted async hooks are unmapped and source lines stay traceable", async () => {
  const plugin = {
    name: "rsc:inject-async-local-storage",
    transform: { handler: code => prefix + code },
  };
  rscBuildMaps("0.5.41").configResolved({ plugins: [plugin] });
  const result = await plugin.transform.handler("keep();\nnext();");
  const map = new SourceMap(result.map);
  assert.equal(map.findEntry(0, 0).originalColumn, undefined);
  assert.equal(map.findEntry(0, result.code.indexOf("keep")).originalColumn, 0);
  assert.equal(map.findEntry(1, 0).originalLine, 1);
});

test("unknown versions, edits and upstream maps pass through unchanged", async () => {
  const expected = { code: "../../__vite_rsc_assets_manifest.js" };
  for (const [version, raw, injected] of [
    ["0.5.42", expected, prefix + token],
    ["0.5.41", { code: "other edit" }, "other prefix" + token],
    ["0.5.41", { ...expected, map: { version: 3 } }, { code: prefix + token, map: {} }],
  ]) {
    const render = { name: "rsc:" + token, renderChunk: () => raw };
    const inject = { name: "rsc:inject-async-local-storage", transform: { handler: () => injected } };
    rscBuildMaps(version).configResolved({ plugins: [render, inject] });
    assert.equal(await render.renderChunk(token, chunk), raw);
    assert.equal(await inject.transform.handler(token), injected);
  }
});

test("timing labels leave splitting callbacks and existing labels intact", () => {
  const name = () => "app";
  const groups = [{ name }, { name, debugName: "existing" }, { name: "static" }];
  const options = { codeSplitting: { groups } };
  const adapter = rscBuildMaps("0.5.41");
  adapter.outputOptions.call({ environment: { name: "ssr" } }, options);
  assert.equal(groups[0].debugName, undefined);
  adapter.outputOptions.call({ environment: { name: "client" } }, options);
  assert.equal(groups[0].name, name);
  assert.deepEqual(groups.map(g => g.debugName), ["vinext-client-0", "existing", undefined]);
});
