import type { Metadata } from "next";

export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://hassan-m.vercel.app",
);

export function absoluteUrl(pathname: string) {
  return new URL(pathname.replace(/^\/?/, "/"), siteUrl).toString();
}

export function pageMetadata(
  title: string,
  description: string,
  pathname: string,
): Metadata {
  const fullTitle = `${title} | Hassan Mohamed`;
  const image = {
    url: absoluteUrl("/opengraph-image"),
    width: 1200,
    height: 630,
    alt: "Hassan Mohamed — Senior Frontend and Headless CMS Engineer in Dubai",
  };

  return {
    title,
    description,
    alternates: { canonical: pathname },
    openGraph: {
      type: "website",
      url: absoluteUrl(pathname),
      siteName: "Hassan Mohamed",
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image.url],
    },
  };
}
