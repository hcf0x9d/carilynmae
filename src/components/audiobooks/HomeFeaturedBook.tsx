import Image from "next/image";
import { getAudiobookExternalHref, interfaceCopy, siteMeta, type AudiobookItem } from "@/content/site";
export function HomeFeaturedBook({ item }: { item: AudiobookItem }) {
 const href = getAudiobookExternalHref(item);
 const metadata = [{label:interfaceCopy.publisher,value:item.publisher},{label:interfaceCopy.release,value:item.publishedDate},{label:interfaceCopy.runtime,value:item.runtime}].filter(field => field.value);
 return <article className="featured-book" data-linked={Boolean(href)} aria-labelledby={`book-${item.id}`}>
 {item.coverImage.src && <div className="book-cover"><Image src={item.coverImage.src} alt={item.coverImage.alt} width={item.coverImage.width} height={item.coverImage.height} sizes="240px" /></div>}
 <div className="book-content"><p className="eyebrow">{interfaceCopy.featuredBook}</p><h3 id={`book-${item.id}`}>
 {href ? <a className="featured-book-link" href={href} target="_blank" rel="noopener noreferrer">
 {item.title}
 <svg className="featured-book-external" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 3h7v7M21 3 10 14M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5" /></svg>
 <span className="sr-only">{interfaceCopy.newTab}</span>
 </a> : item.title}
 </h3>{item.subtitle && <p className="book-subtitle">{item.subtitle}</p>}<p className="book-credit">{interfaceCopy.writtenBy} {item.author} · {interfaceCopy.narratedBy} {item.narrators ?? siteMeta.name}</p>
 <p className="book-description">{item.summary ?? item.description}</p>
 {metadata.length > 0 && <dl className="book-metadata">{metadata.map(field => <div key={field.label}><dt>{field.label}</dt><dd>{field.value}</dd></div>)}</dl>}</div></article>;
}
