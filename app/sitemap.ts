import type { MetadataRoute } from "next";
import { listPublishedMuseumEntries } from "@/db/museum";
import { listPublishedPosts } from "@/db/news";
import { archiveMuseumItems, archiveReports } from "./newsroom-data";
import { productFilms } from "./showcase-data";
import { siteOrigin } from "./site-config";
import { functionContract } from "./function-contract-data";

const updated = new Date("2026-09-28T00:00:00+08:00");
const bilingualSearchCopyUpdated = new Date("2026-10-03T00:00:00+08:00");
// Evidence pages share the content's explicit revision date. Never use build,
// deployment or request time as lastmod. About's separate statement is unchanged.
const functionContractUpdated = functionContract.lastModified;
const aboutStatementUpdated = new Date("2026-10-28T17:13:16Z");
const booksUpdated = new Date("2026-10-14T00:00:00+08:00");
const causalSecurityUpdated = new Date("2026-12-15T16:35:00+08:00");
const gp3027RecordUpdated = "2026-12-01";

type SitemapEntry = MetadataRoute.Sitemap[number];
type ChangeFrequency = NonNullable<SitemapEntry["changeFrequency"]>;
type RouteSpec = {
  path: string;
  lastModified: Date | string;
  changeFrequency: ChangeFrequency;
  priority: number;
};

export const dynamic = "force-dynamic";

function safeDate(value?: string) {
  if (!value) return updated;
  const parsed = new Date(value);
  return Number.isNaN(parsed.valueOf()) ? updated : parsed;
}

function isPublicSlug(value: string) {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
}

function routeSpec(
  path: string,
  lastModified: Date | string = updated,
  changeFrequency: ChangeFrequency = "monthly",
  priority = 0.82,
): RouteSpec {
  return { path, lastModified, changeFrequency, priority };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = new Map<string, RouteSpec>();
  const add = (entry: RouteSpec) => routes.set(entry.path, entry);

  add(routeSpec("", gp3027RecordUpdated, "monthly", 1));
  for (const path of ["/products", "/works", "/news", "/about", "/resume"]) {
    add(routeSpec(path, path === "/resume" ? gp3027RecordUpdated : path === "/products" ? functionContractUpdated : path === "/about" ? aboutStatementUpdated : bilingualSearchCopyUpdated));
  }
  add(routeSpec("/products/deterministic-function-contract", functionContractUpdated, "monthly", 0.92));
  add(routeSpec("/products/semantic-firewall-causal-system", causalSecurityUpdated, "weekly", 0.92));
  add(routeSpec("/demo/mcp-operation-authorization", "2026-12-26", "monthly", 0.84));
  add(routeSpec("/books", booksUpdated, "weekly", 0.9));
  add(routeSpec("/books/stillness-is-a-language", booksUpdated, "monthly", 0.88));
  add(routeSpec("/books/stillness-is-a-language/preview", booksUpdated, "monthly", 0.78));
  add(routeSpec("/books/judgment-of-civilization", booksUpdated, "weekly", 0.84));
  add(routeSpec("/books/judgment-of-civilization/cases", booksUpdated, "weekly", 0.8));
  add(routeSpec("/research", gp3027RecordUpdated, "weekly", 0.92));
  add(routeSpec("/research/hf2007-t0-path-legitimacy", gp3027RecordUpdated, "weekly", 0.94));
  add(routeSpec("/novel/interrogation-room", new Date("2026-10-05T00:00:00+08:00"), "monthly", 0.76));
  for (const { slug } of productFilms) {
    if (isPublicSlug(slug)) add(routeSpec(`/demo/${slug}`, slug === "semantic-firewall-causal-system" ? causalSecurityUpdated : slug === "scbkr" ? bilingualSearchCopyUpdated : updated, "monthly", slug === "semantic-firewall-causal-system" ? 0.84 : 0.72));
  }
  for (const report of archiveReports) {
    if (isPublicSlug(report.slug)) {
      add(routeSpec(`/news/${report.slug}`, safeDate(report.date), "weekly"));
    }
  }
  for (const item of archiveMuseumItems) {
    if (isPublicSlug(item.slug)) {
      add(routeSpec(`/news/museum/${item.slug}`, updated, "weekly"));
    }
  }

  try {
    for (const post of await listPublishedPosts()) {
      if (isPublicSlug(post.slug)) {
        add(routeSpec(
          `/news/${post.slug}`,
          safeDate(post.updated_at || post.published_at),
          "weekly",
        ));
      }
    }
  } catch {
    // Local builds and cold-start recovery retain the complete archive sitemap.
  }

  try {
    for (const item of await listPublishedMuseumEntries()) {
      if (isPublicSlug(item.slug)) {
        add(routeSpec(
          `/news/museum/${item.slug}`,
          safeDate(item.updated_at || item.occurred_at),
          "weekly",
        ));
      }
    }
  } catch {
    // Local builds and cold-start recovery retain the complete archive sitemap.
  }

  return (["zh", "en"] as const).flatMap((locale) =>
    [...routes.values()].map(({ path, ...entry }) => ({
      url: `${siteOrigin}/${locale}${path}`,
      ...entry,
      alternates: {
        languages: {
          "zh-Hant": `${siteOrigin}/zh${path}`,
          en: `${siteOrigin}/en${path}`,
          "x-default": `${siteOrigin}/zh${path}`,
        },
      },
    })),
  );
}
