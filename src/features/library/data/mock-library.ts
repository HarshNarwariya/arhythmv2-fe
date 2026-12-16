import type { LibraryFilterId, LibraryPlaylist } from "@/features/library/types";

export const LIBRARY_FILTERS: { id: LibraryFilterId; label: string }[] = [
  { id: "playlists", label: "Playlists" },
];

export const MOCK_LIBRARY_PLAYLISTS: LibraryPlaylist[] = [
  {
    id: "playlist-2",
    title: "My Playlist #2",
    kind: "playlist",
    ownerName: "Harsh",
  },
];