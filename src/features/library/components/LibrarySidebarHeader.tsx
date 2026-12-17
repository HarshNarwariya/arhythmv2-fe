import { Button, Typography } from "@heroui/react";
import { FiPlus } from "react-icons/fi";

import { LibrarySidebarCollapseIcon } from "@/features/library/components/LibrarySidebarToggleIcons";
import { useLibrarySidebar } from "@/features/library/context/LibrarySidebarContext";

export function LibrarySidebarHeader() {
  const { toggleCollapsed } = useLibrarySidebar();

  return (
    <header className="flex items-center justify-between gap-2">
      <div className="flex min-w-0 items-center gap-2">
        <Button
          aria-label="Collapse library"
          className="shrink-0"
          isIconOnly
          size="sm"
          variant="ghost"
          onPress={toggleCollapsed}
        >
          <LibrarySidebarCollapseIcon className="text-foreground size-6" />
        </Button>
        <Typography className="truncate text-base font-semibold" type="body-sm">
          Your Library
        </Typography>
      </div>
      <Button
        aria-label="Create playlist or folder (coming soon)"
        isDisabled
        isIconOnly
        size="sm"
        variant="ghost"
      >
        <FiPlus aria-hidden className="size-5" />
      </Button>
    </header>
  );
}