import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { PageShell } from "@/components/layout/PageShell";
import { FeaturedAudiobook } from "@/components/audiobooks/FeaturedAudiobook";
import { AudiobookCard } from "@/components/cards/AudiobookCard";
import { AudiobookGrowthSection } from "@/components/sections/AudiobookGrowthSection";
import { CustomAuditionCta } from "@/components/sections/CustomAuditionCta";
import { SectionIntro } from "@/components/ui/SectionIntro";
import {
  audiobooksPage,
  audiobooksPortfolioGrowth,
  footer,
  getAdditionalPublishedAudiobooks,
  getPageDefinition,
  getPortfolioFeaturedAudiobook,
  navigation,
  siteMeta,
  workTogetherAudiobooksCta,
} from "@/content/site";

const page = getPageDefinition("audiobooks");

export const metadata: Metadata = {
  title: { absolute: page.title },
  description: page.description,
  alternates: {
    canonical: page.path,
  },
  openGraph: {
    title: page.title,
    description: page.description,
    url: page.path,
  },
};

export default function AudiobooksPage() {
  const featuredBook = getPortfolioFeaturedAudiobook();
  const additionalBooks = featuredBook
    ? getAdditionalPublishedAudiobooks(featuredBook.id)
    : [];

  return (
    <PageShell
      brandName={siteMeta.name}
      navigation={navigation}
      footer={footer}
    >
      <section
        aria-labelledby="audiobooks-page-heading"
        className="py-[var(--section-y)]"
      >
        <Container>
          <SectionIntro
            eyebrow={audiobooksPage.eyebrow}
            heading={audiobooksPage.heading}
            description={audiobooksPage.description}
            id="audiobooks-page-heading"
            align="center"
          />
        </Container>
      </section>

      {featuredBook ? (
        <section aria-label="Featured published audiobook" className="pb-4">
          <Container>
            <FeaturedAudiobook item={featuredBook} />
          </Container>
        </section>
      ) : (
        <section aria-label="Published audiobooks" className="pb-4">
          <Container>
            <p className="mx-auto max-w-prose text-center text-body text-foreground-muted">
              Published titles will appear here as narration projects reach
              listeners.
            </p>
          </Container>
        </section>
      )}

      {additionalBooks.length > 0 ? (
        <section aria-label="More published audiobooks" className="py-8">
          <Container>
            <div className="mx-auto flex max-w-4xl flex-col gap-10">
              {additionalBooks.map((item) => (
                <AudiobookCard key={item.id} item={item} variant="portfolio" />
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <AudiobookGrowthSection content={audiobooksPortfolioGrowth} />

      <CustomAuditionCta content={workTogetherAudiobooksCta} />
    </PageShell>
  );
}
