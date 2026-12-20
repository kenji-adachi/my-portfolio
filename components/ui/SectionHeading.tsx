import type { ReactNode } from "react";

type SectionHeadingProps = {
  children: ReactNode;
};

export default function SectionHeading({ children }: SectionHeadingProps) {
  return (
    <div className="mx-auto mb-8 flex w-full max-w-7xl items-center gap-4 sm:gap-6">
      <h2 className="text-[clamp(1.5rem,5vw,3rem)] font-bold">{children}</h2>
      <span
        aria-hidden="true"
        className="h-px min-w-4 flex-1 bg-gray-500/60 dark:bg-gray-400/50"
      />
    </div>
  );
}
