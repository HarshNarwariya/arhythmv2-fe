import clsx from "clsx";

import { MoonFilledIcon, SunFilledIcon } from "@/components/icons";
import { useAppTheme } from "@/theme/theme-context";

export type ThemeToggleProps = {
  className?: string;
};

/** Cycles light ↔ dark (keeps `system` if that was the stored mode, toggles resolved appearance). */
export function ThemeToggle({ className }: ThemeToggleProps) {
  const { resolvedTheme, setTheme, isLight } = useAppTheme();

  if (!resolvedTheme) {
    return <div aria-hidden className="h-6 w-6" />;
  }

  return (
    <button
      aria-label={`Switch to ${isLight ? "dark" : "light"} mode`}
      className={clsx(
        "inline-flex h-auto w-auto cursor-pointer items-center justify-center rounded-lg border-none bg-transparent px-px transition-opacity hover:opacity-80",
        className,
      )}
      type="button"
      onClick={() => setTheme(isLight ? "dark" : "light")}
    >
      {isLight ? <MoonFilledIcon size={22} /> : <SunFilledIcon size={22} />}
    </button>
  );
}