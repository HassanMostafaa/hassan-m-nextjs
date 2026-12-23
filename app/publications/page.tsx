import { ArrowUpRight, BookOpen, Share2 } from "lucide-motion";
import { Button } from "@/src/base-components/button/Button";
import {
  featuredPublications,
  publications,
  sitecoreCredentialUrl,
} from "@/src/data/publications";
import { pageMetadata } from "@/src/data/site";

export const metadata = pageMetadata(
  "Publications",
  "Articles, open-source documentation, and professional updates from Hassan Mohamed on frontend engineering, headless CMS, and e-commerce.",
  "/publications",
);

export default function PublicationsPage() {
  return (
    <main className="container flex flex-col gap-12 py-12 sm:gap-16 sm:py-20">
      <header className="flex flex-col gap-4">
        <p className="text-xs tracking-[0.18em] text-brand">
          WRITING &amp; UPDATES
        </p>
        <h1 className="text-4xl font-light text-foreground sm:text-6xl">
          Publications
        </h1>
        <p className="max-w-2xl text-base leading-relaxed font-light text-muted sm:text-lg">
          Notes and practical ideas from my work across frontend engineering,
          headless CMS, and digital commerce.
        </p>
      </header>

      <section
        aria-labelledby="featured-heading"
        className="flex flex-col gap-6"
      >
        <div className="flex flex-col gap-2">
          <p className="text-xs tracking-[0.16em] text-brand">01 / FEATURED</p>
          <h2
            id="featured-heading"
            className="text-2xl font-medium sm:text-3xl"
          >
            Features
          </h2>
        </div>

        <article className="flex flex-col gap-4 border border-brand/50 bg-brand/5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div className="flex flex-col gap-2">
            <p className="text-xs tracking-[0.16em] text-brand">
              VERIFIED ACHIEVEMENT · SITECORE · 2024
            </p>
            <h3 className="text-xl font-medium text-foreground sm:text-2xl">
              Sitecore 10 Certified Developer
            </h3>
            <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              Professional certification in Sitecore architecture, content
              management, and component development.
            </p>
          </div>
          <Button
            href={sitecoreCredentialUrl}
            target="_blank"
            rel="noreferrer"
            variant="secondary"
            className="shrink-0 self-start sm:self-auto"
            endIcon={<ArrowUpRight size={16} trigger="parent-hover" />}
          >
            VERIFY CREDENTIAL
          </Button>
        </article>

        <div className="grid gap-6">
          {featuredPublications.map((item) => (
            <article
              key={item.id}
              className="flex min-w-0 flex-col gap-5 border border-border-strong bg-surface/40 p-5 sm:p-7"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 text-xs tracking-[0.16em] text-brand">
                  <Share2 size={16} aria-hidden="true" />
                  {item.platform.toUpperCase()} POST
                </span>
                <a
                  href={item.profileUrl}
                  target="_blank"
                  rel="noreferrer"
                  data-motion-icon-group
                  className="inline-flex items-center gap-1 text-xs text-muted transition-colors hover:text-brand"
                >
                  PROFILE <ArrowUpRight size={14} trigger="parent-hover" />
                </a>
              </div>

              <div className="flex justify-center overflow-hidden rounded-sm bg-white">
                <iframe
                  src={item.embedUrl}
                  title={item.title}
                  height="800"
                  frameBorder="0"
                  allowFullScreen
                  loading="lazy"
                  className="block w-full max-w-none"
                />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="writing-heading"
        className="flex flex-col gap-6"
      >
        <div className="flex flex-col gap-2">
          <p className="text-xs tracking-[0.16em] text-brand">02 / MORE</p>
          <h2 id="writing-heading" className="text-2xl font-medium sm:text-3xl">
            More publications
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {publications.map((item) => (
            <article
              key={item.id}
              className="flex h-full flex-col gap-5 border border-border-strong bg-surface/40 p-5 sm:p-7"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 text-xs tracking-[0.16em] text-brand">
                  <BookOpen size={16} aria-hidden="true" />
                  {item.type.toUpperCase()}
                </span>
                {item.date && (
                  <span className="text-xs text-muted">
                    {item.date.toUpperCase()}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-4">
                <h3 className="text-2xl leading-snug font-medium text-foreground sm:text-3xl">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted sm:text-base">
                  {item.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-border px-3 py-1 text-xs text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <Button
                href={item.href}
                target="_blank"
                rel="noreferrer"
                variant="secondary"
                className="mt-auto self-start"
                endIcon={<ArrowUpRight size={16} trigger="parent-hover" />}
              >
                {item.linkLabel ?? "READ ARTICLE"}
              </Button>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
