import { Typography } from "@heroui/react";
import clsx from "clsx";

import { SkeletonMediaImage } from "@/components/ui/SkeletonMediaImage";
import type { PlayerTrack } from "@/features/player/types";

type QueueTrackRowProps = {
  track: PlayerTrack;
  isActive?: boolean;
  onSelect?: () => void;
};

export function QueueTrackRow({ track, isActive = false, onSelect }: QueueTrackRowProps) {
  const Component = onSelect ? "button" : "div";

  return (
    <Component
      className={clsx(
        "flex w-full min-w-0 items-center gap-3 rounded-md px-2 py-2 text-left transition-colors",
        onSelect && "hover:bg-default-100 cursor-pointer",
        isActive && "bg-default-100/60",
      )}
      type={onSelect ? "button" : undefined}
      onClick={onSelect}
    >
      {track.artworkUrl ? (
        <SkeletonMediaImage
          alt=""
          className="size-11 shrink-0"
          imageClassName="rounded"
          skeletonClassName="rounded"
          src={track.artworkUrl}
        />
      ) : (
        <div aria-hidden className="bg-muted/30 size-11 shrink-0 rounded" />
      )}
      <div className="min-w-0 flex-1">
        <Typography
          className={clsx("truncate text-sm font-medium", isActive && "text-success")}
          type="body-sm"
        >
          {track.title}
        </Typography>
        <Typography className="text-muted truncate text-xs" type="body-sm">
          {track.artistLine}
        </Typography>
      </div>
    </Component>
  );
}