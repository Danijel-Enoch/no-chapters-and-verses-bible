import "server-only";
import path from "path";
import fs from "fs";
import {
  BibleBook,
  ProseBook,
  getBookFilename,
  rawBookToProse,
} from "./bible-shared";

export function getRawBook(book: string): BibleBook | null {
  const filename = getBookFilename(book);
  if (!filename) return null;
  const filePath = path.join(process.cwd(), "public", "data", `${filename}.json`);
  try {
    const raw = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(raw) as BibleBook;
  } catch {
    return null;
  }
}

export function getProseBook(book: string): ProseBook | null {
  const raw = getRawBook(book);
  if (!raw) return null;
  return rawBookToProse(raw);
}
