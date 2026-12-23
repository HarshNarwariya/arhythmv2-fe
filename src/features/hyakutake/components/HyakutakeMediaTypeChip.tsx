import { Chip } from "@heroui/react";

import { hyakutakeMediaTypeLabel } from "@/features/hyakutake/lib/hyakutake-media-labels";
import type { HyakutakeMediaType } from "@/features/hyakutake/types";

type HyakutakeMediaTypeChipProps = {
  mediaType: HyakutakeMediaType;
};

const CHIP_COLOR: Record<
  HyakutakeMediaType,
  "default" | "accent" | "success" | "warning" | "danger"
> = {
  video: "accent",
  audio: "success",
  image: "warning",
  text: "default",
  pdf: "warning",
};

export function HyakutakeMediaTypeChip({ mediaType }: HyakutakeMediaTypeChipProps) {
  return (
    <Chip color={CHIP_COLOR[mediaType]} size="sm" variant="soft">
      {hyakutakeMediaTypeLabel(mediaType)}
    </Chip>
  );
}
