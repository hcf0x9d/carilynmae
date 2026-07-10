import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { PageShell } from "@/components/layout/PageShell";
import { DemoGroup } from "@/components/demos/DemoGroup";
import { FeaturedDemo } from "@/components/demos/FeaturedDemo";
import { CustomAuditionCta } from "@/components/sections/CustomAuditionCta";
import { SectionIntro } from "@/components/ui/SectionIntro";
import {
  customAuditionCta,
  demoPortfolioGroups,
  demosPage,
  footer,
  getPageDefinition,
  getPortfolioFeaturedSample,
  getSamplesByPortfolioGroup,
  navigation,
  siteMeta,
} from "@/content/site";

const page = getPageDefinition("demos");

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

export default function DemosPage() {
  const featuredSample = getPortfolioFeaturedSample();

  return (
    <PageShell
      brandName={siteMeta.name}
      navigation={navigation}
      footer={footer}
    >
      <section
        aria-labelledby="demos-page-heading"
        className="py-[var(--section-y)]"
      >
        <Container>
          <SectionIntro
            eyebrow={demosPage.eyebrow}
            heading={demosPage.heading}
            description={demosPage.description}
            id="demos-page-heading"
            align="center"
          />
          {demosPage.supportingNote ? (
            <p className="mx-auto mt-6 max-w-2xl text-center text-body text-foreground-muted">
              {demosPage.supportingNote}
            </p>
          ) : null}
        </Container>
      </section>

      <section aria-label="Featured narration sample" className="pb-4">
        <Container>
          <FeaturedDemo sample={featuredSample} />
        </Container>
      </section>

      <section
        aria-label="Additional narration samples"
        className="py-[var(--section-y)]"
      >
        <Container className="space-y-14">
          {demoPortfolioGroups.map((group) => {
            const items = getSamplesByPortfolioGroup(group.id);
            if (items.length === 0) return null;

            return (
              <DemoGroup
                key={group.id}
                heading={group.heading}
                headingId={`demo-group-${group.id}`}
                items={items}
              />
            );
          })}
        </Container>
      </section>

      <CustomAuditionCta content={customAuditionCta} />
    </PageShell>
  );
}
