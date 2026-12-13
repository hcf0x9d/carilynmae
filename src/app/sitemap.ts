import type { MetadataRoute } from "next";
import { pages, siteMeta } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(({ path }) => ({
    url: new URL(path.endsWith("/") ? path : `${path}/`, siteMeta.url).href,
  }));
}
