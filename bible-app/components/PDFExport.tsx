"use client";

import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  pdf,
} from "@react-pdf/renderer";
import { ProseBook, BibleBook, getBooks, getBookFilename, rawBookToProse } from "@/lib/bible-shared";

const styles = StyleSheet.create({
  page: {
    paddingTop: 72,
    paddingBottom: 72,
    paddingHorizontal: 80,
    backgroundColor: "#fdf6e3",
    fontFamily: "Times-Roman",
  },
  coverPage: {
    paddingTop: 0,
    paddingBottom: 0,
    paddingHorizontal: 80,
    backgroundColor: "#fdf6e3",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },
  rule: {
    borderBottomWidth: 1,
    borderBottomColor: "#b89050",
    marginVertical: 12,
    width: "100%",
  },
  coverTitle: {
    fontFamily: "Times-Bold",
    fontSize: 28,
    color: "#1e0f00",
    textAlign: "center",
    marginBottom: 8,
  },
  coverSubtitle: {
    fontFamily: "Times-Roman",
    fontSize: 14,
    color: "#4a2e10",
    textAlign: "center",
    letterSpacing: 2,
  },
  bookTitle: {
    fontFamily: "Times-Bold",
    fontSize: 22,
    color: "#1e0f00",
    textAlign: "center",
    marginBottom: 6,
    marginTop: 4,
  },
  paragraph: {
    fontFamily: "Times-Roman",
    fontSize: 11,
    color: "#1e0f00",
    lineHeight: 1.85,
    textAlign: "justify",
    marginBottom: 0,
    textIndent: 24,
  },
  divider: {
    fontFamily: "Times-Roman",
    fontSize: 11,
    color: "#b89050",
    textAlign: "center",
    marginVertical: 10,
    letterSpacing: 4,
  },
  pageNumber: {
    position: "absolute",
    bottom: 36,
    left: 0,
    right: 0,
    textAlign: "center",
    fontFamily: "Times-Roman",
    fontSize: 10,
    color: "#7a5c38",
  },
});

function BookPages({ proseBook }: { proseBook: ProseBook }) {
  return (
    <Page size="A4" style={styles.page} wrap>
      <View style={styles.rule} />
      <Text style={styles.bookTitle}>{proseBook.book}</Text>
      <View style={styles.rule} />
      {proseBook.paragraphs.map((text, idx) => (
        <View key={idx}>
          <Text style={styles.paragraph}>{text}</Text>
          {idx < proseBook.paragraphs.length - 1 && (
            <Text style={styles.divider}>- * -</Text>
          )}
        </View>
      ))}
      <Text
        style={styles.pageNumber}
        render={({ pageNumber, totalPages }) => `${pageNumber} / ${totalPages}`}
        fixed
      />
    </Page>
  );
}

export function SingleBookDocument({ proseBook }: { proseBook: ProseBook }) {
  return (
    <Document title={proseBook.book} author="King James Version">
      <BookPages proseBook={proseBook} />
    </Document>
  );
}

export function FullBibleDocument({ books }: { books: ProseBook[] }) {
  return (
    <Document title="The Holy Bible - King James Version" author="King James Version">
      <Page size="A4" style={styles.coverPage}>
        <View style={styles.rule} />
        <Text style={styles.coverTitle}>The Holy Bible</Text>
        <Text style={styles.coverSubtitle}>King James Version</Text>
        <View style={styles.rule} />
      </Page>
      {books.map((b) => (
        <BookPages key={b.book} proseBook={b} />
      ))}
    </Document>
  );
}

async function fetchProseBook(bookName: string): Promise<ProseBook | null> {
  const filename = getBookFilename(bookName);
  if (!filename) return null;
  try {
    const res = await fetch(`/data/${filename}.json`);
    if (!res.ok) return null;
    const raw: BibleBook = await res.json();
    return rawBookToProse(raw);
  } catch {
    return null;
  }
}

export async function downloadSingleBook(proseBook: ProseBook) {
  const doc = <SingleBookDocument proseBook={proseBook} />;
  const blob = await pdf(doc).toBlob();
  triggerDownload(blob, `${proseBook.book.replace(/ /g, "_")}_KJV.pdf`);
}

export async function downloadFullBible(
  onProgress?: (done: number, total: number) => void
) {
  const bookNames = getBooks();
  const books: ProseBook[] = [];
  for (let i = 0; i < bookNames.length; i++) {
    const b = await fetchProseBook(bookNames[i]);
    if (b) books.push(b);
    onProgress?.(i + 1, bookNames.length);
  }
  const doc = <FullBibleDocument books={books} />;
  const blob = await pdf(doc).toBlob();
  triggerDownload(blob, "Holy_Bible_KJV.pdf");
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
