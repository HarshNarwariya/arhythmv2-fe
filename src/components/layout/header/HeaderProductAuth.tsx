import { Separator } from "@heroui/react";
import clsx from "clsx";

import { type HeaderProductArea } from "@/components/layout/header/header-product-switch";
import { HeaderAuthActions } from "@/components/layout/header/HeaderAuthActions";
import { HeaderNavLinks } from "@/components/layout/header/HeaderNavLinks";

type HeaderProductAuthProps = {
  area: HeaderProductArea;
  authClassName?: string;
  navClassName?: string;
  layout?: "row" | "column";
  onNavigate?: () => void;
};

export function HeaderProductAuth({
  area,
  authClassName,
  navClassName,
  layout = "row",
  onNavigate,
}: HeaderProductAuthProps) {
  const isRow = layout === "row";

  return (
    <>
      <HeaderNavLinks
        area={area}
        className={navClassName}
        layout={layout}
        onNavigate={onNavigate}
      />
      <Separator
        className={clsx(
          "bg-separator shrink-0",
          isRow ? "hidden h-6 lg:block" : "w-full",
        )}
        orientation={isRow ? "vertical" : "horizontal"}
      />
      <HeaderAuthActions className={authClassName} />
    </>
  );
}