import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { designAssets, type ContactCtaContent } from "@/content/site";
export function ContactCtaSection({ content }: { content: ContactCtaContent; connected?: boolean }) {
 return <section className="closing-cta" aria-labelledby="contact-heading"><Image className="cta-art" src={designAssets.ctaBackground} alt="" width={1438} height={282} /><Container><p className="eyebrow">{content.eyebrow}</p><h2 id="contact-heading" className="section-title">{content.heading}</h2><p>{content.description}</p><Button href={content.button.href} appearance="solid">{content.button.label}</Button></Container></section>;
}
