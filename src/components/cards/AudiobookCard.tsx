import { AudiobookCover } from "@/components/cards/AudiobookCover";
import { formatAudiobookAuthor } from "@/components/audiobooks/featuredAudiobookHelpers";
import type { AudiobookItem } from "@/content/site";
import { getAudiobookExternalHref } from "@/content/site";
import { AudioPlayer } from "@/components/ui/AudioPlayer";
import { cn } from "@/lib/cn";

type AudiobookCardProps = {
  item: AudiobookItem;
  /** Show publisher and full detail layout for portfolio page. */
  variant?: "featured" | "portfolio";
  className?: string;
};

function TitleArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width={24}
      height={24}
      fill="none"
      aria-hidden
      className="shrink-0 text-foreground"
    >
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AudiobookCard({
  item,
  variant = "featured",
  className,
}: AudiobookCardProps) {
  const href = getAudiobookExternalHref(item);
  const isPortfolio = variant === "portfolio";
  const blurb = item.summary ?? item.description;

  const title = (
    <span className="inline-flex items-center gap-2.5">
      <span>{item.title}</span>
      {href ? <TitleArrowIcon /> : null}
    </span>
  );

  return (
    <article
      className={cn(
        "relative flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-border/70 bg-background-elevated shadow-[var(--shadow-soft)] md:flex-row md:items-stretch",
        className,
      )}
    >
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-0 z-0 rounded-[var(--radius-card)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          aria-label={`${item.title} — opens Audible in a new tab`}
        />
      ) : null}

      <div
        className={cn(
          "pointer-events-none relative z-10 mx-auto aspect-[2/3] w-full shrink-0 overflow-hidden bg-background-section md:mx-0 md:aspect-auto md:self-stretch",
          isPortfolio ? "max-w-[14rem] md:w-48" : "max-w-[11rem] md:w-44",
        )}
      >
        <AudiobookCover
          src={item.coverImage.src}
          alt={item.coverImage.alt}
          width={item.coverImage.width}
          height={item.coverImage.height}
          sizes={isPortfolio ? "12rem" : "(max-width: 768px) 100vw, 11rem"}
          className="md:absolute md:inset-0 md:h-full md:w-full"
        />
      </div>

      <div className="pointer-events-none relative z-10 flex flex-1 flex-col justify-between gap-6 p-6 md:px-8 md:py-6">
        <div>
          {item.genre ? (
            <p className="text-small text-foreground-muted">{item.genre}</p>
          ) : null}

          <h3
            className={cn(
              "font-display text-h3 text-foreground",
              item.genre && "mt-1",
            )}
          >
            {title}
          </h3>

          <p className="mt-1 text-body text-foreground-muted">
            by {formatAudiobookAuthor(item.author)}
          </p>

          {isPortfolio && item.publisher ? (
            <p className="mt-1 text-small text-foreground-muted">
              {item.publisher}
            </p>
          ) : null}
        </div>

        <p className="text-body text-foreground-muted">{blurb}</p>

        {item.audioSampleSrc ? (
          <div className="pointer-events-auto">
            <AudioPlayer
              title={`${item.title} sample`}
              audioSrc={item.audioSampleSrc}
            />
          </div>
        ) : null}
      </div>
    </article>
  );
}
