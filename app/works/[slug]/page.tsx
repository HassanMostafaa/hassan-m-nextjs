import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-motion";
import { notFound } from "next/navigation";
import { projects } from "@/src/data/projects";
import { Button } from "@/src/base-components/button/Button";
import { zeroPad } from "@/src/utils/helpers";

type ProjectPageProps = PageProps<"/works/[slug]">;

function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.subtitle,
    alternates: { canonical: `/works/${project.slug}` },
    openGraph: {
      title: `${project.title} | Hassan Mohamed`,
      description: project.subtitle,
      type: "website",
      images: [project.image.src],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Hassan Mohamed`,
      description: project.subtitle,
      images: [project.image.src],
    },
  };
}

export default function ProjectPage({ params }: ProjectPageProps) {
  return (
    <Suspense fallback={<ProjectLoading />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}

function ProjectLoading() {
  return (
    <main
      aria-busy="true"
      className="container flex min-h-[60vh] flex-col gap-10 py-10 sm:py-16"
    >
      <Link
        href="/works"
        className="self-start text-xs tracking-[0.14em] text-muted"
      >
        <span aria-hidden="true">←</span> ALL WORK
      </Link>
      <p role="status" className="text-sm text-muted">
        Loading project…
      </p>
      <div className="aspect-[1.65] w-full border border-border-strong bg-surface" />
    </main>
  );
}

async function ProjectContent({
  params,
}: {
  params: ProjectPageProps["params"];
}) {
  const { slug } = await params;
  const projectIndex = projects.findIndex((item) => item.slug === slug);
  const project = projects[projectIndex];

  if (!project) notFound();

  return (
    <main className="container flex flex-col gap-10 py-10 sm:gap-14 sm:py-16">
      <Link
        href="/works"
        data-motion-icon-group
        className="inline-flex self-start items-center gap-1 text-xs tracking-[0.14em] text-muted transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
      >
        <ArrowLeft trigger="parent-hover" size={14} /> ALL WORK
      </Link>

      <header className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-end">
        <div className="flex flex-col gap-5">
          <p className="text-xs tracking-[0.18em] text-brand">
            PROJECT {zeroPad(projectIndex + 1)}
          </p>
          <h1 className="max-w-4xl text-4xl leading-tight font-light text-foreground sm:text-6xl">
            {project.title}
          </h1>
          <p className="max-w-3xl text-lg leading-relaxed font-light text-muted sm:text-xl">
            {project.subtitle}
          </p>
        </div>

        <p className="border-l border-border-strong pl-5 text-base leading-relaxed text-muted">
          {project.sideText}
        </p>
      </header>

      <div className="relative aspect-[1.65] overflow-hidden border border-border-strong bg-surface">
        <Image
          src={project.image}
          alt={`${project.title} project preview`}
          fill
          priority
          sizes="(max-width: 1152px) 100vw, 1120px"
          className="object-cover"
        />
      </div>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16">
        <section
          aria-labelledby="project-overview"
          className="flex flex-col gap-5"
        >
          <p className="text-xs tracking-[0.18em] text-brand">OVERVIEW</p>
          <h2
            id="project-overview"
            className="text-2xl font-light text-foreground sm:text-3xl"
          >
            About the project
          </h2>
          <p className="max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
            {project.moreAbout}
          </p>
        </section>

        <aside className="flex flex-col gap-6">
          <section
            aria-labelledby="project-stack"
            className="flex flex-col gap-4"
          >
            <h2
              id="project-stack"
              className="text-xs tracking-[0.18em] text-brand"
            >
              TECHNOLOGY
            </h2>
            <ul className="flex flex-wrap gap-2">
              {project.stack.map((technology) => (
                <li
                  key={technology}
                  className="border border-border-strong bg-surface px-3 py-2 text-sm text-muted"
                >
                  {technology}
                </li>
              ))}
            </ul>
          </section>

          {(project.websiteLink || project.sourceLink) && (
            <section
              aria-label="Project links"
              className="flex flex-wrap gap-3"
            >
              {project.websiteLink && (
                <Button
                  href={project.websiteLink}
                  target="_blank"
                  rel="noreferrer"
                  size="sm"
                  endIcon={<ArrowUpRight trigger="parent-hover" size={14} />}
                >
                  VISIT WEBSITE
                </Button>
              )}
              {project.sourceLink && (
                <Button
                  href={project.sourceLink}
                  target="_blank"
                  rel="noreferrer"
                  size="sm"
                  variant="secondary"
                  endIcon={<ArrowUpRight trigger="parent-hover" size={14} />}
                >
                  VIEW SOURCE
                </Button>
              )}
            </section>
          )}
        </aside>
      </div>

      <nav
        aria-label="Adjacent projects"
        className="border-t border-border-strong pt-6"
      >
        {projects[projectIndex + 1] ? (
          <Link
            href={`/works/${projects[projectIndex + 1].slug}`}
            prefetch={true}
            data-motion-icon-group
            className="group flex flex-col gap-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          >
            <span className="text-xs tracking-[0.14em] text-muted">
              NEXT PROJECT
            </span>
            <span className="text-xl text-foreground transition-colors group-hover:text-brand sm:text-2xl">
              {projects[projectIndex + 1].title}{" "}
              <ArrowRight trigger="parent-hover" size={18} />
            </span>
          </Link>
        ) : (
          <Link
            href="/works"
            className="text-xs tracking-[0.14em] text-muted transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          >
            BACK TO ALL WORK
          </Link>
        )}
      </nav>
    </main>
  );
}
