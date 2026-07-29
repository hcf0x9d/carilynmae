import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { Button } from "@/components/ui/Button";
import type { AboutContent, Cta } from "@/content/site";

type AboutSectionProps = {
  content: AboutContent;
  cta?: Cta;
};

export function AboutSection({ content, cta }: AboutSectionProps) {
  const { eyebrow, heading, paragraphs, image } = content;

  return (
    <section
      aria-labelledby="about-heading"
      className="bg-background-section py-[var(--section-y)]"
    >
      <Container>
        <div className="flex flex-col items-center justify-center gap-8 lg:flex-row lg:gap-10">
          <div className="w-full max-w-[15.75rem] shrink-0 overflow-hidden rounded-2xl shadow-[var(--shadow-soft)]">
            <div className="relative aspect-square overflow-hidden">
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                className="h-full w-full object-cover object-[center_20%]"
                sizes="252px"
              />
            </div>
          </div>

          <div className="w-full max-w-xl">
            <SectionIntro
              eyebrow={eyebrow}
              heading={heading}
              id="about-heading"
            />
            <div className="mt-8 max-w-prose space-y-4 text-body text-foreground-muted">
              {paragraphs.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
            {cta ? (
              <div className="mt-8">
                <Button href={cta.href} appearance="solid" tone="dark">
                  {cta.label}
                </Button>
              </div>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
