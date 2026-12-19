import type { Metadata, Viewport } from "next";

// Styles & Fonts
import "./globals.css";

// Components
import { Header } from "@/components/layout/header";
import { SkipLink } from "@/components/layout/skip-link";
import { Footer } from "@/components/footer";

// Analytics
import { Analytics } from "@vercel/analytics/react"

import { descriptions, homeTitle, siteUrl } from "@/lib/seo";

const isProduction = process.env.VERCEL_ENV === "production";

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
    images: [{ url: "/og/home.png", width: 1200, height: 630, alt: "Rahat Khanna. I design how humans direct, supervise, and verify AI agents." }],
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: descriptions.home,
    images: ["/og/home.png"],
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
    <html lang="en" className="dark">
      <head>
        <link rel="icon" type="image/png" href="/favicon-48x48.png" sizes="48x48" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <meta name="apple-mobile-web-app-title" content="Rahat Khanna" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className="flex min-h-screen flex-col bg-background">
        <SkipLink />
        <Header />
        <main id="main-content" tabIndex={-1} className="flex-grow scroll-mt-28 outline-none">
          {children}
        </main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
