// src/data/projects.ts
import type { StaticImageData } from "next/image";
import caisyImage from "@/src/assets/common/caisy.png";
import ministryOfCultureImage from "@/src/assets/common/moc.png";
import parakartImage from "@/src/assets/common/parakart.png";
import sidfImage from "@/src/assets/common/sidf.png";
import constellatioImage from "@/src/assets/common/constellatio.png";
import reactBrokenLayouterImage from "@/src/assets/common/react-broken-layouter.png";

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  stack: string[];
  websiteLink?: string;
  sourceLink?: string;
  image: StaticImageData;
  moreAbout: string;
  sideText: string;
}

export const projects: Project[] = [
  {
    slug: "sidf",
    title: "Saudi Industrial Development Fund (SIDF)",
    subtitle:
      "Reusable, bilingual frontend experiences for SIDF, delivered as part of a frontend-led engineering team.",
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "GraphQL",
      "Headless CMS",
    ],
    websiteLink: "https://sidf.gov.sa/openData",
    image: sidfImage,
    moreAbout:
      "Shipped reusable, bilingual frontend experiences for the Saudi Industrial Development Fund as part of I-O Technologies' frontend-led delivery team. The work also included the SIDF open data site, which used the React Broken Layouter utility.",
    sideText:
      "Senior Software Engineer — led delivery with a team of three frontend engineers and one backend engineer.",
  },
  {
    slug: "saudi-ministry-of-culture",
    title: "Saudi Ministry of Culture",
    subtitle:
      "A Sitecore frontend revamp across 11 cultural commissions, aligned with Saudi digital government standards.",
    stack: ["React", "Next.js", "TypeScript", "Sitecore JSS", "REST APIs"],
    image: ministryOfCultureImage,
    moreAbout:
      "Led the Sitecore frontend revamp across 11 cultural commissions. The work made content items independently addressable for analytics and restructured shared components and themes to align with Saudi Digital Government Authority standards.",
    sideText:
      "Frontend Engineer — worked on an enterprise government platform with a large content footprint.",
  },
  {
    slug: "parakart-digital-wallet",
    title: "Parakart Digital Wallet",
    subtitle:
      "A digital wallet experience with real-time transactions and account workflows.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Material UI",
      "REST APIs",
      "WebSockets",
    ],
    image: parakartImage,
    moreAbout:
      "Built most of the Next.js frontend for a digital wallet, bringing balances and currency conversion, transaction flows, WebSocket updates, receipt validation, KYC, two-factor authentication, and account security into one experience.",
    sideText:
      "Frontend Engineer — focused on the application UI, financial workflows and backend integrations.",
  },
  {
    slug: "constellatio-legal-education-platform",
    title: "Constellatio Legal Education Platform",
    subtitle:
      "A legal education portal with reusable frontend sections and flexible caisy.io content models.",
    stack: ["React", "Next.js", "TypeScript", "caisy.io", "GraphQL"],
    websiteLink: "https://constellatio.de/",
    image: constellatioImage,
    moreAbout:
      "Delivered the frontend and caisy.io CMS setup for a legal education platform. The portal uses reusable sections and components alongside flexible content models for its learning content.",
    sideText:
      "Frontend Engineer — delivered the portal experience and content management setup.",
  },
  {
    slug: "react-broken-layouter",
    title: "React Broken Layouter",
    subtitle:
      "An open-source React utility for responsive masonry layouts with automatic height estimation and column distribution.",
    stack: ["React", "TypeScript", "npm", "Responsive layout"],
    websiteLink: "https://react-broken-layouter.vercel.app/demo",
    sourceLink: "https://github.com/HassanMostafaa/react-broken-layouter",
    image: reactBrokenLayouterImage,
    moreAbout:
      "Created and published a lightweight React utility for responsive masonry-style layouts. It estimates item heights and distributes items across columns, with configurable spacing and responsive breakpoints. The utility was also used on the SIDF open data site.",
    sideText:
      "Open-source project — a reusable layout utility with TypeScript support.",
  },
  {
    slug: "caisy",
    title: "caisy Headless CMS Platform",
    subtitle:
      "Frontend product development and reusable CMS and e-commerce integration patterns.",
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "GraphQL",
      "Storybook",
      "Saleor",
    ],
    websiteLink: "https://caisy.io/",
    image: caisyImage,
    moreAbout:
      "Contributed to the development and evolution of caisy, building and maintaining product features, resolving bugs, optimizing performance, and improving components and workflows. Worked with React, Next.js, TypeScript, and GraphQL, focusing on scalable architecture, reusable components, and developer experience.",
    sideText:
      "Software Engineer — contributed to the CMS product and customer implementations.",
  },
];
