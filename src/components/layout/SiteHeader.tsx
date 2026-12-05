"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "./Container";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { interfaceCopy, type NavItem } from "@/content/site";
export function SiteHeader({ brandName, navigation }: { brandName: string; navigation: NavItem[] }) {
 const [open, setOpen] = useState(false);
 const toggle = useRef<HTMLButtonElement>(null);
 const path = usePathname()?.replace(/\/$/, "") || "/";
 const links = <ul className="navigation-list">{navigation.map(item => <li key={item.id}><Link className="nav-link" href={item.href} aria-current={path === item.href || (item.id === "voice-work" && path === "/voice-work") ? "page" : undefined} onClick={() => setOpen(false)}>{item.label}</Link></li>)}</ul>;
 return <header className="site-header" onKeyDown={event => { if (event.key === "Escape" && open) { setOpen(false); toggle.current?.focus(); } }}>
  <Container className="header-row">
   <Link href="/" aria-label={`${brandName} — ${interfaceCopy.home}`}><Logo /></Link>
   <div className="header-actions"><nav className="desktop-navigation" aria-label={interfaceCopy.primaryNavigation}>{links}</nav><div className="header-cta"><Button href={interfaceCopy.headerCta.href}>{interfaceCopy.headerCta.label}</Button></div>
   <button ref={toggle} className="site-button menu-toggle" data-appearance="outline" aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? interfaceCopy.closeMenu : interfaceCopy.openMenu}</button></div>
  </Container>
  {open && <Container><nav id="mobile-navigation" className="mobile-navigation" aria-label={interfaceCopy.mobileNavigation}>{links}</nav></Container>}
 </header>;
}
