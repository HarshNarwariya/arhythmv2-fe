import { Typography } from "@heroui/react";

import { LibraryThumbnail } from "@/features/library/components/LibraryThumbnail";
import type { LibraryPlaylist } from "@/features/library/types";

type LibraryPlaylistItemProps = {
  playlist: LibraryPlaylist;
};

function kindLabel(kind: LibraryPlaylist["kind"]) {
  if (kind === "playlist") {
    return "Playlist";
  }
  if (kind === "album") {
    return "Album";
  }
  return "Artist";
}

export function LibraryPlaylistItem({ playlist }: LibraryPlaylistItemProps) {
  const meta = `${kindLabel(playlist.kind)} • ${playlist.ownerName}`;

  return (
    <button
      className="hover:bg-surface/80 flex w-full items-center gap-3 rounded-md px-1 py-2 text-left transition-colors"
      type="button"
    >
      <LibraryThumbnail label={`${playlist.title} cover`} />
      <div className="min-w-0 flex-1">
        <Typography className="truncate font-medium" type="body-sm">
          {playlist.title}
        </Typography>
        <Typography className="text-muted truncate" type="body-sm">
          {meta}
        </Typography>
      </div>
    </button>
  );
}