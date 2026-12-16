import { Button } from "@heroui/react";
import clsx from "clsx";
import { useState } from "react";
import { BsFillPauseFill, BsFillPlayFill } from "react-icons/bs";
import {
  LuRepeat,
  LuShuffle,
  LuSkipBack,
  LuSkipForward,
} from "react-icons/lu";

import {
  playerIconMdClass,
  playerIconSmClass,
  playerPlayGlyphClass,
} from "@/components/layout/music-player/player-icon-styles";

type PlayerTransportControlsProps = {
  className?: string;
};

export function PlayerTransportControls({ className }: PlayerTransportControlsProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [shuffleOn, setShuffleOn] = useState(false);
  const [repeatOn, setRepeatOn] = useState(false);

  return (
    <div className={clsx("flex items-center justify-center gap-3 sm:gap-5", className)}>
      <Button
        aria-label="Shuffle"
        aria-pressed={shuffleOn}
        className={clsx("hidden sm:inline-flex", shuffleOn && "text-success")}
        isIconOnly
        size="sm"
        variant="ghost"
        onPress={() => setShuffleOn((value) => !value)}
      >
        <LuShuffle aria-hidden className={playerIconSmClass} />
      </Button>
      <Button aria-label="Previous" isIconOnly size="sm" variant="ghost">
        <LuSkipBack aria-hidden className={playerIconMdClass} />
      </Button>
      <Button
        isIconOnly
        aria-label={isPlaying ? "Pause" : "Play"}
        className="bg-foreground text-background size-9 shadow-md"
        size="sm"
        variant="primary"
        onPress={() => setIsPlaying((value) => !value)}
      >
        {isPlaying ? (
          <BsFillPauseFill aria-hidden className={playerPlayGlyphClass} />
        ) : (
          <BsFillPlayFill aria-hidden className={clsx(playerPlayGlyphClass, "ms-0.5")} />
        )}
      </Button>
      <Button aria-label="Next" isIconOnly size="sm" variant="ghost">
        <LuSkipForward aria-hidden className={playerIconMdClass} />
      </Button>
      <Button
        aria-label="Repeat"
        aria-pressed={repeatOn}
        className={clsx("hidden sm:inline-flex", repeatOn && "text-success")}
        isIconOnly
        size="sm"
        variant="ghost"
        onPress={() => setRepeatOn((value) => !value)}
      >
        <LuRepeat aria-hidden className={playerIconSmClass} />
      </Button>
    </div>
  );
}