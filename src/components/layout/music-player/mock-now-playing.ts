import { resolveCatalogMediaUrl } from "@/lib/catalog-media";

/** Static demo track — replace with player state / API later. */
export const MOCK_NOW_PLAYING = {
  title: "Tum Hi Ho",
  artistLine: "Arijit Singh, Mithoon",
  durationSeconds: 262,
  /** ~0:04 into the track for the initial UI. */
  positionSeconds: 4,
  artworkUrl: resolveCatalogMediaUrl(
    "album-images/300x300/A2%20-%20Aashiqui%202%20(2013).jpg",
  ),
};