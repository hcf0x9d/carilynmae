import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import type { AuditionCtaContent } from "@/content/site";

type CustomAuditionCtaProps = {
  content: AuditionCtaContent;
};

export function CustomAuditionCta({ content }: CustomAuditionCtaProps) {
  const { heading, description, button } = content;

  return (
    <section
      aria-labelledby="custom-audition-heading"
      className="border-t border-border/70 bg-background-section py-[var(--section-y)]"
    >
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="custom-audition-heading"
            className="font-display text-h2 text-foreground"
          >
            {heading}
          </h2>
          <p className="mt-5 text-body text-foreground-muted">{description}</p>
          <div className="mt-8 flex justify-center">
            <Button href={button.href} appearance="outline" tone="dark">
              {button.label}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
