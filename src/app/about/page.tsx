import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { PageShell } from "@/components/layout/PageShell";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { SectionIntro } from "@/components/ui/SectionIntro";
import {
  about,
  aboutPage,
  footer,
  getPageDefinition,
  navigation,
  siteMeta,
  studio,
  testimonials,
  testimonialsContent,
} from "@/content/site";

const page = getPageDefinition("about");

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

export default function AboutPage() {
  return (
    <PageShell
      brandName={siteMeta.name}
      navigation={navigation}
      footer={footer}
    >
      <section
        aria-labelledby="about-page-heading"
        className="py-[var(--section-y)]"
      >
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionIntro
                eyebrow={about.eyebrow}
                heading={about.heading}
                id="about-page-heading"
              />
              <div className="mt-8 max-w-prose space-y-5 text-body text-foreground-muted">
                {about.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
            <div>
              <div
                className="relative aspect-[4/5] overflow-hidden shadow-[var(--shadow-soft)]"
                style={{ borderRadius: "var(--radius-about-image)" }}
              >
                <Image
                  src={about.image.src}
                  alt={about.image.alt}
                  width={about.image.width}
                  height={about.image.height}
                  className="h-full w-full object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section
        aria-labelledby="approach-heading"
        className="bg-background-elevated py-[var(--section-y)]"
      >
        <Container>
          <div className="mx-auto max-w-3xl">
            <h2
              id="approach-heading"
              className="font-display text-h2 text-foreground"
            >
              {aboutPage.approach.heading}
            </h2>
            <div className="mt-6 space-y-5 text-body text-foreground-muted">
              {aboutPage.approach.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Deep-linkable studio section: /about#studio */}
      <section
        id="studio"
        aria-labelledby="studio-heading"
        className="scroll-mt-20 py-[var(--section-y)]"
      >
        <Container>
          <div className="mx-auto max-w-3xl">
            <SectionIntro
              eyebrow="Studio"
              heading={studio.heading}
              description={studio.intro}
              id="studio-heading"
            />
            <div className="mt-12 space-y-12">
              {studio.sections.map((section) => (
                <section
                  key={section.id}
                  aria-labelledby={`studio-${section.id}`}
                >
                  <h3
                    id={`studio-${section.id}`}
                    className="font-display text-h3 text-foreground"
                  >
                    {section.heading}
                  </h3>
                  <div className="mt-4 space-y-4 text-body text-foreground-muted">
                    {section.paragraphs.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <TestimonialsSection content={testimonialsContent} items={testimonials} />
    </PageShell>
  );
}
