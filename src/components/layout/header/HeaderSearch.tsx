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
      isDisabled
      name="search"
    >
      <InputGroup className="rounded-full opacity-60" variant="secondary">
        <InputGroup.Prefix>
          <FiSearch aria-hidden className="text-muted size-4" />
        </InputGroup.Prefix>
        <InputGroup.Input
          className="text-sm"
          disabled
          placeholder={siteConfig.headerSearch.placeholder}
          readOnly
          title="Search coming soon"
          type="search"
        />
        <InputGroup.Suffix>
          <span aria-hidden className="bg-separator mx-1 hidden h-4 w-px sm:block" />
          <button
            aria-label="Browse categories"
            className="text-muted hidden rounded-md p-1 sm:block"
            disabled
            title="Coming soon"
            type="button"
          >
            <FiFolder aria-hidden className="size-4" />
          </button>
        </InputGroup.Suffix>
      </InputGroup>
    </TextField>
  );
}