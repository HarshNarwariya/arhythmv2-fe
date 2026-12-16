import { createContext, useContext, useEffect, useMemo, type ReactNode } from "react";
import { useTheme } from "@heroui/react";

import { DEFAULT_THEME } from "@/theme/constants";
import { syncFavicon } from "@/theme/sync-favicon";
import type { ThemeContextValue, ThemeMode } from "@/theme/types";

const ThemeContext = createContext<ThemeContextValue | null>(null);

type ThemeProviderProps = {
  children: ReactNode;
  defaultTheme?: ThemeMode;
};

export function ThemeProvider({
  children,
  defaultTheme = DEFAULT_THEME,
}: ThemeProviderProps) {
  const { theme, resolvedTheme, setTheme } = useTheme(defaultTheme);

  useEffect(() => {
    syncFavicon(resolvedTheme as ThemeContextValue["resolvedTheme"]);
  }, [resolvedTheme]);

  const value = useMemo<ThemeContextValue>(() => {
    const resolved = resolvedTheme as ThemeContextValue["resolvedTheme"];
    return {
      theme: theme as ThemeMode,
      resolvedTheme: resolved,
      setTheme: (next) => setTheme(next),
      isDark: resolved === "dark",
      isLight: resolved === "light",
    };
  }, [resolvedTheme, setTheme, theme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useAppTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useAppTheme must be used within ThemeProvider");
  }
  return context;
}