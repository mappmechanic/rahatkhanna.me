import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";

// Styles & Fonts
import "./globals.css";

// Components
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/footer";

// Analytics
import { Analytics } from "@vercel/analytics/react"

import { descriptions, homeTitle, ogImage, ogImagePath, siteUrl } from "@/lib/seo";

const isProduction = process.env.VERCEL_ENV === "production";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: homeTitle,
    template: "%s | Rahat Khanna",
  },
  description: descriptions.home,
  alternates: {
    canonical: siteUrl,
  },
  robots: isProduction
    ? { index: true, follow: true }
    : { index: false, follow: false, nocache: true },
  manifest: '/manifest.json',
  openGraph: {
    title: homeTitle,
    description: descriptions.home,
    url: siteUrl,
    siteName: "Rahat Khanna",
    type: "website",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: descriptions.home,
    images: [ogImagePath],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Rahat Khanna.me'
  }
};

export const viewport: Viewport = {
  themeColor: '#05070d',
  colorScheme: "dark",
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover'
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${inter.variable}`}>
      <head>
        <link rel="icon" type="image/png" href="/favicon-48x48.png" sizes="48x48" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <meta name="apple-mobile-web-app-title" content="Rahat Khanna" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className="flex min-h-screen flex-col bg-background">
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  );
}
