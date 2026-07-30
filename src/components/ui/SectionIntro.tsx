import { cn } from "@/lib/cn";

type SectionIntroProps = {
  eyebrow?: string;
  heading: string;
  description?: string;
  id?: string;
  className?: string;
  align?: "left" | "center";
  /** Accent uses coral (e.g. Voice work); muted is default secondary text. */
  eyebrowTone?: "muted" | "accent";
};

export function SectionIntro({
  eyebrow,
  heading,
  description,
  id,
  className,
  align = "left",
  eyebrowTone = "accent",
}: SectionIntroProps) {
  return (
    <div
      className={cn(
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl",
        className,
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            "text-small font-bold uppercase tracking-[0.02em]",
            eyebrowTone === "accent" ? "text-accent" : "text-foreground-muted",
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        id={id}
        className={cn(
          "font-display text-h2 text-foreground",
          eyebrow && "mt-2",
        )}
      >
        {heading}
      </h2>
      {description ? (
        <p className="mt-3 text-body text-foreground-muted">{description}</p>
      ) : null}
    </div>
  );
}
