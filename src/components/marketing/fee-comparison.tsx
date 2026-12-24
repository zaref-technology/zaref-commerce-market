"use client";

import { useState } from "react";
import { RangeField } from "@/components/marketing/range-field";
import { shopify } from "@/data/shopify";
import { rupees } from "@/lib/pricing";
import { cn } from "@/lib/utils";

const MAX_SALES = 2_000_000;

/** What each platform takes from sales paid online (not cash on delivery) in a year, as the visitor moves their own monthly sales. */
export function FeeComparison() {
  const [sales, setSales] = useState(300_000);
  const [planId, setPlanId] = useState<(typeof shopify.plans)[number]["id"]>("basic");
  const plan = shopify.plans.find((item) => item.id === planId) ?? shopify.plans[0];
  const yearlyFee = Math.round((sales * 12 * plan.feePercent) / 100);
  const highestFee = (MAX_SALES * 12 * shopify.plans[0].feePercent) / 100;

  return (
    <div className="why-panel overflow-hidden rounded-3xl p-6 text-white sm:p-10 lg:p-12">
      <div aria-live="polite" className="grid gap-10 sm:grid-cols-2">
        <div>
          <p className="text-[15px] text-white/75">ZAREF takes in a year</p>
          <p className="mt-2 text-[clamp(2.75rem,7vw,5.5rem)] leading-none font-medium tracking-[-.05em] tabular-nums">{rupees(0)}</p>
          <div className="mt-6 h-3 rounded-full bg-white/15"><div className="h-full w-1.5 rounded-full bg-[#6fa0ff]" /></div>
        </div>
        <div>
          <p className="text-[15px] text-white/75">Shopify {plan.name} takes in a year</p>
          <p className="mt-2 text-[clamp(2.75rem,7vw,5.5rem)] leading-none font-medium tracking-[-.05em] tabular-nums">{rupees(yearlyFee * 100)}</p>
          <div className="mt-6 h-3 overflow-hidden rounded-full bg-white/15">
            <div className="h-full rounded-full bg-white motion-safe:transition-[width] motion-safe:duration-300" style={{ width: `${Math.max(1, (yearlyFee / highestFee) * 100)}%` }} />
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-8 border-t border-white/15 pt-8 [--color-ink-2:rgb(255_255_255/.75)] [--color-ink:#fff] lg:grid-cols-2 lg:items-end">
        <RangeField id="monthly-sales" label="Sales paid online each month (UPI, cards)" value={sales} display={rupees(sales * 100)} min={0} max={MAX_SALES} step={25_000} onChange={setSales} />
        <div role="group" aria-label="Shopify plan" className="flex flex-wrap gap-2">
          {shopify.plans.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={item.id === planId}
              onClick={() => setPlanId(item.id)}
              className={cn("h-11 cursor-pointer rounded-full border px-5 text-[15px] font-medium transition-colors", item.id === planId ? "border-white bg-white text-black" : "border-white/30 hover:bg-white/10")}
            >
              {item.name}, {item.feePercent}%
            </button>
          ))}
        </div>
      </div>
      <p className="mt-8 max-w-3xl text-sm leading-6 text-white/70">
        Shopify adds this fee when buyers pay through another payment provider. It does not add it to cash on delivery. Plan prices are extra on both, and your payment provider charges its own fee on both.
      </p>
    </div>
  );
}
