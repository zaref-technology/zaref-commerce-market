import { Check, CheckCheck, MapPin, MessageCircle } from "lucide-react";

/*
 * The thing each order stage produces, drawn in code: the new-order alert, the courier label, the courier's scans and the
 * delivery slip. All show the same example order (#1046, Ananya Rao, Bengaluru, ₹2,349 cash on delivery) as the rest of the page.
 * Each sits in a box of the same height, so the four cards line up.
 */

const BOX = "relative h-[164px] overflow-hidden rounded-xl border border-line bg-page";

/** Placed: the cash-on-delivery confirmation on the buyer's WhatsApp, in WhatsApp's own colours (as in the big chat below). */
export function NewOrderAlert() {
  return (
    <div className={`${BOX} flex flex-col`} style={{ background: "#efeae2", fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif' }}>
      <div className="flex h-8 shrink-0 items-center gap-2 bg-[#008069] px-2.5 text-white">
        <span className="grid size-5 place-items-center rounded-full bg-[#dfe5e7] text-[10px] font-medium text-[#54656f]">K</span>
        <span className="text-xs font-medium">Kora Handloom</span>
        <MessageCircle size={12} strokeWidth={2} className="ml-auto text-white/80" aria-hidden="true" />
      </div>
      <div className="flex flex-1 flex-col justify-center gap-1 px-2.5">
        <div className="relative max-w-[92%] self-start rounded-md rounded-tl-none bg-white px-2 py-1.5 text-[11px] leading-[15px] text-[#111b21] shadow-[0_1px_0.5px_rgba(11,20,26,.13)]">
          <svg aria-hidden="true" viewBox="0 0 8 13" className="absolute -left-1.5 top-0 h-[10px] w-1.5 text-white"><path fill="currentColor" d="M8 0H1.5C.4 0 0 .9.7 1.7L8 11V0z" /></svg>
          Order #1046 of ₹2,349 is cash on delivery. Please confirm it.
          <span className="float-right ml-1.5 mt-0.5 translate-y-0.5 text-[9px] text-[#667781]">11:42</span>
        </div>
        <div className="flex max-w-[92%] gap-1 self-start">
          <span className="rounded-md bg-white px-2 py-1 text-[11px] font-medium text-[#027eb5] shadow-[0_1px_0.5px_rgba(11,20,26,.13)]">Confirm order</span>
          <span className="rounded-md bg-white px-2 py-1 text-[11px] font-medium text-[#027eb5] shadow-[0_1px_0.5px_rgba(11,20,26,.13)]">Cancel</span>
        </div>
        <div className="relative self-end rounded-md rounded-tr-none bg-[#d9fdd3] px-2 py-1 text-[11px] leading-[15px] text-[#111b21] shadow-[0_1px_0.5px_rgba(11,20,26,.13)]">
          <svg aria-hidden="true" viewBox="0 0 8 13" className="absolute -right-1.5 top-0 h-[10px] w-1.5 text-[#d9fdd3]"><path fill="currentColor" d="M0 0h6.5c1.1 0 1.5.9.8 1.7L0 11V0z" /></svg>
          Confirm order
          <span className="ml-1.5 inline-flex translate-y-0.5 items-center gap-0.5 text-[9px] text-[#667781]">11:44<CheckCheck size={12} strokeWidth={2} className="text-[#53bdeb]" aria-label="Read" /></span>
        </div>
      </div>
    </div>
  );
}

/** A barcode-like pattern of bars, the same every time. */
const bars = Array.from({ length: 46 }, (_, i) => ((i * 7 + 3) % 5) + 1);

/** Packed: the printed courier label, on paper in both themes. */
export function CourierLabel() {
  return (
    <div className={`${BOX} grid place-items-center bg-[repeating-linear-gradient(135deg,transparent_0_10px,color-mix(in_srgb,var(--tone)_6%,transparent)_10px_20px)]`}>
      <div className="w-[88%] -rotate-[2deg] rounded-md bg-[#fffefb] p-2.5 text-[#111827] shadow-[0_14px_28px_-10px_rgba(0,0,0,.5)]">
        <div className="flex items-center justify-between border-b border-dashed border-black/20 pb-1.5">
          <span className="text-[11px] font-semibold tracking-wide">DELHIVERY</span>
          <span className="rounded-sm bg-[#111827] px-1.5 py-0.5 font-mono text-[10px] font-medium text-white">COD ₹2,349</span>
        </div>
        <div className="mt-1.5 flex h-7 items-end gap-px" aria-hidden="true">
          {bars.map((width, i) => <span key={i} className="h-full bg-[#111827]" style={{ width, opacity: i % 9 === 4 ? 0 : 1 }} />)}
        </div>
        <p className="mt-1 text-center font-mono text-[10px] tracking-[0.2em]">7731 0042 1196</p>
        <p className="mt-1 text-[10px] leading-4 text-black/70"><span className="font-semibold text-[#111827]">To</span> Ananya Rao, Koramangala, Bengaluru 560038</p>
      </div>
    </div>
  );
}

const scans = [
  { place: "Picked up", time: "Thu 16:05" },
  { place: "Bengaluru hub", time: "Fri 22:40" },
  { place: "Out for delivery", time: "Sat 09:12" },
];

/** Dispatched: the courier's scans along the route, each one a WhatsApp update to the buyer. */
export function RouteScans() {
  return (
    <div className={`${BOX} px-4 py-3.5`}>
      <ol className="relative space-y-3">
        <span className="absolute bottom-2 left-[5px] top-2 w-px border-l border-dashed border-[var(--tone)] opacity-60" aria-hidden="true" />
        {scans.map((scan, i) => {
          const last = i === scans.length - 1;
          return (
            <li key={scan.place} className="relative flex items-center gap-3 pl-0 text-xs">
              <span className={last ? "relative grid size-[11px] shrink-0 place-items-center rounded-full bg-[var(--tone)] shadow-[0_0_0_4px_color-mix(in_srgb,var(--tone)_25%,transparent)]" : "size-[11px] shrink-0 rounded-full border-2 border-[var(--tone)] bg-page"} />
              <span className={`truncate ${last ? "text-ink" : "text-ink-2"}`}>{scan.place}</span>
              <span className="ml-auto shrink-0 font-mono text-[11px] tabular-nums text-ink-3">{scan.time}</span>
            </li>
          );
        })}
      </ol>
      <p className="mt-3.5 flex items-center gap-2 border-t border-line pt-2.5 text-xs text-ink-2">
        <MapPin size={13} strokeWidth={1.75} className="shrink-0 text-[var(--tone)]" aria-hidden="true" />
        Buyer told at every scan
      </p>
    </div>
  );
}

/** Delivered: the slip that closes the order, with the cash recorded. */
export function DeliverySlip() {
  return (
    <div className={`${BOX} grid place-items-center`}>
      <div className="relative w-[86%] rounded-lg border border-line bg-card p-3">
        <span className="text-xs font-medium text-ink">Order #1046</span>
        <div className="mt-2.5 space-y-1.5 font-mono text-[11px]">
          <div className="flex justify-between"><span className="text-ink-3">Delivered</span><span className="tabular-nums text-ink">Sat 13:30</span></div>
          <div className="flex justify-between"><span className="text-ink-3">Cash collected</span><span className="tabular-nums text-ink">₹2,349</span></div>
          <div className="flex justify-between"><span className="text-ink-3">Needs you</span><span className="text-ink">0 orders</span></div>
        </div>
        <span className="absolute -right-2 -top-3 flex rotate-[8deg] items-center gap-1 rounded-md border-2 border-[var(--tone)] bg-page px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--tone)]">
          <Check size={12} strokeWidth={3} aria-hidden="true" />
          Delivered
        </span>
      </div>
    </div>
  );
}

export const STAGE_OBJECTS = [NewOrderAlert, CourierLabel, RouteScans, DeliverySlip] as const;
