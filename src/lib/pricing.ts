/**
 * The shape of the plans on the pricing page (kept by hand in data/plans.ts). It matches Core's public price list
 * (`GET /v1/public/plans`), so the page can read from Core again later without changing any component.
 */

type Price = Readonly<{ priceMinor: number; taxMinor: number; totalMinor: number }>;

export type PublicPlan = Readonly<{
  id: string;
  name: string;
  description: string;
  interval: "MONTH" | "YEAR";
  featured: boolean;
  features: Readonly<Record<string, boolean | "read">>;
  limits: Readonly<Record<string, number | null>>;
  price: Price;
  yearly: (Price & Readonly<{ discountBps: number }>) | null;
}>;

export type PublicPlans = Readonly<{
  currency: "INR";
  /** GST added to each total, in basis points; 0 when ZAREF does not charge GST. */
  gstBps: number;
  purchasable: boolean;
  plans: readonly PublicPlan[];
  trial: Readonly<{ days: number; features: PublicPlan["features"]; limits: PublicPlan["limits"] }> | null;
}>;

/** Rupees from paise, without decimals when the amount is whole: ₹999, ₹1,178.82. */
export function rupees(minor: number): string {
  const whole = minor % 100 === 0;
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: whole ? 0 : 2,
  }).format(minor / 100);
}

export const percent = (bps: number) => `${Number((bps / 100).toFixed(2))}%`;
