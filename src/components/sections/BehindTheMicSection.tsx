import Image from "next/image";
import { Container } from "@/components/layout/Container";
import type { BehindTheMicContent } from "@/content/site";

type BehindTheMicSectionProps = {
  content: BehindTheMicContent;
};

export function BehindTheMicSection({ content }: BehindTheMicSectionProps) {
  const { eyebrow, quote, description, stats, image } = content;

  return (
    <section
      aria-labelledby="behind-the-mic-heading"
      className="py-[var(--section-y)]"
    >
      <Container>
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-20">
          <div className="relative aspect-square w-full max-w-[30rem] shrink-0 overflow-hidden rounded-[var(--radius-about-image)]">
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              className="h-full w-full object-cover object-[center_20%]"
              sizes="(max-width: 1024px) 100vw, 480px"
            />
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-8">
            <div className="flex items-center gap-2">
              <span
                className="h-px w-6 shrink-0 bg-accent-coral-dark"
                aria-hidden
              />
              <p className="text-small font-bold uppercase tracking-wide text-accent-coral-dark">
                {eyebrow}
              </p>
            </div>

            <blockquote>
              <p
                id="behind-the-mic-heading"
                className="font-display text-h2 leading-[1.2] text-foreground"
              >
                “{quote.replace(/^["“]|["”]$/g, "")}”
              </p>
            </blockquote>

            <p className="text-body leading-[1.6] text-foreground-muted">
              {description}
            </p>

            <dl className="flex flex-wrap gap-10">
              {stats.map((stat) => (
                <div key={stat.label} className="flex max-w-[14rem] flex-col gap-1">
                  <dt className="font-display text-[1.75rem] leading-none text-accent-coral-dark">
                    {stat.value}
                  </dt>
                  <dd className="text-[0.8125rem] leading-normal text-foreground-muted">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
