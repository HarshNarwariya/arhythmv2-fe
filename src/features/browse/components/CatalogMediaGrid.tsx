import clsx from "clsx";
import type { ReactNode } from "react";

type CatalogMediaGridProps = {
  ariaLabel: string;
  children: ReactNode;
  className?: string;
};

/**
 * Spotify-style grid: `auto-fill` + `minmax` on available width (see `.catalog-browse-grid`).
 */
export function CatalogMediaGrid({
  ariaLabel,
  children,
  className,
}: CatalogMediaGridProps) {
  return (
    <div
      aria-label={ariaLabel}
      className={clsx("catalog-browse-grid grid gap-x-4 gap-y-8", className)}
      role="list"
    >
      {children}
    </div>
  );
}