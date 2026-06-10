import type { Metadata } from "next";
import { Inter, Roboto_Mono } from "next/font/google";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import "./globals.css";

const geistSans = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Roboto_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Stackora AI | Agentic AI and Computer Vision SaaS",
  description: "AI SaaS studio building agentic automation, computer vision systems, and production-ready AI platforms.",
  keywords: [
    "agentic AI",
    "computer vision",
    "AI SaaS",
    "AI automation",
    "vision AI",
  ],
  authors: [{ name: "Stackora AI" }],
  creator: "Stackora AI",
  publisher: "Stackora AI",
  formatDetection: {
    email: false,
    telephone: false,
  },
  metadataBase: new URL("https://stackoralabs.com"),
  alternates: {
    canonical: "https://stackoralabs.com",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://stackoralabs.com",
    siteName: "Stackora AI",
    title: "Stackora AI | Agentic AI and Computer Vision SaaS",
    description: "AI SaaS studio building agents, vision systems, and automation platforms.",
    images: [
      {
        url: "https://stackoralabs.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Stackora AI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Stackora AI",
    description: "Agentic AI and computer vision SaaS, shipped.",
    images: ["https://stackoralabs.com/og-image.png"],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0a0d12" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
        suppressHydrationWarning
      >
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
