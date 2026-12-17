export type LibraryFilterId = "playlists" | "podcasts" | "albums" | "artists";

export type LibraryPlaylist = {
  id: string;
  title: string;
  kind: "playlist" | "album" | "artist";
  ownerName: string;
  imageUrl?: string;
};

export type LibraryPlaylistSummary = {
  id: number;
  name: string;
  privacy_type: string;
  owner_name: string;
  thumbnail_300: string;
  updated_at: string;
};

export type MyPlaylistsResponse = {
  results: LibraryPlaylistSummary[];
  total: number;
  limit: number;
};