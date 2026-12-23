import clsx from "clsx";
import type { ReactNode } from "react";

type HyakutakePageMainProps = {
  children: ReactNode;
  className?: string;
};

export function HyakutakePageMain({ children, className }: HyakutakePageMainProps) {
  return (
    <main
      className={clsx(
        "mx-auto flex w-full max-w-[1600px] flex-1 flex-col gap-10 px-4 py-8 md:px-6",
        className,
      )}
    >
      {children}
    </main>
  );
}