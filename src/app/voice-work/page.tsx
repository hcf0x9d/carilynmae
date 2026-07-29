import type { Metadata } from "next";
import { FeaturedAudiobook } from "@/components/audiobooks/FeaturedAudiobook";
import { AudiobookCard } from "@/components/cards/AudiobookCard";
import { DemoPortfolioCard } from "@/components/demos/DemoPortfolioCard";
import { Container } from "@/components/layout/Container";
import { PageShell } from "@/components/layout/PageShell";
import { BehindTheMicSection } from "@/components/sections/BehindTheMicSection";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";
import { VoiceWorkHero } from "@/components/sections/VoiceWorkHero";
import { SectionIntro } from "@/components/ui/SectionIntro";
import {
  footer,
  getAdditionalPublishedAudiobooks,
  getPageDefinition,
  getPortfolioFeaturedAudiobook,
  getVoiceWorkDemos,
  navigation,
  siteMeta,
  voiceWorkPage,
} from "@/content/site";

const page = getPageDefinition("voice-work");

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

export default function VoiceWorkPage() {
  const featuredBook = getPortfolioFeaturedAudiobook();
  const additionalBooks = featuredBook
    ? getAdditionalPublishedAudiobooks(featuredBook.id)
    : [];
  const demos = getVoiceWorkDemos();

  return (
    <PageShell
      brandName={siteMeta.name}
      navigation={navigation}
      footer={footer}
    >
      <VoiceWorkHero content={voiceWorkPage.hero} />

      <section
        aria-label="Featured published audiobook"
        className="py-[var(--section-y)]"
      >
        <Container>
          {featuredBook ? (
            <FeaturedAudiobook
              item={featuredBook}
              sectionEyebrow={voiceWorkPage.publishedWork.eyebrow}
              sectionHeading={voiceWorkPage.publishedWork.heading}
            />
          ) : (
            <p className="mx-auto max-w-prose text-center text-body text-foreground-muted">
              Published titles will appear here as narration projects reach
              listeners.
            </p>
          )}
        </Container>
      </section>

      {additionalBooks.length > 0 ? (
        <section aria-label="More published audiobooks" className="pb-[var(--section-y)]">
          <Container>
            <div className="mx-auto flex max-w-4xl flex-col gap-10">
              {additionalBooks.map((item) => (
                <AudiobookCard key={item.id} item={item} variant="portfolio" />
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <section
        id="demos"
        aria-labelledby="voice-work-demos-heading"
        className="py-[var(--section-y)]"
      >
        <Container className="flex flex-col items-center gap-12">
          <SectionIntro
            heading={voiceWorkPage.demos.heading}
            description={voiceWorkPage.demos.description}
            id="voice-work-demos-heading"
            align="center"
          />
          <div className="grid w-full max-w-[62.5rem] gap-8 md:grid-cols-2">
            {demos.map((sample) => (
              <DemoPortfolioCard key={sample.id} sample={sample} />
            ))}
          </div>
        </Container>
      </section>

      <BehindTheMicSection content={voiceWorkPage.behindTheMic} />

      <ContactCtaSection content={voiceWorkPage.cta} />
    </PageShell>
  );
}
