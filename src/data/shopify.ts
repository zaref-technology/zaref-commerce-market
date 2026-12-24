/**
 * Shopify's India prices and fees, copied by hand from https://www.shopify.com/in/pricing.
 * Check that page and update `checked` together; the comparison page shows the date.
 */
export const shopify = {
  checked: "24 December 2026",
  source: "https://www.shopify.com/in/pricing",
  basicMonthly: 1994,
  basicYearlyPerMonth: 1499,
  trial: "3 days, then ₹20 a month for 3 months",
  /** The fee Shopify adds on each sale when the store uses another payment provider. */
  plans: [
    { id: "basic", name: "Basic", feePercent: 2 },
    { id: "grow", name: "Grow", feePercent: 1 },
    { id: "advanced", name: "Advanced", feePercent: 0.6 },
  ],
} as const;
