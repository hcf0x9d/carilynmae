import { Footer } from "@/components/layout/Footer";
import { SiteHeader } from "@/components/layout/SiteHeader";
import type { FooterContent, NavItem } from "@/content/site";

type PageShellProps = {
  brandName: string;
  navigation: NavItem[];
  footer: FooterContent;
  children: React.ReactNode;
};

export function PageShell({
  brandName,
  navigation,
  footer,
  children,
}: PageShellProps) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-background-elevated focus:px-4 focus:py-2 focus:text-small focus:shadow-lg"
      >
        Skip to main content
      </a>
      <SiteHeader brandName={brandName} navigation={navigation} />
      <main id="main">{children}</main>
      <Footer content={footer} />
    </>
  );
}
