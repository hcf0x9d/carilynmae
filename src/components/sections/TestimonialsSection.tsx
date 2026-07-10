import { Container } from "@/components/layout/Container";
import { SectionIntro } from "@/components/ui/SectionIntro";
import type { TestimonialItem, TestimonialsContent } from "@/content/site";

type TestimonialsSectionProps = {
  content: TestimonialsContent;
  items: TestimonialItem[];
};

export function TestimonialsSection({
  content,
  items,
}: TestimonialsSectionProps) {
  if (items.length === 0) return null;

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="py-[var(--section-y)]"
    >
      <Container>
        <SectionIntro
          heading={content.heading}
          description={content.description}
          id="testimonials-heading"
          align="center"
        />
        <ul className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
          {items.map((item) => (
            <li key={item.id}>
              <figure className="flex h-full flex-col rounded-[var(--radius-card)] border border-border/70 bg-background-section p-6 shadow-[var(--shadow-soft)]">
                <blockquote className="flex-1 text-body text-foreground">
                  <p>&ldquo;{item.quote}&rdquo;</p>
                </blockquote>
                <figcaption className="mt-5 border-t border-border/60 pt-4">
                  <p className="font-sans text-h4 text-foreground">{item.name}</p>
                  {item.role || item.organization ? (
                    <p className="mt-0.5 text-small text-foreground-muted">
                      {[item.role, item.organization].filter(Boolean).join(", ")}
                    </p>
                  ) : null}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
