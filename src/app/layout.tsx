import type { Metadata } from "next";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import localFont from "next/font/local";
import { interfaceCopy, siteMeta } from "@/content/site";
import "./globals.css";
import "../styles/tokens.css";
import "../styles/home.css";

const dmSans = localFont({
  src: "../fonts/DMSans.ttf",
  variable: "--font-dm-sans",
  display: "swap",
  weight: "100 900",
});

const fraunces = localFont({
  src: "../fonts/Fraunces.ttf",
  variable: "--font-fraunces",
  display: "swap",
  weight: "100 900",
});

export const metadata: Metadata = {
  manifest: "/site.webmanifest",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  title: {
    default: siteMeta.defaultSeo.title,
    template: `%s · ${siteMeta.name}`,
  },
  description: siteMeta.defaultSeo.description,
  metadataBase: new URL(siteMeta.url),
  alternates: {
    canonical: siteMeta.defaultSeo.canonicalPath,
  },
  openGraph: {
    title: siteMeta.defaultSeo.title,
    description: siteMeta.defaultSeo.description,
    url: "/",
    siteName: siteMeta.siteName,
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${fraunces.variable} h-full`}
    >
      <body className="min-h-full flex flex-col antialiased">
      <a
        href="#main"
        className="sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:left-4 focus-visible:top-4 focus-visible:z-[100] focus-visible:rounded-md focus-visible:bg-background-elevated focus-visible:px-4 focus-visible:py-2 focus-visible:text-small focus-visible:shadow-lg"
      >
        {interfaceCopy.skipToContent}
      </a>
        {children}
        <GoogleAnalytics />
      </body>
    </html>
  );
}
