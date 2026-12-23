import { useCallback, useEffect, useRef, useState } from "react";

export function useHyakutakeShelfScroll(deps: unknown[] = []) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollBack, setCanScrollBack] = useState(false);
  const [canScrollForward, setCanScrollForward] = useState(false);

  const updateScrollButtons = useCallback(() => {
    const element = scrollRef.current;
    if (!element) {
      return;
    }
    const maxScrollLeft = element.scrollWidth - element.clientWidth;
    setCanScrollBack(element.scrollLeft > 4);
    setCanScrollForward(element.scrollLeft < maxScrollLeft - 4);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    const element = scrollRef.current;
    if (!element) {
      return;
    }
    const observer = new ResizeObserver(() => updateScrollButtons());
    observer.observe(element);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- re-measure when shelf content changes
  }, [updateScrollButtons, ...deps]);

  const scrollByPage = useCallback((direction: -1 | 1) => {
    const element = scrollRef.current;
    if (!element) {
      return;
    }
    const distance = Math.max(element.clientWidth * 0.85, 280);
    element.scrollBy({ left: direction * distance, behavior: "smooth" });
  }, []);

  return {
    scrollRef,
    canScrollBack,
    canScrollForward,
    scrollByPage,
    onScroll: updateScrollButtons,
  };
}