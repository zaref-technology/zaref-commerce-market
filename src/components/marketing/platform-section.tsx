"use client";

import { CheckCircle2, ChevronRight, Package, ShoppingBag, Truck } from "lucide-react";
import Image from "next/image";
import { Fragment, useEffect, useRef, useState } from "react";
import { ORDER_STAGES } from "@/components/marketing/order-track";
import { cn } from "@/lib/utils";

// Follow the same cash-on-delivery order shown in the WhatsApp example below.
const journey = [
  {
    icon: ShoppingBag,
    title: "Order placed",
    text: "ZAREF updates stock and creates a GST invoice. Buyers can confirm COD orders on WhatsApp before you pack.",
    update: "Order #1046 confirmed",
    detail: "₹2,349 · Cash on delivery",
    time: "Thu 11:44",
  },
  {
    icon: Package,
    title: "Pack and ship",
    text: "Print the label and book a pickup. Using your own courier? Add the courier name and tracking number.",
    update: "Pickup booked",
    detail: "Order #1046 · Delhivery",
    time: "Thu 16:05",
  },
  {
    icon: Truck,
    title: "In transit",
    text: "Each courier scan updates the order in ZAREF. Your buyer gets WhatsApp updates from pickup to delivery.",
    update: "Out for delivery",
    detail: "Order #1046 · Bengaluru",
    time: "Sat 09:12",
  },
  {
    icon: CheckCircle2,
    title: "Delivery confirmed",
    text: "Delivered orders close automatically. You can review failed deliveries and returns in one list.",
    update: "Order #1046 delivered",
    detail: "₹2,349 collected · Bengaluru",
    time: "Sat 13:30",
  },
] as const;

