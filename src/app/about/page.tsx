import { StructuredData } from "@/components/StructuredData";
import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { PageShell } from "@/components/layout/PageShell";
import { AboutBackgroundColumn } from "@/components/sections/AboutBackgroundColumn";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";
import { about, aboutPage, footer, getPageDefinition, navigation, siteMeta } from "@/content/site";
import "@/styles/about.css";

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
    <PageShell brandName={siteMeta.name} navigation={navigation} footer={footer}>
      <StructuredData page={page} />
      <section className="about-page-hero" aria-labelledby="about-page-heading">
        <Container className="about-page-grid">
          <Image className="about-page-portrait" src={about.image.src} alt={about.image.alt}
            width={about.image.width} height={about.image.height}
            sizes="(max-width: 767px) 90vw, 366px" priority />
          <div>
            <p className="eyebrow">{about.eyebrow}</p>
            <h1 id="about-page-heading" className="about-page-title">{about.heading}</h1>
            <div className="about-page-intro about-prose">
              {about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
        </Container>
      </section>
      <section className="about-page-approach" aria-labelledby="approach-heading">
        <Container className="about-page-grid">
          <div>
            <p className="eyebrow">{aboutPage.approach.eyebrow}</p>
            <h2 id="approach-heading" className="section-title">{aboutPage.approach.heading}</h2>
          </div>
          <div className="about-prose about-approach-copy">
            {aboutPage.approach.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </Container>
      </section>
      <section className="about-page-background" aria-labelledby="background-heading">
        <Container className="about-background-container">
          <div className="about-background-heading">
            <p className="eyebrow">{aboutPage.background.eyebrow}</p>
            <h2 id="background-heading" className="section-title">{aboutPage.background.heading}</h2>
          </div>
          <div className="about-background-columns">
            {aboutPage.background.columns.map((column) => <AboutBackgroundColumn key={column.id} content={column} />)}
          </div>
        </Container>
      </section>
      <ContactCtaSection content={aboutPage.cta} />
    </PageShell>
  );
}
