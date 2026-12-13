import { StructuredData } from "@/components/StructuredData";
import type { Metadata } from "next";
import Image from "next/image";
import { AuthorTestimonial } from "@/components/ui/AuthorTestimonial";
import { HomeFeaturedBook } from "@/components/audiobooks/HomeFeaturedBook";
import { CompactAudiobook } from "@/components/audiobooks/CompactAudiobook";
import { DemoPortfolioCard } from "@/components/demos/DemoPortfolioCard";
import { Container } from "@/components/layout/Container";
import { PageShell } from "@/components/layout/PageShell";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";
import { Button } from "@/components/ui/Button";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { audiobookPage as content, footer, getAdditionalAudiobooks, getPageDefinition, getPortfolioFeaturedAudiobook, getVoiceWorkDemos, navigation, siteMeta } from "@/content/site";
import "@/styles/audiobooks.css";

const page = getPageDefinition("voice-work");
export const metadata: Metadata = {
  title: { absolute: page.title }, description: page.description,
  alternates: { canonical: page.path },
  openGraph: { title: page.title, description: page.description, url: page.path },
};

export default function AudiobooksPage() {
  const featured = getPortfolioFeaturedAudiobook();
  const books = getAdditionalAudiobooks(featured?.id ?? "");
  const samples = getVoiceWorkDemos();
  return (
    <PageShell brandName={siteMeta.name} navigation={navigation} footer={footer}>
      <StructuredData page={page} books={featured ? [featured, ...books] : books} />
      <section className="audiobooks-intro" aria-labelledby="audiobooks-heading">
        <Container><div className="audiobooks-intro-copy">
          <p className="eyebrow">{content.hero.eyebrow}</p>
          <h1 id="audiobooks-heading">{content.hero.heading}</h1>
          {content.hero.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <div className="audiobooks-intro-actions">
            <Button href={content.hero.primaryCta.href}>{content.hero.primaryCta.label}</Button>
            <Button href={content.hero.secondaryCta.href} appearance="outline">{content.hero.secondaryCta.label}</Button>
          </div>
        </div></Container>
      </section>
      {(featured || books.length > 0) && <section id="published-audiobooks" className="audiobooks-published" aria-labelledby="published-heading">
        <h2 id="published-heading" className="sr-only">{content.publishedLabel}</h2>
        <Container>
          {featured && <HomeFeaturedBook item={featured} prioritizeCover />}
          {books.length > 0 && <div className="audiobooks-collection">{books.map((book) => <CompactAudiobook key={book.id} item={book} />)}</div>}
        </Container>
      </section>}
      {samples.length > 0 && <section id="demos" className="audiobooks-samples" aria-labelledby="samples-heading">
        <Container>
          <div className="audiobooks-section-intro"><p className="eyebrow">{content.samples.eyebrow}</p><h2 id="samples-heading" className="section-title">{content.samples.heading}</h2></div>
          <div className="audiobooks-demo-grid">{samples.map((sample) => <DemoPortfolioCard key={sample.id} sample={sample} />)}</div>
        </Container>
      </section>}
      <section className="audiobooks-process" aria-labelledby="process-heading">
        <Container>
          <div className="audiobooks-section-intro"><p className="eyebrow">{content.process.eyebrow}</p><h2 id="process-heading" className="section-title">{content.process.heading}</h2><p>{content.process.description}</p></div>
          <ol className="audiobooks-process-grid">{content.process.steps.map((step, index) => <li key={step.id}><span className="process-number" aria-hidden="true">{index + 1}</span><h3>{step.heading}</h3><p>{step.description}</p></li>)}</ol>
          <AuthorTestimonial content={content.process.testimonial} className="audiobooks-process-testimonial" />
          <div className="audiobooks-process-action"><p>{content.process.invitation}</p><Button href={content.process.button.href}>{content.process.button.label}</Button></div>
        </Container>
      </section>
      <section className="audiobooks-faq" aria-labelledby="faq-heading">
        <div className="audiobooks-faq-copy"><p className="eyebrow">{content.faq.eyebrow}</p><h2 id="faq-heading" className="section-title">{content.faq.heading}</h2><FaqAccordion items={content.faq.items} /></div>
        <div className="audiobooks-faq-photo"><Image src={content.faq.image.src} alt={content.faq.image.alt} width={content.faq.image.width} height={content.faq.image.height} sizes="(max-width: 767px) 100vw, 36vw" /></div>
      </section>
      <ContactCtaSection content={content.cta} />
    </PageShell>
  );
}
