import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-motion";
import { projects } from "@/src/data/projects";
import { zeroPad } from "@/src/utils/helpers";

export const metadata: Metadata = {
  title: "Selected Work",
  description:
    "Selected frontend engineering, headless CMS, and digital product projects by Hassan Mohamed.",
};

export default function WorksPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-12 sm:gap-14 sm:px-10 sm:py-20">
      <header className="flex flex-col gap-4">
        <p className="text-xs tracking-[0.18em] text-brand">PORTFOLIO</p>
        <h1 className="text-4xl font-light text-foreground sm:text-6xl">
          Selected work
        </h1>
        <p className="max-w-2xl text-base leading-relaxed font-light text-muted sm:text-lg">
          A selection of product interfaces and content platforms I have helped
          build.
        </p>
      </header>

      <section
        aria-label="Projects"
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8"
      >
        {projects.map((project, index) => (
          <article key={project.slug}>
            <Link
              href={`/works/${project.slug}`}
              prefetch={true}
              data-motion-icon-group
              className="group flex h-full flex-col gap-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              <div className="relative aspect-[1.75] overflow-hidden border border-border-strong bg-surface">
                <Image
                  src={project.image}
                  alt={`${project.title} project preview`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1152px) 50vw, 560px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs tracking-[0.16em] text-brand">
                    {zeroPad(index + 1)}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs tracking-[0.14em] text-muted transition-colors group-hover:text-brand">
                    VIEW PROJECT
                    <ArrowUpRight trigger="parent-hover" size={14} />
                  </span>
                </div>
                <h2 className="text-xl font-medium text-foreground transition-colors group-hover:text-brand sm:text-2xl">
                  {project.title}
                </h2>
                <p className="max-w-xl text-base leading-relaxed font-light text-muted">
                  {project.subtitle}
                </p>
              </div>
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}
