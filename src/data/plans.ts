import type { PublicPlans } from "@/lib/pricing";

/**
 * The plans on the pricing page, kept by hand. Copy them from the merchant app's billing page (Settings → Billing) or from
 * Core's GET /v1/public/plans whenever an admin changes a plan: names, prices in paise, limits and features must match exactly.
 *
 * Starter: ₹1,999 a month, or a year at 15% off. The yearly price is Core's own sum: twelve months less the discount,
 * 12 × ₹1,999 × 0.85 = ₹20,389.80. ZAREF adds no GST to plans at the moment (no GSTIN on the billing account), so tax is 0.
 * Last checked against the merchant billing page on 27 November 2026.
 */
export const pricing: PublicPlans = {
  currency: "INR",
  gstBps: 0,
  purchasable: true,
  plans: [
    {
      id: "starter",
      name: "Starter",
      description: "Small businesses starting their first online store",
      interval: "MONTH",
      featured: true,
      features: { reviews: true, abandoned_reminders: true, reports: true, csv_export: true, integrations: true, ai_assist: true },
      limits: {
        products: 1500, orders: null, staff: 4, aiCredits: 300, loginOtps: 400, storefrontAiCredits: 200,
        categories: 100, brands: 100, collections: 100, integrations: null, coupons: 30, photos: 100, pagesPerStore: 20, storageMb: 500,
      },
      price: { priceMinor: 199_900, taxMinor: 0, totalMinor: 199_900 },
      yearly: { priceMinor: 2_038_980, taxMinor: 0, totalMinor: 2_038_980, discountBps: 1500 },
    },
  ],
  trial: {
    days: 14,
    features: { reviews: true, abandoned_reminders: true, reports: true, csv_export: true, integrations: true, ai_assist: true },
    limits: { products: 250, orders: 50, staff: 2, aiCredits: 100, loginOtps: 200 },
  },
};
