/**
 * Dukaan's plans, copied by hand from https://mydukaan.io/pricing (yearly prices, GST included).
 * `offerYearly` is a sale price that Dukaan says ends on 10 January 2027. Check the page again after that date
 * and update `checked` with the prices; the comparison page shows the date.
 */
export const dukaan = {
  checked: "24 December 2026",
  source: "https://mydukaan.io/pricing",
  /** The most it charges on one order, in rupees. */
  feeCap: 200,
  plans: [
    { id: "free", name: "Free", offerYearly: 0, regularYearly: 0, feePercent: 4.99 },
    { id: "starter", name: "Starter", offerYearly: 1999, regularYearly: 2500, feePercent: 3.99 },
    { id: "growth", name: "Growth", offerYearly: 3999, regularYearly: 8000, feePercent: 1.99 },
    { id: "infinity", name: "Infinity", offerYearly: 39999, regularYearly: 50000, feePercent: 0.99 },
  ],
} as const;

export type DukaanPlan = (typeof dukaan.plans)[number];

/** A year on Dukaan in rupees: the plan and the fee on every order, up to the cap. */
export function dukaanYear(plan: DukaanPlan, ordersPerMonth: number, orderValue: number) {
  const feePerOrder = Math.min((orderValue * plan.feePercent) / 100, dukaan.feeCap);
  const fees = Math.round(feePerOrder * ordersPerMonth * 12);
  return { plan: plan.offerYearly, fees, total: plan.offerYearly + fees };
}
