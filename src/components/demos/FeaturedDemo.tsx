import { DemoSampleDetails } from "@/components/demos/DemoSampleDetails";
import { AudioPlayer } from "@/components/ui/AudioPlayer";
import type { SampleItem } from "@/content/site";

type FeaturedDemoProps = {
  sample: SampleItem;
};

export function FeaturedDemo({ sample }: FeaturedDemoProps) {
  if (!sample.audioSrc) return null;

  return (
    <article
      aria-labelledby="featured-demo-heading"
      className="rounded-[var(--radius-card)] border border-border/70 bg-background-elevated px-6 py-8 shadow-[var(--shadow-soft)] sm:px-8 sm:py-10"
    >
      <p className="text-small font-medium uppercase tracking-[0.16em] text-foreground-muted">
        {sample.portfolioEyebrow ?? "Featured"}
      </p>
      <h2
        id="featured-demo-heading"
        className="mt-3 font-display text-h2 text-foreground"
      >
        {sample.displayTitle}
      </h2>
      <p className="mt-4 max-w-3xl text-body text-foreground-muted">
        {sample.description}
      </p>
      <div className="mt-6 max-w-3xl">
        <AudioPlayer title={sample.playerLabel} audioSrc={sample.audioSrc} />
      </div>
      <DemoSampleDetails
        highlights={sample.highlights}
        bestFor={sample.bestFor}
      />
    </article>
  );
}
