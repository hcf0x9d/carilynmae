import Image from "next/image";
import { Container } from "@/components/layout/Container";
import type { VoiceWorkHeroContent } from "@/content/site";

type VoiceWorkHeroProps = {
  content: VoiceWorkHeroContent;
};

export function VoiceWorkHero({ content }: VoiceWorkHeroProps) {
  const { eyebrow, heading, headingAccent, description, image } = content;

  return (
    <section
      aria-labelledby="voice-work-hero-heading"
      className="relative isolate min-h-[22rem] overflow-hidden bg-background-elevated md:min-h-[28rem]"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <Image
          src={image.src}
          alt=""
          width={image.width}
          height={image.height}
          priority
          className="absolute inset-0 h-full w-full object-cover object-[78%_center] md:object-[85%_center]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background from-[40%] via-background/85 to-transparent md:from-[48%]" />
      </div>

      <Container className="relative z-10 flex min-h-[22rem] items-center py-16 md:min-h-[28rem] md:py-20">
        <div className="flex max-w-xl flex-col gap-6 md:max-w-[40.5rem]">
          <p className="text-small font-bold uppercase tracking-wide text-accent">
            {eyebrow}
          </p>
          <h1
            id="voice-work-hero-heading"
            className="font-display text-[clamp(2.25rem,5vw,4rem)] font-medium leading-[1.1] text-foreground"
          >
            {heading}{" "}
            <span className="text-accent-coral-dark">{headingAccent}</span>
          </h1>
          <p className="max-w-prose text-lg leading-[1.6] text-foreground-muted">
            {description}
          </p>
        </div>
      </Container>
    </section>
  );
}
