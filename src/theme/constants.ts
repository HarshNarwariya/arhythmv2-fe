import type { ThemeMode } from "@/theme/types";

/** Must match HeroUI `useTheme` storage key. */
export const THEME_STORAGE_KEY = "heroui-theme";

export const DEFAULT_THEME: ThemeMode = "system";

export const THEME_OPTIONS: { value: ThemeMode; label: string }[] = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
];