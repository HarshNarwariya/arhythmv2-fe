import clsx from "clsx";

import { siteConfig } from "@/config/site";
import { placeholderDisabledClass } from "@/lib/placeholder-ui";

type HeaderNavLinksProps = {
  className?: string;
  layout?: "row" | "column";
  onNavigate?: () => void;
};

export function HeaderNavLinks({
  className,
  layout = "row",
}: HeaderNavLinksProps) {
  return (
    <nav aria-label="Product" className={className}>
      <ul
        className={clsx(
          "flex gap-6",
          layout === "column" ? "flex-col items-start gap-3" : "flex-row items-center",
        )}
      >
        {siteConfig.marketingNav.map((item) => (
          <li key={item.label}>
            <span
              aria-disabled="true"
              className={clsx(
                "text-sm font-semibold",
                placeholderDisabledClass,
                "text-foreground/90",
              )}
              title="Coming soon"
            >
              {item.label}
            </span>
          </li>
        ))}
      </ul>
    </nav>
  );
}