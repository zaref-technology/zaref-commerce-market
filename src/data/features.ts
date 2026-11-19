import type { LucideIcon } from "lucide-react";
import { Boxes, CreditCard, Layers3, PackageCheck, ShoppingBag, Truck, Upload, SlidersHorizontal, Store } from "lucide-react";

export interface CommerceFeature {
  title: string;
  description: string;
  icon: LucideIcon;
  group: "Store" | "Operations" | "Setup";
}

export const commerceFeatures: CommerceFeature[] = [
  { title: "Branded online storefront", description: "Create a customer-facing store with product pages and a shopping journey shaped around your brand.", icon: ShoppingBag, group: "Store" },
  { title: "Store pages and navigation", description: "Organise key storefront pages, navigation and homepage sections for the experience you want customers to see.", icon: Layers3, group: "Store" },
  { title: "Product catalogue", description: "Manage product information, categories, images and the details customers need before they buy.", icon: Boxes, group: "Store" },
  { title: "Product variants and bundles", description: "Organise product options and bundle-style offers within your catalogue.", icon: SlidersHorizontal, group: "Store" },
  { title: "Collections", description: "Group products into collections to make browsing your store easier.", icon: PackageCheck, group: "Store" },
  { title: "Bulk catalogue import", description: "Use CSV-based bulk workflows to help move product data into your catalogue.", icon: Upload, group: "Setup" },
  { title: "Inventory workflows", description: "Keep stock information connected to the products and order activity managed in your workspace.", icon: PackageCheck, group: "Operations" },
  { title: "Order management", description: "Review customer orders and manage the operational work that follows a purchase.", icon: Truck, group: "Operations" },
  { title: "Payment provider configuration", description: "Configure supported payment providers using your own merchant credentials. Live activation depends on provider checks and verification.", icon: CreditCard, group: "Operations" },
  { title: "Merchant workspace and onboarding", description: "Get your merchant workspace set up with the ZAREF team. Access is currently provisioned rather than opened through instant public signup.", icon: Store, group: "Setup" },
];

export const featureGroups = ["All", "Store", "Operations", "Setup"] as const;
export type FeatureGroup = (typeof featureGroups)[number];
