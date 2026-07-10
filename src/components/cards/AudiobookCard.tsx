import { AudiobookCover } from "@/components/cards/AudiobookCover";
import { formatAudiobookAuthor } from "@/components/audiobooks/featuredAudiobookHelpers";
import type { AudiobookItem } from "@/content/site";
import { isExternalLink } from "@/content/site";
import { AudioPlayer } from "@/components/ui/AudioPlayer";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

type AudiobookCardProps = {
  item: AudiobookItem;
  /** Show publisher and full detail layout for portfolio page. */
  variant?: "featured" | "portfolio";
  className?: string;
};

export function AudiobookCard({
  item,
  variant = "featured",
  className,
}: AudiobookCardProps) {
  const externalLinks = item.links.filter((link) => isExternalLink(link.href));
  const isPortfolio = variant === "portfolio";

  return (
    <article
      className={cn(
        "flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-border/70 bg-background-elevated shadow-[var(--shadow-soft)] md:flex-row md:items-start",
        className,
      )}
    >
      <div
        className={cn(
          "relative mx-auto aspect-[2/3] w-full shrink-0 overflow-hidden bg-background-section md:mx-0",
          isPortfolio ? "max-w-[14rem] md:w-48" : "max-w-[12rem] md:w-44",
        )}
      >
        <AudiobookCover
          src={item.coverImage.src}
          alt={item.coverImage.alt}
          width={item.coverImage.width}
          height={item.coverImage.height}
          sizes={isPortfolio ? "12rem" : "(max-width: 768px) 100vw, 20rem"}
        />
      </div>

      <div className="flex flex-1 flex-col p-6 md:py-6 md:pr-8 md:pl-0">
        {item.genre ? (
          <p className="text-small font-medium uppercase tracking-[0.12em] text-foreground-muted">
            {item.genre}
          </p>
        ) : null}

        <h3
          className={cn(
            "font-display text-h3 text-foreground",
            item.genre && "mt-2",
            !item.genre && "mt-0",
          )}
        >
          {item.title}
        </h3>

        <p className="mt-1 text-body text-foreground-muted">
          by {formatAudiobookAuthor(item.author)}
        </p>

        {isPortfolio && item.publisher ? (
          <p className="mt-1 text-small text-foreground-muted">
            {item.publisher}
          </p>
        ) : null}

        <p className="mt-4 text-body text-foreground-muted">{item.description}</p>

        {item.audioSampleSrc ? (
          <div className="mt-5">
            <AudioPlayer
              title={`${item.title} sample`}
              audioSrc={item.audioSampleSrc}
            />
          </div>
        ) : null}

        {externalLinks.length > 0 ? (
          <div className="mt-5 flex flex-wrap gap-3">
            {externalLinks.map((link) => (
              <Button
                key={link.href + link.label}
                href={link.href}
                appearance="outline"
                tone="dark"
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label}
              </Button>
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}
