import { Button } from "@heroui/react";
import clsx from "clsx";
import { LuHeart } from "react-icons/lu";
import { useNavigate } from "react-router-dom";

import { playerIconMdClass } from "@/components/layout/music-player/player-icon-styles";
import { useLikedSongsStore } from "@/features/liked-songs/liked-songs-store";
import { useIsAuthenticated } from "@/hooks/useIsAuthenticated";

type PlayerLikeButtonProps = {
  songId: number | undefined;
  className?: string;
};

export function PlayerLikeButton({ songId, className }: PlayerLikeButtonProps) {
  const navigate = useNavigate();
  const isAuthenticated = useIsAuthenticated();
  const isLiked = useLikedSongsStore((state) => (songId ? state.isLiked(songId) : false));
  const toggleLike = useLikedSongsStore((state) => state.toggleLike);

  const disabled = !songId;

  return (
    <Button
      aria-label={isLiked ? "Remove from Liked Songs" : "Save to Liked Songs"}
      aria-pressed={isLiked}
      className={clsx(
        "shrink-0 sm:inline-flex",
        isLiked ? "text-success" : "text-muted hover:text-foreground",
        className,
      )}
      isDisabled={disabled}
      isIconOnly
      size="sm"
      variant="ghost"
      onPress={() => {
        if (!songId) {
          return;
        }
        if (!isAuthenticated) {
          navigate("/auth/login", { state: { from: window.location.pathname } });
          return;
        }
        void toggleLike(songId);
      }}
    >
      <LuHeart
        aria-hidden
        className={playerIconMdClass}
        fill={isLiked ? "currentColor" : "none"}
      />
    </Button>
  );
}