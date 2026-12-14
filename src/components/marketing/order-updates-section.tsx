import { Check } from "lucide-react";
import { SectionIntro } from "@/components/marketing/section-intro";
import { WhatsAppChat } from "@/components/marketing/whatsapp-chat";

/** The order events the workspace has a buyer message for, in the order they usually happen. */
const events = [
  "Order placed (COD)", "Payment received", "Shipped", "Out for delivery", "Delivery failed", "Delivered",
  "Cash collected", "Return on its way", "Cancelled", "Refunded", "Checkout reminder", "Back in stock",
];

export function OrderUpdatesSection() {
  return (
    <section id="updates" aria-labelledby="updates-title" className="scroll-mt-16 border-t border-line py-24 sm:py-32">
      <div className="mx-auto grid max-w-310 grid-cols-1 gap-14 px-4 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-6">
          <SectionIntro
            id="updates-title"
            title="Every step of the order, on the buyer’s WhatsApp"
            lead="When an order changes, the buyer hears about it straight away: on WhatsApp from your own business number, by SMS or by email. Cash on delivery buyers confirm before you ship, so fewer parcels come back."
          />
          <ul className="mt-10 grid grid-cols-2 gap-x-6 border-t border-line-strong" aria-label="Order events with a buyer message">
            {events.map((event) => (
              <li key={event} className="flex h-10 items-center gap-2.5 border-b border-line text-sm text-ink-2">
                <Check size={14} strokeWidth={1.75} className="shrink-0 text-accent" aria-hidden="true" />
                {event}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-6 text-ink-3">WhatsApp needs a verified Meta business and approved message templates. SMS in India needs DLT-registered templates.</p>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <WhatsAppChat />
        </div>
      </div>
    </section>
  );
}
