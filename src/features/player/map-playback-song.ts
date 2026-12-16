import type { CatalogPlaybackSong } from "@/features/catalog/types";
import type { PlayerTrack } from "@/features/player/types";
import { resolveCatalogAudioUrl, resolveCatalogMediaUrl } from "@/lib/catalog-media";

export function mapPlaybackSongToPlayerTrack(
  song: CatalogPlaybackSong,
): PlayerTrack | null {
  const streamUrl = resolveCatalogAudioUrl(song.url);
  if (!streamUrl) {
    return null;
  }

  return {
    id: song.id,
    title: song.original_name,
    artistLine: song.artists.join(", "),
    durationSeconds: song.duration,
    artworkUrl: resolveCatalogMediaUrl(song.thumbnail_300),
    streamUrl,
  };
}

export function mapPlaybackSongsToPlayerTracks(songs: CatalogPlaybackSong[]): PlayerTrack[] {
  return songs
    .map((song) => mapPlaybackSongToPlayerTrack(song))
    .filter((track): track is PlayerTrack => track !== null);
}