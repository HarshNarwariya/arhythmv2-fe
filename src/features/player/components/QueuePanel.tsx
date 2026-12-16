import { Button, Typography } from "@heroui/react";
import clsx from "clsx";
import { LuX } from "react-icons/lu";

import { QueueTrackRow } from "@/features/player/components/QueueTrackRow";
import { getQueueSourceLabel } from "@/features/player/queue-source-label";
import { usePlayer } from "@/features/player";

type QueuePanelProps = {
  className?: string;
  onClose?: () => void;
};

export function QueuePanel({ className, onClose }: QueuePanelProps) {
  const {
    currentTrack,
    queue,
    queueIndex,
    playContext,
    playQueueIndex,
    setQueuePanelOpen,
  } = usePlayer();

  const close = () => {
    setQueuePanelOpen(false);
    onClose?.();
  };

  const upcoming = queue.slice(queueIndex + 1);
  const sourceLabel = getQueueSourceLabel(playContext);

  return (
    <div
      className={clsx(
        "bg-background text-foreground flex h-full min-h-0 flex-col",
        className,
      )}
    >
      <header className="border-separator flex shrink-0 items-center justify-between gap-2 border-b px-4 py-3">
        <Typography className="text-base font-bold" type="body-sm">
          Queue
        </Typography>
        <Button aria-label="Close queue" isIconOnly size="sm" variant="ghost" onPress={close}>
          <LuX aria-hidden className="size-5" />
        </Button>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto px-2 py-4">
        {!currentTrack ? (
          <Typography className="text-muted px-2" type="body-sm">
            Nothing playing yet. Start a song to see your queue here.
          </Typography>
        ) : null}

        {currentTrack ? (
          <section className="mb-6 px-2">
            <Typography className="text-muted mb-2 text-xs font-semibold tracking-wide">
              Now playing
            </Typography>
            <QueueTrackRow isActive track={currentTrack} />
          </section>
        ) : null}

        {currentTrack && upcoming.length > 0 ? (
          <section className="px-2">
            <Typography className="text-muted mb-2 text-xs font-semibold tracking-wide">
              {sourceLabel ? `Next from: ${sourceLabel}` : "Next up"}
            </Typography>
            <ul className="flex flex-col gap-0.5">
              {upcoming.map((track, offset) => {
                const index = queueIndex + 1 + offset;
                return (
                  <li key={`${track.id}-${index}`}>
                    <QueueTrackRow
                      track={track}
                      onSelect={() => playQueueIndex(index)}
                    />
                  </li>
                );
              })}
            </ul>
          </section>
        ) : null}

        {currentTrack && upcoming.length === 0 ? (
          <Typography className="text-muted px-2 text-sm" type="body-sm">
            No more tracks in the queue.
          </Typography>
        ) : null}
      </div>
    </div>
  );
}