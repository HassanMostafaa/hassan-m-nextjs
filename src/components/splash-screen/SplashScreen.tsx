"use client";

import { useEffect, useRef, useState } from "react";

const SPLASH_TIMING = {
  introHoldDurationMs: 520,
  backgroundFadeDurationMs: 700,
  logoTravelDurationMs: 720,
  mobileNameFadeDurationMs: 200,
  overlayFadeDurationMs: 160,
  boxRevealDurationMs: 320,
  boxRevealDelayMs: 40,
  textRevealDurationMs: 220,
  textRevealDelayMs: 120,
} as const;

const LOGO_TRAVEL_EASING = "cubic-bezier(0.22, 1, 0.36, 1)";

function fadeOut(element: HTMLElement, durationMs: number) {
  return element.animate([{ opacity: 1 }, { opacity: 0 }], {
    duration: durationMs,
    easing: "linear",
    fill: "forwards",
  });
}

function slideLogoToHeader(mark: HTMLElement, headerLogo: HTMLElement) {
  const source = mark.getBoundingClientRect();
  const destination = headerLogo.getBoundingClientRect();
  const x =
    destination.left + destination.width / 2 - (source.left + source.width / 2);
  const y =
    destination.top + destination.height / 2 - (source.top + source.height / 2);

  return mark.animate(
    [
      { transform: "translate(0, 0) scale(1, 1)" },
      {
        transform: `translate(${x}px, ${y}px) scale(${destination.width / source.width}, ${destination.height / source.height})`,
      },
    ],
    {
      duration: SPLASH_TIMING.logoTravelDurationMs,
      easing: LOGO_TRAVEL_EASING,
      fill: "forwards",
    },
  );
}

