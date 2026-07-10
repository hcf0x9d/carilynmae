import { Container } from "@/components/layout/Container";
import { AudiobookCard } from "@/components/cards/AudiobookCard";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { Button } from "@/components/ui/Button";
import type { AudiobookItem, Cta } from "@/content/site";

type FeaturedAudiobooksSectionProps = {
  heading: string;
  description?: string;
  items: AudiobookItem[];
  cta?: Cta;
};

export function FeaturedAudiobooksSection({
  heading,
  description,
  items,
  cta,
}: FeaturedAudiobooksSectionProps) {
  if (items.length === 0) return null;

  return (
    <section
      id="featured-audiobooks"
      aria-labelledby="featured-audiobooks-heading"
      className="bg-background-elevated py-10 md:py-12"
    >
      <Container>
        <SectionIntro
          heading={heading}
          description={description}
          id="featured-audiobooks-heading"
          align="center"
        />
        <div className="mx-auto mt-8 grid max-w-4xl gap-6">
          {items.map((item) => (
            <AudiobookCard key={item.id} item={item} variant="featured" />
          ))}
        </div>
        {cta ? (
          <div className="mt-8 flex justify-center">
            <Button href={cta.href} appearance="outline" tone="dark">
              {cta.label}
            </Button>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
