"use client";

import { ArrowRight, ChartNoAxesColumn, IndianRupee, Maximize2, Package, Store, X, ZoomIn, ZoomOut } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { type KeyboardEvent, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import storefront from "../../../public/why/brand.webp";
import checkout from "../../../public/why/checkout.webp";
import inventory from "../../../public/why/stock.webp";
import insights from "../../../public/why/insights.webp";

const reasons = [
  {
    id: "brand",
    label: "Your brand",
    icon: Store,
    title: "A storefront that feels like yours.",
    detail: "Sell on your own domain. Choose which collections, offers and new arrivals shoppers see first.",
    preview: "Storefront",
    screenshot: storefront,
    alt: "Zone 11 storefront with four graphic T-shirts and quick-add buttons.",
  },
  {
    id: "checkout",
    label: "Checkout",
    icon: IndianRupee,
    title: "Checkout built for India.",
    detail: "Connect your payment provider for UPI and cards. Set cash-on-delivery limits and generate GST invoices.",
    preview: "Payment options",
    screenshot: checkout,
    alt: "Example ₹499 checkout with UPI, cards, netbanking and wallet options.",
  },
  {
    id: "stock",
    label: "Inventory",
    icon: Package,
    title: "Your stock at a glance.",
    detail: "Check prices, stock levels and publishing status together. Edit one product or import your catalogue in bulk.",
    preview: "Product catalogue",
    screenshot: inventory,
    alt: "Products dashboard showing prices, available quantities and publishing status.",
  },
  {
    id: "insights",
    label: "Insights",
    icon: ChartNoAxesColumn,
    title: "See what turns into sales.",
    detail: "Compare visits, product views and orders. Track your conversion rate and see how traffic changes day by day.",
    preview: "Sample report",
    screenshot: insights,
    alt: "Example report with visitors, product views, orders, conversion rate and a daily traffic graph.",
  },
];

export function WhyZarefSection() {
  const [active, setActive] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const current = reasons[active];
  const touch = useRef<{ x: number; y: number } | null>(null);

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = reasons.length - 1;
    let next: number;
    switch (event.key) {
      case "ArrowLeft": next = index === 0 ? last : index - 1; break;
      case "ArrowRight": next = index === last ? 0 : index + 1; break;
      case "Home": next = 0; break;
      case "End": next = last; break;
      default: return;
    }
    event.preventDefault();
    setActive(next);
    document.getElementById(`why-tab-${reasons[next].id}`)?.focus({ preventScroll: true });
  }

  return (
    <section id="why-zaref" aria-labelledby="why-title" className="relative scroll-mt-16 border-y border-line py-16 sm:py-20 lg:py-24 [@media(max-height:760px)]:py-10">
      {/* Bookmarks to the former store gallery still land here. */}
      <span id="showcase" aria-hidden="true" className="absolute top-0 scroll-mt-16" />
      <div className="mx-auto grid max-w-310 items-center gap-y-7 px-5 sm:grid-cols-[1fr_auto] sm:gap-y-9 sm:px-8 [@media(max-height:760px)]:gap-y-6">
        <h2 id="why-title" className="text-[min(8.2vw,2rem)] leading-[1.06] font-medium tracking-[-.045em] text-balance text-ink sm:text-[clamp(2rem,4.4vw,3.625rem)]">
          Why ZAREF Commerce?
        </h2>
        <Link href="/pricing" className="group order-last inline-flex items-center gap-2 justify-self-start text-[15px] font-medium text-accent hover:text-accent-strong sm:order-none">
          View plans <ArrowRight size={17} aria-hidden="true" className="transition-transform motion-safe:group-hover:translate-x-1" />
        </Link>

        <div
          className="why-panel col-span-full flex touch-pan-y touch-pinch-zoom flex-col overflow-hidden rounded-3xl text-white"
          onTouchStart={({ touches }) => {
            touch.current = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null;
          }}
          onTouchEnd={({ changedTouches }) => {
            const start = touch.current;
            touch.current = null;
            if (!start) return;
            const dx = changedTouches[0].clientX - start.x;
            const dy = changedTouches[0].clientY - start.y;
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
              setActive((index) => (index + (dx < 0 ? 1 : -1) + reasons.length) % reasons.length);
            }
          }}
        >
          <div role="tablist" aria-label="Reasons to choose ZAREF Commerce" className="order-last mx-3 grid grid-cols-4 gap-1.5 pb-5 min-[360px]:mx-4 min-[360px]:gap-2 sm:mx-8 sm:gap-5 sm:pb-6 lg:mx-12 lg:gap-8">
            {reasons.map(({ id, label, icon: Icon }, index) => (
              <button
                key={id}
                type="button"
                role="tab"
                id={`why-tab-${id}`}
                aria-selected={index === active}
                aria-controls={`why-panel-${id}`}
                tabIndex={index === active ? 0 : -1}
                onKeyDown={(event) => navigate(event, index)}
                onClick={() => setActive(index)}
                className="flex cursor-pointer flex-col items-center gap-1.5 border-t-2 border-white/25 pt-4 text-[11px] font-medium text-white/75 transition-colors hover:text-white aria-selected:border-white aria-selected:text-white min-[360px]:text-xs sm:flex-row sm:gap-3 sm:text-base"
              >
                <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>

          <div className="grid items-center gap-7 p-4 pb-7 sm:p-8 md:grid-cols-[2fr_3fr] lg:gap-10 lg:p-12 md:[@media(max-height:760px)]:py-5">
            {reasons.map(({ id, title, detail }, index) => (
              <div
                key={id}
                id={`why-panel-${id}`}
                role="tabpanel"
                aria-labelledby={`why-tab-${id}`}
                aria-hidden={index !== active}
                tabIndex={index === active ? 0 : -1}
                className={cn(
                  "col-start-1 row-start-2 self-start px-1 transition-none sm:px-0 md:row-start-1 md:self-center",
                  index === active ? "motion-safe:animate-[rise_400ms_var(--ease-standard)_both]" : "invisible",
                )}
              >
                <h3 className="text-[clamp(1.75rem,3.5vw,3rem)] leading-[1.06] font-medium tracking-[-.04em] text-balance">{title}</h3>
                <p className="mt-4 text-[15px] leading-relaxed text-pretty text-white/85 sm:text-[17px]">{detail}</p>
              </div>
            ))}
            <button
              type="button"
              aria-label={`Expand ${current.preview.toLowerCase()} preview`}
              aria-haspopup="dialog"
              onClick={() => dialog.current?.showModal()}
              className="row-start-1 w-full cursor-zoom-in overflow-hidden rounded-xl border border-white/20 bg-white/10 text-left shadow-2xl transition-colors hover:border-white/50 md:col-start-2 md:max-w-[90svh] md:justify-self-center"
            >
              <span className="flex items-center justify-between gap-2 px-3 py-2 text-xs font-medium text-white/90 sm:px-4 sm:py-2.5">
                {current.preview} preview
                <Maximize2 size={15} aria-hidden="true" />
              </span>
              <span className="relative block aspect-[2/1] bg-[#eff4fa]" aria-hidden="true">
                {reasons.map(({ id, screenshot }, index) => (
                  <Image
                    key={id}
                    src={screenshot}
                    alt=""
                    fill
                    unoptimized
                    draggable={false}
                    className={cn("object-contain duration-300 ease-standard motion-safe:transition-opacity", active === index ? "opacity-100" : "opacity-0")}
                  />
                ))}
              </span>
            </button>
          </div>
        </div>
        <dialog
          ref={dialog}
          aria-label={`${current.preview} preview`}
          className="why-dialog m-auto w-[min(92rem,96vw,188svh-6.5rem)] max-w-none overflow-hidden rounded-2xl bg-night-2 text-white backdrop:bg-black/80 backdrop:backdrop-blur-sm"
          onClose={() => setZoomed(false)}
          onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        >
          <div className="flex items-center gap-1 px-3 py-1 text-sm font-medium sm:px-5">
            <span className="mr-auto">{current.preview} preview</span>
            <button type="button" onClick={() => setZoomed(!zoomed)} aria-label={zoomed ? "Zoom out" : "Zoom in"} className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-white/10">
              {zoomed ? <ZoomOut size={20} /> : <ZoomIn size={20} />}
            </button>
            <button type="button" onClick={() => dialog.current?.close()} aria-label="Close preview" className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-white/10">
              <X size={20} />
            </button>
          </div>
          <div className="max-h-[calc(94svh-3.25rem)] overflow-auto overscroll-contain">
            <Image
              src={current.screenshot}
              alt={current.alt}
              unoptimized
              className={cn("h-auto max-w-none", zoomed ? "w-[max(155%,58rem)]" : "w-full")}
            />
          </div>
        </dialog>
      </div>
    </section>
  );
}
