import { pageMetadata } from "@/lib/pageMetadata";
import { StructuredData } from "@/components/StructuredData";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { AuthorTestimonial } from "@/components/ui/AuthorTestimonial";
import { PageShell } from "@/components/layout/PageShell";
import { Container } from "@/components/layout/Container";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ContactCtaSection } from "@/components/sections/ContactCtaSection";
import { DemoPortfolioCard } from "@/components/demos/DemoPortfolioCard";
import { HomeFeaturedBook } from "@/components/audiobooks/HomeFeaturedBook";
import { Button } from "@/components/ui/Button";
import { getPageDefinition, siteMeta, navigation, footer, hero, services, homePage, getHomepageFeaturedDemo, getFeaturedAudiobooks } from "@/content/site";

export const metadata = pageMetadata(getPageDefinition("home"));

export default function HomePage() {
 const sample = getHomepageFeaturedDemo();
 const books = getFeaturedAudiobooks();
 return <PageShell brandName={siteMeta.name} navigation={navigation} footer={footer}>
 <StructuredData page={getPageDefinition("home")} books={books} />
 <HeroSection content={hero} />
 <section id="samples" className="home-samples" aria-labelledby="samples-heading"><Container>
 <div className="samples-introduction"><div><p className="eyebrow">{homePage.samples.eyebrow}</p><h2 className="section-title" id="samples-heading">{homePage.samples.heading}</h2><p>{homePage.samples.description}</p><Button href={homePage.samples.cta.href} appearance="outline">{homePage.samples.cta.label}</Button></div>{sample && <DemoPortfolioCard sample={sample} preloadIconMedia="(min-width: 1024px) and (min-height: 768px)" />}</div>
 <div className="grid gap-8">{books.map(book => <HomeFeaturedBook key={book.id} item={book} />)}</div>
 </Container></section>
 <ServicesSection content={services} />
 {homePage.authorTestimonial && <section className="home-author-testimonial" aria-labelledby="author-testimonial-heading"><Container>
 <div className="author-testimonial-copy">
 <h2 className="eyebrow" id="author-testimonial-heading">{homePage.authorTestimonialEyebrow}</h2>
 <AuthorTestimonial content={homePage.authorTestimonial} />
 </div></Container></section>}
 <section className="home-about" aria-labelledby="about-heading"><Container className="about-layout"><ResponsiveImage className="about-photo" image={homePage.about.image} sizes="424px" /><div className="about-copy"><p className="eyebrow">{homePage.about.eyebrow}</p><h2 className="section-title" id="about-heading">{homePage.about.heading}</h2>{homePage.about.paragraphs.map(p => <p key={p}>{p}</p>)}<div className="about-actions">{homePage.about.links.map((link,index) => <Button key={link.href} href={link.href} appearance={index === 0 ? "outline" : "ghost"}>{link.label}</Button>)}</div></div></Container></section>
 <ContactCtaSection content={homePage.cta} />
 </PageShell>;
}
