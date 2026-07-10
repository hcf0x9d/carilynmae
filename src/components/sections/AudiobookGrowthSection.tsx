import { Container } from "@/components/layout/Container";
import type { AudiobookPortfolioGrowthContent } from "@/content/site";

type AudiobookGrowthSectionProps = {
  content: AudiobookPortfolioGrowthContent;
};

export function AudiobookGrowthSection({ content }: AudiobookGrowthSectionProps) {
  return (
    <section
      aria-labelledby="audiobook-growth-heading"
      className="bg-background-section py-[var(--section-y)]"
    >
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="audiobook-growth-heading"
            className="font-display text-h2 text-foreground"
          >
            {content.heading}
          </h2>
          <p className="mt-5 text-body text-foreground-muted">
            {content.description}
          </p>
        </div>
      </Container>
    </section>
  );
}
