import { Button, Typography } from "@heroui/react";
import { FiList, FiSearch } from "react-icons/fi";

export function LibraryListToolbar() {
  return (
    <div className="flex items-center justify-between gap-2">
      <Button aria-label="Search library" isIconOnly size="sm" variant="ghost">
        <FiSearch aria-hidden className="text-muted size-5" />
      </Button>
      <Button
        className="text-muted hover:text-foreground gap-1.5 font-medium"
        size="sm"
        variant="ghost"
      >
        <Typography className="text-inherit" type="body-sm">
          Recents
        </Typography>
        <FiList aria-hidden className="size-4" />
      </Button>
    </div>
  );
}