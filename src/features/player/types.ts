export type PlayerTrack = {
  id: number;
  title: string;
  artistLine: string;
  durationSeconds: number | null;
  artworkUrl?: string;
  streamUrl: string;
};

/** Extensible for user playlists later. */
export type PlayContext =
  | { type: "single" }
  | { type: "album"; albumId: number; title: string }
  | { type: "artist"; artistId: number; name: string }
  | { type: "recommendations" }
  | { type: "playlist"; playlistId: string; title: string }
  | { type: "liked_songs" };

export type RepeatMode = "off" | "all" | "one";