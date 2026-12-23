import { type ReactNode, useEffect, useState } from "react";
import { Button } from "@heroui/react";
import { FiMenu, FiX } from "react-icons/fi";
import { useLocation } from "react-router-dom";

import { type HeaderProductArea } from "@/components/layout/header/header-product-switch";
import { HeaderProductAuth } from "@/components/layout/header/HeaderProductAuth";
import { HeaderSearch } from "@/components/layout/header/HeaderSearch";

type HeaderMobileMenuProps = {
  area: HeaderProductArea;
  className?: string;
  showSearch?: boolean;
  searchSlot?: ReactNode;
};

export function HeaderMobileMenu({
  area,
  className,
  showSearch = true,
  searchSlot,
}: HeaderMobileMenuProps) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  const close = () => setOpen(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) {
      return;
    }
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <>
      <div className={className}>
        <Button
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="min-w-9"
          size="sm"
          variant="ghost"
          onPress={() => setOpen((value) => !value)}
        >
          {open ? (
            <FiX aria-hidden className="size-5" />
          ) : (
            <FiMenu aria-hidden className="size-5" />
          )}
        </Button>
      </div>

      {open ? (
        <>
          <button
            aria-label="Close menu"
            className="bg-background/60 fixed inset-0 top-16 z-40 sm:hidden"
            type="button"
            onClick={close}
          />
          <div
            className="border-separator bg-background fixed inset-x-0 top-16 z-50 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b px-4 py-4 shadow-lg sm:hidden"
            role="dialog"
            aria-label="Mobile navigation"
          >
            <div className="mx-auto flex w-full max-w-lg flex-col gap-5">
              {searchSlot != null ? (
                searchSlot
              ) : showSearch ? (
                <HeaderSearch className="flex w-full" />
              ) : null}
              <HeaderProductAuth
                area={area}
                authClassName="w-full justify-start"
                layout="column"
                onNavigate={close}
              />
            </div>
          </div>
        </>
      ) : null}
    </>
  );
}