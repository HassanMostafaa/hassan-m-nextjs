"use client";
import type { FunctionComponent } from "react";
import { MapPinIcon } from "lucide-animated";
import { Button } from "@/src/base-components/button/Button";
import { ArrowDown } from "lucide-motion";

interface IHeroSectionProps {
  title?: string;
  subtitle?: string;
  button?: {
    text: string;
    href: string;
  };
  showLocation?: boolean;
  titleClassName?: string;
}

export const HeroSection: FunctionComponent<IHeroSectionProps> = ({
  button,
  showLocation = false,
  subtitle,
  title,
  titleClassName = "",
}) => {
  return (
    <section
      id="top"
      className="flex min-h-[60vh] container flex-col items-center justify-center gap-6 py-10 text-center sm:gap-6 sm:px-10"
    >
      {showLocation && (
        <div className="flex items-center justify-center gap-3 text-muted">
          <MapPinIcon
            aria-hidden="true"
            size={20}
            className="shrink-0 text-brand"
          />
          <span className="text-base font-light sm:text-lg">
            Dubai, United Arab Emirates
          </span>
        </div>
      )}

      {(title || subtitle) && (
        <div className="flex flex-col items-center gap-6">
          {title && (
            <h1
              className={`max-w-5xl text-3xl font-light text-brand sm:text-5xl md:text-7xl ${titleClassName}`}
            >
              {title}
            </h1>
          )}

          {subtitle && (
            <p className="max-w-3xl text-base leading-relaxed font-light text-muted sm:text-xl md:text-2xl">
              {subtitle}
            </p>
          )}
        </div>
      )}

      {button && (
        <Button
          href={button?.href}
          variant="text"
          startIcon={
            <div
              data-motion-icon-group
              className="rounded-full border border-border bg-brand/10 p-2"
            >
              <ArrowDown trigger="parent-hover" size={20} />
            </div>
          }
        >
          <span className="text-xs font-normal tracking-[0.14em]">
            {button.text.toUpperCase()}
          </span>
        </Button>
      )}
    </section>
  );
};
