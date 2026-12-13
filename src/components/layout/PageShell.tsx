import { Footer } from "@/components/layout/Footer";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { interfaceCopy, type FooterContent, type NavItem } from "@/content/site";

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
        className="sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:left-4 focus-visible:top-4 focus-visible:z-[100] focus-visible:rounded-md focus-visible:bg-background-elevated focus-visible:px-4 focus-visible:py-2 focus-visible:text-small focus-visible:shadow-lg"
      >
        {interfaceCopy.skipToContent}
      </a>
      <SiteHeader brandName={brandName} navigation={navigation} />
      <main id="main" tabIndex={-1}>{children}</main>
      <Footer content={footer} />
    </>
  );
}
