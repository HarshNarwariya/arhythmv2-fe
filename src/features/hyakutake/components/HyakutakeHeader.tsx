import { HeaderBrand } from "@/components/layout/header/HeaderBrand";
import { HeaderMobileMenu } from "@/components/layout/header/HeaderMobileMenu";
import { HeaderProductAuth } from "@/components/layout/header/HeaderProductAuth";
import { HyakutakeHeaderSearch } from "@/features/hyakutake/components/HyakutakeHeaderSearch";
import { HYAKUTAKE_HOME_PATH } from "@/features/hyakutake/hyakutake-paths";

export function HyakutakeHeader() {
  return (
    <header className="border-separator bg-background/90 sticky top-0 z-50 w-full border-b backdrop-blur-md">
      <div className="relative mx-auto flex h-16 max-w-[1600px] items-center gap-3 px-4 md:gap-4 md:px-6">
        <div className="flex min-w-0 flex-1 items-center gap-3 md:gap-4">
          <HeaderBrand homeTo={HYAKUTAKE_HOME_PATH} />
          <HyakutakeHeaderSearch className="hidden w-full max-w-[480px] min-w-0 flex-1 md:flex" />
        </div>

        <div className="flex shrink-0 items-center gap-2 md:gap-4">
          <HeaderProductAuth
            area="hyakutake"
            authClassName="hidden sm:flex"
            navClassName="hidden lg:flex"
          />
          <HeaderMobileMenu
            area="hyakutake"
            className="sm:hidden"
            searchSlot={<HyakutakeHeaderSearch className="flex w-full" />}
          />
        </div>
      </div>
    </header>
  );
}