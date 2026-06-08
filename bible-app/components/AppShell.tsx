"use client";

import { useState, useCallback } from "react";
import Sidebar from "./Sidebar";
import { downloadSingleBook, downloadFullBible } from "./PDFExport";
import { rawBookToProse, getBookFilename, BibleBook } from "@/lib/bible-shared";
import { useParams } from "next/navigation";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const params = useParams();
  const currentSlug = params?.book as string | undefined;

  const handleDownloadBook = useCallback(async () => {
    if (!currentSlug) return;
    const bookName = decodeURIComponent(currentSlug).replace(/_/g, " ");
    const filename = getBookFilename(bookName);
    if (!filename) return;
    setIsGenerating(true);
    try {
      const res = await fetch(`/data/${filename}.json`);
      if (!res.ok) return;
      const raw: BibleBook = await res.json();
      const proseBook = rawBookToProse(raw);
      await downloadSingleBook(proseBook);
    } finally {
      setIsGenerating(false);
    }
  }, [currentSlug]);

  const handleDownloadBible = useCallback(async () => {
    setIsGenerating(true);
    try {
      await downloadFullBible();
    } finally {
      setIsGenerating(false);
    }
  }, []);

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-20 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
          fixed md:relative z-30 md:z-auto h-full
          transform transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        <Sidebar
          onDownloadBook={handleDownloadBook}
          onDownloadBible={handleDownloadBible}
          isGenerating={isGenerating}
        />
      </div>

      {/* Main content area */}
      <div className="flex-1 flex flex-col overflow-hidden parchment-bg">
        {/* Top bar */}
        <header
          className="flex items-center justify-between px-6 py-3 border-b-2 flex-shrink-0"
          style={{ borderColor: "var(--sepia-border)" }}
        >
          {/* Mobile hamburger */}
          <button
            className="md:hidden text-xl"
            style={{ color: "var(--ink-light)" }}
            onClick={() => setSidebarOpen((v) => !v)}
            aria-label="Open books menu"
          >
            ☰
          </button>

          <div className="flex-1 text-center">
            <span
              className="text-sm tracking-widest uppercase"
              style={{ fontFamily: "'IM Fell English SC', serif", color: "var(--ink-faint)" }}
            >
              The Holy Bible &nbsp;·&nbsp; King James Version
            </span>
          </div>

          <div className="w-8 md:hidden" /> {/* spacer for centering */}
        </header>

        {/* Scrollable reader */}
        <main className="flex-1 overflow-y-auto scroll-fade">
          {children}
        </main>
      </div>
    </div>
  );
}
