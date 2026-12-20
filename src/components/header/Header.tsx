"use client";
import Image from "next/image";
import logo from "@/src/assets/brand/logo.svg";
import Link from "next/link";
import { Button } from "@/src/base-components/button/Button";
import { ArrowRightIcon, type ArrowRightIconHandle } from "lucide-animated";
import { useRef } from "react";

const resumeUrl =
  "https://drive.google.com/file/d/1hDzCoElBvpNFbbov0QAsEh3Zm3nSSIvx/view?usp=sharing";

export const Header: React.FunctionComponent = () => {
  const secondaryCTARef = useRef<ArrowRightIconHandle>(null);
  return (
    <header className="mx-auto w-full max-w-150 p-4 sm:p-6">
      <div className="flex min-h-15 items-center justify-between gap-2 border border-border-strong bg-background/50 p-2 sm:p-3">
        <Link title="Home" href="/" aria-label="Home">
          <Image src={logo} alt="Hassan-Logo" className="h-10 w-auto" />
        </Link>

        <nav
          aria-label="Main navigation"
          className="flex items-center gap-3 sm:gap-7"
        >
          <Link
            href="/about"
            className=" text-muted transition-colors hover:text-brand "
          >
            ABOUT
          </Link>
          <Link
            href="https://hassan-m.framer.website/work"
            className=" text-muted transition-colors hover:text-brand "
          >
            WORK
          </Link>
        </nav>

        {/* CTAs */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Button
            href={resumeUrl}
            target="_blank"
            onMouseEnter={() => secondaryCTARef.current?.startAnimation()}
            onMouseLeave={() => secondaryCTARef.current?.stopAnimation()}
            endIcon={<ArrowRightIcon ref={secondaryCTARef} size={20} />}
            rel="noreferrer"
            variant="secondary"
          >
            <span className="sm:hidden">CV</span>
            <span className="hidden sm:inline">RESUME</span>
          </Button>
          <Button href="https://hassan-m.framer.website/contact">
            LET’S TALK
          </Button>
        </div>
      </div>
    </header>
  );
};
