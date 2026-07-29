import Image from "next/image";
import { AudioPlayer } from "@/components/ui/AudioPlayer";
import type { SampleItem } from "@/content/site";
import { getDemoEyebrow } from "@/content/site";

type DemoPortfolioCardProps = {
  sample: SampleItem;
};

export function DemoPortfolioCard({ sample }: DemoPortfolioCardProps) {
  if (!sample.audioSrc) return null;

  const eyebrow = getDemoEyebrow(sample);

  return (
    <article
      aria-labelledby={`demo-${sample.id}-heading`}
      className="flex h-full flex-col gap-5 rounded-[var(--radius-card)] border border-border bg-background-elevated p-6"
    >
      <div className="flex items-center gap-4">
        {sample.thumbnail ? (
          <div className="relative size-16 shrink-0 overflow-hidden rounded-lg">
            <Image
              src={sample.thumbnail.src}
              alt={sample.thumbnail.alt}
              width={sample.thumbnail.width}
              height={sample.thumbnail.height}
              className="size-full object-cover"
              sizes="64px"
            />
          </div>
        ) : null}
        <div className="min-w-0 flex-1">
          <p className="text-[0.75rem] font-bold uppercase text-accent-coral-dark">
            {eyebrow}
          </p>
          <h3
            id={`demo-${sample.id}-heading`}
            className="mt-1 truncate font-display text-lg leading-normal text-foreground"
          >
            {sample.displayTitle}
          </h3>
        </div>
      </div>

      <p className="text-small leading-normal text-foreground-muted">
        {sample.description}
      </p>

      <div className="mt-auto">
        <AudioPlayer title={sample.playerLabel} audioSrc={sample.audioSrc} />
      </div>
    </article>
  );
}
