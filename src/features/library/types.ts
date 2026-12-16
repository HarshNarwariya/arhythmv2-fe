export type LibraryFilterId = "playlists" | "podcasts" | "albums" | "artists";

export type LibraryPlaylist = {
  id: string;
  title: string;
  kind: "playlist" | "album" | "artist";
  ownerName: string;
};