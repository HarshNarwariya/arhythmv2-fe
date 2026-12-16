import { Button } from "@heroui/react";
import clsx from "clsx";

import { THEME_OPTIONS } from "@/theme/constants";
import { useAppTheme } from "@/theme/theme-context";
import type { ThemeMode } from "@/theme/types";

export type ThemeModePickerProps = {
  className?: string;
};

export function ThemeModePicker({ className }: ThemeModePickerProps) {
  const { theme, setTheme } = useAppTheme();

  return (
    <div
      className={clsx("inline-flex flex-wrap gap-1 rounded-xl border border-separator p-1", className)}
      role="group"
      aria-label="Theme"
    >
      {THEME_OPTIONS.map((option) => (
        <Button
          key={option.value}
          aria-pressed={theme === option.value}
          size="sm"
          type="button"
          variant={theme === option.value ? "primary" : "tertiary"}
          onPress={() => setTheme(option.value as ThemeMode)}
        >
          {option.label}
        </Button>
      ))}
    </div>
  );
}