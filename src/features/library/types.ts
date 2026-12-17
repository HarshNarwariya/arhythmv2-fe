export type LibraryFilterId = "playlists" | "podcasts" | "albums" | "artists";

export type LibraryPlaylist = {
  id: string;
  title: string;
  kind: "playlist" | "album" | "artist" | "liked_songs";
  ownerName: string;
  imageUrl?: string;
};

export type LikedSongsLibrarySummary = {
  name: string;
  privacy_type: string;
  owner_name: string;
  thumbnail_300: string;
  song_count: number;
  total_duration_seconds: number | null;
  updated_at: string;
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
  liked_songs: LikedSongsLibrarySummary;
  results: LibraryPlaylistSummary[];
  total: number;
  limit: number;
};