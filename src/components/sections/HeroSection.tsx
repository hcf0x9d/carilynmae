import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import type { HeroContent } from "@/content/site";

export function HeroSection({ content }: { content: HeroContent }) {
  return (
    <section className="home-hero" aria-labelledby="hero-heading">
      <Image className="hero-photo" src={content.image.src} alt={content.image.alt} width={content.image.width} height={content.image.height} loading="eager" fetchPriority="high" sizes="100vw" />
      <div className="hero-overlay" aria-hidden="true" />
      <Container className="hero-layout">
        <div className="hero-copy">
          <h1 id="hero-heading">{content.heading}</h1>
          <p>{content.subheading}</p>
          <div className="hero-actions">
            <Button href={content.primaryCta.href}>
              <Image src="/images/design/headphones.svg" alt="" loading="eager" width={16} height={16} />
              {content.primaryCta.label}
            </Button>
            <Button href={content.secondaryCta.href} appearance="outline" tone="light">{content.secondaryCta.label}</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
