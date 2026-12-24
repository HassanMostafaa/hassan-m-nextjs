"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

export default function ResumePdfViewer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pageCount, setPageCount] = useState(0);
  const [pageWidth, setPageWidth] = useState(0);
  const [error, setError] = useState(false);

  const updateWidth = useCallback(() => {
    if (!containerRef.current) return;
    setPageWidth(
      Math.max(0, Math.floor(containerRef.current.clientWidth - 32)),
    );
  }, []);

  useEffect(() => {
    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [updateWidth]);

  return (
    <div
      ref={containerRef}
      className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-background-deep px-2 py-4 sm:px-4"
    >
      {error ? (
        <div className="flex min-h-64 flex-col items-center justify-center gap-3 px-5 text-center">
          <p className="text-sm text-muted-foreground">
            The RÉSUME could not be displayed.
          </p>
          <a
            className="text-sm text-brand underline underline-offset-4"
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Open the PDF in your browser
          </a>
        </div>
      ) : (
        <Document
          file="/resume.pdf"
          onLoadSuccess={({ numPages }) => setPageCount(numPages)}
          onLoadError={() => setError(true)}
          loading={
            <div className="flex min-h-64 items-center justify-center text-sm text-muted-foreground">
              Loading RÉSUME…
            </div>
          }
          error={null}
          className="flex flex-col items-center gap-4"
        >
          {pageWidth > 0 &&
            Array.from({ length: pageCount }, (_, index) => (
              <Page
                key={`resume-page-${index + 1}`}
                pageNumber={index + 1}
                width={pageWidth}
                renderTextLayer={false}
                renderAnnotationLayer={false}
                className="max-w-full overflow-hidden bg-white shadow-lg"
              />
            ))}
        </Document>
      )}
    </div>
  );
}
