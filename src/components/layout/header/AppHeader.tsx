import { HeaderAuthActions } from "@/components/layout/header/HeaderAuthActions";
import { HeaderBrand } from "@/components/layout/header/HeaderBrand";
import { HeaderMobileMenu } from "@/components/layout/header/HeaderMobileMenu";
import { HeaderNavLinks } from "@/components/layout/header/HeaderNavLinks";
import { HeaderSearch } from "@/components/layout/header/HeaderSearch";

export function AppHeader() {
  return (
    <header className="border-separator bg-background/90 sticky top-0 z-50 w-full border-b backdrop-blur-md">
      <div className="relative mx-auto flex h-16 max-w-[1600px] items-center gap-3 px-4 md:gap-4 md:px-6">
        <div className="flex min-w-0 flex-1 items-center gap-3 md:gap-4">
          <HeaderBrand />
          <HeaderSearch className="hidden w-full max-w-[480px] min-w-0 flex-1 md:flex" />
        </div>

        <div className="flex shrink-0 items-center gap-2 md:gap-4">
          <HeaderNavLinks className="hidden lg:flex" />
          <HeaderAuthActions className="hidden sm:flex" />
          <HeaderMobileMenu className="sm:hidden" />
        </div>
      </div>
    </header>
  );
}