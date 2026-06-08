"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { OLD_TESTAMENT, NEW_TESTAMENT, bookToSlug } from "@/lib/bible-shared";

interface SidebarProps {
  onDownloadBook: () => void;
  onDownloadBible: () => void;
  isGenerating: boolean;
}

export default function Sidebar({ onDownloadBook, onDownloadBible, isGenerating }: SidebarProps) {
  const params = useParams();
  const currentSlug = params?.book as string | undefined;
  const currentBook = currentSlug ? decodeURIComponent(currentSlug).replace(/_/g, " ") : null;

  const [otOpen, setOtOpen] = useState(true);
  const [ntOpen, setNtOpen] = useState(true);

  return (
    <aside className="parchment-sidebar flex flex-col h-full w-64 flex-shrink-0 border-r-2 overflow-hidden" style={{ borderColor: "var(--sepia-border)" }}>
      {/* Sidebar header */}
      <div className="px-4 py-4 border-b-2 text-center" style={{ borderColor: "var(--sepia-border)" }}>
        <p className="text-xs tracking-widest uppercase" style={{ color: "var(--ink-faint)", fontFamily: "'IM Fell English SC', serif" }}>
          The Holy Bible
        </p>
        <p className="text-xs mt-0.5" style={{ color: "var(--ink-faint)" }}>King James Version</p>
      </div>

      {/* Book list */}
      <nav className="flex-1 overflow-y-auto py-2">
        {/* Old Testament */}
        <button
          onClick={() => setOtOpen((v) => !v)}
          className="w-full flex items-center justify-between px-4 py-2 text-xs tracking-widest uppercase font-semibold hover:bg-black/5 transition-colors"
          style={{ color: "var(--ink-light)", fontFamily: "'IM Fell English SC', serif" }}
        >
          <span>Old Testament</span>
          <span className="text-lg leading-none">{otOpen ? "−" : "+"}</span>
        </button>
        {otOpen && (
          <ul className="mb-2">
            {OLD_TESTAMENT.map((book) => (
              <li key={book}>
                <Link
                  href={`/${bookToSlug(book)}`}
                  className="block px-6 py-1 text-sm transition-colors hover:bg-black/10"
                  style={{
                    color: currentBook === book ? "var(--ink)" : "var(--ink-light)",
                    fontWeight: currentBook === book ? "bold" : "normal",
                    background: currentBook === book ? "rgba(0,0,0,0.1)" : undefined,
                    borderLeft: currentBook === book ? "3px solid var(--sepia-rule)" : "3px solid transparent",
                  }}
                >
                  {book}
                </Link>
              </li>
            ))}
          </ul>
        )}

        {/* New Testament */}
        <button
          onClick={() => setNtOpen((v) => !v)}
          className="w-full flex items-center justify-between px-4 py-2 text-xs tracking-widest uppercase font-semibold hover:bg-black/5 transition-colors"
          style={{ color: "var(--ink-light)", fontFamily: "'IM Fell English SC', serif" }}
        >
          <span>New Testament</span>
          <span className="text-lg leading-none">{ntOpen ? "−" : "+"}</span>
        </button>
        {ntOpen && (
          <ul className="mb-2">
            {NEW_TESTAMENT.map((book) => (
              <li key={book}>
                <Link
                  href={`/${bookToSlug(book)}`}
                  className="block px-6 py-1 text-sm transition-colors hover:bg-black/10"
                  style={{
                    color: currentBook === book ? "var(--ink)" : "var(--ink-light)",
                    fontWeight: currentBook === book ? "bold" : "normal",
                    background: currentBook === book ? "rgba(0,0,0,0.1)" : undefined,
                    borderLeft: currentBook === book ? "3px solid var(--sepia-rule)" : "3px solid transparent",
                  }}
                >
                  {book}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </nav>

      {/* Download buttons */}
      <div className="px-4 py-4 border-t-2 space-y-2" style={{ borderColor: "var(--sepia-border)" }}>
        <p className="text-xs text-center tracking-widest uppercase mb-3" style={{ color: "var(--ink-faint)" }}>
          Download as PDF
        </p>
        <button
          onClick={onDownloadBook}
          disabled={!currentBook || isGenerating}
          className="w-full py-2 px-3 text-sm border-2 transition-colors disabled:opacity-40 disabled:cursor-not-allowed hover:bg-black/10"
          style={{
            borderColor: "var(--sepia-border)",
            color: "var(--ink-light)",
            fontFamily: "'IM Fell English', serif",
          }}
        >
          {isGenerating ? "Preparing…" : "↓ This Book"}
        </button>
        <button
          onClick={onDownloadBible}
          disabled={isGenerating}
          className="w-full py-2 px-3 text-sm border-2 transition-colors disabled:opacity-40 disabled:cursor-not-allowed hover:bg-black/10"
          style={{
            borderColor: "var(--sepia-border)",
            color: "var(--ink-light)",
            fontFamily: "'IM Fell English', serif",
          }}
        >
          {isGenerating ? "Preparing…" : "↓ Full Bible"}
        </button>
      </div>
    </aside>
  );
}
