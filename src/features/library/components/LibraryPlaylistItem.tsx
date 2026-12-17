import { Button, Typography } from "@heroui/react";
import clsx from "clsx";
import { FiPlay } from "react-icons/fi";
import { LuHeart } from "react-icons/lu";
import { Link, useMatch } from "react-router-dom";

import { LibraryThumbnail } from "@/features/library/components/LibraryThumbnail";
import { playlistPath } from "@/features/library/constants";
import type { LibraryPlaylist } from "@/features/library/types";
import { usePlayer } from "@/features/player";

type LibraryPlaylistItemProps = {
  playlist: LibraryPlaylist;
};

function kindLabel(kind: LibraryPlaylist["kind"]) {
  if (kind === "liked_songs") {
    return "Playlist";
  }
  if (kind === "playlist") {
    return "Playlist";
  }
  if (kind === "album") {
    return "Album";
  }
  return "Artist";
}

export function LibraryPlaylistItem({ playlist }: LibraryPlaylistItemProps) {
  const { playPlaylist, playLikedSongs } = usePlayer();
  const match = useMatch("/playlist/:id");
  const isCurrentRoute = match?.params.id === playlist.id;
  const meta = `${kindLabel(playlist.kind)} • ${playlist.ownerName}`;
  const playlistId = Number(playlist.id);
  const isLikedSongs = playlist.kind === "liked_songs";

  return (
    <div
      className={clsx(
        "group/item flex w-full items-center gap-3 rounded-md px-1 py-2",
        "hover:bg-surface/80 transition-colors",
      )}
    >
      <div className="relative shrink-0">
        {isLikedSongs && !playlist.imageUrl ? (
          <div
            aria-hidden
            className="from-accent/90 to-accent flex size-12 shrink-0 items-center justify-center rounded-md bg-gradient-to-br shadow-sm"
          >
            <LuHeart aria-hidden className="size-5 text-white" fill="currentColor" />
          </div>
        ) : (
          <LibraryThumbnail imageUrl={playlist.imageUrl} label={`${playlist.title} cover`} />
        )}
        <Button
          isIconOnly
          aria-label={`Play ${playlist.title}`}
          className={clsx(
            "bg-success text-background absolute inset-0 m-auto size-9",
            "scale-90 opacity-0 shadow-lg transition-all",
            "group-hover/item:scale-100 group-hover/item:opacity-100",
          )}
          size="sm"
          variant="primary"
          onPress={() => {
            if (isLikedSongs) {
              void playLikedSongs();
              return;
            }
            void playPlaylist(playlistId, playlist.title);
          }}
        >
          <FiPlay className="ms-0.5 size-5" fill="currentColor" />
        </Button>
      </div>
      <Link
        className={clsx(
          "hover:bg-surface/60 min-w-0 flex-1 rounded-md px-2 py-1 transition-colors",
          isCurrentRoute && "ring-foreground/80 bg-surface/60 ring-1",
        )}
        to={playlistPath(playlist.id)}
      >
        <Typography className="truncate font-medium" type="body-sm">
          {playlist.title}
        </Typography>
        <Typography className="text-muted truncate" type="body-sm">
          {meta}
        </Typography>
      </Link>
    </div>
  );
}