import { ArrowUpRight } from "lucide-motion";
import { Button } from "@/src/base-components/button/Button";
import { SimpleCard } from "@/src/base-components/simple-card/SimpleCard";
import { CredlyBadge } from "@/src/components/credly/CredlyBadge";
import { sitecoreCredentialUrl } from "@/src/data/publications";
import { zeroPad } from "@/src/utils/helpers";

const items = [
  {
    title: "Frontend Systems",
    subtitle:
      "Reusable React and Next.js interfaces engineered for performance, accessibility, and long-term maintainability.",
    button: {
      text: "FIND MORE",
      href: "/works",
    },
  },
  {
    title: "Headless CMS",
    subtitle:
      "Content modeling and integrations across caisy, Strapi, Sitecore JSS, Saleor, and GraphQL-driven platforms.",
    button: {
      text: "MORE CMS",
      href: "/publications",
    },
  },
];

export function HomeFeatures() {
  return (
    <div className="container flex flex-col gap-5 sm:gap-6">
      <section
        id="services"
        aria-label="Capabilities"
        className="grid gap-5 pt-12 sm:grid-cols-2 sm:gap-6 sm:pt-16"
      >
        {items.map((card, index) => (
          <SimpleCard index={index} showCardNumber key={index} {...card} />
        ))}
      </section>

      <article className="flex flex-col gap-5 border border-border-strong bg-brand/5 p-5 sm:gap-6 sm:p-8">
        <p className="text-xs tracking-[0.14em] text-brand">
          {zeroPad(3)} / PROFESSIONAL ACHIEVEMENT · SITECORE · 2024
        </p>

        <div className="grid gap-6 sm:grid-cols-[150px_minmax(0,1fr)] sm:items-stretch sm:gap-8">
          <div className="flex relative justify-center sm:justify-start border border-border overflow-hidden">
            <CredlyBadge className="block  z-2 relative shrink-0" />
          </div>

          <header className="flex h-full flex-col justify-between gap-6">
            <div className="flex flex-col gap-3">
              <h2 className="text-xl font-medium tracking-[0.08em] text-foreground uppercase sm:text-2xl">
                Content Architecture &amp; Sitecore 10
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                Certified in Sitecore 10 with hands-on experience shaping
                content architecture, templates, layouts, and reusable JSS
                components for scalable, API-driven digital experiences.
              </p>
            </div>
            <Button
              href={sitecoreCredentialUrl}
              target="_blank"
              rel="noreferrer"
              variant="secondary"
              className="shrink-0 self-start"
              endIcon={<ArrowUpRight size={16} trigger="parent-hover" />}
            >
              VERIFY ON CREDLY
            </Button>
          </header>
        </div>
      </article>
    </div>
  );
}
