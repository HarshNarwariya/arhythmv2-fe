import { Button, Typography } from "@heroui/react";
import { LuPlus } from "react-icons/lu";

import { playerIconMdClass } from "@/components/layout/music-player/player-icon-styles";

import { MOCK_NOW_PLAYING } from "@/components/layout/music-player/mock-now-playing";

type TrackInfo = typeof MOCK_NOW_PLAYING;

type PlayerNowPlayingProps = {
  track: TrackInfo;
};

export function PlayerNowPlaying({ track }: PlayerNowPlayingProps) {
  return (
    <div className="flex min-w-0 flex-1 items-center gap-3">
      {track.artworkUrl ? (
        <img
          alt=""
          className="hidden size-14 shrink-0 rounded object-cover shadow-sm sm:block"
          height={56}
          src={track.artworkUrl}
          width={56}
        />
      ) : null}
      <div className="min-w-0 flex-1">
        <Typography className="truncate text-sm font-medium" type="body-sm">
          {track.title}
        </Typography>
        <Typography className="text-muted truncate text-xs" type="body-sm">
          {track.artistLine}
        </Typography>
      </div>
      <Button
        aria-label="Save to your library"
        className="text-muted hover:text-foreground hidden shrink-0 sm:inline-flex"
        isIconOnly
        size="sm"
        variant="ghost"
      >
        <LuPlus aria-hidden className={playerIconMdClass} />
      </Button>
    </div>
  );
}