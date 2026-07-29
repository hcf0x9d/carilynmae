import { Container } from "@/components/layout/Container";
import { SampleCard } from "@/components/cards/SampleCard";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { Button } from "@/components/ui/Button";
import type { Cta, SampleItem } from "@/content/site";
import { cn } from "@/lib/cn";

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
  if (items.length === 0) return null;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("pb-[var(--section-y)] pt-8 md:pt-10", className)}
    >
      <Container>
        <SectionIntro
          eyebrow={eyebrow}
          heading={heading}
          description={description}
          id={headingId}
          align="center"
        />
        <div className="mx-auto mt-8 grid max-w-[56.25rem] gap-5 md:grid-cols-2">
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
