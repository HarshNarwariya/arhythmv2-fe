import clsx from "clsx";

import { hyakutakeMediaTypeShortLabel } from "@/features/hyakutake/lib/hyakutake-media-labels";
import type { HyakutakeMediaType } from "@/features/hyakutake/types";

type HyakutakeMediaTypeBadgeProps = {
  mediaType: HyakutakeMediaType;
  className?: string;
};

const BADGE_TONE: Record<HyakutakeMediaType, string> = {
  video: "border-danger/40 text-danger bg-background/90",
  audio: "border-success/40 text-success bg-background/90",
  image: "border-warning/45 text-warning bg-background/90",
  text: "border-separator text-muted bg-background/90",
  pdf: "border-warning/45 text-warning bg-background/90",
};

export function HyakutakeMediaTypeBadge({ mediaType, className }: HyakutakeMediaTypeBadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-md border px-1.5 py-0.5 text-[0.65rem] font-bold tracking-[0.12em] uppercase backdrop-blur-sm",
        BADGE_TONE[mediaType],
        className,
      )}
    >
      {hyakutakeMediaTypeShortLabel(mediaType)}
    </span>
  );
}