export function SplashScreen() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLDivElement>(null);
  const mobileNameRef = useRef<HTMLParagraphElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const frame = window.requestAnimationFrame(() => setVisible(false));
      return () => window.cancelAnimationFrame(frame);
    }

    let cancelled = false;
    let animations: Animation[] = [];
    document.body.classList.add("splash-logo-pending");

    const timer = window.setTimeout(() => {
      const isDesktop = window.matchMedia("(min-width: 640px)").matches;
      const headerLogo = document.querySelector<HTMLElement>(
        `[data-header-logo="${isDesktop ? "desktop" : "mobile"}"]`,
      );
      const mark = markRef.current;
      const background = backgroundRef.current;

      if (!background || !overlayRef.current) return;

      animations = [
        fadeOut(background, SPLASH_TIMING.backgroundFadeDurationMs),
      ];

      if (mark && headerLogo) {
        animations.push(slideLogoToHeader(mark, headerLogo));
      }

      if (mobileNameRef.current && !isDesktop) {
        animations.push(
          fadeOut(
            mobileNameRef.current,
            SPLASH_TIMING.mobileNameFadeDurationMs,
          ),
        );
      }

      void Promise.all(animations.map((animation) => animation.finished))
        .then(() => {
          if (cancelled || !overlayRef.current) return;
          document.body.classList.remove("splash-logo-pending");
          if (mark) mark.style.visibility = "hidden";
          const fade = fadeOut(
            overlayRef.current,
            SPLASH_TIMING.overlayFadeDurationMs,
          );
          animations.push(fade);
          return fade.finished;
        })
        .then(() => {
          if (!cancelled) setVisible(false);
        })
        .catch(() => {});
    }, SPLASH_TIMING.introHoldDurationMs);

    return () => {
      cancelled = true;
      document.body.classList.remove("splash-logo-pending");
      window.clearTimeout(timer);
      animations.forEach((animation) => animation.cancel());
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[110]"
    >
      <div ref={backgroundRef} className="absolute inset-0 bg-background" />

      <div
        ref={markRef}
        className="splash-mark fixed top-[calc(50%-1.25rem)] left-1/2 aspect-[20/23] w-16 -translate-x-1/2 -translate-y-1/2 sm:top-1/2 sm:aspect-[55/24] sm:w-64"
      >
        <svg
          viewBox="0 0 55 24"
          role="presentation"
          className="hidden h-full w-full sm:block"
        >
          <path
            className="splash-logo-box"
            d="M45 7.5h-1V1H1v22h43v-4.5h1V24H0V0h45z"
            fill="#9CCDFF"
            style={{
              animationDuration: `${SPLASH_TIMING.boxRevealDurationMs}ms`,
              animationDelay: `${SPLASH_TIMING.boxRevealDelayMs}ms`,
            }}
          />
          <path
            className="splash-logo-text"
            d="M6.057 17V8.273h1.057v3.886h4.653V8.273h1.057V17h-1.057v-3.903H7.114V17zm9.24 0H14.19l3.204-8.727h1.091L21.69 17h-1.108l-2.608-7.347h-.069zm.41-3.41h4.466v.938h-4.466zm12.115-3.136A1.34 1.34 0 0 0 27.2 9.45q-.546-.358-1.338-.358-.58 0-1.015.187a1.6 1.6 0 0 0-.673.516q-.24.328-.239.746 0 .35.167.6.17.247.434.414.264.162.554.268.289.103.533.167l.886.238q.34.09.759.247.422.158.805.43.388.27.64.691.25.422.25 1.036 0 .707-.37 1.278-.366.57-1.074.908-.703.336-1.709.336-.937 0-1.623-.302a2.6 2.6 0 0 1-1.074-.844 2.4 2.4 0 0 1-.439-1.257h1.09q.044.495.333.818.294.32.742.478.451.153.971.153a2.9 2.9 0 0 0 1.087-.196q.481-.2.763-.554.28-.358.281-.835 0-.435-.243-.708a1.8 1.8 0 0 0-.64-.443 7 7 0 0 0-.856-.298l-1.073-.307q-1.023-.294-1.62-.84-.596-.545-.596-1.427 0-.734.396-1.278.4-.55 1.074-.853a3.6 3.6 0 0 1 1.513-.307q.843 0 1.5.303.656.299 1.04.818.387.52.409 1.18zm7.652 0a1.34 1.34 0 0 0-.622-1.005q-.546-.358-1.338-.358-.58 0-1.014.187a1.6 1.6 0 0 0-.674.516 1.24 1.24 0 0 0-.238.746q0 .35.166.6.17.247.435.414.264.162.553.268.29.103.533.167l.887.238q.34.09.758.247.422.158.805.43.388.27.64.691.25.422.251 1.036 0 .707-.37 1.278-.367.57-1.075.908-.703.336-1.708.336-.937 0-1.624-.302a2.6 2.6 0 0 1-1.074-.844 2.4 2.4 0 0 1-.439-1.257h1.091q.044.495.333.818.294.32.741.478.451.153.972.153a2.9 2.9 0 0 0 1.086-.196q.482-.2.763-.554.282-.358.281-.835 0-.435-.243-.708a1.8 1.8 0 0 0-.639-.443 7 7 0 0 0-.856-.298l-1.074-.307q-1.023-.294-1.62-.84-.596-.545-.596-1.427 0-.734.396-1.278.4-.55 1.074-.853a3.6 3.6 0 0 1 1.513-.307q.843 0 1.5.303.656.299 1.04.818.388.52.409 1.18zM38.712 17h-1.108l3.204-8.727H41.9L45.104 17h-1.108l-2.608-7.347h-.068zm.409-3.41h4.466v.938H39.12zm14.262-5.317V17h-1.022l-4.756-6.852h-.085V17h-1.057V8.273h1.023l4.773 6.869h.085v-6.87z"
            fill="#9CCDFF"
            style={{
              animationDuration: `${SPLASH_TIMING.textRevealDurationMs}ms`,
              animationDelay: `${SPLASH_TIMING.textRevealDelayMs}ms`,
            }}
          />
        </svg>

        <svg
          viewBox="0 0 20 23"
          role="presentation"
          className="h-full w-full sm:hidden"
        >
          <path
            className="splash-logo-box"
            d="M15 3.62h-1V2H1v20h13v-1.62h1V23H0V1h15z"
            fill="#9CCDFF"
            style={{
              animationDuration: `${SPLASH_TIMING.boxRevealDurationMs}ms`,
              animationDelay: `${SPLASH_TIMING.boxRevealDelayMs}ms`,
            }}
          />
          <path
            className="splash-logo-text"
            d="M13.532 12.276H7.934V18h-1.44V5.436h1.44v5.58h5.598v-5.58h1.44V18h-1.44z"
            fill="#9CCDFF"
            style={{
              animationDuration: `${SPLASH_TIMING.textRevealDurationMs}ms`,
              animationDelay: `${SPLASH_TIMING.textRevealDelayMs}ms`,
            }}
          />
        </svg>
      </div>

      <p
        ref={mobileNameRef}
        className="splash-mobile-name fixed top-[calc(50%+2.75rem)] left-1/2 -translate-x-1/2 text-xs tracking-[0.18em] text-brand sm:hidden"
        style={{
          animationDuration: `${SPLASH_TIMING.textRevealDurationMs}ms`,
          animationDelay: `${SPLASH_TIMING.textRevealDelayMs}ms`,
        }}
      >
        HASSAN MOHAMED
      </p>
    </div>
  );
}
