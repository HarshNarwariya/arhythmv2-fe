import type { LibraryPlaylist, LibraryPlaylistSummary } from "@/features/library/types";
import { resolveCatalogMediaUrl } from "@/lib/catalog-media";

export function mapLibraryPlaylistSummary(summary: LibraryPlaylistSummary): LibraryPlaylist {
  return {
    id: String(summary.id),
    title: summary.name,
    kind: "playlist",
    ownerName: summary.owner_name,
    imageUrl: resolveCatalogMediaUrl(summary.thumbnail_300),
  };
}