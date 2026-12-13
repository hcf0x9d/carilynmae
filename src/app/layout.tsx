import type { Metadata } from "next";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import localFont from "next/font/local";
import { siteMeta } from "@/content/site";
import "./globals.css";
import "../styles/tokens.css";
import "../styles/home.css";

const dmSans = localFont({
  src: "../fonts/DMSans.woff2",
  variable: "--font-dm-sans",
  display: "swap",
  weight: "100 900",
});

const fraunces = localFont({
  src: "../fonts/Fraunces.woff2",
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
        {children}
        <GoogleAnalytics />
      </body>
    </html>
  );
}
