import { Typography } from "@heroui/react";

import { EntityDetailPageSkeleton, TrackListSkeleton } from "@/components/ui/skeletons";
import { useEffect, useMemo, useState } from "react";
import { Navigate, useParams } from "react-router-dom";

import { catalogApi } from "@/features/catalog/api/catalog-api";
import { CatalogEntityDetailLayout } from "@/features/catalog/components/CatalogEntityDetailLayout";
import { CatalogEntityTrackListHeader } from "@/features/catalog/components/CatalogEntityTrackListHeader";
import { CatalogEntityTrackRow } from "@/features/catalog/components/CatalogEntityTrackRow";
import type { CatalogAlbumSummary, CatalogPlaybackSong } from "@/features/catalog/types";
import { usePlayer } from "@/features/player";
import { useIsAuthenticated } from "@/hooks/useIsAuthenticated";

export default function AlbumDetailPage() {
  const { id } = useParams<{ id: string }>();
  const albumId = id ? Number(id) : Number.NaN;
  const isAuthenticated = useIsAuthenticated();

  const [album, setAlbum] = useState<CatalogAlbumSummary | null>(null);
  const [songs, setSongs] = useState<CatalogPlaybackSong[]>([]);
  const [loading, setLoading] = useState(true);
  const [tracksLoading, setTracksLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    currentTrack,
    isPlaying,
    playContext,
    playAlbum,
    playPlaybackSongs,
    togglePlayPause,
  } = usePlayer();

  useEffect(() => {
    if (Number.isNaN(albumId)) {
      return;
    }
    let cancelled = false;
    setLoading(true);
    setError(null);

    void catalogApi
      .getAlbum(albumId)
      .then((response) => {
        if (!cancelled) {
          setAlbum(response.data);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError("Album not found.");
          setAlbum(null);
        }
      })
      .finally(() => {
        if (!cancelled && !isAuthenticated) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [albumId, isAuthenticated]);

  useEffect(() => {
    if (Number.isNaN(albumId) || !isAuthenticated) {
      setSongs([]);
      setTracksLoading(false);
      return;
    }
    let cancelled = false;
    setTracksLoading(true);

    void catalogApi
      .getAlbumTracks(albumId)
      .then((response) => {
        if (!cancelled) {
          setSongs(response.data.results);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setSongs([]);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setTracksLoading(false);
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [albumId, isAuthenticated]);

  const isHeroPlaying = Boolean(
    album && isPlaying && playContext?.type === "album" && playContext.albumId === album.id,
  );

  const meta = useMemo(() => {
    if (!album) {
      return undefined;
    }
    const artistLine = album.artists.join(", ");
    const yearPart = album.year ? `${album.year} • ` : "";
    if (!isAuthenticated) {
      return `${yearPart}${artistLine} — Sign in to play.`;
    }
    const countPart =
      songs.length > 0
        ? `${songs.length} ${songs.length === 1 ? "song" : "songs"}`
        : undefined;
    return [yearPart + artistLine, countPart].filter(Boolean).join(" • ");
  }, [album, isAuthenticated, songs.length]);

  if (Number.isNaN(albumId)) {
    return <Navigate replace to="/search" />;
  }

  if (loading && !album) {
    return <EntityDetailPageSkeleton imageShape="square" />;
  }

  if (error || !album) {
    return (
      <div className="p-4 md:p-6">
        <Typography className="text-danger" type="body-sm">
          {error ?? "Album not found."}
        </Typography>
      </div>
    );
  }

  const onHeroPlayPause = () => {
    if (isHeroPlaying) {
      togglePlayPause();
      return;
    }
    void playAlbum(album.id, album.title);
  };

  return (
    <CatalogEntityDetailLayout
      eyebrow="Album"
      imageShape="square"
      imageUrl={album.thumbnail_1200 || album.thumbnail_300}
      isHeroPlaying={isHeroPlaying}
      listHeading="Tracks"
      listHeader={<CatalogEntityTrackListHeader />}
      meta={meta}
      title={album.title}
      onHeroPlayPause={onHeroPlayPause}
    >
      {tracksLoading ? <TrackListSkeleton /> : null}
      {!tracksLoading ? (
      <ul className="flex flex-col">
        {songs.map((song, index) => (
          <li key={song.id}>
            <CatalogEntityTrackRow
              index={index}
              isActive={currentTrack?.id === song.id}
              song={song}
              onPlay={() =>
                playPlaybackSongs(songs, {
                  startSongId: song.id,
                  context: { type: "album", albumId: album.id, title: album.title },
                })
              }
            />
          </li>
        ))}
      </ul>
      ) : null}
      {!tracksLoading && isAuthenticated && songs.length === 0 ? (
        <Typography className="text-muted px-3 py-4" type="body-sm">
          This album has no tracks yet.
        </Typography>
      ) : null}
    </CatalogEntityDetailLayout>
  );
}