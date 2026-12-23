import clsx from "clsx";
import type { ReactNode } from "react";

type HyakutakeSectionProps = {
  children: ReactNode;
  /** Small caps line above the title, e.g. “Your collection”. */
  eyebrow?: string;
  title: string;
  /** Accent count or secondary phrase next to the title. */
  titleAside?: ReactNode;
  headerEnd?: ReactNode;
  className?: string;
};

export function HyakutakeSection({
  children,
  eyebrow,
  title,
  titleAside,
  headerEnd,
  className,
}: HyakutakeSectionProps) {
  return (
    <section className={clsx("flex flex-col gap-5", className)}>
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          {eyebrow ? (
            <p className="text-muted text-[0.7rem] font-semibold tracking-[0.2em] uppercase">
              {eyebrow}
            </p>
          ) : null}
          <div className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <h2 className="text-foreground text-2xl font-bold tracking-tight md:text-[1.65rem]">
              {title}
            </h2>
            {titleAside ? (
              <div className="text-muted text-base font-medium md:text-lg">{titleAside}</div>
            ) : null}
          </div>
        </div>
        {headerEnd ? <div className="flex shrink-0 items-center gap-2">{headerEnd}</div> : null}
      </header>
      {children}
    </section>
  );
}