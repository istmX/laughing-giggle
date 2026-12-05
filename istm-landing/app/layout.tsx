import type { Metadata } from "next";
import { Bricolage_Grotesque, Newsreader, Geist_Mono, Caveat } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import {
  AUTHOR_NAME,
  AUTHOR_URL,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  SOFTWARE_APPLICATION_SCHEMA,
} from "@/lib/site-metadata";

const bricolage = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const newsreader = Newsreader({
  variable: "--font-secondary",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const caveat = Caveat({
  variable: "--font-handwriting",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${SITE_NAME} — Modular Engineering Skills for AI Agents`,
  description: SITE_DESCRIPTION,
  authors: [{ name: AUTHOR_NAME, url: AUTHOR_URL }],
  applicationName: SITE_NAME,
  keywords: [
    SITE_NAME,
    "istmx skills",
    "istmXSkills",
    "AI coding agents",
    "agentic skills",
    "engineering skills",
  ],
  openGraph: {
    title: `${SITE_NAME} | Modular Engineering Skills for AI Agents`,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Modular Engineering Skills for AI Agents`,
    description: SITE_DESCRIPTION,
    creator: "@Istm_x",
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
      className={`${bricolage.variable} ${newsreader.variable} ${geistMono.variable} ${caveat.variable} antialiased`}
    >
      <head>
        <link
          rel="alternate"
          type="text/plain"
          href="/llms.txt"
          title="IstmXSkills skill inventory for AI agents"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(SOFTWARE_APPLICATION_SCHEMA)
          }}
        />
      </head>
      <body className="font-sans">
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
