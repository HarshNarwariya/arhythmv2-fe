import { Card, Typography } from "@heroui/react";
import type { ReactNode } from "react";

import { HyakutakeMediaTypeBadge } from "@/features/hyakutake/components/HyakutakeMediaTypeBadge";
import { formatHyakutakeDuration } from "@/features/hyakutake/lib/format-hyakutake-duration";
import type { HyakutakeMedia } from "@/features/hyakutake/types";

type HyakutakePlayDetailsCardProps = {
  media: HyakutakeMedia;
  playbackSlot: ReactNode;
};

export function HyakutakePlayDetailsCard({ media, playbackSlot }: HyakutakePlayDetailsCardProps) {
  const durationLabel = formatHyakutakeDuration(media.duration_seconds);

  return (
    <Card className="border-separator/60 shadow-md shadow-black/5" variant="secondary">
      <Card.Content className="flex flex-col gap-6 p-5 md:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 flex-1">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <HyakutakeMediaTypeBadge mediaType={media.media_type} />
              <Typography className="text-muted text-sm" type="body-sm">
                {media.album_title}
              </Typography>
            </div>
            <h1 className="text-2xl font-bold tracking-tight md:text-3xl">{media.title}</h1>
          </div>
          {durationLabel ? (
            <span className="bg-default/60 text-muted shrink-0 rounded-lg px-3 py-2 text-sm font-semibold tabular-nums">
              {durationLabel}
            </span>
          ) : null}
        </div>

        <div className="border-separator/60 border-t pt-5">
          <Typography className="text-muted mb-3 text-xs font-bold tracking-[0.18em] uppercase">
            Playback
          </Typography>
          {playbackSlot}
        </div>
      </Card.Content>
    </Card>
  );
}