import clsx from "clsx";

import {
  catalogAvatarInitial,
  catalogTextAvatarColors,
} from "@/features/catalog/utils/catalog-text-avatar";

type CatalogTextAvatarProps = {
  label: string;
  className?: string;
  shape?: "circle" | "rounded" | "square";
};

export function CatalogTextAvatar({
  label,
  className,
  shape = "rounded",
}: CatalogTextAvatarProps) {
  const colors = catalogTextAvatarColors(label);
  const initial = catalogAvatarInitial(label);

  return (
    <div
      aria-hidden
      className={clsx(
        "flex shrink-0 items-center justify-center font-semibold uppercase shadow-sm",
        shape === "circle" && "rounded-full",
        shape === "rounded" && "rounded-md",
        shape === "square" && "rounded-lg",
        className,
      )}
      style={colors}
    >
      {initial}
    </div>
  );
}