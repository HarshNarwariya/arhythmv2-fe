import { Typography } from "@heroui/react";
import clsx from "clsx";

import { SkeletonMediaImage } from "@/components/ui/SkeletonMediaImage";
import { formatPlaybackTime } from "@/components/layout/music-player/format-playback-time";
import type { CatalogPlaybackSong } from "@/features/catalog/types";
import { resolveCatalogMediaUrl } from "@/lib/catalog-media";

type PlaylistTrackRowProps = {
  index: number;
  song: CatalogPlaybackSong;
  isActive?: boolean;
  onPlay: () => void;
};

export function PlaylistTrackRow({ index, song, isActive = false, onPlay }: PlaylistTrackRowProps) {
  const artistLine = song.artists.join(", ");
  const artworkUrl = resolveCatalogMediaUrl(song.thumbnail_300);
  const duration = song.duration ? formatPlaybackTime(song.duration) : "–";

  return (
    <button
      className={clsx(
        "group/track grid w-full grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)_auto] items-center gap-4",
        "rounded-md px-3 py-2 text-left transition-colors",
        "hover:bg-default/40",
        isActive && "bg-default/50",
      )}
      type="button"
      onClick={onPlay}
    >
      <span className="text-muted w-6 text-center text-sm tabular-nums">{index + 1}</span>
      <div className="flex min-w-0 items-center gap-3">
        {artworkUrl ? (
          <SkeletonMediaImage
            alt=""
            className="size-10 shrink-0 shadow-sm"
            imageClassName="rounded"
            skeletonClassName="rounded"
            src={artworkUrl}
          />
        ) : (
          <div aria-hidden className="bg-muted/30 size-10 shrink-0 rounded" />
        )}
        <div className="min-w-0">
          <Typography
            className={clsx("truncate text-sm font-medium", isActive && "text-success")}
            type="body-sm"
          >
            {song.original_name}
          </Typography>
          <Typography className="text-muted truncate text-sm" type="body-sm">
            {artistLine}
          </Typography>
        </div>
      </div>
      <Typography className="text-muted hidden truncate text-sm sm:block" type="body-sm">
        {song.album_title}
      </Typography>
      <span className="text-muted text-sm tabular-nums">{duration}</span>
    </button>
  );
}