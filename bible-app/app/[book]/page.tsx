import { notFound } from "next/navigation";
import { getBooks, bookToSlug, slugToBook } from "@/lib/bible-shared";
import { getProseBook } from "@/lib/bible";
import ScrollReader from "@/components/ScrollReader";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ book: string }>;
}

export async function generateStaticParams() {
  return getBooks().map((book) => ({ book: bookToSlug(book) }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { book: slug } = await params;
  const bookName = slugToBook(slug);
  return {
    title: `Book of ${bookName} — No Chapters or Verses`,
    description: `Read the book of ${bookName} from the King James Bible as uninterrupted flowing prose, with no chapter numbers or verse numbers — pure Scripture as continuous text.`,
    keywords: [
      `${bookName} without chapters`,
      `${bookName} without verses`,
      `Book of ${bookName} KJV`,
      `${bookName} flowing prose`,
      `${bookName} no chapter numbers`,
      `${bookName} no verse numbers`,
      "King James Version",
      "Bible without chapters and verses",
    ],
    openGraph: {
      title: `Book of ${bookName} — Bible Without Chapters or Verses`,
      description: `Read ${bookName} from the King James Bible as pure, uninterrupted prose. No chapter or verse numbers — just the Word.`,
    },
    twitter: {
      title: `Book of ${bookName} — Bible Without Chapters or Verses`,
      description: `Read ${bookName} from the KJV Bible as flowing prose, without any chapter or verse numbers.`,
    },
  };
}

export default async function BookPage({ params }: PageProps) {
  const { book: slug } = await params;
  const bookName = slugToBook(slug);
  const proseBook = getProseBook(bookName);

  if (!proseBook) {
    notFound();
  }

  return <ScrollReader book={proseBook} />;
}
