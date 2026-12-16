import clsx from "clsx";

type IconProps = {
  className?: string;
};

/** Two vertical spines + slanted spine — matches collapsed-rail reference. */
function LibraryShelfOutlineIcon({ className }: IconProps) {
  return (
    <svg
      aria-hidden
      className={clsx("shrink-0", className)}
      fill="none"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M5.25 5v14.25"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.75"
      />
      <path
        d="M10.25 3.75v16.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.75"
      />
      <path
        d="M14.25 6.25 17.75 4.75v15.5l-3.5-1.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.75"
      />
    </svg>
  );
}

/** Sidebar is open — click to collapse. */
export function LibrarySidebarCollapseIcon({ className }: IconProps) {
  return <LibraryShelfOutlineIcon className={className} />;
}

/** Sidebar is collapsed — click to expand. */
export function LibrarySidebarExpandIcon({ className }: IconProps) {
  return <LibraryShelfOutlineIcon className={className} />;
}