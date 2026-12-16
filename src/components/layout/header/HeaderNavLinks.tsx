import clsx from "clsx";

import { siteConfig } from "@/config/site";

type HeaderNavLinksProps = {
  className?: string;
  layout?: "row" | "column";
  onNavigate?: () => void;
};

export function HeaderNavLinks({
  className,
  layout = "row",
  onNavigate,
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
            <a
              className="text-foreground/90 hover:text-foreground text-sm font-semibold transition-colors"
              href={item.href}
              onClick={onNavigate}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}