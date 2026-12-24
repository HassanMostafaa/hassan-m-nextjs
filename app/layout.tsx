import type { Metadata } from "next";
import { chillax } from "@/src/assets/fonts/fonts";
import "./globals.css";
import { Header } from "@/src/components/header/Header";
import { Footer } from "@/src/components/footer/Footer";
import { siteUrl } from "@/src/data/site";
import { ResumeModal } from "@/src/components/resume/ResumeModal";
import { SplashScreen } from "@/src/components/splash-screen/SplashScreen";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}#website`,
      url: siteUrl.toString(),
      name: "Hassan Mohamed",
      inLanguage: "en",
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}#person`,
      name: "Hassan Mohamed",
      url: siteUrl.toString(),
      jobTitle: "Senior Frontend & Headless CMS Engineer",
      description:
        "Software engineer in Dubai building scalable Next.js systems, headless CMS architectures, and content-driven platforms.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dubai",
        addressCountry: "AE",
      },
      sameAs: [
        "https://github.com/HassanMostafaa",
        "https://www.linkedin.com/in/hassanmostafaa/",
      ],
      knowsAbout: [
        "Frontend engineering",
        "React",
        "Next.js",
        "Headless CMS",
        "GraphQL",
        "E-commerce",
      ],
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: "Hassan Mohamed | Senior Frontend & Headless CMS Engineer",
    template: "%s | Hassan Mohamed",
  },
  description:
    "Hassan Mohamed is a senior frontend and headless CMS engineer in Dubai, UAE, building scalable React, Next.js, and content-driven platforms.",
  alternates: { canonical: "/" },
  applicationName: "Hassan Mohamed Portfolio",
  authors: [{ name: "Hassan Mohamed", url: siteUrl }],
  creator: "Hassan Mohamed",
  publisher: "Hassan Mohamed",
  category: "technology",
  keywords: [
    "Hassan Mohamed",
    "frontend engineer Dubai",
    "Next.js developer",
    "React engineer",
    "headless CMS engineer",
    "GraphQL",
    "web development",
  ],
  openGraph: {
    type: "website",
    locale: "en_AE",
    url: siteUrl,
    siteName: "Hassan Mohamed",
    title: "Hassan Mohamed | Senior Frontend & Headless CMS Engineer",
    description:
      "Senior frontend and headless CMS engineer in Dubai building scalable React, Next.js, and content-driven platforms.",
    images: [
      {
        url: new URL("/opengraph-image", siteUrl),
        width: 1200,
        height: 630,
        alt: "Hassan Mohamed — Senior Frontend and Headless CMS Engineer in Dubai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hassan Mohamed | Senior Frontend & Headless CMS Engineer",
    description:
      "Senior frontend and headless CMS engineer in Dubai building scalable React, Next.js, and content-driven platforms.",
    images: [new URL("/opengraph-image", siteUrl)],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${chillax.variable} h-full antialiased font-sans`}
    >
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        <Header />
        <SplashScreen />
        {children}
        <Footer />
        <ResumeModal />
      </body>
    </html>
  );
}
