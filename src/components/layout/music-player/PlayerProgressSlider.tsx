import { useState } from "react";

import { formatPlaybackTime } from "@/components/layout/music-player/format-playback-time";
import { PlayerSlider } from "@/components/layout/music-player/PlayerSlider";

type PlayerProgressSliderProps = {
  durationSeconds: number;
  initialPositionSeconds: number;
};

export function PlayerProgressSlider({
  durationSeconds,
  initialPositionSeconds,
}: PlayerProgressSliderProps) {
  const [position, setPosition] = useState(initialPositionSeconds);

  return (
    <div className="flex w-full max-w-xl items-center gap-2">
      <span className="text-muted w-9 shrink-0 text-right text-[0.6875rem] tabular-nums">
        {formatPlaybackTime(position)}
      </span>
      <PlayerSlider
        aria-label="Seek"
        className="min-w-0 flex-1"
        maxValue={durationSeconds}
        value={position}
        onChange={setPosition}
      />
      <span className="text-muted w-9 shrink-0 text-[0.6875rem] tabular-nums">
        {formatPlaybackTime(durationSeconds)}
      </span>
    </div>
  );
}