import { type RefObject } from "react";
import { useScroll, useTransform } from "framer-motion";

/** Scroll distance (px) over which the hero fully collapses. */
const HERO_COLLAPSE_DISTANCE = 380;
const CARDS_LIFT_FACTOR = 0.14;

export function useFullscreenParallax(scrollRef: RefObject<HTMLElement | null>) {
  const { scrollY } = useScroll({
    container: scrollRef,
  });

  const heroScale = useTransform(
    scrollY,
    [0, HERO_COLLAPSE_DISTANCE],
    [1, 0],
    { clamp: true },
  );

  const heroOpacity = useTransform(
    scrollY,
    [0, HERO_COLLAPSE_DISTANCE * 0.92],
    [1, 0],
    { clamp: true },
  );

  const heroY = useTransform(
    scrollY,
    [0, HERO_COLLAPSE_DISTANCE],
    [0, -160],
    { clamp: true },
  );

  const cardsY = useTransform(
    scrollY,
    [0, HERO_COLLAPSE_DISTANCE * 2],
    [0, -HERO_COLLAPSE_DISTANCE * CARDS_LIFT_FACTOR],
    { clamp: false },
  );

  return { scrollY, heroY, heroScale, heroOpacity, cardsY, heroCollapseDistance: HERO_COLLAPSE_DISTANCE };
}