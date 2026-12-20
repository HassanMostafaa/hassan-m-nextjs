import type { ButtonHTMLAttributes, MouseEventHandler, ReactNode } from "react";
import Link from "next/link";

type ButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "onMouseEnter" | "onMouseLeave"
> & {
  href?: string;
  target?: string;
  rel?: string;
  variant?: "primary" | "secondary" | "text";
  size?: "sm" | "md" | "lg";
  isSquare?: boolean;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  onMouseEnter?: MouseEventHandler<HTMLElement>;
  onMouseLeave?: MouseEventHandler<HTMLElement>;
};

export const Button = ({
  href,
  target,
  rel,
  variant = "primary",
  size = "md",
  isSquare = false,
  startIcon,
  endIcon,
  onMouseEnter,
  onMouseLeave,
  className = "",
  children,
  type = "button",
  ...props
}: ButtonProps) => {
  const classes = [
    "inline-flex shrink-0 items-center justify-center gap-2 font-medium tracking-[0.1em] transition-colors ",
    size === "sm" && "h-8 px-3 text-xs",
    size === "md" && "h-10 px-4 text-xs sm:tracking-[0.14em]",
    size === "lg" && "h-12 px-5 text-xs sm:text-sm",
    isSquare && "aspect-square !px-0",
    variant === "primary" &&
      "bg-brand text-foreground-inverted hover:bg-brand-hover",
    variant === "secondary" &&
      "border-1 border-brand-dark bg-brand/5 text-muted hover:text-brand",
    variant === "text" && "text-muted w-fit p-0! hover:text-brand",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {startIcon}
      {children}
      {endIcon}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        target={target}
        data-motion-icon-group
        rel={rel}
        className={classes}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      data-motion-icon-group
      type={type}
      className={classes}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      {...props}
    >
      {content}
    </button>
  );
};
