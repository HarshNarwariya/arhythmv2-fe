import clsx from "clsx";
import type { ReactNode, RefObject } from "react";

type HyakutakeShelfRowProps = {
  ariaLabel: string;
  children: ReactNode;
  scrollRef: RefObject<HTMLDivElement | null>;
  onScroll: () => void;
};

export function HyakutakeShelfRow({
  ariaLabel,
  children,
  scrollRef,
  onScroll,
}: HyakutakeShelfRowProps) {
  return (
    <div className="relative">
      <div
        ref={scrollRef}
        aria-label={ariaLabel}
        className={clsx(
          "flex flex-row gap-4 overflow-x-auto overscroll-x-contain scroll-smooth pb-2",
          "snap-x snap-mandatory [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden",
        )}
        role="list"
        onScroll={onScroll}
      >
        {children}
      </div>
    </div>
  );
}