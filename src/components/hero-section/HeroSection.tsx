"use client";
import type { FunctionComponent } from "react";
import Image, { type StaticImageData } from "next/image";
import { MapPinIcon } from "lucide-animated";
import { Button } from "@/src/base-components/button/Button";
import { ArrowDown } from "lucide-motion";

interface IHeroSectionProps {
  greeting?: string;
  title?: string;
  subtitle?: string;
  portrait?: StaticImageData;
  portraitAlt?: string;
  button?: {
    text: string;
    href: string;
  };
  showLocation?: boolean;
  titleClassName?: string;
}

export const HeroSection: FunctionComponent<IHeroSectionProps> = ({
  button,
  greeting,
  showLocation = false,
  subtitle,
  title,
  portrait,
  portraitAlt = "Portrait of Hassan Mohamed",
  titleClassName = "",
}) => {
  const layoutClasses = portrait
    ? "grid min-h-[60vh] grid-cols-1 items-center gap-8 py-10 md:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] md:gap-10 lg:gap-16"
    : "flex min-h-[60vh] flex-col items-center justify-center gap-6 py-10 text-center";

  return (
    <section id="top" className={`container ${layoutClasses}`}>
      <div
        className={`flex flex-col gap-3 md:gap-6 ${portrait ? "items-start text-left" : "items-center text-center"}`}
      >
        {showLocation && (
          <div
            className={`flex items-center gap-3 text-muted ${portrait ? "justify-start" : "justify-center"}`}
          >
            <MapPinIcon
              aria-hidden="true"
              size={20}
              className="shrink-0 text-brand"
            />
            <span className="text-sm font-light sm:text-lg">
              Dubai, United Arab Emirates
            </span>
          </div>
        )}

        {greeting ? (
          <h1 className="text-3xl md:text-4xl leading-tight font-light text-foreground">
            {greeting}
          </h1>
        ) : (
          title && (
            <h1
              className={`max-w-3xl text-3xl leading-tight font-light text-brand sm:text-4xl lg:text-5xl ${titleClassName}`}
            >
              {title}
            </h1>
          )
        )}

        {(title || subtitle) && (
          <div className="flex flex-col gap-4">
            {title && greeting && (
              <h2
                className={`max-w-3xl text-3xl leading-tight font-light text-brand sm:text-4xl lg:text-5xl ${titleClassName}`}
              >
                {title}
              </h2>
            )}

            {subtitle && (
              <p className="max-w-2xl text-base leading-relaxed font-light text-muted sm:text-lg lg:text-xl">
                {subtitle}
              </p>
            )}
          </div>
        )}

        {button && (
          <Button
            href={button.href}
            variant="text"
            startIcon={
              <div className="rounded-full border border-border bg-brand/10 p-2">
                <ArrowDown trigger="parent-hover" size={20} />
              </div>
            }
          >
            <span className="text-xs font-normal tracking-[0.14em]">
              {button.text.toUpperCase()}
            </span>
          </Button>
        )}
      </div>

      {portrait && (
        <div className="relative mx-auto aspect-square w-full max-w-sm md:max-w-none">
          <div
            aria-hidden="true"
            className="absolute inset-[8%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(156,205,255,0.22)_0%,rgba(156,205,255,0.08)_42%,transparent_72%)] blur-2xl"
          />
          <Image
            src={portrait}
            alt={portraitAlt}
            fill
            preload
            sizes="(max-width: 767px) 90vw, (max-width: 1152px) 42vw, 480px"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(to right, #07111f 0%, transparent 14%), linear-gradient(to left, #07111f 0%, transparent 14%), linear-gradient(to bottom, #07111f 0%, transparent 14%), linear-gradient(to top, #07111f 0%, transparent 14%)",
            }}
          />
        </div>
      )}
    </section>
  );
};
