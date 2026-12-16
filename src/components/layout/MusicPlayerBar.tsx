import { MusicPlayerBarContent } from "@/components/layout/music-player/MusicPlayerBarContent";

export function MusicPlayerBar() {
  return (
    <footer
      aria-label="Music player"
      className="border-separator bg-background/95 z-20 h-[5.5rem] shrink-0 border-t backdrop-blur-md"
    >
      <MusicPlayerBarContent />
    </footer>
  );
}