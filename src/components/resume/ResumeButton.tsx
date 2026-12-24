"use client";

import type { MouseEventHandler, ReactNode } from "react";
import { Button } from "@/src/base-components/button/Button";
import { useResumeModalStore } from "@/src/store/useResumeModalStore";

interface ResumeButtonProps {
  children?: ReactNode;
  variant?: "primary" | "secondary" | "text";
  size?: "sm" | "md" | "lg";
  className?: string;
  endIcon?: ReactNode;
  onMouseEnter?: MouseEventHandler<HTMLButtonElement>;
  onMouseLeave?: MouseEventHandler<HTMLButtonElement>;
}

export function ResumeButton({
  children = "RÉSUME",
  variant = "secondary",
  size = "md",
  className,
  endIcon,
  onMouseEnter,
  onMouseLeave,
}: ResumeButtonProps) {
  const openResume = useResumeModalStore((state) => state.openResume);

  return (
    <Button
      type="button"
      aria-haspopup="dialog"
      aria-controls="resume-modal"
      onClick={openResume}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      variant={variant}
      size={size}
      className={className}
      endIcon={endIcon}
    >
      {children}
    </Button>
  );
}
