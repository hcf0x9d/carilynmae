import type { SampleItem } from "@/content/site";

type DemoSampleDetailsProps = {
  highlights?: SampleItem["highlights"];
  bestFor?: SampleItem["bestFor"];
  compact?: boolean;
};

export function DemoSampleDetails({
  highlights,
  bestFor,
  compact = false,
}: DemoSampleDetailsProps) {
  if (!highlights?.length && !bestFor?.length) return null;

  const listClassName = compact
    ? "mt-2 space-y-1 text-small text-foreground-muted"
    : "mt-3 space-y-1.5 text-small text-foreground-muted";

  return (
    <div
      className={
        compact
          ? "mt-5 grid gap-5 sm:grid-cols-2"
          : "mt-6 grid gap-6 sm:grid-cols-2"
      }
    >
      {highlights?.length ? (
        <div>
          <h4 className="text-small font-semibold uppercase tracking-[0.12em] text-foreground">
            Highlights
          </h4>
          <ul className={listClassName}>
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ) : null}
      {bestFor?.length ? (
        <div>
          <h4 className="text-small font-semibold uppercase tracking-[0.12em] text-foreground">
            Best for
          </h4>
          <ul className={listClassName}>
            {bestFor.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
