import clsx from "clsx";
import type { ReactNode } from "react";

type HyakutakeStatPillProps = {
  children: ReactNode;
  className?: string;
  tone?: "neutral" | "video" | "audio" | "image" | "text" | "pdf";
};

const TONE_CLASS: Record<NonNullable<HyakutakeStatPillProps["tone"]>, string> = {
  neutral: "bg-default/60 text-foreground border-separator/60",
  video: "bg-danger/10 text-danger border-danger/20",
  audio: "bg-success/10 text-success border-success/20",
  image: "bg-warning/10 text-warning border-warning/25",
  text: "bg-default/50 text-muted border-separator/60",
  pdf: "bg-warning/10 text-warning border-warning/25",
};

export function HyakutakeStatPill({
  children,
  className,
  tone = "neutral",
}: HyakutakeStatPillProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium",
        TONE_CLASS[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}