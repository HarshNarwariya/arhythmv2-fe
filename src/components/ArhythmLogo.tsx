import clsx from "clsx";

import { ARhythm_LOGO_PATH, ARhythm_LOGO_VIEWBOX } from "@/assets/arhythm-logo-path";

type ArhythmLogoProps = {
  className?: string;
  size?: number;
  title?: string;
};

/** Theme-aware logo: uses `currentColor` (set `text-foreground` or `text-accent` on parent). */
export function ArhythmLogo({ className, size = 28, title = "ARhythm" }: ArhythmLogoProps) {
  return (
    <svg
      aria-hidden={title ? undefined : true}
      className={clsx("shrink-0", className)}
      height={size}
      role={title ? "img" : "presentation"}
      viewBox={ARhythm_LOGO_VIEWBOX}
      width={size}
    >
      {title ? <title>{title}</title> : null}
      <path d={ARhythm_LOGO_PATH} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}