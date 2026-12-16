import { PlayerNowPlaying } from "@/components/layout/music-player/PlayerNowPlaying";
import { PlayerProgressSlider } from "@/components/layout/music-player/PlayerProgressSlider";
import { PlayerTransportControls } from "@/components/layout/music-player/PlayerTransportControls";
import { PlayerUtilityActions } from "@/components/layout/music-player/PlayerUtilityActions";
import { usePlayer } from "@/features/player";

export function MusicPlayerBarContent() {
  const { currentTrack } = usePlayer();

  return (
    <div className="grid h-full grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 px-2 py-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_minmax(0,1fr)] sm:gap-4 sm:px-4">
      <PlayerNowPlaying track={currentTrack} />

      <div className="flex flex-col items-center gap-1 justify-self-center sm:max-w-xl sm:w-full">
        <PlayerTransportControls />
        <div className="hidden w-full sm:block">
          <PlayerProgressSlider />
        </div>
      </div>

      <PlayerUtilityActions />
    </div>
  );
}