import { Button } from "@heroui/react";
import clsx from "clsx";
import { LuSparkles } from "react-icons/lu";

import { playerIconMdClass } from "@/components/layout/music-player/player-icon-styles";
import { usePlayer } from "@/features/player";

type PlayerRecommendationToggleProps = {
  className?: string;
};

export function PlayerRecommendationToggle({ className }: PlayerRecommendationToggleProps) {
  const { recommendationMode, toggleRecommendationMode } = usePlayer();

  return (
    <Button
      aria-label={
        recommendationMode
          ? "Turn off system recommendations"
          : "Play songs from system recommendations"
      }
      aria-pressed={recommendationMode}
      className={clsx("relative", className, recommendationMode && "text-accent")}
      isIconOnly
      size="sm"
      variant="ghost"
      onPress={toggleRecommendationMode}
    >
      <LuSparkles aria-hidden className={playerIconMdClass} />
      {recommendationMode ? (
        <span
          aria-hidden
          className="bg-accent absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full"
        />
      ) : null}
    </Button>
  );
}