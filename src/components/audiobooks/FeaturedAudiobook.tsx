import { AudiobookCover } from "@/components/cards/AudiobookCover";
import {
  formatAudiobookAuthor,
  formatAudiobookPublisher,
  formatAudiobookRelease,
  narratedByLabel,
} from "@/components/audiobooks/featuredAudiobookHelpers";
import { AudioPlayer } from "@/components/ui/AudioPlayer";
import { Button } from "@/components/ui/Button";
import type { AudiobookItem } from "@/content/site";
import { isExternalLink } from "@/content/site";

type FeaturedAudiobookProps = {
  item: AudiobookItem;
};

export function FeaturedAudiobook({ item }: FeaturedAudiobookProps) {
  const externalLinks = item.links.filter((link) => isExternalLink(link.href));

  return (
    <article
      aria-labelledby="featured-audiobook-heading"
      className="rounded-[var(--radius-card)] border border-border/70 bg-background-elevated px-6 py-8 shadow-[var(--shadow-soft)] sm:px-8 sm:py-10 md:flex md:items-start md:gap-10"
    >
      <div className="relative mx-auto aspect-[2/3] w-full max-w-[14rem] shrink-0 overflow-hidden bg-background-section md:mx-0 md:w-48">
        <AudiobookCover
          src={item.coverImage.src}
          alt={item.coverImage.alt}
          width={item.coverImage.width}
          height={item.coverImage.height}
          sizes="12rem"
        />
      </div>

      <div className="mt-8 flex flex-1 flex-col md:mt-0">
        <p className="text-small font-medium uppercase tracking-[0.16em] text-foreground-muted">
          Published Audiobook
        </p>

        <h2
          id="featured-audiobook-heading"
          className="mt-3 font-display text-h2 text-foreground"
        >
          {item.title}
        </h2>

        {item.genre ? (
          <p className="mt-2 text-small font-medium uppercase tracking-[0.12em] text-foreground-muted">
            {item.genre}
          </p>
        ) : null}

        <p className="mt-3 text-body text-foreground-muted">
          by {formatAudiobookAuthor(item.author)}
        </p>
        <p className="mt-1 text-body text-foreground-muted">{narratedByLabel}</p>

        <p className="mt-5 max-w-2xl text-body text-foreground-muted">
          {item.description}
        </p>

        <dl className="mt-6 space-y-2 text-small text-foreground-muted">
          <div className="flex flex-wrap gap-x-2">
            <dt className="font-medium text-foreground">Publisher</dt>
            <dd>{formatAudiobookPublisher(item.publisher)}</dd>
          </div>
          <div className="flex flex-wrap gap-x-2">
            <dt className="font-medium text-foreground">Release</dt>
            <dd>{formatAudiobookRelease(item.publishedDate)}</dd>
          </div>
          {item.runtime ? (
            <div className="flex flex-wrap gap-x-2">
              <dt className="font-medium text-foreground">Runtime</dt>
              <dd>{item.runtime}</dd>
            </div>
          ) : null}
        </dl>

        {item.audioSampleSrc ? (
          <div className="mt-6 max-w-2xl">
            <AudioPlayer
              title={item.listenLabel ?? `Listen: ${item.title}`}
              audioSrc={item.audioSampleSrc}
            />
          </div>
        ) : null}

        {externalLinks.length > 0 ? (
          <div className="mt-6 flex flex-wrap gap-3">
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
