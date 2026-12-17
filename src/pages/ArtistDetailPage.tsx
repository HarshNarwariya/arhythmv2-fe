import { Typography } from "@heroui/react";

import { EntityDetailPageSkeleton, TrackListSkeleton } from "@/components/ui/skeletons";
import { useEffect, useMemo, useState } from "react";
import { Navigate, useParams } from "react-router-dom";

import { catalogApi } from "@/features/catalog/api/catalog-api";
import { CatalogEntityDetailLayout } from "@/features/catalog/components/CatalogEntityDetailLayout";
import { CatalogEntityTrackListHeader } from "@/features/catalog/components/CatalogEntityTrackListHeader";
import { CatalogEntityTrackRow } from "@/features/catalog/components/CatalogEntityTrackRow";
import type { CatalogArtistSummary, CatalogPlaybackSong } from "@/features/catalog/types";
import { usePlayer } from "@/features/player";
import { useIsAuthenticated } from "@/hooks/useIsAuthenticated";

export default function ArtistDetailPage() {
  const { id } = useParams<{ id: string }>();
  const artistId = id ? Number(id) : Number.NaN;
  const isAuthenticated = useIsAuthenticated();

  const [artist, setArtist] = useState<CatalogArtistSummary | null>(null);
  const [songs, setSongs] = useState<CatalogPlaybackSong[]>([]);
  const [loading, setLoading] = useState(true);
  const [tracksLoading, setTracksLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    currentTrack,
    isPlaying,
    playContext,
    playArtist,
    playPlaybackSongs,
    togglePlayPause,
  } = usePlayer();

  useEffect(() => {
    if (Number.isNaN(artistId)) {
      return;
    }
    let cancelled = false;
    setLoading(true);
    setError(null);

    void catalogApi
      .getArtist(artistId)
      .then((response) => {
        if (!cancelled) {
          setArtist(response.data);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError("Artist not found.");
          setArtist(null);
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
  }, [artistId, isAuthenticated]);

  useEffect(() => {
    if (Number.isNaN(artistId) || !isAuthenticated) {
      setSongs([]);
      setTracksLoading(false);
      return;
    }
    let cancelled = false;
    setTracksLoading(true);

    void catalogApi
      .getArtistTracks(artistId)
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
  }, [artistId, isAuthenticated]);

  const isHeroPlaying = Boolean(
    artist &&
      isPlaying &&
      playContext?.type === "artist" &&
      playContext.artistId === artist.id,
  );

  const meta = useMemo(() => {
    if (!isAuthenticated) {
      return "Sign in to play and view popular tracks.";
    }
    if (songs.length === 0) {
      return undefined;
    }
    return `${songs.length} popular ${songs.length === 1 ? "song" : "songs"}`;
  }, [isAuthenticated, songs.length]);

  if (Number.isNaN(artistId)) {
    return <Navigate replace to="/search" />;
  }

  if (loading && !artist) {
    return <EntityDetailPageSkeleton imageShape="circle" />;
  }

  if (error || !artist) {
    return (
      <div className="p-4 md:p-6">
        <Typography className="text-danger" type="body-sm">
          {error ?? "Artist not found."}
        </Typography>
      </div>
    );
  }

  const onHeroPlayPause = () => {
    if (isHeroPlaying) {
      togglePlayPause();
      return;
    }
    void playArtist(artist.id, artist.name);
  };

  return (
    <CatalogEntityDetailLayout
      eyebrow="Artist"
      imageShape="circle"
      imageUrl={artist.thumbnail_1200 || artist.thumbnail_300}
      isHeroPlaying={isHeroPlaying}
      listHeading="Popular"
      listHeader={<CatalogEntityTrackListHeader />}
      meta={meta}
      title={artist.name}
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
                  context: { type: "artist", artistId: artist.id, name: artist.name },
                })
              }
            />
          </li>
        ))}
      </ul>
      ) : null}
      {!tracksLoading && isAuthenticated && songs.length === 0 ? (
        <Typography className="text-muted px-3 py-4" type="body-sm">
          No tracks found for this artist.
        </Typography>
      ) : null}
    </CatalogEntityDetailLayout>
  );
}