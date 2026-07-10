import { Container } from "@/components/layout/Container";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { Button } from "@/components/ui/Button";
import { AudioPlayer } from "@/components/ui/AudioPlayer";
import type { Cta, SampleItem } from "@/content/site";

type FeaturedDemoTeaserProps = {
  id?: string;
  heading: string;
  description?: string;
  sample: SampleItem;
  cta: Cta;
  headingId?: string;
};

export function FeaturedDemoTeaser({
  id,
  heading,
  description,
  sample,
  cta,
  headingId = "featured-demo-heading",
}: FeaturedDemoTeaserProps) {
  if (!sample.audioSrc) return null;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="py-10 md:py-12"
    >
      <Container>
        <SectionIntro
          heading={heading}
          description={description}
          id={headingId}
          align="center"
        />
        <div className="mx-auto mt-8 max-w-2xl">
          <article className="rounded-[var(--radius-card)] border border-border/70 bg-background-elevated px-5 py-6 shadow-[var(--shadow-soft)] sm:px-6">
            <p className="text-body text-foreground-muted">
              {sample.description}
            </p>
            <div className="mt-5">
              <AudioPlayer
                title={sample.playerLabel}
                audioSrc={sample.audioSrc}
              />
            </div>
          </article>
          <div className="mt-8 flex justify-center">
            <Button href={cta.href} appearance="outline" tone="dark">
              {cta.label}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
