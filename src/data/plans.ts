import type { PublicPlan, PublicPlans } from "@/lib/pricing";

const includedFeatures: PublicPlan["features"] = {
  reviews: true, abandoned_reminders: true, reports: true, csv_export: true, integrations: true, ai_assist: true,
};

/**
 * The plans on the pricing page, kept by hand. Copy them from the merchant app's billing page (Settings → Billing) or from
 * Core's GET /v1/public/plans whenever an admin changes a plan: names, prices in paise, limits and features must match exactly.
 *
 * Both plans include a 15% discount for yearly billing. Only limits confirmed on the merchant billing page
 * are listed for Growth. An omitted limit is unknown, while null means unlimited.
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
      features: includedFeatures,
      limits: {
        products: 1500, orders: 300, staff: 4, aiCredits: 300, loginOtps: 400, storefrontAiCredits: 200,
        categories: 100, brands: 100, collections: 100, integrations: null, coupons: 30, photos: 100, pagesPerStore: 20, storageMb: 500,
      },
      price: { priceMinor: 199_900, taxMinor: 0, totalMinor: 199_900 },
      yearly: { priceMinor: 2_038_980, taxMinor: 0, totalMinor: 2_038_980, discountBps: 1500 },
    },
    {
      id: "growth",
      name: "Growth",
      description: "Growing brands with more products, more orders and a bigger team",
      interval: "MONTH",
      featured: false,
      features: includedFeatures,
      limits: { products: 5000, orders: 1000, staff: 10, aiCredits: 1000, loginOtps: 1500 },
      price: { priceMinor: 449_900, taxMinor: 0, totalMinor: 449_900 },
      yearly: { priceMinor: 4_588_980, taxMinor: 0, totalMinor: 4_588_980, discountBps: 1500 },
    },
  ],
  trial: {
    days: 14,
    features: { reviews: true, abandoned_reminders: true, reports: true, csv_export: true, integrations: true, ai_assist: true },
    limits: { products: 250, orders: 50, staff: 2, aiCredits: 100, loginOtps: 200 },
  },
};
