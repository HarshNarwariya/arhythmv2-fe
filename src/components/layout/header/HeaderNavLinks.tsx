import clsx from "clsx";
import { NavLink } from "react-router-dom";

import {
  type HeaderProductArea,
  headerNavItems,
} from "@/components/layout/header/header-product-switch";

type HeaderNavLinksProps = {
  area: HeaderProductArea;
  className?: string;
  layout?: "row" | "column";
  onNavigate?: () => void;
};

export function HeaderNavLinks({
  area,
  className,
  layout = "row",
  onNavigate,
}: HeaderNavLinksProps) {
  const items = headerNavItems(area);

  return (
    <nav aria-label="Product" className={className}>
      <ul
        className={clsx(
          "flex gap-6",
          layout === "column" ? "flex-col items-start gap-3" : "flex-row items-center",
        )}
      >
        {items.map((item) => (
          <li key={item.to}>
            <NavLink
              className={({ isActive }) =>
                clsx(
                  "text-sm font-semibold transition-colors",
                  isActive
                    ? "text-foreground"
                    : "text-foreground/90 hover:text-foreground",
                )
              }
              to={item.to}
              onClick={onNavigate}
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}