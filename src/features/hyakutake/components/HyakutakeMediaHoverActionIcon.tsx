import clsx from "clsx";
import type { IconType } from "react-icons";
import { FiFile, FiFileText, FiHeadphones, FiImage, FiPlay } from "react-icons/fi";

import type { HyakutakeMediaType } from "@/features/hyakutake/types";

type HyakutakeMediaHoverActionIconProps = {
  mediaType: HyakutakeMediaType;
  className?: string;
};

const HOVER_ICON: Record<HyakutakeMediaType, IconType> = {
  video: FiPlay,
  audio: FiHeadphones,
  image: FiImage,
  text: FiFileText,
  pdf: FiFile,
};

const ICON_OFFSET: Partial<Record<HyakutakeMediaType, string>> = {
  video: "translate-x-0.5",
};

export function HyakutakeMediaHoverActionIcon({
  mediaType,
  className,
}: HyakutakeMediaHoverActionIconProps) {
  const Icon = HOVER_ICON[mediaType];

  return (
    <div
      aria-hidden
      className={clsx(
        "pointer-events-none absolute inset-0 z-10 flex items-center justify-center",
        "bg-black/0 transition-colors duration-300 group-hover/card:bg-black/40",
        className,
      )}
    >
      <span
        className={clsx(
          "flex size-11 items-center justify-center rounded-full",
          "border-2 border-white/90 bg-black/30 text-white shadow-lg backdrop-blur-[2px]",
          "scale-90 opacity-0 transition-all duration-300",
          "group-hover/card:scale-100 group-hover/card:opacity-100",
        )}
      >
        <Icon className={clsx("size-5 stroke-[2.5px]", ICON_OFFSET[mediaType])} />
      </span>
    </div>
  );
}