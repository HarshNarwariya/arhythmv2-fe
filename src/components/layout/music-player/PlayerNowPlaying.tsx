import { Button, Typography } from "@heroui/react";
import { LuPlus } from "react-icons/lu";

import { playerIconMdClass } from "@/components/layout/music-player/player-icon-styles";
import { SkeletonMediaImage } from "@/components/ui/SkeletonMediaImage";
import type { PlayerTrack } from "@/features/player/types";

type PlayerNowPlayingProps = {
  track: PlayerTrack | null;
};

export function PlayerNowPlaying({ track }: PlayerNowPlayingProps) {
  return (
    <div className="flex min-w-0 flex-1 items-center gap-3">
      {track?.artworkUrl ? (
        <SkeletonMediaImage
          alt=""
          className="hidden size-14 shrink-0 shadow-sm sm:block"
          imageClassName="rounded"
          skeletonClassName="rounded"
          src={track.artworkUrl}
        />
      ) : (
        <div
          aria-hidden
          className="bg-muted/30 hidden size-14 shrink-0 rounded sm:block"
        />
      )}
      <div className="min-w-0 flex-1">
        <Typography className="truncate text-sm font-medium" type="body-sm">
          {track?.title ?? "Nothing playing"}
        </Typography>
        <Typography className="text-muted truncate text-xs" type="body-sm">
          {track?.artistLine ?? "Choose a song to play"}
        </Typography>
      </div>
      <Button
        aria-label="Save to your library (coming soon)"
        className="text-muted hover:text-foreground hidden shrink-0 sm:inline-flex"
        isDisabled
        isIconOnly
        size="sm"
        variant="ghost"
      >
        <LuPlus aria-hidden className={playerIconMdClass} />
      </Button>
    </div>
  );
}