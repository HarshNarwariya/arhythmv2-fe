import { LIKED_SONGS_PLAYLIST_ID, LIKED_SONGS_TITLE } from "@/features/liked-songs/constants";
import type { LibraryPlaylist, LikedSongsLibrarySummary } from "@/features/library/types";
import { resolveCatalogMediaUrl } from "@/lib/catalog-media";

export function mapLikedSongsToLibraryPlaylist(summary: LikedSongsLibrarySummary): LibraryPlaylist {
  return {
    id: LIKED_SONGS_PLAYLIST_ID,
    title: summary.name || LIKED_SONGS_TITLE,
    kind: "liked_songs",
    ownerName: summary.owner_name,
    imageUrl: resolveCatalogMediaUrl(summary.thumbnail_300),
  };
}