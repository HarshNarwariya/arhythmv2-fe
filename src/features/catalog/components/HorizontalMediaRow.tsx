import {
  Button,
  ScrollShadow,
  type ScrollShadowVisibility,
} from "@heroui/react";
import clsx from "clsx";
import { useCallback, useRef, useState, type ReactNode } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

type HorizontalMediaRowProps = {
  children: ReactNode;
  ariaLabel: string;
  /** Tailwind `top-*` class to vertically center nav over artwork. */
  navTopClassName?: string;
};

function canScrollTowardStart(visibility: ScrollShadowVisibility) {
  return visibility === "left" || visibility === "both";
}

function canScrollTowardEnd(visibility: ScrollShadowVisibility) {
  return visibility === "right" || visibility === "both";
}

const HOVER_REVEAL_NAV = clsx(
  "pointer-events-none opacity-0 transition-opacity",
  "group-hover/section:pointer-events-auto group-hover/section:opacity-100",
);

export function HorizontalMediaRow({
  children,
  ariaLabel,
  navTopClassName = "top-[5.75rem]",
}: HorizontalMediaRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [visibility, setVisibility] = useState<ScrollShadowVisibility>("none");

  const scrollByPage = useCallback((direction: -1 | 1) => {
    const element = scrollRef.current;
    if (!element) {
      return;
    }
    const distance = Math.max(element.clientWidth * 0.8, 280);
    element.scrollBy({ left: direction * distance, behavior: "smooth" });
  }, []);

  const navButtonClass = clsx(
    "absolute z-10 -translate-y-1/2 rounded-full shadow-lg",
    "bg-surface-secondary/90 text-foreground backdrop-blur-sm",
    HOVER_REVEAL_NAV,
    navTopClassName,
  );

  return (
    <div className="relative">
      {canScrollTowardStart(visibility) ? (
        <Button
          aria-label="Scroll left"
          className={clsx(navButtonClass, "left-0 -translate-x-1/2")}
          isIconOnly
          size="sm"
          variant="secondary"
          onPress={() => scrollByPage(-1)}
        >
          <FiChevronLeft aria-hidden className="size-5" />
        </Button>
      ) : null}

      {canScrollTowardEnd(visibility) ? (
        <Button
          aria-label="Scroll right"
          className={clsx(navButtonClass, "right-0 translate-x-1/2")}
          isIconOnly
          size="sm"
          variant="secondary"
          onPress={() => scrollByPage(1)}
        >
          <FiChevronRight aria-hidden className="size-5" />
        </Button>
      ) : null}

      <ScrollShadow
        ref={scrollRef}
        hideScrollBar
        aria-label={ariaLabel}
        className="w-full rounded-none py-1"
        orientation="horizontal"
        role="list"
        size={56}
        onVisibilityChange={setVisibility}
      >
        <div className="flex flex-row gap-2 px-0.5 pb-1">{children}</div>
      </ScrollShadow>
    </div>
  );
}