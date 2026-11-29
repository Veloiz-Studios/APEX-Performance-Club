import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Syne } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { siteConfig } from "@/config/site";

const fontSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const fontDisplay = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["700", "800"],
  display: "swap",
});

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
    <html
      lang="en"
      className={`${fontSans.variable} ${fontDisplay.variable} dark`}
    >
      <body className="font-sans antialiased min-h-screen flex flex-col bg-background text-foreground selection:bg-accent selection:text-background">
        <Header />
        <main className="flex-1 w-full pt-20 sm:pt-24">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
