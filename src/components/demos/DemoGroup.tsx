import { DemoPortfolioCard } from "@/components/demos/DemoPortfolioCard";
import type { SampleItem } from "@/content/site";

type DemoGroupProps = {
  heading: string;
  headingId: string;
  items: SampleItem[];
};

export function DemoGroup({ heading, headingId, items }: DemoGroupProps) {
  if (items.length === 0) return null;

  return (
    <section aria-labelledby={headingId}>
      <h2
        id={headingId}
        className="font-display text-h2 text-foreground"
      >
        {heading}
      </h2>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {items.map((sample) => (
          <DemoPortfolioCard key={sample.id} sample={sample} />
        ))}
      </div>
    </section>
  );
}
