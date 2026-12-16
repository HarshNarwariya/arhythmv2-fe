import { Button } from "@heroui/react";
import { useState } from "react";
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

export function PlayerUtilityActions() {
  const [volume, setVolume] = useState(72);
  const isMuted = volume === 0;

  return (
    <div className="flex flex-1 items-center justify-end gap-1 sm:gap-2">
      <Button
        aria-label="Lyrics"
        className="hidden lg:inline-flex"
        isIconOnly
        size="sm"
        variant="ghost"
      >
        <LuMicVocal aria-hidden className={playerIconMdClass} />
      </Button>
      <Button
        aria-label="Queue"
        className="hidden md:inline-flex"
        isIconOnly
        size="sm"
        variant="ghost"
      >
        <LuListMusic aria-hidden className={playerIconMdClass} />
      </Button>
      <Button
        aria-label="Connect to a device"
        className="hidden md:inline-flex"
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
          onPress={() => setVolume(isMuted ? 72 : 0)}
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
          value={volume}
          onChange={setVolume}
        />
      </div>
      <Button
        aria-label="Mini player"
        className="hidden xl:inline-flex"
        isIconOnly
        size="sm"
        variant="ghost"
      >
        <LuPictureInPicture2 aria-hidden className={playerIconMdClass} />
      </Button>
      <Button aria-label="Full screen" className="hidden sm:inline-flex" isIconOnly size="sm" variant="ghost">
        <LuMaximize2 aria-hidden className={playerIconMdClass} />
      </Button>
    </div>
  );
}