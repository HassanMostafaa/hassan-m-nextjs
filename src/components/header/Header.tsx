"use client";
import Image from "next/image";
import logo from "@/src/assets/brand/logo.svg";
import logoSmall from "@/src/assets/brand/logo-sm.svg";
import Link from "next/link";
import { Button } from "@/src/base-components/button/Button";
import { ArrowRightIcon, type ArrowRightIconHandle } from "lucide-animated";
import { useRef } from "react";

const resumeUrl =
  "https://drive.google.com/file/d/1hDzCoElBvpNFbbov0QAsEh3Zm3nSSIvx/view?usp=sharing";

const navLinks = [
  { label: "ABOUT", href: "/about" },
  { label: "WORKS", href: "/works" },
  { label: "WRITING", href: "/publications" },
];

export const Header: React.FunctionComponent = () => {
  const secondaryCTARef = useRef<ArrowRightIconHandle>(null);
  return (
    <header className="sticky top-0 z-50 container py-2 sm:py-4">
      <div className="flex min-h-15 flex-col gap-3 border border-border-strong bg-background/90 p-3 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:bg-background/45 sm:p-3">
        <div className="flex items-center justify-between sm:contents">
          <Link title="Home" href="/" aria-label="Home" className="shrink-0">
            <Image src={logo} alt="" className="hidden h-10 w-auto sm:block" />
            <Image src={logoSmall} alt="" className="h-9 w-auto sm:hidden" />
          </Link>

          <div className="flex shrink-0 items-center gap-2 sm:order-3 sm:gap-3">
            <span className="hidden sm:block">
              <Button
                href={resumeUrl}
                target="_blank"
                onMouseEnter={() => secondaryCTARef.current?.startAnimation()}
                onMouseLeave={() => secondaryCTARef.current?.stopAnimation()}
                endIcon={<ArrowRightIcon ref={secondaryCTARef} size={20} />}
                rel="noreferrer"
                variant="secondary"
              >
                RESUME
              </Button>
            </span>
            <Button href="/contact">LET’S TALK</Button>
          </div>
        </div>

        <nav
          aria-label="Main navigation"
          className="flex w-full items-center justify-between gap-3 text-xs sm:order-2 sm:w-auto sm:justify-start sm:gap-7 sm:text-sm"
        >
          {navLinks?.map(({ label, href }, index) => (
            <Link
              href={href}
              key={`${index}-${href}`}
              className="text-muted transition-colors hover:text-brand"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};
