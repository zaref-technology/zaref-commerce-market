"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Package } from "lucide-react";
import { RangeField } from "@/components/marketing/range-field";
import { buttonVariants } from "@/components/ui/button";
import { startAction } from "@/config/site";
import { codReturnCost } from "@/lib/cod-returns";
import { rupees } from "@/lib/pricing";
import { cn } from "@/lib/utils";

/** Shows what returned cash-on-delivery parcels cost in a month. Everything is worked out in the browser. */
export function CodReturnCalculator() {
  const [orders, setOrders] = useState(200);
  const [returned, setReturned] = useState(20);
  const [forward, setForward] = useState(60);
  const [back, setBack] = useState(50);
  const [packing, setPacking] = useState(15);
  const { parcels, perParcel, monthly, yearly } = codReturnCost({ orders, returnedPercent: returned, forward, back, packing });

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      <div className="space-y-5 rounded-3xl border border-line-strong bg-card p-6 sm:p-8 lg:col-span-6">
        <h2 className="text-xl font-medium text-ink">Your numbers</h2>
        <RangeField id="cod-orders" label="COD orders a month" value={orders} display={orders.toLocaleString("en-IN")} min={10} max={3000} step={10} onChange={setOrders} />
        <RangeField id="cod-returned" label="Parcels that come back" value={returned} display={`${returned}%`} min={0} max={60} onChange={setReturned} />
        <RangeField id="cod-forward" label="Courier cost to deliver" value={forward} display={rupees(forward * 100)} min={0} max={250} step={5} onChange={setForward} />
        <RangeField id="cod-back" label="Courier cost to bring back" value={back} display={rupees(back * 100)} min={0} max={250} step={5} onChange={setBack} />
        <RangeField id="cod-packing" label="Packing for each parcel" value={packing} display={rupees(packing * 100)} min={0} max={100} step={1} onChange={setPacking} />
      </div>

      <div className="why-panel flex flex-col justify-between rounded-3xl p-6 text-white sm:p-8 lg:col-span-6">
        <div aria-live="polite">
          <p className="text-[15px] text-white/75">You lose each month</p>
          <p className="mt-2 text-[clamp(3rem,8vw,6rem)] leading-none font-medium tracking-[-.05em] tabular-nums">{rupees(monthly * 100)}</p>
          <p className="mt-5 text-lg text-white/85">{rupees(yearly * 100)} in a year. {parcels.toLocaleString("en-IN")} parcels, {rupees(perParcel * 100)} each.</p>
        </div>
        <div aria-hidden="true" className="my-10 grid grid-cols-10 gap-2 sm:gap-3">
          {Array.from({ length: 20 }, (_, index) => {
            const lost = index < Math.round(returned / 5);
            return (
              <span key={index} className={cn("grid aspect-square place-items-center rounded-lg transition-colors duration-300", lost ? "bg-white text-black" : "bg-white/10 text-white/50")}>
                <Package className="size-1/2" strokeWidth={1.6} />
              </span>
            );
          })}
        </div>
        <Link href={startAction.href} className={buttonVariants({ variant: "inverse", size: "lg" })}>
          Ask buyers to confirm first <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
