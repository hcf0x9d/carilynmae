import type { Metadata } from "next";
import { siteMeta, type PageDefinition } from "@/content/site";

export function pageMetadata({ title, description, path }: PageDefinition): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: siteMeta.siteName,
      locale: "en_US",
      type: "website",
      images: [{
        url: new URL(siteMeta.defaultSeo.ogImage, siteMeta.url).href,
        width: 1343,
        height: 712,
        alt: siteMeta.name,
      }],
    },
  };
}
