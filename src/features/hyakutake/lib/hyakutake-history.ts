import {
  hyakutakeIsPlaybackComplete,
  hyakutakeShouldOfferResume,
} from "@/features/hyakutake/lib/hyakutake-continue-watching";
import type { HyakutakeHistoryEntry, HyakutakeMedia, HyakutakeMediaType } from "@/features/hyakutake/types";

export function hyakutakeIsResumableMediaType(mediaType: HyakutakeMediaType) {
  return mediaType === "video" || mediaType === "audio";
}

export function buildHistoryEntry(
  media: HyakutakeMedia,
  currentTimeSeconds: number,
  durationSeconds: number,
  completedOverride?: boolean,
): HyakutakeHistoryEntry {
  const completed =
    completedOverride ?? hyakutakeIsPlaybackComplete(currentTimeSeconds, durationSeconds);

  return {
    mediaId: media.id,
    albumId: media.album_id,
    albumTitle: media.album_title,
    title: media.title,
    mediaType: media.media_type,
    thumbnailId: media.thumbnail_id,
    currentTimeSeconds,
    durationSeconds,
    completed,
    updatedAt: new Date().toISOString(),
  };
}

/** Whether history should show a progress bar (in-progress resumable playback). */
export function hyakutakeHistoryShowsProgress(entry: HyakutakeHistoryEntry) {
  if (entry.completed) {
    return false;
  }
  if (!hyakutakeIsResumableMediaType(entry.mediaType)) {
    return false;
  }
  return hyakutakeShouldOfferResume(entry.currentTimeSeconds, entry.durationSeconds);
}