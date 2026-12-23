import type { HyakutakeContinueWatchingEntry, HyakutakeMedia } from "@/features/hyakutake/types";

export const HYAKUTAKE_RESUME_MIN_SECONDS = 3;
export const HYAKUTAKE_RESUME_MAX_FRACTION = 0.95;

export function hyakutakePlaybackProgressPercent(currentTime: number, duration: number): number {
  if (!Number.isFinite(duration) || duration <= 0) {
    return 0;
  }
  return Math.min(100, Math.max(0, Math.round((currentTime / duration) * 100)));
}

export function hyakutakeShouldOfferResume(
  currentTime: number,
  duration: number,
): boolean {
  if (!Number.isFinite(duration) || duration <= 0) {
    return false;
  }
  if (currentTime < HYAKUTAKE_RESUME_MIN_SECONDS) {
    return false;
  }
  return currentTime / duration < HYAKUTAKE_RESUME_MAX_FRACTION;
}

export function hyakutakeIsPlaybackComplete(currentTime: number, duration: number): boolean {
  if (!Number.isFinite(duration) || duration <= 0) {
    return false;
  }
  return currentTime / duration >= HYAKUTAKE_RESUME_MAX_FRACTION;
}

export function buildContinueWatchingEntry(
  media: HyakutakeMedia,
  currentTimeSeconds: number,
  durationSeconds: number,
): HyakutakeContinueWatchingEntry {
  return {
    mediaId: media.id,
    albumId: media.album_id,
    albumTitle: media.album_title,
    title: media.title,
    mediaType: media.media_type,
    thumbnailId: media.thumbnail_id,
    currentTimeSeconds,
    durationSeconds,
    updatedAt: new Date().toISOString(),
  };
}