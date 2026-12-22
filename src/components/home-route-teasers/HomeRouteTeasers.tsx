import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-motion";
import { Button } from "@/src/base-components/button/Button";
import { projects } from "@/src/data/projects";
import { publications } from "@/src/data/publications";

const featuredProjects = projects.slice(0, 2);
const featuredPublications = publications.slice(0, 2);

export function HomeRouteTeasers() {
  return (
    <div className="container flex flex-col gap-16 py-12 sm:gap-24 sm:py-20">
      <section
        aria-labelledby="home-about-heading"
        className="grid gap-6 border-t border-border-strong pt-10 sm:gap-8 sm:pt-14 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,0.65fr)] lg:items-end"
      >
        <div className="flex flex-col gap-4">
          <p className="text-xs tracking-[0.18em] text-brand">
            A LITTLE ABOUT ME
          </p>
          <h2
            id="home-about-heading"
            className="max-w-3xl text-3xl leading-tight font-light text-foreground sm:text-5xl"
          >
            Engineering thoughtful digital products from Dubai.
          </h2>
          <p className="max-w-2xl text-base leading-relaxed font-light text-muted sm:text-lg">
            I’m Hassan, a software engineer working across React, Next.js, React
            Native, headless CMS, and the systems behind reliable product
            experiences.
          </p>
        </div>
        <div className="flex flex-col gap-4 border-l border-border-strong pl-5 sm:pl-6">
          <p className="text-sm leading-relaxed text-muted">
            From architecture and frontend delivery to APIs, testing, and
            production support, I enjoy helping teams turn complex requirements
            into clear, maintainable software.
          </p>
          <Button
            href="/about"
            variant="text"
            className="self-start"
            endIcon={<ArrowUpRight size={16} trigger="parent-hover" />}
          >
            MORE ABOUT ME
          </Button>
        </div>
      </section>

      <section
        aria-labelledby="home-work-heading"
        className="flex flex-col gap-6"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-2">
            <p className="text-xs tracking-[0.18em] text-brand">
              SELECTED WORK
            </p>
            <h2
              id="home-work-heading"
              className="text-3xl font-light text-foreground sm:text-4xl"
            >
              A few things I’ve helped build.
            </h2>
          </div>
          <Button
            href="/works"
            variant="text"
            className="self-start sm:self-auto"
            endIcon={<ArrowUpRight size={16} trigger="parent-hover" />}
          >
            ALL PROJECTS
          </Button>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
          {featuredProjects.map((project, index) => (
            <Link
              key={project.slug}
              href={`/works/${project.slug}`}
              data-motion-icon-group
              className="group flex min-w-0 flex-col gap-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              <div className="relative aspect-[1.7] overflow-hidden border border-border-strong bg-surface">
                <Image
                  src={project.image}
                  alt={`${project.title} project preview`}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs tracking-[0.16em] text-brand">
                    PROJECT {String(index + 1).padStart(2, "0")}
                  </span>
                  <ArrowUpRight
                    size={16}
                    trigger="parent-hover"
                    className="shrink-0 text-muted transition-colors group-hover:text-brand"
                  />
                </div>
                <h3 className="text-xl font-medium text-foreground transition-colors group-hover:text-brand sm:text-2xl">
                  {project.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted sm:text-base">
                  {project.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="home-publications-heading"
        className="flex flex-col gap-6 border-t border-border-strong pt-10 sm:pt-14"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-2">
            <p className="text-xs tracking-[0.18em] text-brand">PUBLICATIONS</p>
            <h2
              id="home-publications-heading"
              className="text-3xl font-light text-foreground sm:text-4xl"
            >
              Notes, guides, and open source.
            </h2>
          </div>
          <Button
            href="/publications"
            variant="text"
            className="self-start sm:self-auto"
            endIcon={<ArrowUpRight size={16} trigger="parent-hover" />}
          >
            ALL PUBLICATIONS
          </Button>
        </div>

        <div className="grid gap-px border border-border-strong bg-border-strong sm:grid-cols-2">
          {featuredPublications.map((publication) => (
            <a
              key={publication.id}
              href={publication.href}
              target="_blank"
              rel="noreferrer"
              data-motion-icon-group
              className="group flex min-w-0 flex-col gap-3 bg-background p-5 transition-colors hover:bg-brand/5 sm:p-6"
            >
              <span className="text-xs tracking-[0.16em] text-brand">
                {publication.type.toUpperCase()}
              </span>
              <span className="flex items-start justify-between gap-4 text-lg font-medium text-foreground transition-colors group-hover:text-brand sm:text-xl">
                {publication.title}
                <ArrowUpRight
                  size={16}
                  trigger="parent-hover"
                  className="mt-1 shrink-0"
                />
              </span>
              <span className="text-sm leading-relaxed text-muted">
                {publication.description}
              </span>
            </a>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="home-contact-heading"
        className="relative isolate overflow-hidden border border-border-strong bg-brand/5 p-6 sm:p-10 lg:p-14"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(156,205,255,0.12),transparent_55%)]"
        />
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex max-w-2xl flex-col gap-3">
            <p className="text-xs tracking-[0.18em] text-brand">GET IN TOUCH</p>
            <h2
              id="home-contact-heading"
              className="text-3xl leading-tight font-light text-foreground sm:text-5xl"
            >
              Have something good in mind?
            </h2>
            <p className="text-base leading-relaxed text-muted sm:text-lg">
              Tell me about the project, role, or idea you’re working on.
            </p>
          </div>
          <Button
            href="/contact"
            size="lg"
            className="self-start sm:self-auto"
            endIcon={<ArrowUpRight size={18} trigger="parent-hover" />}
          >
            LET’S TALK
          </Button>
        </div>
      </section>
    </div>
  );
}
