"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";

// Measure the card and its gap together so the controls follow native swipe snapping.
function stepSize(list: HTMLUListElement) {
  const [first, second] = list.children;
  return second ? second.getBoundingClientRect().left - first.getBoundingClientRect().left : 0;
}

export function FeatureCarousel({ titles, children }: { titles: string[]; children: ReactNode }) {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  function show(index: number) {
    const list = track.current;
    if (!list) return;
    list.scrollTo({ left: index * stepSize(list) });
  }

  return (
    <>
      <ul
        ref={track}
        aria-label="Store features"
        onScroll={({ currentTarget: list }) => {
          const step = stepSize(list);
          if (step > 0) setActive(Math.max(0, Math.min(titles.length - 1, Math.round(list.scrollLeft / step))));
        }}
        className="grid gap-3 max-sm:-mx-5 max-sm:snap-x max-sm:snap-mandatory max-sm:auto-cols-[calc(100%-1.75rem)] max-sm:grid-flow-col max-sm:overflow-x-auto max-sm:overscroll-x-contain max-sm:scroll-px-5 max-sm:px-5 max-sm:py-1 max-sm:[scrollbar-width:none] max-sm:motion-safe:scroll-smooth sm:grid-cols-2 sm:gap-4 lg:grid-cols-6 lg:gap-5"
      >
        {children}
      </ul>
      <div className="mt-3 flex items-center justify-between sm:hidden">
        <span className="sr-only" role="status">{titles[active]}, {active + 1} of {titles.length}</span>
        <div className="-ml-2 flex">
          {titles.map((title, index) => (
            <button
              key={title}
              type="button"
              aria-label={`Show ${title}`}
              aria-current={index === active ? "true" : undefined}
              onClick={() => show(index)}
              className="group grid h-11 cursor-pointer place-items-center px-2"
            >
              <span className="h-2 w-2 rounded-full bg-ink/25 transition-[width,background-color] group-aria-[current=true]:w-6 group-aria-[current=true]:bg-accent" />
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" aria-label="Previous feature group" disabled={active === 0} onClick={() => show(active - 1)} className="grid size-11 cursor-pointer place-items-center rounded-full border border-line-strong text-ink transition-colors enabled:hover:bg-raised disabled:cursor-default disabled:opacity-35">
            <ArrowLeft size={19} aria-hidden="true" />
          </button>
          <button type="button" aria-label="Next feature group" disabled={active === titles.length - 1} onClick={() => show(active + 1)} className="grid size-11 cursor-pointer place-items-center rounded-full border border-line-strong text-ink transition-colors enabled:hover:bg-raised disabled:cursor-default disabled:opacity-35">
            <ArrowRight size={19} aria-hidden="true" />
          </button>
        </div>
      </div>
    </>
  );
}
