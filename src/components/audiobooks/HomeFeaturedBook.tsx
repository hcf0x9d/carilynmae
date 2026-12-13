import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { getAudiobookExternalHref, interfaceCopy, type AudiobookItem } from "@/content/site";
export function HomeFeaturedBook({ item, prioritizeCover = false }: { item: AudiobookItem; prioritizeCover?: boolean }) {
 const href = getAudiobookExternalHref(item);
 const metadata = [{label:interfaceCopy.publisher,value:item.publisher},{label:interfaceCopy.release,value:item.publishedDate},{label:interfaceCopy.runtime,value:item.runtime}].filter(field => field.value);
 return <article className="featured-book" data-linked={Boolean(href)} data-review={Boolean(item.listenerReview)} aria-labelledby={`book-${item.id}`}>
 {item.coverImage.src && <div className="book-cover"><ResponsiveImage image={item.coverImage} sizes="240px" priority={prioritizeCover} /></div>}
 <div className="book-content"><p className="eyebrow">{interfaceCopy.featuredBook}</p><h3 id={`book-${item.id}`}>
 {href ? <a className="featured-book-link" href={href} data-book-id={item.id} data-book-title={item.title} target="_blank" rel="noopener noreferrer">
 {item.title}
 <svg className="featured-book-external" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 3h7v7M21 3 10 14M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5" /></svg>
 <span className="sr-only">{interfaceCopy.newTab}</span>
 </a> : item.title}
 </h3>{item.subtitle && <p className="book-subtitle">{item.subtitle}</p>}<p className="book-credit book-credit-inline">{interfaceCopy.writtenBy} {item.author} · {interfaceCopy.narratedBy} {item.narrators.join(" and ")}</p>
 {item.milestone && <p className="book-milestone"><strong>{item.milestone.emphasis}</strong>{" "}{item.milestone.text}</p>}
 <p className="book-description">{item.summary ?? item.description}</p>
 {item.listenerReview && <figure className="book-listener-review"><blockquote>{item.listenerReview.quote}</blockquote><figcaption><span className="book-review-stars" aria-hidden="true">{Array.from({ length: item.listenerReview.rating }, (_, index) => <svg key={index} viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01Z" /></svg>)}</span><span>{item.listenerReview.attribution}</span></figcaption></figure>}
 {metadata.length > 0 && <dl className="book-metadata">{metadata.map(field => <div key={field.label}><dt>{field.label}</dt><dd>{field.value}</dd></div>)}</dl>}</div></article>;
}
