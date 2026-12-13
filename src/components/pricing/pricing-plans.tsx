"use client";
import Link from "next/link";
import { Check, Minus } from "lucide-react";
import { useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { startAction } from "@/config/site";
import { CARD_LIMITS, FEATURE_LABELS, LIMIT_LABELS, limitValue } from "@/data/plan-labels";
import { percent, rupees, type PublicPlan } from "@/lib/pricing";
import { cn } from "@/lib/utils";

type Period = "MONTH" | "YEAR";

/** The price a card shows for the chosen period: for a yearly price, also what that comes to each month. */
function shown(plan: PublicPlan, period: Period) {
  if (plan.interval === "MONTH" && period === "YEAR" && plan.yearly) {
    return {
      headline: Math.round(plan.yearly.priceMinor / 12),
      per: "/month",
      price: plan.yearly,
      regularYear: plan.price.priceMinor * 12,
    };
  }
  return { headline: plan.price.priceMinor, per: plan.interval === "YEAR" ? "/year" : "/month", price: plan.price, regularYear: null };
}

function PriceNote({ view, gstBps, className }: { view: ReturnType<typeof shown>; gstBps: number; className?: string }) {
  return (
    <p className={cn("mt-2 text-xs leading-5 text-ink-3", className)}>
      {view.regularYear !== null ? (
        <span className="flex flex-wrap items-baseline gap-x-2">
          <span>{rupees(view.price.priceMinor)} billed yearly</span>
          {view.regularYear > view.price.priceMinor && (
            <>
              <s><span className="sr-only">Twelve monthly payments total </span>{rupees(view.regularYear)}</s>
              <span className="font-medium text-positive">Save {rupees(view.regularYear - view.price.priceMinor)}</span>
            </>
          )}
        </span>
      ) : <>Billed {view.per === "/year" ? "yearly" : "monthly"}.</>}
      {gstBps > 0 && <> Plus {percent(gstBps)} GST: {rupees(view.price.totalMinor)} in total.</>}
    </p>
  );
}

function PlanCard({ plan, period, gstBps }: { plan: PublicPlan; period: Period; gstBps: number }) {
  const view = shown(plan, period);
  const features = Object.entries(plan.features).filter(([key]) => FEATURE_LABELS[key]);
  return (
    <li className={cn("relative flex flex-col rounded-2xl border p-6 sm:p-7", plan.featured ? "border-accent/50 bg-raised" : "border-line-strong bg-card")}>
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-xl font-medium text-ink">{plan.name}</h2>
        {plan.featured && <span className="flex h-6 shrink-0 items-center rounded-md bg-brand px-2 text-xs font-medium text-white">Most popular</span>}
      </div>
      {plan.description && <p className="mt-2 min-h-12 text-sm leading-6 text-ink-2">{plan.description}</p>}

      <div className="mt-6 flex items-baseline gap-1.5">
        <span className="text-[clamp(2rem,10vw,2.5rem)] font-normal leading-none tracking-[-.03em] text-ink tabular-nums">{rupees(view.headline)}</span>
        <span className="text-sm text-ink-3">{view.per}</span>
      </div>
      <PriceNote view={view} gstBps={gstBps} className="min-h-10" />

      <Link href={startAction.href} className={cn(buttonVariants({ variant: plan.featured ? "default" : "secondary" }), "mt-6 w-full")}>
        {startAction.label}
      </Link>

      <dl className="mt-7 space-y-2.5 border-t border-line pt-6 text-sm">
        {CARD_LIMITS.filter((key) => key in plan.limits).map((key) => (
          <div key={key} className="flex items-baseline justify-between gap-4">
            <dt className="text-ink-2">{LIMIT_LABELS[key]?.label}</dt>
            <dd className="font-mono text-[13px] tabular-nums text-ink">{limitValue(key, plan.limits[key])}</dd>
          </div>
        ))}
      </dl>

      {features.length > 0 && (
        <ul className="mt-6 space-y-2.5 border-t border-line pt-6 text-sm">
          {features.map(([key, on]) => (
            <li key={key} className={cn("flex items-center gap-2.5", on ? "text-ink" : "text-ink-3")}>
              {on ? <Check size={16} strokeWidth={1.75} className="shrink-0 text-accent" aria-hidden="true" /> : <Minus size={16} strokeWidth={1.75} className="shrink-0" aria-hidden="true" />}
              <span>
                {FEATURE_LABELS[key].label}
                {on === "read" && <span className="text-ink-3"> · view only</span>}
                {!on && <span className="sr-only"> (not included)</span>}
              </span>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

/** While only one plan is on sale: one wide panel, the price on one side and everything it includes on the other. */
function SinglePlan({ plan, period, gstBps }: { plan: PublicPlan; period: Period; gstBps: number }) {
  const view = shown(plan, period);
  const limits = Object.keys(LIMIT_LABELS).filter((key) => key in plan.limits);
  const features = Object.entries(plan.features).filter(([key]) => FEATURE_LABELS[key]);
  return (
    <div className="grid overflow-hidden rounded-2xl border border-line-strong bg-card lg:grid-cols-12">
      <div className="flex flex-col border-b border-line bg-raised p-6 sm:p-10 lg:col-span-5 lg:border-b-0 lg:border-r">
        <h2 className="text-2xl font-medium text-ink">{plan.name}</h2>
        {plan.description && <p className="mt-2 text-[15px] leading-6 text-ink-2">{plan.description}</p>}
        <div className="mt-8 flex items-baseline gap-1.5">
          <span className="text-[3.25rem] font-normal leading-none tracking-[-.035em] text-ink tabular-nums">{rupees(view.headline)}</span>
          <span className="text-[15px] text-ink-3">{view.per}</span>
        </div>
        <PriceNote view={view} gstBps={gstBps} className="text-sm" />
        <Link href={startAction.href} className={cn(buttonVariants({ size: "lg" }), "mt-8 w-full sm:w-fit lg:mt-auto lg:w-full")}>{startAction.label}</Link>
      </div>
      <div className="p-6 sm:p-10 lg:col-span-7">
        <h3 className="text-sm text-ink-3">Everything in {plan.name}</h3>
        <dl className="mt-4 grid gap-x-10 sm:grid-cols-2">
          {limits.map((key) => (
            <div key={key} className="flex h-11 items-center justify-between gap-4 border-b border-line text-sm">
              <dt className="text-ink-2">{LIMIT_LABELS[key].label}</dt>
              <dd className="font-mono text-[13px] tabular-nums text-ink">{limitValue(key, plan.limits[key])}</dd>
            </div>
          ))}
        </dl>
        {features.length > 0 && (
          <ul className="mt-8 grid gap-x-10 gap-y-3 sm:grid-cols-2">
            {features.map(([key, on]) => (
              <li key={key} className={cn("flex gap-2.5 text-sm", on ? "text-ink" : "text-ink-3")}>
                {on ? <Check size={16} strokeWidth={1.75} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" /> : <Minus size={16} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />}
                <span>
                  {FEATURE_LABELS[key].label}
                  {on === "read" && <span className="text-ink-3"> · view only</span>}
                  {!on && <span className="sr-only"> (not included)</span>}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export function PricingPlans({ plans, gstBps }: { plans: readonly PublicPlan[]; gstBps: number }) {
  const [period, setPeriod] = useState<Period>("MONTH");
  const yearlyOffers = plans.filter((plan) => plan.interval === "MONTH" && plan.yearly);
  const bestSaving = Math.max(0, ...yearlyOffers.map((plan) => plan.yearly?.discountBps ?? 0));

  return (
    <div>
      {yearlyOffers.length > 0 && (
        <div role="radiogroup" aria-label="Billing period" className="mb-8 inline-flex rounded-lg border border-line-strong bg-card p-1">
          {(["MONTH", "YEAR"] as const).map((option) => (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={period === option}
              onClick={() => setPeriod(option)}
              className={cn(
                "flex h-9 items-center gap-2 rounded-md px-4 text-sm transition-colors duration-150",
                period === option ? "bg-raised text-ink shadow-[inset_0_1px_0_rgba(255,255,255,.06)]" : "text-ink-2 hover:text-ink",
              )}
            >
              {option === "MONTH" ? "Monthly" : "Yearly"}
              {option === "YEAR" && bestSaving > 0 && <span className="font-mono text-xs text-positive">save up to {percent(bestSaving)}</span>}
            </button>
          ))}
        </div>
      )}
      {plans.length === 1 ? (
        <SinglePlan plan={plans[0]} period={period} gstBps={gstBps} />
      ) : (
        <ul className={cn("grid gap-4", plans.length >= 3 ? "lg:grid-cols-3" : "md:grid-cols-2")}>
          {plans.map((plan) => <PlanCard key={plan.id} plan={plan} period={period} gstBps={gstBps} />)}
        </ul>
      )}
    </div>
  );
}
