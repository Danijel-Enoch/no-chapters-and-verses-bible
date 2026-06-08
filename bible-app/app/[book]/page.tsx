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
    title: `${bookName} — The Holy Bible KJV`,
    description: `Read the book of ${bookName} from the King James Bible as flowing prose.`,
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
