"use client";

import { useState } from "react";
import { RangeField } from "@/components/marketing/range-field";
import { dukaan, dukaanYear } from "@/data/dukaan";
import { pricing } from "@/data/plans";
import { rupees } from "@/lib/pricing";
import { cn } from "@/lib/utils";

const MAX_ORDERS = 1000;

/** The smallest ZAREF plan that covers this many orders a month, paid yearly. */
function zarefYear(orders: number) {
  const plan = pricing.plans.find((item) => (item.limits.orders ?? Infinity) >= orders) ?? pricing.plans[pricing.plans.length - 1];
  return { name: plan.name, total: Math.round((plan.yearly?.priceMinor ?? plan.price.priceMinor * 12) / 100) };
}

/** A full year on each platform, plan and order fees together, for the visitor's own orders. */
export function DukaanComparison() {
  const [orders, setOrders] = useState(200);
  const [value, setValue] = useState(800);
  const [planId, setPlanId] = useState<(typeof dukaan.plans)[number]["id"]>("growth");
  const plan = dukaan.plans.find((item) => item.id === planId) ?? dukaan.plans[0];
  const theirs = dukaanYear(plan, orders, value);
  const ours = zarefYear(orders);
  const saving = theirs.total - ours.total;
  const longest = Math.max(theirs.total, ours.total, 1);

  return (
    <div className="why-panel overflow-hidden rounded-3xl p-6 text-white sm:p-10 lg:p-12">
      <div aria-live="polite">
        <p className="text-[clamp(1.75rem,4.4vw,3.5rem)] leading-[1.05] font-medium tracking-[-.045em]">
          {saving > 0 ? <>ZAREF saves you {rupees(saving * 100)} a year.</> : <>Dukaan costs you {rupees(-saving * 100)} less a year.</>}
        </p>
        <div className="mt-10 grid gap-8 sm:grid-cols-2">
          {[
            { name: `ZAREF ${ours.name}`, total: ours.total, note: "One plan price. 0% on every order.", bar: "bg-[#6fa0ff]" },
            { name: `Dukaan ${plan.name}`, total: theirs.total, note: `${rupees(theirs.plan * 100)} plan and ${rupees(theirs.fees * 100)} in order fees.`, bar: "bg-white" },
          ].map((side) => (
            <div key={side.name}>
              <p className="text-[15px] text-white/75">{side.name}, one year</p>
              <p className="mt-2 text-[clamp(2.25rem,5vw,4rem)] leading-none font-medium tracking-[-.05em] tabular-nums">{rupees(side.total * 100)}</p>
              <div className="mt-5 h-3 overflow-hidden rounded-full bg-white/15">
                <div className={cn("h-full rounded-full motion-safe:transition-[width] motion-safe:duration-300", side.bar)} style={{ width: `${Math.max(1, (side.total / longest) * 100)}%` }} />
              </div>
              <p className="mt-3 text-sm text-white/75">{side.note}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-x-10 gap-y-5 border-t border-white/15 pt-8 [--color-ink-2:rgb(255_255_255/.75)] [--color-ink:#fff] lg:grid-cols-2">
        <RangeField id="dukaan-orders" label="Orders a month" value={orders} display={orders.toLocaleString("en-IN")} min={10} max={MAX_ORDERS} step={10} onChange={setOrders} />
        <RangeField id="dukaan-value" label="Average order" value={value} display={rupees(value * 100)} min={100} max={5000} step={50} onChange={setValue} />
      </div>
      <div role="group" aria-label="Dukaan plan" className="mt-5 flex flex-wrap gap-2">
        {dukaan.plans.map((item) => (
          <button key={item.id} type="button" aria-pressed={item.id === planId} onClick={() => setPlanId(item.id)} className={cn("h-11 cursor-pointer rounded-full border px-5 text-[15px] font-medium transition-colors", item.id === planId ? "border-white bg-white text-black" : "border-white/30 hover:bg-white/10")}>
            {item.name}, {item.feePercent}%
          </button>
        ))}
      </div>
      <p className="mt-8 max-w-3xl text-sm leading-6 text-white/70">
        Both are yearly plans. Dukaan is shown at its current sale price. Your payment provider and courier charge separately on both.
      </p>
    </div>
  );
}
