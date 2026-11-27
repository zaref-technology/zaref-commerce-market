import type { ReactNode } from "react";

interface PageHeroProps {
  /** Where the page sits, shown quietly above the title. */
  label: string;
  title: string;
  lead: ReactNode;
  actions?: ReactNode;
  /** Optional block on the right of the title on wide screens. */
  aside?: ReactNode;
}

/** The opening of every inner page: a left-aligned title on the page surface, closed by a hairline. */
export function PageHero({ label, title, lead, actions, aside }: PageHeroProps) {
  return (
    <section className="border-b border-line">
      <div className="mx-auto grid max-w-310 gap-12 px-4 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-24 lg:grid-cols-12 lg:items-end">
        <div className={aside ? "lg:col-span-7" : "lg:col-span-9"}>
          <p className="rise text-sm text-ink-3">{label}</p>
          <h1 className="rise mt-4 text-[clamp(2.25rem,4.6vw,3.5rem)] font-normal leading-[1.06] tracking-[-.03em] text-ink [--i:1]">{title}</h1>
          <div className="rise mt-6 max-w-[38rem] text-lg leading-[1.6] text-ink-2 [--i:2]">{lead}</div>
          {actions && <div className="rise mt-8 flex flex-col gap-3 sm:flex-row [--i:3]">{actions}</div>}
        </div>
        {aside && <div className="rise [--i:3] lg:col-span-5">{aside}</div>}
      </div>
    </section>
  );
}
