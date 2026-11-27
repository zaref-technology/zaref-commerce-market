import type { CSSProperties } from "react";
import { CircleCheck, Package, ShoppingBag, Truck } from "lucide-react";
import { SectionIntro } from "@/components/marketing/section-intro";
import { ORDER_STAGES } from "@/components/marketing/order-track";
import { STAGE_OBJECTS } from "@/components/marketing/stage-objects";
import { cn } from "@/lib/utils";

/**
 * One order through its four stages, marking the single step the merchant does by hand.
 * With a courier connected, tracking comes from the courier's scans and the buyer is messaged at each step.
 */
const journey = [
  {
    owner: "auto",
    title: "The order comes in ready",
    text: "Stock comes off, the GST invoice is made, and a cash-on-delivery buyer is asked to confirm on WhatsApp before you pack anything.",
  },
  {
    owner: "you",
    title: "You pack it and send it to the courier",
    text: "Press Send to courier and print the label. Shiprocket, Delhivery or iThink Logistics take it from there, and pickups can be booked automatically.",
  },
  {
    owner: "auto",
    title: "Tracking updates itself",
    text: "Each time the courier scans the parcel, the order moves on its own, and the buyer gets the update on WhatsApp.",
  },
  {
    owner: "auto",
    title: "Delivered, or brought to you",
    text: "Delivered orders close without you. Failed deliveries and parcels on their way back gather in one list, so nothing slips.",
  },
] as const;

/**
 * Each stage has its own colour, like order statuses in the workspace: placed blue, packed amber,
 * on the way teal, delivered green. The progress bar keeps the colours of the stages already passed.
 */
const stageTones = [
  { color: "var(--stage-1)", icon: ShoppingBag },
  { color: "var(--stage-2)", icon: Package },
  { color: "var(--stage-3)", icon: Truck },
  { color: "var(--stage-4)", icon: CircleCheck },
];

export function PlatformSection() {
  return (
    <section id="platform" aria-labelledby="platform-title" className="scroll-mt-16 px-2 sm:px-4">
      <div className="mx-auto max-w-[1376px] overflow-hidden rounded-3xl border border-line bg-card px-4 py-14 sm:px-8 sm:py-28 xl:px-[68px]">
        <SectionIntro
          id="platform-title"
          split
          title="Pack the parcel. The rest of the order runs on its own"
          lead="Once a courier is connected, your part of an order is one step. Stock, invoices, tracking and buyer messages follow by themselves."
        />
        {/* On phones the steps scroll sideways, one card at a time; from tablet up they sit in a grid. */}
        <ol
          aria-label="The four stages of an order"
          className="-mx-4 mt-10 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:mt-16 sm:grid sm:grid-cols-2 sm:gap-px sm:overflow-hidden sm:rounded-2xl sm:border sm:border-line sm:bg-line sm:p-0 lg:grid-cols-4 [&::-webkit-scrollbar]:hidden"
        >
          {journey.map((step, index) => {
            const yours = step.owner === "you";
            const { color, icon: Icon } = stageTones[index];
            const StageObject = STAGE_OBJECTS[index];
            return (
              <li
                key={step.title}
                style={{ "--tone": color } as CSSProperties}
                className={cn(
                  "flex w-[85%] shrink-0 snap-start flex-col rounded-2xl border border-line bg-page bg-[linear-gradient(180deg,color-mix(in_srgb,var(--tone)_9%,transparent),transparent_55%)] p-5 sm:w-auto sm:rounded-none sm:border-0 sm:bg-card sm:p-7",
                  yours && "bg-[linear-gradient(180deg,color-mix(in_srgb,var(--tone)_16%,transparent),transparent_70%)] sm:bg-raised",
                )}
              >
                <div className="grid grid-cols-4 gap-1.5" aria-hidden="true">
                  {ORDER_STAGES.map((stage, stageIndex) => (
                    <span key={stage} className="h-1 rounded-full" style={{ background: stageIndex <= index ? stageTones[stageIndex].color : "var(--line-strong)" }} />
                  ))}
                </div>
                <div className="mt-6 flex items-center justify-between gap-3">
                  <span className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-xl bg-[color-mix(in_srgb,var(--tone)_16%,transparent)] text-[var(--tone)]">
                      <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-[var(--tone)]">{ORDER_STAGES[index]}</span>
                  </span>
                  <span className={cn("flex h-6 items-center rounded-md px-2 text-xs", yours ? "bg-[var(--tone)] font-medium text-[var(--stage-on)]" : "border border-line-strong text-ink-3")}>
                    {yours ? "Your part" : "Automatic"}
                  </span>
                </div>
                <div className="mt-6">
                  <StageObject />
                </div>
                <h3 className="mt-6 text-lg font-medium leading-snug text-ink">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-ink-2">{step.text}</p>
              </li>
            );
          })}
        </ol>
        <p className="mt-4 text-sm text-ink-3 sm:hidden">Swipe to follow the order →</p>
        <p className="mt-4 text-sm text-ink-3 sm:mt-6">Prefer your own courier? Ship by hand from any order with the courier name and tracking number.</p>
      </div>
    </section>
  );
}
