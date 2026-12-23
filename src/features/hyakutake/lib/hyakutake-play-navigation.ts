import type { HyakutakeMediaPlaylistEntry, HyakutakePlayOrder } from "@/features/hyakutake/types";

export function findPlaylistIndex(
  playlist: HyakutakeMediaPlaylistEntry[],
  mediaId: number,
): number {
  return playlist.findIndex((entry) => entry.id === mediaId);
}

export function getSequentialPlaylistId(
  playlist: HyakutakeMediaPlaylistEntry[],
  currentIndex: number,
  delta: -1 | 1,
): number | null {
  if (playlist.length === 0 || currentIndex < 0) {
    return null;
  }
  const nextIndex = currentIndex + delta;
  if (nextIndex < 0 || nextIndex >= playlist.length) {
    return null;
  }
  return playlist[nextIndex]?.id ?? null;
}

export function pickRandomPlaylistId(
  playlist: HyakutakeMediaPlaylistEntry[],
  currentMediaId: number,
): number | null {
  if (playlist.length <= 1) {
    return null;
  }
  const candidates = playlist.filter((entry) => entry.id !== currentMediaId);
  if (candidates.length === 0) {
    return null;
  }
  const index = Math.floor(Math.random() * candidates.length);
  return candidates[index]?.id ?? null;
}

export function resolveNextPlaylistId(
  playlist: HyakutakeMediaPlaylistEntry[],
  currentMediaId: number,
  playOrder: HyakutakePlayOrder,
): number | null {
  const currentIndex = findPlaylistIndex(playlist, currentMediaId);
  if (playOrder === "random") {
    return pickRandomPlaylistId(playlist, currentMediaId);
  }
  return getSequentialPlaylistId(playlist, currentIndex, 1);
}

export function resolvePreviousPlaylistId(
  playlist: HyakutakeMediaPlaylistEntry[],
  currentMediaId: number,
): number | null {
  const currentIndex = findPlaylistIndex(playlist, currentMediaId);
  return getSequentialPlaylistId(playlist, currentIndex, -1);
}