import clsx from "clsx";

type LibraryIconProps = {
  className?: string;
};

/** Stacked-library glyph (Spotify-style). */
export function LibraryIcon({ className }: LibraryIconProps) {
  return (
    <svg
      aria-hidden
      className={clsx(className)}
      fill="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M3 5.5A1.5 1.5 0 0 1 4.5 4H9v16H4.5A1.5 1.5 0 0 1 3 18.5v-13ZM10 4h5.5A1.5 1.5 0 0 1 17 5.5v13a1.5 1.5 0 0 1-1.5 1.5H10V4Zm12 0h-4v16h4a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1Z" />
    </svg>
  );
}