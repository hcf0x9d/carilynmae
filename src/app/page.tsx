import { PageShell } from "@/components/layout/PageShell";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";
import { FeaturedAudiobooksSection } from "@/components/sections/FeaturedAudiobooksSection";
import { FeaturedDemoTeaser } from "@/components/sections/FeaturedDemoTeaser";
import { HeroSection } from "@/components/sections/HeroSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import {
  about,
  contactCta,
  footer,
  getFeaturedAudiobooks,
  getHomepageFeaturedDemo,
  hero,
  homepageSections,
  navigation,
  siteMeta,
  testimonials,
  testimonialsContent,
} from "@/content/site";

export default function HomePage() {
  const featuredDemo = getHomepageFeaturedDemo();

  return (
    <PageShell
      brandName={siteMeta.name}
      navigation={navigation}
      footer={footer}
    >
      <HeroSection content={hero} />
      <FeaturedAudiobooksSection
        heading={homepageSections.featuredAudiobooks.heading}
        description={homepageSections.featuredAudiobooks.description}
        items={getFeaturedAudiobooks()}
        cta={homepageSections.featuredAudiobooks.cta}
      />
      {featuredDemo ? (
        <FeaturedDemoTeaser
          id="samples"
          heading={homepageSections.demos.heading}
          description={homepageSections.demos.description}
          sample={featuredDemo}
          cta={homepageSections.demos.cta}
        />
      ) : null}
      <AboutSection
        content={{
          ...about,
          heading: homepageSections.about.heading,
          paragraphs: homepageSections.about.description
            ? [homepageSections.about.description]
            : [about.paragraphs[0]],
        }}
        cta={homepageSections.about.cta}
      />
      <TestimonialsSection content={testimonialsContent} items={testimonials} />
      <ContactCtaSection content={contactCta} connected />
    </PageShell>
  );
}
