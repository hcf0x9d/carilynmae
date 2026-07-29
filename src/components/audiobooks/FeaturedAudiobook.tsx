import { AudiobookCover } from "@/components/cards/AudiobookCover";
import {
  formatAudiobookAuthor,
  formatAudiobookPublisher,
  formatAudiobookRelease,
} from "@/components/audiobooks/featuredAudiobookHelpers";
import { AudioPlayer } from "@/components/ui/AudioPlayer";
import type { AudiobookItem } from "@/content/site";
import { getAudiobookExternalHref, siteMeta } from "@/content/site";
import { cn } from "@/lib/cn";

type FeaturedAudiobookProps = {
  item: AudiobookItem;
  sectionEyebrow?: string;
  sectionHeading?: string;
};

function ExternalArrowIcon() {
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
        d="M7 17 17 7M9 7h8v8"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FeaturedAudiobook({
  item,
  sectionEyebrow,
  sectionHeading,
}: FeaturedAudiobookProps) {
  const href = getAudiobookExternalHref(item);
  const isLinked = Boolean(href);
  const descriptionParagraphs = item.description
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="flex w-full flex-col items-center gap-12">
      {sectionEyebrow || sectionHeading ? (
        <div className="flex flex-col items-center gap-3 text-center">
          {sectionEyebrow ? (
            <p className="text-small font-bold uppercase tracking-[0.02em] text-accent">
              {sectionEyebrow}
            </p>
          ) : null}
          {sectionHeading ? (
            <h2 className="font-display text-h2 text-foreground">
              {sectionHeading}
            </h2>
          ) : null}
        </div>
      ) : null}

      <article
        aria-labelledby="featured-audiobook-heading"
        className={cn(
          "relative w-full max-w-[62.5rem] overflow-hidden rounded-[var(--radius-card)] bg-background-elevated shadow-[var(--shadow-soft)]",
          isLinked &&
            "transition-shadow hover:shadow-[0_4px_24px_rgb(46_42_39_/0.1)]",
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

        <div className="pointer-events-none relative z-10 flex flex-col md:flex-row md:items-stretch">
          <div className="relative mx-auto aspect-[2/3] w-full max-w-[16.75rem] shrink-0 overflow-hidden bg-background-section md:mx-0 md:aspect-auto md:w-[268px] md:max-w-none md:self-stretch">
            <AudiobookCover
              src={item.coverImage.src}
              alt={item.coverImage.alt}
              width={item.coverImage.width}
              height={item.coverImage.height}
              sizes="268px"
              className="md:absolute md:inset-0 md:h-full md:w-full"
            />
          </div>

          <div className="flex flex-1 flex-col gap-4 px-6 py-6 sm:px-8">
            <div>
              {item.genre ? (
                <p className="text-small font-bold uppercase tracking-[0.02em] text-accent">
                  {item.genre}
                </p>
              ) : null}

              <div className="mt-1 flex items-center gap-2.5">
                <h3
                  id="featured-audiobook-heading"
                  className="font-display text-[1.75rem] leading-[1.4] text-foreground"
                >
                  {item.title}
                </h3>
                {isLinked ? <ExternalArrowIcon /> : null}
              </div>

              <p className="mt-1 text-body text-foreground-muted">
                Written by{" "}
                <span className="font-bold">
                  {formatAudiobookAuthor(item.author)}
                </span>
                {" · "}
                Narrated by <span className="font-bold">{siteMeta.name}</span>
              </p>
            </div>

            <div className="space-y-4 text-body text-foreground-muted">
              {descriptionParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-auto border-t border-border/80 pt-4">
              <dl className="flex flex-wrap gap-x-10 gap-y-4">
                <div className="flex flex-col gap-1">
                  <dt className="text-[0.75rem] uppercase tracking-wide text-foreground-muted">
                    Publisher
                  </dt>
                  <dd className="text-small font-semibold text-foreground">
                    {formatAudiobookPublisher(item.publisher)}
                  </dd>
                </div>
                <div className="flex flex-col gap-1">
                  <dt className="text-[0.75rem] uppercase tracking-wide text-foreground-muted">
                    Release Date
                  </dt>
                  <dd className="text-small font-semibold text-foreground">
                    {formatAudiobookRelease(item.publishedDate)}
                  </dd>
                </div>
                {item.runtime ? (
                  <div className="flex flex-col gap-1">
                    <dt className="text-[0.75rem] uppercase tracking-wide text-foreground-muted">
                      Estimated Length
                    </dt>
                    <dd className="text-small font-semibold text-foreground">
                      {item.runtime}
                    </dd>
                  </div>
                ) : null}
              </dl>
            </div>

            {item.audioSampleSrc ? (
              <div className="pointer-events-auto max-w-2xl">
                <AudioPlayer
                  title={item.listenLabel ?? `Listen: ${item.title}`}
                  audioSrc={item.audioSampleSrc}
                />
              </div>
            ) : null}
          </div>
        </div>
      </article>
    </div>
  );
}
