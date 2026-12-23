export interface FeaturedPublication {
  id: string;
  platform: string;
  title: string;
  embedUrl: string;
  profileUrl: string;
}

export interface Publication {
  id: string;
  type: string;
  title: string;
  description: string;
  date?: string;
  href: string;
  tags: string[];
  linkLabel?: string;
}

export const sitecoreCredentialUrl =
  "https://www.credly.com/badges/4341bc27-14ee-4e76-8ae4-03bf4b9f7ee5/public_url";

export const featuredPublications: FeaturedPublication[] = [
  {
    id: "linkedin-featured-post",
    platform: "LinkedIn",
    title: "Hassan Mohamed’s LinkedIn post",
    embedUrl:
      "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7540140207459950593",
    profileUrl: "https://www.linkedin.com/in/hassanmostafaa/",
  },
];

export const publications: Publication[] = [
  {
    id: "headless-ecommerce-caisy-saleor",
    type: "Article",
    title: "Headless E-Commerce Guide: caisy and Saleor",
    description:
      "A practical look at combining caisy’s flexible content modeling with Saleor’s GraphQL commerce platform to build customizable, content-rich e-commerce experiences.",
    date: "August 2023",
    href: "https://caisy.io/blog/headless-ecommerce",
    tags: ["caisy", "Saleor", "Headless CMS", "GraphQL"],
    linkLabel: "READ ARTICLE",
  },
  {
    id: "react-broken-layouter-docs",
    type: "Open source docs",
    title: "React Broken Layouter",
    description:
      "Explore the docs for my lightweight React utility for responsive masonry layouts, with automatic height estimation and flexible column distribution.",
    href: "https://react-broken-layouter.vercel.app/docs",
    tags: ["React", "TypeScript", "Responsive layout", "Open source"],
    linkLabel: "EXPLORE DOCS",
  },
];
