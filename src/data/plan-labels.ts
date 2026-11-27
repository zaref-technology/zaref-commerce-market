/**
 * What each plan feature and limit is called, in the same words as the merchant app's plan page
 * (zaref-commerce-apps: features/plan/constants/catalogue.ts). Core decides what each plan gives; this only names it.
 * A key Core sends that is not listed here is not shown, so a new feature appears once it is named.
 */

export const FEATURE_LABELS: Readonly<Record<string, Readonly<{ label: string; description: string }>>> = {
  reviews: { label: "Product reviews", description: "Buyers review the products they bought, and you moderate and reply." },
  abandoned_reminders: { label: "Unfinished checkout reminders", description: "An email to a buyer who started an online order and did not pay." },
  reports: { label: "Traffic and sales reports", description: "Visitors, sources, conversion and per-product reports." },
  csv_export: { label: "Spreadsheet exports", description: "Download orders, products and sources as CSV files." },
  integrations: { label: "Apps", description: "Install payment gateways, couriers, messaging, email and analytics apps." },
  ai_assist: { label: "AI assist", description: "Your assistant drafts listings and texts, and answers buyers on your store." },
};

export const LIMIT_LABELS: Readonly<Record<string, Readonly<{ label: string; unit?: string }>>> = {
  products: { label: "Products" },
  orders: { label: "Orders" },
  staff: { label: "Team members" },
  aiCredits: { label: "AI credits a month" },
  loginOtps: { label: "Login OTPs a month" },
  storefrontAiCredits: { label: "Storefront AI credits a month" },
  categories: { label: "Categories" },
  brands: { label: "Brands" },
  collections: { label: "Collections" },
  integrations: { label: "Connected apps" },
  coupons: { label: "Active discount codes" },
  photos: { label: "Library photos" },
  pagesPerStore: { label: "Content pages" },
  storageMb: { label: "Photo storage", unit: "MB" },
};

/** The limits a plan card shows first, so plans compare at a glance (as on the merchant plan page). */
export const CARD_LIMITS = ["products", "orders", "staff", "aiCredits", "loginOtps"] as const;

export function limitValue(key: string, value: number | null | undefined): string {
  if (value === undefined) return "—";
  if (value === null) return "Unlimited";
  const unit = LIMIT_LABELS[key]?.unit;
  if (unit === "MB" && value >= 1024 && value % 1024 === 0) return `${(value / 1024).toLocaleString("en-IN")} GB`;
  return `${value.toLocaleString("en-IN")}${unit ? ` ${unit}` : ""}`;
}
