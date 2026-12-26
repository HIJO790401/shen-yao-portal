/** Cloudflare Worker entry point for the vinext-starter template. */
import { isImageOptimizationPath } from "vinext/server/image-optimization";
import { serveThumbnail } from "./thumbnails";
import handler from "vinext/server/app-router-entry";
import { publicRedirectTarget } from "./public-redirects";

interface Env {
  ASSETS: Fetcher;
  DB: D1Database;
  MEDIA: R2Bucket;
  IMAGES?: {
    input(stream: ReadableStream): {
      transform(options: Record<string, unknown>): {
        output(options: { format: string; quality: number }): Promise<{ response(): Response }>;
      };
    };
  };
}

interface ExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
  passThroughOnException(): void;
}

function withSecurityHeaders(response: Response, url: URL) {
  const localeMatch = url.pathname.match(/^\/(en|zh)(?:\/|$)/);
  const htmlResponse =
    localeMatch && response.headers.get("Content-Type")?.includes("text/html")
      ? new HTMLRewriter()
          .on("html", {
            element(element) {
              element.setAttribute("lang", localeMatch[1] === "en" ? "en" : "zh-Hant");
            },
          })
          .transform(response)
      : response;
  const secured = new Response(htmlResponse.body, htmlResponse);
  secured.headers.set("Content-Security-Policy", "frame-ancestors 'none'; base-uri 'self'; object-src 'none'");
  secured.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  secured.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  secured.headers.set("X-Content-Type-Options", "nosniff");
  secured.headers.set("X-Frame-Options", "DENY");
  if (url.protocol === "https:") {
    secured.headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  }
  return secured;
}

const worker = {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    const redirectTarget = publicRedirectTarget(url);
    if (redirectTarget) {
      return withSecurityHeaders(Response.redirect(redirectTarget, 308), url);
    }

    // Serve both current Next.js image URLs and cached vinext URLs.
    if (isImageOptimizationPath(url.pathname)) {
      const images = env.IMAGES;
      const response = await serveThumbnail(
        request,
        (path) => env.ASSETS.fetch(new Request(new URL(path, request.url))),
        images ? async (body, { width, format, quality }) => {
          const result = await images.input(body).transform({ width }).output({ format, quality });
          return result.response();
        } : undefined,
      );
      return withSecurityHeaders(response, url);
    }

    return withSecurityHeaders(await handler.fetch(request, env, ctx), url);
  },
};

export default worker;
