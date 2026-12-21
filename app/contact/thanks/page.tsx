import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-motion";
import { Button } from "@/src/base-components/button/Button";

export const metadata: Metadata = {
  title: "Message Sent",
  robots: { index: false, follow: true },
  alternates: { canonical: "/contact/thanks" },
};

export default function ContactThanksPage() {
  return (
    <main className="container flex min-h-[60vh] flex-col items-start justify-center gap-6 py-16">
      <p className="text-xs tracking-[0.18em] text-brand">MESSAGE SENT</p>
      <div className="flex max-w-2xl flex-col gap-4">
        <h1 className="text-3xl leading-tight font-light text-foreground sm:text-5xl">
          Thanks for reaching out.
        </h1>
        <p className="max-w-xl text-base leading-relaxed font-light text-muted sm:text-lg">
          Your message was submitted successfully. I’ll be in touch soon.
        </p>
      </div>
      <div className="flex flex-wrap gap-3">
        <Button href="/">HOME</Button>
        <Button
          href="/contact"
          variant="secondary"
          endIcon={<ArrowUpRight trigger="parent-hover" size={16} />}
        >
          SEND ANOTHER MESSAGE
        </Button>
      </div>
    </main>
  );
}
