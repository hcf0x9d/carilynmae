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
      className="bg-background-section pb-0 pt-10 md:pt-12"
    >
      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-10">
          <div>
            <SectionIntro
              eyebrow={eyebrow}
              heading={heading}
              id="about-heading"
            />
            <div className="mt-5 max-w-prose text-body text-foreground-muted">
              {paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            {cta ? (
              <div className="mt-6">
                <Button href={cta.href} appearance="outline" tone="dark">
                  {cta.label}
                </Button>
              </div>
            ) : null}
          </div>
          <div className="mx-auto w-full max-w-[11rem] shrink-0 lg:mx-0 lg:max-w-[12rem]">
            <div
              className="relative aspect-[3/4] overflow-hidden shadow-[var(--shadow-soft)]"
              style={{ borderRadius: "var(--radius-about-image)" }}
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                className="h-full w-full object-cover object-top"
                sizes="12rem"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
