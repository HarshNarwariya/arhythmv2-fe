import { Button, Skeleton, Typography } from "@heroui/react";
import { useCallback, useEffect, useMemo } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

import { HyakutakePageMain } from "@/features/hyakutake/components/HyakutakePageMain";
import { HyakutakePlayBreadcrumbs } from "@/features/hyakutake/components/play/HyakutakePlayBreadcrumbs";
import { HyakutakePlayDetailsCard } from "@/features/hyakutake/components/play/HyakutakePlayDetailsCard";
import { HyakutakePlayFooterNav } from "@/features/hyakutake/components/play/HyakutakePlayFooterNav";
import { HyakutakePlayMediaViewport } from "@/features/hyakutake/components/play/HyakutakePlayMediaViewport";
import { HyakutakePlayPlaybackSettings } from "@/features/hyakutake/components/play/HyakutakePlayPlaybackSettings";
import { useHyakutakeAlbumPlaylist } from "@/features/hyakutake/hooks/useHyakutakeAlbumPlaylist";
import { useHyakutakeContinueWatchingProgress } from "@/features/hyakutake/hooks/useHyakutakeContinueWatchingProgress";
import { useHyakutakeMedia } from "@/features/hyakutake/hooks/useHyakutakeMedia";
import { useHyakutakeContinueWatchingStore } from "@/features/hyakutake/store/hyakutake-continue-watching-store";
import { useHyakutakeHistoryStore } from "@/features/hyakutake/store/hyakutake-history-store";
import type { HyakutakePlayLocationState } from "@/features/hyakutake/types/play-location-state";
import { HYAKUTAKE_HOME_PATH, hyakutakePlayPath } from "@/features/hyakutake/hyakutake-paths";
import {
  findPlaylistIndex,
  resolveNextPlaylistId,
  resolvePreviousPlaylistId,
} from "@/features/hyakutake/lib/hyakutake-play-navigation";
import { useHyakutakePlaybackPreferences } from "@/features/hyakutake/store/hyakutake-playback-preferences";
import { formatDocumentTitle } from "@/routes/document-title";

export default function HyakutakePlayPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams<{ id: string }>();
  const mediaId = id ? Number(id) : Number.NaN;
  const { media, loading, error } = useHyakutakeMedia(mediaId);
  const { playlist } = useHyakutakeAlbumPlaylist(media?.album_id);
  const autoplayNext = useHyakutakePlaybackPreferences((state) => state.autoplayNext);
  const playOrder = useHyakutakePlaybackPreferences((state) => state.playOrder);
  const savedEntry = useHyakutakeContinueWatchingStore((state) => state.byMediaId[mediaId]);
  const playLocationState = location.state as HyakutakePlayLocationState | null;
  const autoResumeSeconds = playLocationState?.autoResumeSeconds;
  const { reportProgress, flushProgress, clearProgress } = useHyakutakeContinueWatchingProgress(
    media ?? null,
  );
  const recordHistoryVisit = useHyakutakeHistoryStore((state) => state.recordVisit);

  useEffect(() => {
    if (media?.title) {
      document.title = formatDocumentTitle(media.title);
    }
  }, [media?.title]);

  useEffect(() => {
    if (!media) {
      return;
    }
    recordHistoryVisit(media);
  }, [media, recordHistoryVisit]);

  const playlistIndex = useMemo(
    () => findPlaylistIndex(playlist, mediaId),
    [mediaId, playlist],
  );

  const positionLabel = useMemo(() => {
    if (playlist.length === 0 || playlistIndex < 0) {
      return undefined;
    }
    return `${playlistIndex + 1} / ${playlist.length}`;
  }, [playlist.length, playlistIndex]);

  const canGoPrevious = useMemo(
    () => resolvePreviousPlaylistId(playlist, mediaId) !== null,
    [mediaId, playlist],
  );

  const canGoNext = useMemo(() => {
    if (playlist.length <= 1) {
      return false;
    }
    if (playOrder === "random") {
      return true;
    }
    return resolveNextPlaylistId(playlist, mediaId, "sequential") !== null;
  }, [mediaId, playOrder, playlist]);

  const goToNext = useCallback(() => {
    const nextId = resolveNextPlaylistId(playlist, mediaId, playOrder);
    if (nextId) {
      navigate(hyakutakePlayPath(nextId));
    }
  }, [mediaId, navigate, playOrder, playlist]);

  const goToPrevious = useCallback(() => {
    const previousId = resolvePreviousPlaylistId(playlist, mediaId);
    if (previousId) {
      navigate(hyakutakePlayPath(previousId));
    }
  }, [mediaId, navigate, playlist]);

  const handlePlaybackEnded = useCallback(() => {
    if (autoplayNext) {
      goToNext();
    }
  }, [autoplayNext, goToNext]);

  if (Number.isNaN(mediaId)) {
    return (
      <HyakutakePageMain className="max-w-lg gap-4 py-16">
        <Typography className="text-danger" type="body-sm">
          Invalid media link.
        </Typography>
        <Button variant="secondary" onPress={() => navigate(HYAKUTAKE_HOME_PATH)}>
          Back to Hyakutake
        </Button>
      </HyakutakePageMain>
    );
  }

  return (
    <HyakutakePageMain className="gap-6 pb-10">
      {loading ? (
        <>
          <Skeleton className="h-5 w-72 max-w-full rounded-md" />
          <Skeleton className="aspect-video w-full rounded-2xl" />
          <Skeleton className="h-48 w-full rounded-2xl" />
        </>
      ) : null}

      {!loading && error ? (
        <>
          <Typography className="text-danger" type="body-sm">
            {error}
          </Typography>
          <Button variant="secondary" onPress={() => navigate(HYAKUTAKE_HOME_PATH)}>
            Back to Hyakutake
          </Button>
        </>
      ) : null}

      {!loading && media ? (
        <>
          <HyakutakePlayBreadcrumbs
            albumId={media.album_id}
            albumTitle={media.album_title}
            mediaTitle={media.title}
            positionLabel={positionLabel}
          />
          <HyakutakePlayMediaViewport
            autoResumeSeconds={autoResumeSeconds}
            media={media}
            savedResumeSeconds={savedEntry?.currentTimeSeconds}
            onPlaybackEnded={handlePlaybackEnded}
            onProgress={reportProgress}
            onProgressFlush={flushProgress}
            onStartOver={clearProgress}
          />
          <HyakutakePlayDetailsCard
            media={media}
            playbackSlot={<HyakutakePlayPlaybackSettings />}
          />
          <HyakutakePlayFooterNav
            albumId={media.album_id}
            canGoNext={canGoNext}
            canGoPrevious={canGoPrevious}
            listLabel="All in album"
            onNext={goToNext}
            onPrevious={goToPrevious}
          />
        </>
      ) : null}
    </HyakutakePageMain>
  );
}