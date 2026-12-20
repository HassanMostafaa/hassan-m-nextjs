import Link from "next/link";
import { ArrowLeft } from "lucide-motion";

export default function ProjectNotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] w-full max-w-6xl flex-col items-start justify-center gap-5 px-6 py-16 sm:px-10">
      <p className="text-xs tracking-[0.18em] text-brand">404 · PROJECT NOT FOUND</p>
      <h1 className="text-3xl font-light text-foreground sm:text-5xl">
        This project is unavailable.
      </h1>
      <p className="max-w-xl text-base leading-relaxed text-muted">
        The project may have moved, or the address may be incorrect.
      </p>
      <Link
        href="/works"
        data-motion-icon-group
        className="inline-flex items-center gap-1 text-xs tracking-[0.14em] text-brand transition-colors hover:text-brand-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
      >
        <ArrowLeft trigger="parent-hover" size={14} /> VIEW ALL WORK
      </Link>
    </main>
  );
}
