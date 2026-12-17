import { Button, Typography } from "@heroui/react";
import clsx from "clsx";
import { BsFillPauseFill, BsFillPlayFill } from "react-icons/bs";
import { useMemo } from "react";
import { Navigate, useParams } from "react-router-dom";

import { playerPlayGlyphClass } from "@/components/layout/music-player/player-icon-styles";
import { EntityDetailPageSkeleton } from "@/components/ui/skeletons";
import { SkeletonMediaImage } from "@/components/ui/SkeletonMediaImage";
import { formatPlaylistTotalDuration } from "@/features/playlist/format-playlist-duration";
import { PlaylistTrackRow } from "@/features/playlist/components/PlaylistTrackRow";
import { isLikedSongsPlaylistId } from "@/features/liked-songs/constants";
import { usePlaylistDetail } from "@/features/playlist/hooks/usePlaylistDetail";
import { usePlayer } from "@/features/player";
import { useIsAuthenticated } from "@/hooks/useIsAuthenticated";
import { resolveCatalogMediaUrl } from "@/lib/catalog-media";

export default function PlaylistDetailPage() {
  const { id } = useParams<{ id: string }>();
  const isLikedRoute = isLikedSongsPlaylistId(id);
  const playlistId = !isLikedRoute && id ? Number(id) : Number.NaN;
  const isAuthenticated = useIsAuthenticated();
  const { playlist, songs, loading, error, isLikedSongs } = usePlaylistDetail(id);
  const {
    currentTrack,
    isPlaying,
    playContext,
    playPlaylist,
    playLikedSongs,
    playPlaybackSongs,
    togglePlayPause,
  } = usePlayer();

  const isThisPlaylistPlaying = Boolean(
    playlist &&
      isPlaying &&
      (isLikedSongs
        ? playContext?.type === "liked_songs"
        : playContext?.type === "playlist" &&
          playContext.playlistId === String(playlist.id)),
  );

  const heroImage = useMemo(
    () => (playlist ? resolveCatalogMediaUrl(playlist.thumbnail_300) : undefined),
    [playlist],
  );

  if (!isAuthenticated) {
    return <Navigate replace state={{ from: window.location.pathname }} to="/auth/login" />;
  }

  if (!isLikedRoute && Number.isNaN(playlistId)) {
    return <Navigate replace to="/" />;
  }

  if (loading) {
    return <EntityDetailPageSkeleton showPlayCount={false} />;
  }

  if (error || !playlist) {
    return (
      <div className="p-4 md:p-6">
        <Typography className="text-danger" type="body-sm">
          {error ?? "Playlist not found."}
        </Typography>
      </div>
    );
  }

  const metaLine = `${playlist.owner_name} • ${playlist.song_count} ${playlist.song_count === 1 ? "song" : "songs"}, ${formatPlaylistTotalDuration(playlist.total_duration_seconds)}`;

  const onHeroPlay = () => {
    if (isThisPlaylistPlaying) {
      togglePlayPause();
      return;
    }
    if (isLikedSongs) {
      void playLikedSongs();
      return;
    }
    void playPlaylist(playlist.id, playlist.name);
  };

  return (
    <div className="flex min-h-full flex-col">
      <section
        className={clsx(
          "relative px-4 pt-8 pb-6 md:px-8 md:pt-12 md:pb-8",
          "from-accent/30 via-background to-background bg-gradient-to-b",
        )}
      >
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end">
          {heroImage ? (
            <SkeletonMediaImage
              alt=""
              className="size-44 shrink-0 shadow-2xl md:size-56"
              imageClassName="rounded-lg"
              skeletonClassName="rounded-lg"
              src={heroImage}
            />
          ) : (
            <div
              aria-hidden
              className="bg-muted/30 size-44 shrink-0 rounded-lg shadow-2xl md:size-56"
            />
          )}
          <div className="min-w-0 flex-1">
            <Typography className="text-muted text-xs font-semibold uppercase" type="body-sm">
              {isLikedSongs ? "Playlist" : `${playlist.privacy_type} playlist`}
            </Typography>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight md:text-5xl">
              {playlist.name}
            </h1>
            <Typography className="text-muted mt-3 text-sm" type="body-sm">
              {metaLine}
            </Typography>
          </div>
        </div>
      </section>

      <section className="flex items-center gap-4 px-4 py-4 md:px-8">
        <Button
          isIconOnly
          aria-label={isThisPlaylistPlaying ? "Pause" : "Play playlist"}
          className="bg-success text-background size-14 rounded-full shadow-lg"
          size="lg"
          variant="primary"
          onPress={onHeroPlay}
        >
          {isThisPlaylistPlaying ? (
            <BsFillPauseFill aria-hidden className={playerPlayGlyphClass} />
          ) : (
            <BsFillPlayFill aria-hidden className={clsx(playerPlayGlyphClass, "ms-0.5")} />
          )}
        </Button>
      </section>

      <section className="px-2 pb-8 md:px-6">
        <div className="text-muted border-separator mb-2 hidden grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)_auto] gap-4 border-b px-3 pb-2 text-xs font-medium uppercase sm:grid">
          <span className="w-6 text-center">#</span>
          <span>Title</span>
          <span>Album</span>
          <span className="w-12 text-right">
            <span className="sr-only">Duration</span>⏱
          </span>
        </div>
        <ul className="flex flex-col">
          {songs.map((song, index) => (
            <li key={song.id}>
              <PlaylistTrackRow
                index={index}
                isActive={currentTrack?.id === song.id}
                song={song}
                onPlay={() =>
                  playPlaybackSongs(songs, {
                    startSongId: song.id,
                    context: isLikedSongs
                      ? { type: "liked_songs" }
                      : {
                          type: "playlist",
                          playlistId: String(playlist.id),
                          title: playlist.name,
                        },
                  })
                }
              />
            </li>
          ))}
        </ul>
        {songs.length === 0 ? (
          <Typography className="text-muted px-3 py-4" type="body-sm">
            {isLikedSongs ? "Songs you like will appear here." : "This playlist has no songs yet."}
          </Typography>
        ) : null}
      </section>
    </div>
  );
}