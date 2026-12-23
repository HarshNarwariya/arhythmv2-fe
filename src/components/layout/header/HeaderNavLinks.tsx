import clsx from "clsx";
import { Link as RouterLink } from "react-router-dom";

import {
  type HeaderProductArea,
  resolveHeaderProductSwitch,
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
  const productSwitch = resolveHeaderProductSwitch(area);

  return (
    <nav aria-label="Product" className={className}>
      <ul
        className={clsx(
          "flex gap-6",
          layout === "column" ? "flex-col items-start gap-3" : "flex-row items-center",
        )}
      >
        <li>
          <RouterLink
            className="text-foreground/90 hover:text-foreground text-sm font-semibold transition-colors"
            to={productSwitch.to}
            onClick={onNavigate}
          >
            {productSwitch.label}
          </RouterLink>
        </li>
      </ul>
    </nav>
  );
}