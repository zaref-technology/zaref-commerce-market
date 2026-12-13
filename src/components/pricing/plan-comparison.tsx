import { Check, Minus } from "lucide-react";
import { FEATURE_LABELS, LIMIT_LABELS, limitValue } from "@/data/plan-labels";
import type { PublicPlan } from "@/lib/pricing";

/** Only compare limits confirmed for every plan. Missing values do not mean zero or unlimited. */
export function PlanComparison({ plans }: { plans: readonly PublicPlan[] }) {
  const limitKeys = Object.keys(LIMIT_LABELS).filter((key) => plans.every((plan) => key in plan.limits));
  const featureKeys = Object.keys(FEATURE_LABELS).filter((key) => plans.some((plan) => key in plan.features));
  if (limitKeys.length + featureKeys.length === 0) return null;

  return (
    <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
      <table className={`w-full table-fixed border-collapse text-left text-sm ${plans.length > 2 ? "min-w-[560px]" : ""}`}>
        <caption className="sr-only">Plan comparison</caption>
        <thead>
          <tr className="border-b border-line-strong">
            <th scope="col" className="h-12 w-1/2 font-normal text-ink-3 sm:w-[34%]">Included</th>
            {plans.map((plan) => <th key={plan.id} scope="col" className="h-12 font-medium text-ink">{plan.name}</th>)}
          </tr>
        </thead>
        <tbody>
          {limitKeys.map((key) => (
            <tr key={key} className="border-b border-line">
              <th scope="row" className="h-12 pr-4 font-normal text-ink-2">{LIMIT_LABELS[key].label}</th>
              {plans.map((plan) => <td key={plan.id} className="h-12 font-mono text-[13px] tabular-nums text-ink">{limitValue(key, plan.limits[key])}</td>)}
            </tr>
          ))}
          {featureKeys.map((key) => (
            <tr key={key} className="border-b border-line">
              <th scope="row" className="py-3 pr-4 font-normal text-ink-2">
                {FEATURE_LABELS[key].label}
                <span className="mt-0.5 block text-xs leading-5 text-ink-3">{FEATURE_LABELS[key].description}</span>
              </th>
              {plans.map((plan) => {
                const on = plan.features[key];
                return (
                  <td key={plan.id} className="py-3 align-middle">
                    {on === "read" ? <span className="text-ink-2">View only</span>
                      : on ? <Check size={18} strokeWidth={1.75} className="text-accent" aria-label="Included" />
                      : <Minus size={18} strokeWidth={1.75} className="text-ink-3" aria-label="Not included" />}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
