import { Typography } from "@heroui/react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";

type ContentSectionProps = {
  title: string;
  children: ReactNode;
  showAllLabel?: string;
  showAllHref?: string;
  onShowAll?: () => void;
};

export function ContentSection({
  title,
  children,
  showAllLabel = "Show all",
  showAllHref,
  onShowAll,
}: ContentSectionProps) {
  return (
    <section className="group/section flex flex-col gap-4">
      <div className="flex items-baseline justify-between gap-4">
        <Typography className="text-xl font-bold tracking-tight" type="body-sm">
          {title}
        </Typography>
        {showAllHref ? (
          <Link
            className="text-muted hover:text-foreground shrink-0 text-sm font-medium transition-colors"
            to={showAllHref}
          >
            {showAllLabel}
          </Link>
        ) : null}
        {!showAllHref && onShowAll ? (
          <button
            className="text-muted hover:text-foreground shrink-0 text-sm font-medium transition-colors"
            type="button"
            onClick={onShowAll}
          >
            {showAllLabel}
          </button>
        ) : null}
        {!showAllHref && !onShowAll ? (
          <span className="text-muted shrink-0 text-sm font-medium">{showAllLabel}</span>
        ) : null}
      </div>
      {children}
    </section>
  );
}