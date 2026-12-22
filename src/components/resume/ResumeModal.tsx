"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, X } from "lucide-motion";
import { useResumeModalStore } from "@/src/store/useResumeModalStore";

// Ask built-in PDF viewers to size the page to the available viewer width.
const resumePath = "/resume.pdf#view=FitH";

export function ResumeModal() {
  const isOpen = useResumeModalStore((state) => state.isOpen);
  const closeResume = useResumeModalStore((state) => state.closeResume);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeResume();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [closeResume, isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background-deep/85 p-3 backdrop-blur-sm sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) closeResume();
      }}
    >
      <section
        id="resume-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-modal-title"
        className="flex h-[92dvh] max-h-225 w-full max-w-5xl flex-col overflow-hidden border border-border-strong bg-background shadow-2xl"
      >
        <header className="flex shrink-0 items-center justify-between gap-4 border-b border-border-strong px-4 py-3 sm:px-6">
          <h2
            id="resume-modal-title"
            className="text-sm font-medium tracking-[0.12em] text-foreground sm:text-base"
          >
            HASSAN MOHAMED · RESUME
          </h2>
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <a
              href={resumePath}
              target="_blank"
              rel="noreferrer"
              data-motion-icon-group
              className="inline-flex items-center gap-1 text-xs text-muted transition-colors hover:text-brand"
            >
              OPEN PDF <ArrowUpRight trigger="parent-hover" size={14} />
            </a>
            <button
              ref={closeButtonRef}
              type="button"
              aria-label="Close resume viewer"
              onClick={closeResume}
              className="flex size-9 items-center justify-center border border-border-strong text-muted transition-colors hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
        </header>
        <iframe
          src={resumePath}
          title="Hassan Mohamed resume PDF"
          className="min-h-0 w-full flex-1 bg-white"
        />
      </section>
    </div>
  );
}
