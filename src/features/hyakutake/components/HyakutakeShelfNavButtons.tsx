import { Button } from "@heroui/react";
import clsx from "clsx";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

type HyakutakeShelfNavButtonsProps = {
  canScrollBack: boolean;
  canScrollForward: boolean;
  onScrollBack: () => void;
  onScrollForward: () => void;
  className?: string;
};

export function HyakutakeShelfNavButtons({
  canScrollBack,
  canScrollForward,
  onScrollBack,
  onScrollForward,
  className,
}: HyakutakeShelfNavButtonsProps) {
  if (!canScrollBack && !canScrollForward) {
    return null;
  }

  return (
    <div className={clsx("flex items-center gap-2", className)}>
      <Button
        aria-label="Scroll left"
        className="rounded-full"
        isDisabled={!canScrollBack}
        isIconOnly
        size="sm"
        variant="secondary"
        onPress={onScrollBack}
      >
        <FiChevronLeft aria-hidden className="size-5" />
      </Button>
      <Button
        aria-label="Scroll right"
        className="rounded-full"
        isDisabled={!canScrollForward}
        isIconOnly
        size="sm"
        variant="secondary"
        onPress={onScrollForward}
      >
        <FiChevronRight aria-hidden className="size-5" />
      </Button>
    </div>
  );
}