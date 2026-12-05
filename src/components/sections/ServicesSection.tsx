import { Container } from "@/components/layout/Container";
import { ServiceCard } from "@/components/cards/ServiceCard";
import type { ServicesContent } from "@/content/site";
export function ServicesSection({ content }: { content: ServicesContent }) {
 return <section id="services" aria-labelledby="services-heading" className="services-section"><Container><div className="services-heading"><p className="eyebrow">{content.eyebrow}</p><h2 className="section-title" id="services-heading">{content.heading}</h2></div><div className="services-grid">{content.items.map(item => <ServiceCard key={item.id} item={item} />)}</div></Container></section>;
}
