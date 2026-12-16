import { useEffect, useState } from "react";

import { formatPlaybackTime } from "@/components/layout/music-player/format-playback-time";
import { PlayerSlider } from "@/components/layout/music-player/PlayerSlider";
import { usePlayer } from "@/features/player";

export function PlayerProgressSlider() {
  const { currentTrack, positionSeconds, durationSeconds, seek } = usePlayer();
  const [scrubbing, setScrubbing] = useState(false);
  const [scrubPosition, setScrubPosition] = useState(0);

  const duration = Math.max(durationSeconds || currentTrack?.durationSeconds || 0, 1);
  const displayPosition = scrubbing ? scrubPosition : positionSeconds;

  useEffect(() => {
    if (!scrubbing) {
      return;
    }
    const commit = () => {
      seek(scrubPosition);
      setScrubbing(false);
    };
    window.addEventListener("pointerup", commit);
    return () => window.removeEventListener("pointerup", commit);
  }, [scrubPosition, scrubbing, seek]);

  if (!currentTrack) {
    return (
      <div className="flex w-full max-w-xl items-center gap-2 opacity-40">
        <span className="text-muted w-9 shrink-0 text-right text-[0.6875rem] tabular-nums">
          {formatPlaybackTime(0)}
        </span>
        <PlayerSlider
          aria-label="Seek"
          className="min-w-0 flex-1"
          isDisabled
          maxValue={1}
          value={0}
          onChange={() => {}}
        />
        <span className="text-muted w-9 shrink-0 text-[0.6875rem] tabular-nums">
          {formatPlaybackTime(0)}
        </span>
      </div>
    );
  }

  return (
    <div className="flex w-full max-w-xl items-center gap-2">
      <span className="text-muted w-9 shrink-0 text-right text-[0.6875rem] tabular-nums">
        {formatPlaybackTime(displayPosition)}
      </span>
      <PlayerSlider
        aria-label="Seek"
        className="min-w-0 flex-1"
        maxValue={duration}
        value={Math.min(displayPosition, duration)}
        onChange={(next) => {
          setScrubbing(true);
          setScrubPosition(next);
        }}
      />
      <span className="text-muted w-9 shrink-0 text-[0.6875rem] tabular-nums">
        {formatPlaybackTime(duration)}
      </span>
    </div>
  );
}