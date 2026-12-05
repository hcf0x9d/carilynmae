import Image from "next/image";
import { Container } from "./Container";
import { interfaceCopy, type FooterContent } from "@/content/site";
export function Footer({ content }: { content: FooterContent }) {
 return <footer className="site-footer"><Container className="footer-layout"><div>
 <nav aria-label={interfaceCopy.footerNavigation}><ul className="footer-links">{content.links.map(link => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}</ul></nav>
 <p className="footer-copyright">{content.copyright}</p></div><Image src="/images/design/mark-reversed.svg" width={28} height={38} alt="" /></Container></footer>;
}
