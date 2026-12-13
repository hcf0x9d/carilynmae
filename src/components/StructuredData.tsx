import {
  contactPage, getAudiobookExternalHref, siteMeta, structuredData,
  type AudiobookItem, type PageDefinition,
} from "@/content/site";

const pageTypes = {
  home: "WebPage",
  "voice-work": "CollectionPage",
  about: "AboutPage",
  contact: "ContactPage",
} as const;

type Props = { page: PageDefinition; books?: AudiobookItem[] };

export function StructuredData({ page, books = [] }: Props) {
  const root = new URL("/", siteMeta.url).href;
  const url = new URL(page.path, root).href;
  const person = { "@id": root + "#person" };
  const website = { "@id": root + "#website" };

  // Use the same ordered, visible books as the cards, including preorders.
  const entries = books.filter(book => !book.isPlaceholder).map(book => ({
    "@type": "Audiobook",
    "@id": root + "#audiobook-" + book.id,
    name: book.title,
    alternativeHeadline: book.subtitle,
    author: { "@type": "Person", name: book.author },
    readBy: book.narrators.map(name =>
      name === siteMeta.name ? person : { "@type": "Person", name }
    ),
    image: book.coverImage.src ? new URL(book.coverImage.src, root).href : undefined,
    url: getAudiobookExternalHref(book),
  }));

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        ...person,
        ...structuredData.person,
        email: page.id === "contact" ? contactPage.email : undefined,
      },
      { "@type": "WebSite", ...website, name: siteMeta.siteName, url: root, publisher: person },
      {
        "@type": pageTypes[page.id],
        "@id": url + "#webpage",
        url,
        name: page.title,
        description: page.description,
        isPartOf: website,
        about: person,
        mainEntity: page.id === "voice-work" && entries.length ? {
          "@type": "ItemList",
          itemListElement: entries.map((item, index) => ({
            "@type": "ListItem", position: index + 1, item,
          })),
        } : person,
        mentions: page.id === "home" && entries.length ? entries : undefined,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
