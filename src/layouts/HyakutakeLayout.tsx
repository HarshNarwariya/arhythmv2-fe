import { Outlet } from "react-router-dom";

import { MainContentFooter } from "@/components/layout/main-footer";
import { HyakutakeHeader } from "@/features/hyakutake/components/HyakutakeHeader";

export function HyakutakeLayout() {
  return (
    <div className="bg-background text-foreground flex min-h-dvh flex-col">
      <HyakutakeHeader />
      <div className="flex min-h-0 flex-1 flex-col">
        <Outlet />
      </div>
      <div className="border-separator mx-auto w-full max-w-[1600px] border-t px-4 pt-2 pb-8 md:px-6">
        <MainContentFooter />
      </div>
    </div>
  );
}