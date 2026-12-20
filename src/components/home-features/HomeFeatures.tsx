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
      href: "/",
    },
  },
  {
    title: "Headless CMS",
    subtitle:
      "Content modeling and integrations across caisy, Strapi, Sitecore JSS, Saleor, and GraphQL-driven platforms.",
    button: {
      text: "MORE CMS",
      href: "/",
    },
  },
  {
    title: "Delivery & Quality",
    subtitle:
      "Rendering strategy, responsive delivery, SEO, testing, CI/CD, and production support across complex product teams.",
    button: {
      text: "ABOUT QUALITY",
      href: "/",
    },
  },
];

export const HomeFeatures = () => {
  return (
    <div className="flex gap-6 container">
      {items?.map((card, index: number) => {
        return (
          <SimpleCard index={index} showCardNumber key={index} {...card} />
        );
      })}
    </div>
  );
};
