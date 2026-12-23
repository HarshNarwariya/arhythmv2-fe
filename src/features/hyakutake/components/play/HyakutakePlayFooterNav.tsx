import { Button } from "@heroui/react";
import { useNavigate } from "react-router-dom";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

import { hyakutakeAlbumPath } from "@/features/hyakutake/hyakutake-paths";

type HyakutakePlayFooterNavProps = {
  albumId: number;
  canGoPrevious: boolean;
  canGoNext: boolean;
  listLabel?: string;
  onPrevious: () => void;
  onNext: () => void;
};

export function HyakutakePlayFooterNav({
  albumId,
  canGoPrevious,
  canGoNext,
  listLabel = "All in album",
  onPrevious,
  onNext,
}: HyakutakePlayFooterNavProps) {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
      <Button
        className="sm:min-w-[9rem] sm:flex-1"
        isDisabled={!canGoPrevious}
        variant="secondary"
        onPress={onPrevious}
      >
        <FiChevronLeft aria-hidden className="size-5" />
        Previous
      </Button>
      <Button
        className="sm:min-w-[9rem]"
        variant="secondary"
        onPress={() => navigate(hyakutakeAlbumPath(albumId))}
      >
        {listLabel}
      </Button>
      <Button
        className="sm:min-w-[9rem] sm:flex-[1.35]"
        isDisabled={!canGoNext}
        variant="primary"
        onPress={onNext}
      >
        Next
        <FiChevronRight aria-hidden className="size-5" />
      </Button>
    </div>
  );
}