import type { PlayContext } from "@/features/player/types";

export function getQueueSourceLabel(context: PlayContext | null): string | null {
  if (!context) {
    return null;
  }
  switch (context.type) {
    case "album":
      return context.title;
    case "artist":
      return context.name;
    case "playlist":
      return context.title;
    case "liked_songs":
      return "Liked Songs";
    case "recommendations":
      return "System recommendations";
    case "single":
      return null;
    default:
      return null;
  }
}