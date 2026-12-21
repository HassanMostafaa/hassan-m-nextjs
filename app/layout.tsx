import type { Metadata } from "next";
import { chillax } from "@/src/assets/fonts/fonts";
import "./globals.css";
import { Header } from "@/src/components/header/Header";
import { Footer } from "@/src/components/footer/Footer";

export const metadata: Metadata = {
  title: {
    default: "Hassan Mohamed | Senior Software Engineer",
    template: "%s | Hassan Mohamed",
  },
  description:
    "Hassan Mohamed is a software engineer in Dubai building web and mobile products with React, Next.js, and headless CMS platforms.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${chillax.variable} h-full antialiased font-sans`}
    >
      <body className="flex min-h-full flex-col">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
