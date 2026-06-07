import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";
import "./globals.css";

const geistSans = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Stackora Labs | Your idea. Our Stack. Shipped.",
  description: "Professional SaaS development studio. Transform your ideas into shipped products with our expert team.",
  keywords: [
    "SaaS development",
    "web development",
    "software engineering",
    "startup",
    "development studio",
  ],
  authors: [{ name: "Stackora Labs" }],
  creator: "Stackora Labs",
  publisher: "Stackora Labs",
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
    siteName: "Stackora Labs",
    title: "Stackora Labs | Your idea. Our Stack. Shipped.",
    description: "Professional SaaS development studio transforming ideas into shipped products.",
    images: [
      {
        url: "https://stackoralabs.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Stackora Labs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Stackora Labs",
    description: "Your idea. Our Stack. Shipped.",
    images: ["https://stackoralabs.com/og-image.png"],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  colorScheme: "dark light",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0a0d12" media="(prefers-color-scheme: dark)" />
        <meta name="theme-color" content="#f5f7fa" media="(prefers-color-scheme: light)" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased bg-white dark:bg-navy-950 text-navy-950 dark:text-navy-50 transition-colors duration-300`}
      >
        <Providers>
          <Navigation />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
