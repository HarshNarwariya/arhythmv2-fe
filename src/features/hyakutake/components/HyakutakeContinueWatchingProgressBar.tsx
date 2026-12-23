import clsx from "clsx";

type HyakutakeContinueWatchingProgressBarProps = {
  percent: number;
  className?: string;
};

export function HyakutakeContinueWatchingProgressBar({
  percent,
  className,
}: HyakutakeContinueWatchingProgressBarProps) {
  const width = Math.min(100, Math.max(0, percent));
  return (
    <div aria-hidden className={clsx("bg-black/15 absolute right-0 bottom-0 left-0 h-1", className)}>
      <div className="bg-accent h-full transition-[width] duration-300" style={{ width: `${width}%` }} />
    </div>
  );
}