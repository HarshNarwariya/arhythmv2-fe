import { Slider } from "@heroui/react";
import clsx from "clsx";

type PlayerSliderProps = {
  "aria-label": string;
  className?: string;
  isDisabled?: boolean;
  maxValue: number;
  minValue?: number;
  step?: number;
  value: number;
  onChange: (value: number) => void;
};

export function PlayerSlider({
  "aria-label": ariaLabel,
  className,
  isDisabled,
  maxValue,
  minValue = 0,
  step = 1,
  value,
  onChange,
}: PlayerSliderProps) {
  return (
    <Slider
      aria-label={ariaLabel}
      className={clsx("player-slider", className)}
      isDisabled={isDisabled}
      maxValue={maxValue}
      minValue={minValue}
      step={step}
      value={value}
      onChange={(next) => {
        const resolved = Array.isArray(next) ? next[0] : next;
        onChange(resolved);
      }}
    >
      <Slider.Track>
        <Slider.Fill />
        <Slider.Thumb />
      </Slider.Track>
    </Slider>
  );
}