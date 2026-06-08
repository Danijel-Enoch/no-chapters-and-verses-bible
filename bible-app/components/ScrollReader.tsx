import { ProseBook } from "@/lib/bible-shared";

interface ScrollReaderProps {
  book: ProseBook;
}

export default function ScrollReader({ book }: ScrollReaderProps) {
  return (
    <article className="max-w-[68ch] mx-auto px-6 py-12">
      {/* Book title */}
      <header className="text-center mb-10">
        <div className="flex items-center justify-center gap-4 mb-3">
          <span className="h-px flex-1" style={{ background: "var(--sepia-rule)" }} />
          <span style={{ color: "var(--sepia-rule)", fontSize: "1.1rem" }}>✦</span>
          <span className="h-px flex-1" style={{ background: "var(--sepia-rule)" }} />
        </div>
        <h1
          className="text-4xl leading-tight"
          style={{ fontFamily: "'IM Fell English SC', serif", color: "var(--ink)" }}
        >
          {book.book}
        </h1>
        <div className="flex items-center justify-center gap-4 mt-3">
          <span className="h-px flex-1" style={{ background: "var(--sepia-rule)" }} />
          <span style={{ color: "var(--sepia-rule)", fontSize: "1.1rem" }}>✦</span>
          <span className="h-px flex-1" style={{ background: "var(--sepia-rule)" }} />
        </div>
      </header>

      {/* Prose paragraphs — one per chapter, no numbers anywhere */}
      <div className="prose-scroll">
        {book.paragraphs.map((text, idx) => (
          <div key={idx}>
            <p>{text}</p>
            {idx < book.paragraphs.length - 1 && (
              <div className="ornament-divider">— ✦ —</div>
            )}
          </div>
        ))}
      </div>

      {/* End of book ornament */}
      <div className="text-center mt-12">
        <div className="flex items-center justify-center gap-4">
          <span className="h-px flex-1" style={{ background: "var(--sepia-rule)" }} />
          <span style={{ color: "var(--sepia-rule)", fontSize: "1.2rem" }}>❧</span>
          <span className="h-px flex-1" style={{ background: "var(--sepia-rule)" }} />
        </div>
        <p className="mt-3 text-xs tracking-widest uppercase" style={{ color: "var(--ink-faint)", fontFamily: "'IM Fell English SC', serif" }}>
          End of {book.book}
        </p>
      </div>
    </article>
  );
}
