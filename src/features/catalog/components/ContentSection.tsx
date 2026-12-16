import { Typography } from "@heroui/react";
import type { ReactNode } from "react";

type ContentSectionProps = {
  title: string;
  children: ReactNode;
  showAllLabel?: string;
  onShowAll?: () => void;
};

export function ContentSection({
  title,
  children,
  showAllLabel = "Show all",
  onShowAll,
}: ContentSectionProps) {
  return (
    <section className="group/section flex flex-col gap-4">
      <div className="flex items-baseline justify-between gap-4">
        <Typography className="text-xl font-bold tracking-tight" type="body-sm">
          {title}
        </Typography>
        {onShowAll ? (
          <button
            className="text-muted hover:text-foreground shrink-0 text-sm font-medium transition-colors"
            type="button"
            onClick={onShowAll}
          >
            {showAllLabel}
          </button>
        ) : (
          <span className="text-muted shrink-0 text-sm font-medium">{showAllLabel}</span>
        )}
      </div>
      {children}
    </section>
  );
}