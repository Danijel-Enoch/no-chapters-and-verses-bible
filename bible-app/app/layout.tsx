import type { Metadata } from "next";
import "./globals.css";
import AppShell from "@/components/AppShell";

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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=IM+Fell+English:ital@0;1&family=IM+Fell+English+SC&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
