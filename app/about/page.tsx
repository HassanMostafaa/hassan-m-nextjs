import Link from "next/link";
import { ArrowUpRight } from "lucide-motion";
import { Button } from "@/src/base-components/button/Button";
import { CredlyBadge } from "@/src/components/credly/CredlyBadge";
import { pageMetadata } from "@/src/data/site";
import { sitecoreCredentialUrl } from "@/src/data/publications";

export const metadata = pageMetadata(
  "About",
  "Learn about Hassan Mohamed’s software engineering experience, technical skills, education, and credentials.",
  "/about",
);

const experience = [
  {
    title: "Senior Software Engineer",
    company: "EvolveX Technology",
    place: "Dubai, UAE",
    dates: "2024–Present",
    details: [
      "Architect React and Next.js applications, reusable web systems, and Strapi-powered content experiences, with contributions to secure API communication and Node.js/Bun endpoints.",
      "Deliver wallet workflows across web and React Native, including multi-currency balances, conversions, transactions, transfers, deposits, withdrawals, receipt validation, KYC, 2FA, and account security.",
      "Support testing, production releases, sitemaps, robots.txt, and analytics configuration.",
    ],
  },
  {
    title: "Senior Software Engineer",
    company: "I-O Technologies",
    place: "Dubai, UAE",
    dates: "2022–2024",
    details: [
      "Led delivery of SIDF and enterprise projects, coordinating three frontend engineers and one backend engineer across React, Next.js, GraphQL, Sitecore JSS, and Strapi solutions.",
      "Built reusable CMS components and API-connected content experiences, and contributed to React Native features, backend API integration, and frontend testing.",
      "Delivered accessible, responsive digital experiences aligned with Saudi Digital Government Authority standards in collaboration with design and backend teams.",
    ],
  },
  {
    title: "Software Engineer",
    company: "Cyclus.Digital (caisy)",
    place: "Stuttgart, Germany / Remote",
    dates: "2020–2022",
    details: [
      "Built React, Next.js, TypeScript, and GraphQL features for the caisy CMS product and customer implementations, including reusable CMS and e-commerce integrations.",
      "Contributed mobile features, Node.js/Bun endpoints, frontend tests, SEO and analytics configuration, and mentored junior developers.",
      "Refactored shared code, selected SSR, SSG, or CSR to fit project needs, and published a caisy and Saleor integration guide.",
    ],
  },
  {
    title: "Remote Freelance Software Developer",
    company: "Independent",
    place: "Remote",
    dates: "2018–2020",
    details: [
      "Developed React features and React Native interfaces for client work, adding tests and contributing Node.js/Bun endpoints and API integrations.",
      "Integrated headless CMS content models into client websites and configured sitemaps, robots.txt, and analytics.",
    ],
  },
];

const skills = [
  {
    group: "Web & mobile",
    items:
      "TypeScript, JavaScript, React, Next.js, React Native, HTML, CSS, Tailwind CSS, Material UI",
  },
  {
    group: "CMS & commerce",
    items:
      "Sitecore JSS, Strapi, caisy.io, Builder.io, Contentful, Saleor, headless CMS integration",
  },
  {
    group: "Backend & data",
    items:
      "Node.js, Bun, REST APIs, GraphQL, MongoDB, Convex, PostgreSQL, Firebase, Supabase",
  },
  {
    group: "Architecture & delivery",
    items:
      "SSR, SSG, CSR, SEO, analytics, performance, accessibility, CI/CD, Git, Docker",
  },
  {
    group: "State & testing",
    items:
      "Redux Toolkit, Zustand, React Context, Jest, Puppeteer, Storybook, frontend testing",
  },
];

const credentials = [
  {
    title: "1 Million Prompters Certificate",
    organization: "2026",
    detail:
      "AI, generative AI, prompt engineering, and practical AI applications.",
    href: "https://drive.google.com/file/d/1pE_4R3QVoylpK8_aw0H3fZOb_jbG0cL9/view?usp=sharing",
  },
  {
    title: "Sitecore 10 Certified Developer",
    organization: "Sitecore · 2024",
    detail:
      "Sitecore architecture, content management, templates, layouts, and component development.",
    href: sitecoreCredentialUrl,
  },
  {
    title: "Frontend Advanced Nanodegree",
    organization: "Udacity · 2021",
    detail:
      "Advanced JavaScript, responsive web design, and interactive user interfaces.",
    href: "https://drive.google.com/file/d/1Hnhpzp08SW7SVAGDqtXhHIZR9jcI-9TG/view?usp=drive_link",
  },
];

