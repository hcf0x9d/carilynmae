import { Container } from "@/components/layout/Container";
import { SampleCard } from "@/components/cards/SampleCard";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { Button } from "@/components/ui/Button";
import type { Cta, SampleItem } from "@/content/site";

type SamplesSectionProps = {
  id?: string;
  eyebrow?: string;
  heading: string;
  description?: string;
  items: SampleItem[];
  cta?: Cta;
  headingId?: string;
  className?: string;
};

export function SamplesSection({
  id,
  eyebrow,
  heading,
  description,
  items,
  cta,
  headingId = "samples-heading",
  className,
}: SamplesSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={className ?? "py-[var(--section-y)]"}
    >
      <Container>
        <SectionIntro
          eyebrow={eyebrow}
          heading={heading}
          description={description}
          id={headingId}
          align="center"
        />
        <div className="mx-auto mt-12 grid max-w-5xl gap-4 md:grid-cols-2 md:gap-6">
          {items.map((item) => (
            <SampleCard key={item.id} item={item} />
          ))}
        </div>
        {cta ? (
          <div className="mt-10 flex justify-center">
            <Button href={cta.href} appearance="outline" tone="dark">
              {cta.label}
            </Button>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
