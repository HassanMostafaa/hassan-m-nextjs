import Image from "next/image";
import Link from "next/link";
import Marquee from "react-fast-marquee";
import {
  ArrowUpRight,
  Astroid,
  AudioWaveform,
  Barcode,
  CodeXml,
  Cpu,
} from "lucide-motion";
import { Button } from "@/src/base-components/button/Button";
import logo from "@/src/assets/brand/logo.svg";

const resumeUrl =
  "https://drive.google.com/file/d/1hDzCoElBvpNFbbov0QAsEh3Zm3nSSIvx/view?usp=sharing";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/HassanMostafaa" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/hassanmostafaa/" },
];

const marqueeItems = [
  { text: "Next.js systems", Icon: Barcode },
  { text: "Headless CMS", Icon: CodeXml },
  { text: "Accessible interfaces", Icon: Astroid },
  { text: "Content platforms", Icon: AudioWaveform },
  { text: "Frontend engineering", Icon: Cpu },
];

function MarqueeItem({ text, Icon }: { text: string; Icon: typeof Barcode }) {
  return (
    <span className="flex items-center gap-5 px-5 text-xs font-medium tracking-[0.12em] text-muted sm:gap-7 sm:px-7 sm:text-sm">
      <Icon size={18} trigger="parent-hover" aria-hidden="true" />
      {text}
    </span>
  );
}

export function Footer() {
  return (
    <footer className="mt-auto overflow-hidden border-t border-border-strong bg-background">
      <div
        data-motion-icon-group
        aria-label="Portfolio focus areas"
        className="border-b border-border bg-brand/5 py-3"
      >
        <Marquee
          autoFill
          speed={32}
          gradient
          gradientColor="#07111f"
          gradientWidth={48}
          pauseOnHover
          aria-label={undefined}
        >
          {marqueeItems.map((item) => (
            <MarqueeItem key={item.text} text={item.text} Icon={item.Icon} />
          ))}
        </Marquee>
      </div>

      <div className="container flex flex-col gap-10 py-10 sm:py-14 lg:gap-12 lg:py-16">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col items-start gap-5">
            <Link href="/" aria-label="Hassan Mohamed, home">
              <Image
                src={logo}
                alt="Hassan Mohamed"
                className="h-12 w-auto sm:h-14"
                priority={false}
              />
            </Link>
            <p className="max-w-md text-sm leading-relaxed text-muted">
              Senior Frontend &amp; Headless CMS Engineer building scalable,
              content-driven experiences from Dubai.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              href={resumeUrl}
              target="_blank"
              rel="noreferrer"
              variant="secondary"
              endIcon={<ArrowUpRight size={16} trigger="parent-hover" />}
            >
              RESUME
            </Button>
            {socialLinks.map(({ label, href }) => (
              <Button
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                variant="text"
                className="border border-border-strong px-3! py-2!"
                endIcon={<ArrowUpRight size={16} trigger="parent-hover" />}
              >
                {label.toUpperCase()}
              </Button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-border pt-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© Hassan Mohamed. All rights reserved.</p>
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-5 gap-y-2"
          >
            <Link className="transition-colors hover:text-brand" href="/about">
              About
            </Link>
            <Link className="transition-colors hover:text-brand" href="/works">
              Works
            </Link>
            <Link
              className="transition-colors hover:text-brand"
              href="/contact"
            >
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
