import { Button } from "@heroui/react";
import clsx from "clsx";
import {
  LuAirplay,
  LuListMusic,
  LuMaximize2,
  LuMicVocal,
  LuPictureInPicture2,
  LuVolume2,
  LuVolumeX,
} from "react-icons/lu";

import { playerIconMdClass } from "@/components/layout/music-player/player-icon-styles";
import { PlayerSlider } from "@/components/layout/music-player/PlayerSlider";
import { usePlayer } from "@/features/player";

export function PlayerUtilityActions() {
  const {
    currentTrack,
    volume,
    muted,
    setVolume,
    setMuted,
    queuePanelOpen,
    fullscreenOpen,
    toggleQueuePanel,
    toggleFullscreen,
  } = usePlayer();
  const isMuted = muted || volume === 0;
  const queueActive = Boolean(currentTrack) && queuePanelOpen;

  return (
    <div className="flex flex-1 items-center justify-end gap-1 sm:gap-2">
      <Button
        aria-label="Lyrics (coming soon)"
        className="hidden lg:inline-flex"
        isDisabled
        isIconOnly
        size="sm"
        variant="ghost"
      >
        <LuMicVocal aria-hidden className={playerIconMdClass} />
      </Button>
      <Button
        aria-expanded={queueActive}
        aria-label="Queue"
        className={clsx("relative hidden md:inline-flex", queueActive && "text-success")}
        isDisabled={!currentTrack}
        isIconOnly
        size="sm"
        variant="ghost"
        onPress={toggleQueuePanel}
      >
        <LuListMusic aria-hidden className={playerIconMdClass} />
        {queueActive ? (
          <span
            aria-hidden
            className="bg-success absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full"
          />
        ) : null}
      </Button>
      <Button
        aria-label="Connect to a device (coming soon)"
        className="hidden md:inline-flex"
        isDisabled
        isIconOnly
        size="sm"
        variant="ghost"
      >
        <LuAirplay aria-hidden className={playerIconMdClass} />
      </Button>
      <div className="hidden items-center gap-1 sm:flex">
        <Button
          aria-label={isMuted ? "Unmute" : "Mute"}
          isIconOnly
          size="sm"
          variant="ghost"
          onPress={() => setMuted(!isMuted)}
        >
          {isMuted ? (
            <LuVolumeX aria-hidden className={playerIconMdClass} />
          ) : (
            <LuVolume2 aria-hidden className={playerIconMdClass} />
          )}
        </Button>
        <PlayerSlider
          aria-label="Volume"
          className="w-24 max-lg:hidden"
          maxValue={100}
          value={isMuted ? 0 : volume}
          onChange={setVolume}
        />
      </div>
      <Button
        aria-label="Mini player (coming soon)"
        className="hidden xl:inline-flex"
        isDisabled
        isIconOnly
        size="sm"
        variant="ghost"
      >
        <LuPictureInPicture2 aria-hidden className={playerIconMdClass} />
      </Button>
      <Button
        aria-expanded={fullscreenOpen}
        aria-label="Full screen"
        className="hidden sm:inline-flex"
        isDisabled={!currentTrack}
        isIconOnly
        size="sm"
        variant="ghost"
        onPress={toggleFullscreen}
      >
        <LuMaximize2 aria-hidden className={playerIconMdClass} />
      </Button>
    </div>
  );
}