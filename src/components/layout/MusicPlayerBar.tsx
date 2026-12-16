import clsx from "clsx";

import { MUSIC_PLAYER_BAR_HEIGHT_CLASS } from "@/components/layout/music-player/constants";
import { MusicPlayerBarContent } from "@/components/layout/music-player/MusicPlayerBarContent";
import { usePlayer } from "@/features/player";

export function MusicPlayerBar() {
  const { currentTrack } = usePlayer();

  if (!currentTrack) {
    return null;
  }

  return (
    <footer
      aria-label="Music player"
      className={clsx(
        "border-separator bg-background/95 z-20 shrink-0 border-t backdrop-blur-md",
        MUSIC_PLAYER_BAR_HEIGHT_CLASS,
      )}
    >
      <MusicPlayerBarContent />
    </footer>
  );
}