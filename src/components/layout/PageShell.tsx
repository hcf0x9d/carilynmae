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
      <SiteHeader brandName={brandName} navigation={navigation} />
      <main id="main" tabIndex={-1}>{children}</main>
      <Footer content={footer} />
    </>
  );
}
