import { DEFAULT_DEVICE_SIZES, DEFAULT_IMAGE_SIZES, handleImageOptimization } from "vinext/server/image-optimization";

export const widths = [...DEFAULT_IMAGE_SIZES, ...DEFAULT_DEVICE_SIZES];

// Only packaged, public raster files have derivatives. Never query CMS or proxy URLs.
export function publicRaster(path: string) {
  return path === "/og.png" || /^\/media\/(?:[A-Za-z0-9_-]+\/)*[A-Za-z0-9_-][A-Za-z0-9._-]*\.(?:jpe?g|png|webp|avif)$/i.test(path);
}

export function thumbnailPath(path: string, width: number) {
  // WebP keeps transparency while avoiding full-size PNG payloads.
  const suffix = /\.png$/i.test(path) ? ".webp" : "";
  return "/site-thumbnails/" + width + path + suffix;
}

type FetchAsset = (path: string) => Promise<Response>;
type Transform = NonNullable<Parameters<typeof handleImageOptimization>[1]["transformImage"]>;

export function serveThumbnail(request: Request, fetchAsset: FetchAsset, transform?: Transform) {
  const query = new URL(request.url).searchParams;
  // vinext validates URL, width and quality before calling fetchAsset, and
  // checks response bytes and MIME before returning either variant.
  return handleImageOptimization(request, {
    async fetchAsset(localUrl) {
      const path = new URL(localUrl, request.url).pathname;
      if (!publicRaster(path)) return new Response(null, { status: 404 });
      const width = Number(query.get("w"));
      if (!transform || query.get("q") === "75") {
        const resized = await fetchAsset(thumbnailPath(path, width));
        if (resized.ok && resized.headers.get("Content-Type")?.startsWith("image/")) return resized;
        await resized.body?.cancel();
      }
      // No upscaling. Larger requested widths and animated images use the original.
      return fetchAsset(path);
    },
    transformImage: query.get("q") !== "75" ? transform : undefined,
  }, widths);
}
