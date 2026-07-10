import { DemoSampleDetails } from "@/components/demos/DemoSampleDetails";
import { AudioPlayer } from "@/components/ui/AudioPlayer";
import type { SampleItem } from "@/content/site";

type DemoPortfolioCardProps = {
  sample: SampleItem;
};

export function DemoPortfolioCard({ sample }: DemoPortfolioCardProps) {
  if (!sample.audioSrc) return null;

  return (
    <article
      aria-labelledby={`demo-${sample.id}-heading`}
      className="flex h-full flex-col rounded-[var(--radius-card)] border border-border/70 bg-background-elevated p-6 shadow-[var(--shadow-soft)]"
    >
      <h3
        id={`demo-${sample.id}-heading`}
        className="font-display text-h3 text-foreground"
      >
        {sample.displayTitle}
      </h3>
      <p className="mt-3 text-body text-foreground-muted">
        {sample.description}
      </p>
      <div className="mt-5">
        <AudioPlayer title={sample.playerLabel} audioSrc={sample.audioSrc} />
      </div>
      <DemoSampleDetails
        highlights={sample.highlights}
        bestFor={sample.bestFor}
        compact
      />
    </article>
  );
}
