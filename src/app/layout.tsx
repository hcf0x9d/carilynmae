import type { Metadata } from "next";
import localFont from "next/font/local";
import { siteMeta } from "@/content/site";
import "./globals.css";

const inter = localFont({
  src: "../fonts/InterVariable.woff2",
  variable: "--font-inter",
  display: "swap",
  weight: "100 900",
});

const playfair = localFont({
  src: "../fonts/PlayfairRomanVF.woff2",
  variable: "--font-playfair",
  display: "swap",
  weight: "360 900",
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
      className={`${inter.variable} ${playfair.variable} h-full`}
    >
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
