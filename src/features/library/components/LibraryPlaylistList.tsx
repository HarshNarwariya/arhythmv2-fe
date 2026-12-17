import { Typography } from "@heroui/react";

import { PlaylistLibrarySkeleton } from "@/components/ui/skeletons";
import { Link } from "react-router-dom";

import { LibraryPlaylistItem } from "@/features/library/components/LibraryPlaylistItem";
import { LIBRARY_PATHS, LIBRARY_SIDEBAR_PLAYLIST_LIMIT } from "@/features/library/constants";
import { useMyPlaylists } from "@/features/library/hooks/useMyPlaylists";
import { useIsAuthenticated } from "@/hooks/useIsAuthenticated";

export function LibraryPlaylistList() {
  const isAuthenticated = useIsAuthenticated();
  const { playlists, total, loading, error } = useMyPlaylists(LIBRARY_SIDEBAR_PLAYLIST_LIMIT);
  const showAll = total > LIBRARY_SIDEBAR_PLAYLIST_LIMIT;

  if (!isAuthenticated) {
    return (
      <Typography className="text-muted px-1 text-sm" type="body-sm">
        Log in to see your playlists.
      </Typography>
    );
  }

  if (loading) {
    return <PlaylistLibrarySkeleton rows={5} />;
  }

  if (error) {
    return (
      <Typography className="text-danger px-1 text-sm" type="body-sm">
        {error}
      </Typography>
    );
  }

  if (playlists.length === 0) {
    return (
      <Typography className="text-muted px-1 text-sm" type="body-sm">
        No playlists yet.
      </Typography>
    );
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <ul className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto">
        {playlists.map((playlist) => (
          <li key={playlist.id}>
            <LibraryPlaylistItem playlist={playlist} />
          </li>
        ))}
        {showAll ? (
          <li className="pt-1">
            <Link
              className="text-muted hover:text-foreground block px-3 py-2 text-sm font-semibold transition-colors"
              to={LIBRARY_PATHS.allPlaylists}
            >
              Show all
            </Link>
          </li>
        ) : null}
      </ul>
    </div>
  );
}