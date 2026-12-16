import type { ReactNode } from "react";

import { ThemeToggle } from "@/theme";

type AuthScreenLayoutProps = {
  children: ReactNode;
};

export function AuthScreenLayout({ children }: AuthScreenLayoutProps) {
  return (
    <div className="bg-background text-foreground relative flex min-h-screen flex-col items-center justify-center px-6 py-12">
      <div className="fixed right-4 top-4 z-10">
        <ThemeToggle />
      </div>
      <div className="w-full max-w-[26rem]">{children}</div>
    </div>
  );
}