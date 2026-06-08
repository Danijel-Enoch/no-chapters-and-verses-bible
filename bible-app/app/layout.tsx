import type { Metadata } from "next";
import "./globals.css";
import AppShell from "@/components/AppShell";
import ServiceWorkerRegistration from "@/components/ServiceWorkerRegistration";
import { ThemeProvider } from "@/components/ThemeProvider";

export const viewport = {
  themeColor: "#b89050",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "Bible Without Chapters and Verses — KJV",
    template: "%s | Bible Without Chapters and Verses",
  },
  description:
    "Read the King James Version Bible without chapter numbers or verse numbers. The text flows as pure, uninterrupted prose — just as it was meant to be read. No divisions, no distractions.",
  keywords: [
    "Bible without chapters",
    "Bible without verses",
    "Bible without chapter and verse numbers",
    "KJV prose Bible",
    "King James Version",
    "read the Bible as prose",
    "uninterrupted Bible reading",
    "Bible flowing text",
    "chapter-free Bible",
    "verse-free Bible",
    "continuous Bible text",
  ],
  authors: [{ name: "King James Version" }],
  creator: "Bible Without Chapters and Verses",
  openGraph: {
    type: "website",
    title: "Bible Without Chapters and Verses — KJV",
    description:
      "Read the entire King James Bible as flowing prose with no chapter numbers or verse numbers. Pure, uninterrupted Scripture.",
    siteName: "Bible Without Chapters and Verses",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Bible Without Chapters and Verses — KJV",
    description:
      "Read the King James Bible as pure flowing prose — no chapters, no verse numbers, no distractions.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Prevent flash of wrong theme — runs before React hydration */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('kjv-theme');var d=t||(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.setAttribute('data-theme',d);}catch(e){}})();`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IM+Fell+English:ital@0;1&family=IM+Fell+English+SC&display=swap"
          rel="stylesheet"
        />
        <link rel="manifest" href="/manifest.json" />
        <link rel="apple-touch-icon" href="/icons/icon-192x192.png" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="KJV Bible" />
        <meta name="mobile-web-app-capable" content="yes" />
      </head>
      <body>
        <ServiceWorkerRegistration />
        <ThemeProvider>
          <AppShell>{children}</AppShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
