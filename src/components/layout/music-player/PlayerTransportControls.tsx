import { Button } from "@heroui/react";
import clsx from "clsx";
import { BsFillPauseFill, BsFillPlayFill } from "react-icons/bs";
import {
  LuRepeat,
  LuRepeat1,
  LuShuffle,
  LuSkipBack,
  LuSkipForward,
} from "react-icons/lu";

import {
  playerIconMdClass,
  playerIconSmClass,
  playerPlayGlyphClass,
} from "@/components/layout/music-player/player-icon-styles";
import { usePlayer } from "@/features/player";

type PlayerTransportControlsProps = {
  className?: string;
};

export function PlayerTransportControls({ className }: PlayerTransportControlsProps) {
  const {
    currentTrack,
    isPlaying,
    shuffle,
    repeat,
    togglePlayPause,
    next,
    previous,
    setShuffle,
    setRepeat,
  } = usePlayer();

  const disabled = !currentTrack;

  const cycleRepeat = () => {
    setRepeat(repeat === "off" ? "all" : repeat === "all" ? "one" : "off");
  };

  return (
    <div className={clsx("flex items-center justify-center gap-3 sm:gap-5", className)}>
      <Button
        aria-label="Shuffle"
        aria-pressed={shuffle}
        className={clsx("hidden sm:inline-flex", shuffle && "text-success")}
        isDisabled={disabled}
        isIconOnly
        size="sm"
        variant="ghost"
        onPress={() => setShuffle(!shuffle)}
      >
        <LuShuffle aria-hidden className={playerIconSmClass} />
      </Button>
      <Button
        aria-label="Previous"
        isDisabled={disabled}
        isIconOnly
        size="sm"
        variant="ghost"
        onPress={previous}
      >
        <LuSkipBack aria-hidden className={playerIconMdClass} />
      </Button>
      <Button
        isIconOnly
        aria-label={isPlaying ? "Pause" : "Play"}
        className="bg-foreground text-background size-9 shadow-md"
        isDisabled={disabled}
        size="sm"
        variant="primary"
        onPress={togglePlayPause}
      >
        {isPlaying ? (
          <BsFillPauseFill aria-hidden className={playerPlayGlyphClass} />
        ) : (
          <BsFillPlayFill aria-hidden className={clsx(playerPlayGlyphClass, "ms-0.5")} />
        )}
      </Button>
      <Button
        aria-label="Next"
        isDisabled={disabled}
        isIconOnly
        size="sm"
        variant="ghost"
        onPress={next}
      >
        <LuSkipForward aria-hidden className={playerIconMdClass} />
      </Button>
      <Button
        aria-label={
          repeat === "one" ? "Repeat one" : repeat === "all" ? "Repeat all" : "Repeat off"
        }
        aria-pressed={repeat !== "off"}
        className={clsx("hidden sm:inline-flex", repeat !== "off" && "text-success")}
        isDisabled={disabled}
        isIconOnly
        size="sm"
        variant="ghost"
        onPress={cycleRepeat}
      >
        {repeat === "one" ? (
          <LuRepeat1 aria-hidden className={playerIconSmClass} />
        ) : (
          <LuRepeat aria-hidden className={playerIconSmClass} />
        )}
      </Button>
    </div>
  );
}