import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionIntroProps {
  title: string;
  lead?: ReactNode;
  /** Put the lead beside the title on wide screens instead of under it. */
  split?: boolean;
  tone?: "light" | "dark";
  className?: string;
  id?: string;
}

/** A section's title and lead. Hierarchy comes from size and color, never an uppercase label. */
export function SectionIntro({ title, lead, split = false, tone = "light", className, id }: SectionIntroProps) {
  const dark = tone === "dark";
  return (
    <div className={cn(split ? "grid gap-6 lg:grid-cols-12 lg:items-end" : "max-w-[44rem]", className)}>
      <h2
        id={id}
        className={cn(
          "text-[clamp(1.875rem,3.4vw,2.625rem)] font-normal leading-[1.12] tracking-[-.025em]",
          dark ? "text-night-ink" : "text-ink",
          split && "lg:col-span-7",
        )}
      >
        {title}
      </h2>
      {lead && (
        <div
          className={cn(
            "text-base leading-[1.65]",
            dark ? "text-night-ink-2" : "text-ink-2",
            split ? "lg:col-span-4 lg:col-start-9" : "mt-5 max-w-[38rem]",
          )}
        >
          {lead}
        </div>
      )}
    </div>
  );
}
