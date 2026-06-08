// Shared types and constants — safe for both server and client

export interface BibleVerse {
  verse: string;
  text: string;
}

export interface BibleChapter {
  chapter: string;
  verses: BibleVerse[];
}

export interface BibleBook {
  book: string;
  chapters: BibleChapter[];
}

export interface ProseBook {
  book: string;
  paragraphs: string[]; // one per chapter, pure prose, no numbers
}

// Maps display name → JSON filename (without .json)
export const FILE_MAP: Record<string, string> = {
  "Genesis": "Genesis",
  "Exodus": "Exodus",
  "Leviticus": "Leviticus",
  "Numbers": "Numbers",
  "Deuteronomy": "Deuteronomy",
  "Joshua": "Joshua",
  "Judges": "Judges",
  "Ruth": "Ruth",
  "1 Samuel": "1Samuel",
  "2 Samuel": "2Samuel",
  "1 Kings": "1Kings",
  "2 Kings": "2Kings",
  "1 Chronicles": "1Chronicles",
  "2 Chronicles": "2Chronicles",
  "Ezra": "Ezra",
  "Nehemiah": "Nehemiah",
  "Esther": "Esther",
  "Job": "Job",
  "Psalms": "Psalms",
  "Proverbs": "Proverbs",
  "Ecclesiastes": "Ecclesiastes",
  "Song of Solomon": "SongofSolomon",
  "Isaiah": "Isaiah",
  "Jeremiah": "Jeremiah",
  "Lamentations": "Lamentations",
  "Ezekiel": "Ezekiel",
  "Daniel": "Daniel",
  "Hosea": "Hosea",
  "Joel": "Joel",
  "Amos": "Amos",
  "Obadiah": "Obadiah",
  "Jonah": "Jonah",
  "Micah": "Micah",
  "Nahum": "Nahum",
  "Habakkuk": "Habakkuk",
  "Zephaniah": "Zephaniah",
  "Haggai": "Haggai",
  "Zechariah": "Zechariah",
  "Malachi": "Malachi",
  "Matthew": "Matthew",
  "Mark": "Mark",
  "Luke": "Luke",
  "John": "John",
  "Acts": "Acts",
  "Romans": "Romans",
  "1 Corinthians": "1Corinthians",
  "2 Corinthians": "2Corinthians",
  "Galatians": "Galatians",
  "Ephesians": "Ephesians",
  "Philippians": "Philippians",
  "Colossians": "Colossians",
  "1 Thessalonians": "1Thessalonians",
  "2 Thessalonians": "2Thessalonians",
  "1 Timothy": "1Timothy",
  "2 Timothy": "2Timothy",
  "Titus": "Titus",
  "Philemon": "Philemon",
  "Hebrews": "Hebrews",
  "James": "James",
  "1 Peter": "1Peter",
  "2 Peter": "2Peter",
  "1 John": "1John",
  "2 John": "2John",
  "3 John": "3John",
  "Jude": "Jude",
  "Revelation": "Revelation",
};

export const OLD_TESTAMENT = [
  "Genesis","Exodus","Leviticus","Numbers","Deuteronomy",
  "Joshua","Judges","Ruth","1 Samuel","2 Samuel",
  "1 Kings","2 Kings","1 Chronicles","2 Chronicles",
  "Ezra","Nehemiah","Esther","Job","Psalms","Proverbs",
  "Ecclesiastes","Song of Solomon","Isaiah","Jeremiah",
  "Lamentations","Ezekiel","Daniel","Hosea","Joel","Amos",
  "Obadiah","Jonah","Micah","Nahum","Habakkuk","Zephaniah",
  "Haggai","Zechariah","Malachi",
];

export const NEW_TESTAMENT = [
  "Matthew","Mark","Luke","John","Acts","Romans",
  "1 Corinthians","2 Corinthians","Galatians","Ephesians",
  "Philippians","Colossians","1 Thessalonians","2 Thessalonians",
  "1 Timothy","2 Timothy","Titus","Philemon","Hebrews",
  "James","1 Peter","2 Peter","1 John","2 John","3 John",
  "Jude","Revelation",
];

export function getBooks(): string[] {
  return [...OLD_TESTAMENT, ...NEW_TESTAMENT];
}

export function bookToSlug(book: string): string {
  return encodeURIComponent(book.replace(/ /g, "_"));
}

export function slugToBook(slug: string): string {
  return decodeURIComponent(slug).replace(/_/g, " ");
}

export function getBookFilename(book: string): string | null {
  return FILE_MAP[book] ?? null;
}

export function rawBookToProse(raw: BibleBook): ProseBook {
  const paragraphs = raw.chapters.map((chapter) =>
    chapter.verses.map((v) => v.text.trim()).join(" ")
  );
  return { book: raw.book, paragraphs };
}