export function PlatformSection() {
  const [active, setActive] = useState(0);
  const trackRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const current = journey[active];
  const StatusIcon = current.icon;

  useEffect(() => {
    const track = trackRef.current;
    const panel = panelRef.current;
    if (!track || !panel) return;

    // The sticky panel moves through the track as the page scrolls, in either direction.
    const syncStep = () => {
      const distance = track.offsetHeight - panel.offsetHeight;
      if (distance > 0) {
        const progress = Math.min(1, Math.max(0, panel.offsetTop / distance));
        setActive(Math.round(progress * (journey.length - 1)));
      }
    };

    const layout = () => {
      // On shorter screens, let the heading scroll past before pinning the controls.
      panel.style.top = `min(4rem, ${window.innerHeight - panel.offsetHeight}px)`;
      syncStep();
    };
    const observer = new ResizeObserver(layout);
    observer.observe(track);
    observer.observe(panel);
    layout();
    window.addEventListener("scroll", syncStep, { passive: true });
    window.addEventListener("resize", layout);
    return () => {
      window.removeEventListener("scroll", syncStep);
      window.removeEventListener("resize", layout);
      observer.disconnect();
    };
  }, []);

  function selectStep(index: number) {
    if (index === active) return;
    setActive(index);
    const track = trackRef.current;
    const panel = panelRef.current;
    if (!track || !panel) return;
    const distance = track.offsetHeight - panel.offsetHeight;
    if (!distance) return;

    // Align the scroll position too, so the next wheel or touch gesture continues here.
    const start = track.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(panel).top);
    window.scrollTo({ top: start + distance * index / (journey.length - 1), behavior: "instant" });
  }

  return (
    <section id="platform" ref={trackRef} aria-labelledby="platform-title" className="order-journey relative scroll-mt-16">
      <div ref={panelRef} className="mx-auto grid max-w-310 content-center items-center gap-y-6 px-5 py-10 sm:px-8 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-10 lg:[@media(max-height:720px)]:gap-y-6">
        <h2
          id="platform-title"
          className="text-[clamp(2.25rem,4.6vw,3.75rem)] leading-[1.04] font-medium tracking-[-.045em] text-balance lg:col-span-5 lg:self-end lg:[@media(max-height:720px)]:text-5xl"
        >
          From checkout to delivery
        </h2>

        <div className="relative isolate aspect-square w-full overflow-hidden rounded-2xl bg-card sm:aspect-[3/2] sm:rounded-3xl lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:aspect-square lg:max-h-[max(27rem,100svh-10rem)]">
          {ORDER_STAGES.map((stage, index) => (
            <Image
              key={stage}
              src={`/order/${stage.toLowerCase()}.webp`}
              alt=""
              fill
              unoptimized
              className={cn(
                "object-cover object-[center_30%] ease-standard motion-safe:transition-[opacity,scale] motion-safe:duration-[420ms,850ms]",
                index === active ? "opacity-100" : "opacity-0 motion-safe:scale-105",
              )}
            />
          ))}

          <div aria-live="polite" aria-atomic="true" className="absolute inset-x-3 bottom-3 mx-auto max-w-sm rounded-2xl border border-white/20 bg-black/65 p-4 text-white shadow-lg backdrop-blur-xl sm:bottom-8 sm:p-5">
            <div key={current.title} className="flex items-center gap-3 motion-safe:animate-[rise_360ms_var(--ease-standard)_both]">
              <StatusIcon size={24} strokeWidth={1.6} className="hidden shrink-0 min-[370px]:block" aria-hidden="true" />
              <div className="flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                  <p className="text-sm font-medium sm:text-base">{current.update}</p>
                  <span className="text-xs text-white/75 tabular-nums">{current.time}</span>
                </div>
                <p className="mt-0.5 text-xs text-white/80 sm:text-sm">{current.detail}</p>
              </div>
            </div>
            <div className="mt-4 flex gap-1.5" aria-hidden="true">
              {ORDER_STAGES.map((stage, index) => (
                <span key={stage} className="h-0.5 flex-1 rounded-full bg-white/25">
                  <span className={cn("block h-full origin-left rounded-full bg-white duration-500 ease-standard motion-safe:transition-transform", index > active && "scale-x-0")} />
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-4 lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:grid-cols-1 lg:self-start lg:border-b lg:border-line-strong">
          {journey.map(({ title, text, icon: Icon }, index) => {
            const selected = active === index;
            const panelId = `order-step-${index}`;
            return (
              <Fragment key={title}>
                <button
                  type="button"
                  aria-expanded={selected}
                  aria-controls={panelId}
                  aria-disabled={selected}
                  onClick={() => selectStep(index)}
                  className={cn(
                    "row-start-1 flex flex-col items-center gap-2 border-b-2 pb-3 text-xs font-medium transition-colors sm:text-base lg:row-auto lg:flex-row lg:gap-4 lg:border-t lg:border-b-0 lg:py-5 lg:text-xl lg:tracking-[-.02em] lg:[@media(max-height:720px)]:py-3.5",
                    selected ? "border-accent text-ink lg:border-line-strong" : "cursor-pointer border-line-strong text-ink-2 hover:text-ink",
                  )}
                >
                  <Icon size={22} strokeWidth={1.6} className={selected ? "text-accent" : undefined} aria-hidden="true" />
                  <span className="lg:hidden">{ORDER_STAGES[index]}</span>
                  <span className="hidden lg:inline">{title}</span>
                  <ChevronRight size={18} aria-hidden="true" className={cn("ml-auto hidden transition-transform lg:block", selected && "rotate-90")} />
                </button>
                <div
                  id={panelId}
                  aria-hidden={!selected}
                  className={cn(
                    "col-span-full row-start-2 lg:row-auto lg:grid lg:duration-300 lg:ease-standard lg:motion-safe:transition-[grid-template-rows,opacity]",
                    selected ? "max-lg:motion-safe:animate-[rise_300ms_var(--ease-standard)_both] lg:grid-rows-[1fr]" : "hidden lg:grid-rows-[0fr] lg:opacity-0",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="min-h-[calc(3lh+1.25rem)] pt-5 text-[15px] leading-relaxed text-pretty text-ink-2 sm:text-base lg:min-h-[calc(3lh+1.5rem)] lg:pt-0 lg:pb-6 lg:pl-[38px]">
                      {text}
                    </p>
                  </div>
                </div>
              </Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}
