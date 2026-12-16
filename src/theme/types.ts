export type ThemeMode = "light" | "dark" | "system";

export type ResolvedTheme = "light" | "dark";

export type ThemeContextValue = {
  /** User preference stored in localStorage (may be `system`). */
  theme: ThemeMode | string;
  /** Theme applied to the document (`light` or `dark`). */
  resolvedTheme: ResolvedTheme | undefined;
  setTheme: (theme: ThemeMode) => void;
  isDark: boolean;
  isLight: boolean;
};