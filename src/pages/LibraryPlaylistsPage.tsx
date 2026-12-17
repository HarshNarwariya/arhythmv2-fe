import { Spinner, Typography } from "@heroui/react";

import { LibraryPlaylistItem } from "@/features/library/components/LibraryPlaylistItem";
import { useMyPlaylists } from "@/features/library/hooks/useMyPlaylists";
import { useIsAuthenticated } from "@/hooks/useIsAuthenticated";

const ALL_PLAYLISTS_LIMIT = 200;

export default function LibraryPlaylistsPage() {
  const isAuthenticated = useIsAuthenticated();
  const { playlists, total, loading, error } = useMyPlaylists(ALL_PLAYLISTS_LIMIT);

  if (!isAuthenticated) {
    return (
      <div className="p-4 md:p-6">
        <Typography className="text-muted" type="body-sm">
          Log in to see your playlists.
        </Typography>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6">
      <header className="mb-6">
        <Typography className="text-2xl font-bold tracking-tight" type="body-sm">
          Your playlists
        </Typography>
        {!loading && !error ? (
          <Typography className="text-muted mt-1 text-sm" type="body-sm">
            {total} {total === 1 ? "playlist" : "playlists"}
          </Typography>
        ) : null}
      </header>

      {loading ? (
        <div aria-busy="true" className="flex items-center gap-2" role="status">
          <Spinner size="sm" />
          <Typography className="text-muted" type="body-sm">
            Loading playlists…
          </Typography>
        </div>
      ) : null}

      {error ? (
        <Typography className="text-danger" type="body-sm">
          {error}
        </Typography>
      ) : null}

      {!loading && !error ? (
        <ul className="flex max-w-xl flex-col gap-0.5">
          {playlists.map((playlist) => (
            <li key={playlist.id}>
              <LibraryPlaylistItem playlist={playlist} />
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}