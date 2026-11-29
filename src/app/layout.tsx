import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "APEX Performance Club | Built for More. Made for the Next Level.",
    template: "%s | APEX Performance Club",
  },
  description:
    "Private luxury fitness and performance training club engineered for athletic excellence, strength development, and physical longevity. A portfolio project by Veloiz Studios.",
  keywords: [
    "Luxury Fitness Club",
    "Strength & Conditioning",
    "Personal Training",
    "Athletic Performance",
    "APEX Club",
    "Veloiz Studios Portfolio",
  ],
  authors: [{ name: "Veloiz Studios" }],
  creator: "Veloiz Studios",
  metadataBase: new URL("https://apex-performance-club.pages.dev"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://apex-performance-club.pages.dev",
    siteName: "APEX Performance Club",
    title: "APEX Performance Club | Built for More. Made for the Next Level.",
    description:
      "A flagship luxury fitness business website demonstration built by Veloiz Studios.",
    images: [
      {
        url: "/images/og-image.webp",
        width: 1200,
        height: 630,
        alt: "APEX Performance Club - Built for More",
      },
    ],
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "32x32" },
    ],
    apple: "/favicon.svg",
  },
  twitter: {
    card: "summary_large_image",
    title: "APEX Performance Club | Built for More.",
    description: "Flagship luxury fitness club website by Veloiz Studios.",
  },
};

export const viewport: Viewport = {
  themeColor: "#111315",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="alternate icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Syne:wght@700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased min-h-screen flex flex-col bg-background text-foreground selection:bg-accent selection:text-background">
        <Header />
        <main className="flex-1 w-full pt-20 sm:pt-24">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
