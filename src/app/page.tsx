import { PageShell } from "@/components/layout/PageShell";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";
import { FeaturedAudiobooksSection } from "@/components/sections/FeaturedAudiobooksSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { SamplesSection } from "@/components/sections/SamplesSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import {
  about,
  contactCta,
  footer,
  getFeaturedAudiobooks,
  getFeaturedSamples,
  hero,
  homepageSections,
  navigation,
  services,
  siteMeta,
} from "@/content/site";

export default function HomePage() {
  return (
    <PageShell
      brandName={siteMeta.name}
      navigation={navigation}
      footer={footer}
    >
      <HeroSection content={hero} />
      <ServicesSection content={services} />
      <FeaturedAudiobooksSection
        heading={homepageSections.featuredAudiobooks.heading}
        description={homepageSections.featuredAudiobooks.description}
        items={getFeaturedAudiobooks()}
      />
      <SamplesSection
        id="samples"
        heading={homepageSections.demos.heading}
        items={getFeaturedSamples()}
      />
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
      <ContactCtaSection content={contactCta} />
    </PageShell>
  );
}
