import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { siteConfig } from "@/config/site";
import {
  organizationJsonLd,
  softwareApplicationJsonLd,
  websiteJsonLd,
} from "@/lib/structured-data";
import "./globals.css";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "ZAREF Commerce | A clearer way to run commerce",
    template: "%s | ZAREF Commerce",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.company.name, url: siteConfig.company.url }],
  creator: siteConfig.company.name,
  publisher: siteConfig.company.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.name,
    title: "ZAREF Commerce | A clearer way to run commerce",
    description: siteConfig.description,
    url: siteConfig.url,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "ZAREF Commerce — a clearer way to run commerce" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "ZAREF Commerce",
    description: siteConfig.description,
    images: ["/opengraph-image"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

/** Applies the visitor's saved theme before the first paint (black is the default). The key matches ThemeToggle. */
const themeScript = `try{if(localStorage.getItem("zaref-theme")==="light")document.documentElement.dataset.theme="light"}catch(e){}`;

const structuredData = [
  organizationJsonLd,
  websiteJsonLd,
  softwareApplicationJsonLd,
];

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    // The theme is set on <html> by the script below before anything is painted, so React may find it already changed.
    <html lang="en" className={geist.variable + " " + geistMono.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen bg-page font-sans text-ink antialiased">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}