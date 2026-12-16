import type { ReactNode } from "react";

type CatalogShelfSkeletonRowProps = {
  children: ReactNode;
  ariaLabel: string;
};

/** Static horizontal strip matching loaded `HorizontalMediaRow` spacing (no scroll chrome). */
export function CatalogShelfSkeletonRow({
  children,
  ariaLabel,
}: CatalogShelfSkeletonRowProps) {
  return (
    <div
      aria-busy="true"
      aria-label={ariaLabel}
      className="flex flex-row gap-2 overflow-hidden px-0.5 py-1"
      role="status"
    >
      {children}
    </div>
  );
}