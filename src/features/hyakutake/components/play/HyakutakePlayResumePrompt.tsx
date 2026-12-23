import { Button } from "@heroui/react";
import { FiX } from "react-icons/fi";

import { formatPlayerTime } from "@/features/hyakutake/lib/format-player-time";

type HyakutakePlayResumePromptProps = {
  resumeAtSeconds: number;
  onResume: () => void;
  onStartOver: () => void;
  onDismiss: () => void;
};

export function HyakutakePlayResumePrompt({
  resumeAtSeconds,
  onResume,
  onStartOver,
  onDismiss,
}: HyakutakePlayResumePromptProps) {
  return (
    <div className="mb-3 flex flex-wrap items-center gap-2 rounded-xl bg-black/75 px-3 py-2.5 text-white shadow-lg ring-1 ring-white/10 backdrop-blur-sm">
      <p className="min-w-0 flex-1 text-sm">
        Resume from{" "}
        <span className="text-accent font-semibold tabular-nums">
          {formatPlayerTime(resumeAtSeconds)}
        </span>
        ?
      </p>
      <Button className="shrink-0" size="sm" variant="primary" onPress={onResume}>
        Resume
      </Button>
      <Button className="shrink-0" size="sm" variant="secondary" onPress={onStartOver}>
        Start over
      </Button>
      <Button
        isIconOnly
        aria-label="Dismiss resume prompt"
        className="shrink-0 text-white"
        size="sm"
        variant="ghost"
        onPress={onDismiss}
      >
        <FiX aria-hidden className="size-4" />
      </Button>
    </div>
  );
}