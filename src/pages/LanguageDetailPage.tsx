import { Typography } from "@heroui/react";

import { EntityDetailPageSkeleton, TrackListSkeleton } from "@/components/ui/skeletons";
import { useEffect, useMemo, useState } from "react";
import { Navigate, useParams } from "react-router-dom";

import { catalogApi } from "@/features/catalog/api/catalog-api";
import { CatalogEntityDetailLayout } from "@/features/catalog/components/CatalogEntityDetailLayout";
import { CatalogEntityTrackListHeader } from "@/features/catalog/components/CatalogEntityTrackListHeader";
import { CatalogEntityTrackRow } from "@/features/catalog/components/CatalogEntityTrackRow";
import type { CatalogPlaybackSong } from "@/features/catalog/types";
import { usePlayer } from "@/features/player";
import { useIsAuthenticated } from "@/hooks/useIsAuthenticated";

export default function LanguageDetailPage() {
  const { id } = useParams<{ id: string }>();
  const languageId = id ? Number(id) : Number.NaN;
  const isAuthenticated = useIsAuthenticated();

  const [languageName, setLanguageName] = useState<string | null>(null);
  const [songs, setSongs] = useState<CatalogPlaybackSong[]>([]);
  const [loading, setLoading] = useState(true);
  const [tracksLoading, setTracksLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { currentTrack, isPlaying, playPlaybackSongs, togglePlayPause } = usePlayer();

  useEffect(() => {
    if (Number.isNaN(languageId)) {
      return;
    }
    let cancelled = false;
    setLoading(true);
    setError(null);

    void catalogApi
      .getLanguage(languageId)
      .then((response) => {
        if (!cancelled) {
          setLanguageName(response.data.name);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError("Language not found.");
          setLanguageName(null);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [languageId]);

  useEffect(() => {
    if (Number.isNaN(languageId) || !isAuthenticated) {
      setSongs([]);
      setTracksLoading(false);
      return;
    }
    let cancelled = false;
    setTracksLoading(true);

    void catalogApi
      .getLanguageTracks(languageId)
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
        }
      });

    return () => {
      cancelled = true;
    };
  }, [isAuthenticated, languageId]);

  const isHeroPlaying = Boolean(isPlaying && songs[0] && currentTrack?.id === songs[0].id);

  const meta = useMemo(() => {
    if (!isAuthenticated) {
      return "Sign in to play and view popular tracks.";
    }
    if (songs.length === 0) {
      return undefined;
    }
    return `${songs.length} popular ${songs.length === 1 ? "song" : "songs"}`;
  }, [isAuthenticated, songs.length]);

  if (Number.isNaN(languageId)) {
    return <Navigate replace to="/search" />;
  }

  if (loading && !languageName) {
    return <EntityDetailPageSkeleton imageShape="square" />;
  }

  if (error || !languageName) {
    return (
      <div className="p-4 md:p-6">
        <Typography className="text-danger" type="body-sm">
          {error ?? "Language not found."}
        </Typography>
      </div>
    );
  }

  const onHeroPlayPause = () => {
    if (songs.length === 0) {
      return;
    }
    if (isHeroPlaying) {
      togglePlayPause();
      return;
    }
    playPlaybackSongs(songs, { startSongId: songs[0].id, context: { type: "recommendations" } });
  };

  return (
    <CatalogEntityDetailLayout
      eyebrow="Language"
      imageShape="square"
      isHeroPlaying={isHeroPlaying}
      textAvatar
      listHeading="Popular"
      listHeader={<CatalogEntityTrackListHeader />}
      meta={meta}
      title={languageName}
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
                  context: { type: "recommendations" },
                })
              }
            />
          </li>
        ))}
      </ul>
      ) : null}
      {!tracksLoading && isAuthenticated && songs.length === 0 ? (
        <Typography className="text-muted px-3 py-4" type="body-sm">
          No tracks found for this language.
        </Typography>
      ) : null}
    </CatalogEntityDetailLayout>
  );
}