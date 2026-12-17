import clsx from "clsx";

export const searchFieldGroupClass = clsx(
  "h-10 min-h-10 w-full min-w-0 items-center gap-0 rounded-full px-1",
  "border-separator/80 border",
  "focus-within:border-accent/50 focus-within:ring-2 focus-within:ring-accent/25",
);

/** Reserved width so spinner / clear / folder do not shift the input while typing. */
export const searchFieldSuffixClass = clsx(
  "text-muted flex shrink-0 items-center justify-end gap-1 pe-2 ps-1",
  "w-[2.25rem] sm:w-[5.75rem]",
);

export const searchFieldInputClass = clsx(
  "text-foreground placeholder:text-muted h-full min-w-0 flex-1 bg-transparent py-0 text-sm font-normal",
  "[&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden",
);

export const searchSuffixIconButtonClass = clsx(
  "text-muted hover:text-foreground inline-flex size-8 shrink-0 items-center justify-center rounded-full transition-colors",
  "disabled:pointer-events-none disabled:opacity-40",
);

export const searchDropdownPanelClass = clsx(
  "bg-surface border-separator absolute top-[calc(100%+0.5rem)] z-[60] w-full overflow-hidden rounded-xl border shadow-lg",
);

export const searchDropdownHintClass = clsx(
  "text-muted-foreground border-separator flex flex-wrap items-center gap-x-8 gap-y-2 border-b px-4 py-3.5",
  "text-sm font-medium",
);

export const searchDropdownKbdClass = clsx(
  "bg-default/60 text-foreground border-separator/90 inline-flex size-8 items-center justify-center rounded-md border shadow-sm",
);

export const searchResultRowClass = (active: boolean) =>
  clsx(
    "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition-colors",
    active ? "bg-default/80" : "hover:bg-default/50",
  );

export const searchResultTitleClass = "text-foreground truncate text-sm font-medium leading-snug";

export const searchResultSubtitleClass = "text-muted truncate text-xs leading-snug";

export const searchSuggestionRowClass = (active: boolean) =>
  clsx(
    "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors",
    active ? "bg-default/80" : "hover:bg-default/50",
  );