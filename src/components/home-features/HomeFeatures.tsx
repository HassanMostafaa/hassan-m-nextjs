import { SimpleCard } from "@/src/base-components/simple-card/SimpleCard";
import React from "react";

interface IItem {
  title: string;
  subtitle: string;
  button?: {
    text: string;
    href: string;
  };
}

const items: IItem[] = [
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
  {
    title: "Delivery & Quality",
    subtitle:
      "Rendering strategy, responsive delivery, SEO, testing, CI/CD, and production support across complex product teams.",
    button: {
      text: "ABOUT QUALITY",
      href: "/about",
    },
  },
];

export const HomeFeatures = () => {
  return (
    <section
      id="services"
      aria-label="Capabilities"
      className="container grid gap-5 pt-12 sm:grid-cols-2 sm:gap-6 sm:pt-16 lg:grid-cols-3"
    >
      {items?.map((card, index: number) => {
        return (
          <SimpleCard index={index} showCardNumber key={index} {...card} />
        );
      })}
    </section>
  );
};
