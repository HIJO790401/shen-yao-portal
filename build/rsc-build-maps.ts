import { createRequire } from "node:module";
import { posix } from "node:path";
import MagicString from "magic-string";
import type { Plugin } from "vite";

const manifest = "virtual:vite-rsc/assets-manifest";
const asyncPrefix =
  'import * as __viteRscAsyncHooks from "node:async_hooks";' +
  "globalThis.AsyncLocalStorage = __viteRscAsyncHooks.AsyncLocalStorage;";

function installedRscVersion(): string | undefined {
  try {
    const fromVinext = createRequire(import.meta.resolve("vinext"));
    return fromVinext("@vitejs/plugin-rsc/package.json").version;
  } catch {
    return undefined;
  }
}

// 0.5.41 omits maps for two edits. Keep its exact code and hook filters.
// Unrecognized edits and upgrades retain the original output and diagnostics.
export function rscBuildMaps(version = installedRscVersion()): Plugin {
  return {
    name: "sites:rsc-build-maps",
    apply: "build",
    enforce: "post",
    configResolved(config) {
      if (version !== "0.5.41") return;
      for (const plugin of config.plugins) {
        if (plugin.name === "rsc:" + manifest && typeof plugin.renderChunk === "function") {
          const render = plugin.renderChunk;
          plugin.renderChunk = async function (code, chunk, ...args) {
            const result = await render.call(this, code, chunk, ...args);
            if (!result || typeof result !== "object" || !("code" in result) ||
                result.map !== undefined || !code.includes(manifest)) return result;
            const path = posix.relative(posix.dirname(chunk.fileName), "__vite_rsc_assets_manifest.js");
            const edit = new MagicString(code).replaceAll(manifest, path.startsWith(".") ? path : "./" + path);
            if (result.code !== edit.toString()) return result;
            return { ...result, map: edit.generateMap({ hires: "boundary" }) };
          };
        }
        if (plugin.name === "rsc:inject-async-local-storage" &&
            typeof plugin.transform === "object" && typeof plugin.transform?.handler === "function") {
          const inject = plugin.transform.handler;
          plugin.transform.handler = async function (code, ...args) {
            const result = await inject.call(this, code, ...args);
            if (typeof result !== "string" || result !== asyncPrefix + code) return result;
            const edit = new MagicString(code).prepend(asyncPrefix);
            return { code: result, map: edit.generateMap({ hires: "boundary" }) };
          };
        }
      }
    },
    outputOptions(options) {
      const split = options.codeSplitting;
      if (version === "0.5.41" && this.environment.name === "client" && split && typeof split === "object") {
        split.groups?.forEach((group, i) => {
          if (typeof group.name === "function") group.debugName ??= "vinext-client-" + i;
        });
      }
      return options;
    },
  };
}