export default function AboutPage() {
  return (
    <main className="container flex flex-col gap-16 py-12 sm:py-20">
      <section className="flex flex-col gap-10 border-b border-border-strong pb-12">
        <div className="max-w-4xl">
          <p className="text-xs text-brand">ABOUT</p>
          <h1 className="text-4xl leading-tight font-light text-foreground sm:text-6xl">
            A little about the person behind the pixels.{" "}
          </h1>
        </div>
        <p className="max-w-4xl text-lg leading-relaxed font-light text-muted sm:text-xl">
          I’m Hassan Mohamed, a software engineer with 8 years of experience
          delivering web and mobile applications across React, Next.js, React
          Native, and headless CMS platforms. I work across architecture,
          frontend delivery, backend APIs, testing, analytics, and SEO, and have
          led teams shipping products for enterprise and public-sector users.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button href="/works">SELECTED WORK</Button>
          <Button href="/contact" variant="secondary">
            CONTACT
          </Button>
        </div>
        <nav
          aria-label="Professional profiles"
          className="flex flex-wrap gap-5"
        >
          <a
            href="https://www.linkedin.com/in/hassanmostafaa/"
            target="_blank"
            rel="noreferrer"
            data-motion-icon-group
            className="inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-brand"
          >
            LinkedIn <ArrowUpRight trigger="parent-hover" size={14} />
          </a>
          <a
            href="https://github.com/HassanMostafaa"
            target="_blank"
            rel="noreferrer"
            data-motion-icon-group
            className="inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-brand"
          >
            GitHub <ArrowUpRight trigger="parent-hover" size={14} />
          </a>
          <a
            href="mailto:hassan.mostafa2251@gmail.com"
            data-motion-icon-group
            className="inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-brand"
          >
            Email <ArrowUpRight trigger="parent-hover" size={14} />
          </a>
        </nav>
      </section>

      <section
        aria-labelledby="experience-heading"
        className="flex flex-col gap-8 sm:gap-10"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-3">
            <p className="text-xs tracking-[0.18em] text-brand">EXPERIENCE</p>
            <h2
              id="experience-heading"
              className="text-3xl font-light text-foreground sm:text-4xl"
            >
              Where I’ve worked
            </h2>
          </div>
          <p className="self-start border border-border-strong bg-brand/5 px-3 py-2 text-xs tracking-[0.12em] text-muted sm:self-auto">
            8 YEARS · 4 ROLES
          </p>
        </div>

        <ol className="flex flex-col gap-4 sm:gap-5">
          {experience.map((role, index) => (
            <li
              key={`${role.company}-${role.dates}`}
              className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 sm:grid-cols-[3.5rem_minmax(0,1fr)] sm:gap-5"
            >
              <div className="flex flex-col items-center gap-3 pt-1">
                <span className="flex size-9 items-center justify-center border border-border-strong bg-background text-xs tracking-[0.1em] text-brand sm:size-11">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {index < experience.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="w-px flex-1 bg-border-strong"
                  />
                )}
              </div>

              <article className="flex flex-col gap-5 border border-border-strong bg-brand/5 p-5 sm:gap-6 sm:p-7">
                <header className="flex flex-col gap-3 border-b border-border-strong pb-5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex flex-col gap-2">
                    <h3 className="text-lg font-medium text-foreground sm:text-xl">
                      {role.title}
                    </h3>
                    <p className="text-base text-brand">{role.company}</p>
                    <p className="text-sm text-muted">{role.place}</p>
                  </div>
                  <span className="self-start border border-border-strong px-3 py-2 text-xs tracking-[0.1em] text-muted">
                    {role.dates}
                  </span>
                </header>

                <ul className="flex flex-col gap-3 text-sm leading-relaxed text-muted sm:text-base">
                  {role.details.map((detail) => (
                    <li
                      key={detail}
                      className="relative pl-5 before:absolute before:top-3 before:left-0 before:size-1.5 before:rounded-full before:bg-brand"
                    >
                      {detail}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="skills-heading" className="flex flex-col gap-8">
        <div className="flex flex-col gap-3">
          <p className="text-xs tracking-[0.18em] text-brand">TOOLKIT</p>
          <h2
            id="skills-heading"
            className="text-3xl font-light text-foreground sm:text-4xl"
          >
            Skills & technologies
          </h2>
        </div>
        <dl className="grid gap-2  sm:grid-cols-2">
          {skills.map((skill) => (
            <div
              key={skill.group}
              className="flex flex-col gap-3 border border-border-strong bg-background p-5 sm:p-7"
            >
              <dt className="text-base font-medium text-foreground">
                {skill.group}
              </dt>
              <dd className="text-sm leading-relaxed text-muted sm:text-base">
                {skill.items}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="grid gap-16 lg:grid-cols-2 lg:gap-20">
        <section
          aria-labelledby="education-heading"
          className="flex flex-col gap-7"
        >
          <div className="flex flex-col gap-3">
            <p className="text-xs tracking-[0.18em] text-brand">EDUCATION</p>
            <h2
              id="education-heading"
              className="text-3xl font-light text-foreground sm:text-4xl"
            >
              Foundations
            </h2>
          </div>
          <div className="flex flex-col gap-3 border-l border-border-strong pl-5">
            <h3 className="text-lg font-medium text-foreground">
              Bachelor of Computer Science
            </h3>
            <p className="text-sm text-brand">
              New Cairo Academy · Cairo, Egypt · 2016–2020
            </p>
            <p className="text-base leading-relaxed text-muted">
              Studied software engineering, data structures, algorithms,
              database management, and object-oriented programming, building a
              foundation in programming and software design.
            </p>
          </div>
        </section>

        <section
          aria-labelledby="languages-heading"
          className="flex flex-col gap-7"
        >
          <div className="flex flex-col gap-3">
            <p className="text-xs tracking-[0.18em] text-brand">LANGUAGES</p>
            <h2
              id="languages-heading"
              className="text-3xl font-light text-foreground sm:text-4xl"
            >
              Communication
            </h2>
          </div>
          <ul className="flex flex-wrap gap-3">
            {["Arabic · Native", "English · Fluent"].map((language) => (
              <li
                key={language}
                className="border border-border-strong bg-surface px-4 py-3 text-base text-muted"
              >
                {language}
              </li>
            ))}
          </ul>
        </section>
      </section>

      <section
        aria-labelledby="credentials-heading"
        className="flex flex-col gap-8"
      >
        <div className="flex flex-col gap-3">
          <p className="text-xs tracking-[0.18em] text-brand">
            CONTINUOUS LEARNING
          </p>
          <h2
            id="credentials-heading"
            className="text-3xl font-light text-foreground sm:text-4xl"
          >
            Credentials & writing
          </h2>
        </div>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col divide-y divide-border-strong border-y border-border-strong">
            {credentials.map((credential) => (
              <article
                key={credential.title}
                className="flex flex-col gap-2 py-5"
              >
                <a
                  href={credential.href}
                  target="_blank"
                  rel="noreferrer"
                  data-motion-icon-group
                  className="inline-flex items-center gap-1 text-base font-medium text-foreground transition-colors hover:text-brand"
                >
                  {credential.title}{" "}
                  <ArrowUpRight trigger="parent-hover" size={16} />
                </a>
                <p className="text-sm text-brand">{credential.organization}</p>
                <p className="text-sm leading-relaxed text-muted">
                  {credential.detail}
                </p>
                {credential.title === "Sitecore 10 Certified Developer" && (
                  <div className="mt-2 flex flex-col gap-2 self-start">
                    <p className="text-xs tracking-[0.12em] text-muted">
                      CREDLY VERIFIED BADGE
                    </p>
                    <CredlyBadge className="block h-[270px] w-[150px] shrink-0" />
                  </div>
                )}
              </article>
            ))}
          </div>

          <div className="flex flex-col divide-y divide-border-strong border-y border-border-strong">
            <article className="flex flex-col gap-2 py-5">
              <a
                href="https://caisy.io/blog/headless-ecommerce"
                target="_blank"
                rel="noreferrer"
                data-motion-icon-group
                className="inline-flex items-center gap-1 text-base font-medium text-foreground transition-colors hover:text-brand"
              >
                Headless E-Commerce with caisy.io and Saleor
                <ArrowUpRight trigger="parent-hover" size={16} />
              </a>
              <p className="text-sm text-brand">caisy.io · 2023</p>
              <p className="text-sm leading-relaxed text-muted">
                A technical guide to connecting caisy CMS and Saleor with
                GraphQL, content modeling, dynamic rendering, product data,
                localization, and SEO.
              </p>
            </article>
            <article className="flex flex-col gap-2 py-5">
              <Link
                href="/works/react-broken-layouter"
                data-motion-icon-group
                className="inline-flex items-center gap-1 text-base font-medium text-foreground transition-colors hover:text-brand"
              >
                React Broken Layouter{" "}
                <ArrowUpRight trigger="parent-hover" size={16} />
              </Link>
              <p className="text-sm text-brand">
                React · TypeScript · Open source
              </p>
              <p className="text-sm leading-relaxed text-muted">
                A published utility for responsive masonry layouts, with
                automatic height estimation, column distribution, spacing, and
                responsive breakpoints.
              </p>
              <div className="flex flex-wrap gap-4 text-sm">
                <a
                  href="https://react-broken-layouter.vercel.app/docs"
                  target="_blank"
                  rel="noreferrer"
                  data-motion-icon-group
                  className="inline-flex items-center gap-1 text-brand hover:text-brand-hover"
                >
                  Documentation{" "}
                  <ArrowUpRight trigger="parent-hover" size={14} />
                </a>
                <a
                  href="https://www.npmjs.com/package/react-broken-layouter"
                  target="_blank"
                  rel="noreferrer"
                  data-motion-icon-group
                  className="inline-flex items-center gap-1 text-brand hover:text-brand-hover"
                >
                  npm package <ArrowUpRight trigger="parent-hover" size={14} />
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
