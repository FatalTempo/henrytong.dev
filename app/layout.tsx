import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const url: string = 'https://henrytong.dev/';
const desc: string = 'CS @ SAC tech journey';
const title: string = 'Henry Tong • Dev';

export const metadata: Metadata = {
  // 1. Base URL (fixes relative image & canonical URLs)
  metadataBase: new URL(url),

  // 2. Title & Description
  title: {
    default: title,
    template: '%s | henrytong.dev',
  },
  description: desc,

  // 3. Canonical URL & Robots
  alternates: {
    canonical: './',
  },
  robots: {
    index: true,
    follow: true,
  },

  // 4. Open Graph (Discord, LinkedIn, iMessage, etc.)
  openGraph: {
    title: title,
    description: desc,
    url: url,
    siteName: 'Henry Tong',
    images: [
      {
        url: '/og-image.png', // Put this file inside your /public folder
        width: 1200,
        height: 630,
        alt: 'Preview of Henry Tong Portfolio',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },

  // 5. X (Twitter) Cards
  twitter: {
    card: 'summary_large_image',
    title: title,
    description: desc,
    images: ['/og-image.png'],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
