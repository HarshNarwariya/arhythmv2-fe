import type { HomeFeedFilterId } from "@/features/home/types";

export const HOME_FEED_FILTERS: { id: HomeFeedFilterId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "music", label: "Music" },
  { id: "podcasts", label: "Podcasts" },
  { id: "audiobooks", label: "Audiobooks" },
];