import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { getAudiobookExternalHref, interfaceCopy, type AudiobookItem } from "@/content/site";

export function CompactAudiobook({ item }: { item: AudiobookItem }) {
  const href = getAudiobookExternalHref(item);
  return (
    <article className="compact-audiobook" data-linked={Boolean(href)} aria-labelledby={`compact-${item.id}`}>
      <div className="compact-book-details">
        {item.coverImage.src && <ResponsiveImage image={item.coverImage} sizes="(max-width: 767px) calc(37vw - 30px), 128px" />}
        <div>
          <div className="compact-book-heading">
          <h3 id={`compact-${item.id}`}>
            {href ? <a className="compact-book-link" href={href} data-book-id={item.id} data-book-title={item.title} target="_blank" rel="noopener noreferrer">
              {item.title}
              <svg className="compact-book-external" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M14 3h7v7M21 3 10 14M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5" />
              </svg>
              <span className="sr-only">{interfaceCopy.newTab}</span>
            </a> : item.title}
          </h3>
          {item.subtitle && <p className="book-subtitle">{item.subtitle}</p>}
          <p>{interfaceCopy.writtenBy} {item.author}</p>
          <p>{interfaceCopy.narratedBy} {item.narrators.join(" and ")}</p>
          </div>
          {item.tagline && <p className="compact-book-tagline">{item.tagline}</p>}
        </div>
      </div>
    </article>
  );
}
