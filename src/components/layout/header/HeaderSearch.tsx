import clsx from "clsx";
import { InputGroup, TextField } from "@heroui/react";
import { FiFolder, FiSearch } from "react-icons/fi";

import { siteConfig } from "@/config/site";

type HeaderSearchProps = {
  className?: string;
};

export function HeaderSearch({ className }: HeaderSearchProps) {
  return (
    <TextField
      aria-label="Search"
      className={clsx("min-w-0 flex-1", className)}
      name="search"
    >
      <InputGroup className="rounded-full" variant="secondary">
        <InputGroup.Prefix>
          <FiSearch aria-hidden className="text-muted size-4" />
        </InputGroup.Prefix>
        <InputGroup.Input
          className="text-sm"
          placeholder={siteConfig.headerSearch.placeholder}
          type="search"
        />
        <InputGroup.Suffix>
          <span aria-hidden className="bg-separator mx-1 hidden h-4 w-px sm:block" />
          <button
            aria-label="Browse categories"
            className="text-muted hover:text-foreground hidden rounded-md p-1 transition-colors sm:block"
            type="button"
          >
            <FiFolder aria-hidden className="size-4" />
          </button>
        </InputGroup.Suffix>
      </InputGroup>
    </TextField>
  );
}