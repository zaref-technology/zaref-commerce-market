import type { LucideIcon } from "lucide-react";
import {
  Activity, Bot, Boxes, CreditCard, Globe2, HeartHandshake, Layers3,
  Mail, PackageCheck, Percent, PlugZap, ShoppingBag, Truck, Users,
} from "lucide-react";

export interface CommerceFeature {
  title: string;
  description: string;
  icon: LucideIcon;
  group: "Store" | "Operations" | "Growth";
}

export const commerceFeatures: CommerceFeature[] = [
  { title: "Online storefront", description: "Create a customer-facing store with product pages, collections, content sections and a shopping journey.", icon: ShoppingBag, group: "Store" },
  { title: "Product catalogue", description: "Organise products, categories, images and the details customers need to make a decision.", icon: Boxes, group: "Store" },
  { title: "Store content", description: "Shape key storefront pages and sections around your brand and the way you sell.", icon: Layers3, group: "Store" },
  { title: "Inventory management", description: "Keep stock quantities and availability connected to your order workflow.", icon: PackageCheck, group: "Operations" },
  { title: "Order management", description: "Review orders and follow their progress from a central merchant workspace.", icon: Truck, group: "Operations" },
  { title: "Payment options", description: "Configure supported payment providers for the checkout experience.", icon: CreditCard, group: "Operations" },
  { title: "Customer management", description: "Keep customer information and order relationships organised.", icon: Users, group: "Operations" },
  { title: "Discounts and coupons", description: "Set up promotional offers and coupon-based incentives for customers.", icon: Percent, group: "Growth" },
  { title: "Business insights", description: "Review commerce activity and performance signals to understand what is happening in your store.", icon: Activity, group: "Growth" },
  { title: "AI assistance", description: "Use AI-assisted workflows where available to help with day-to-day commerce tasks.", icon: Bot, group: "Growth" },
  { title: "Integrations", description: "Connect supported services and extend the workflows around your commerce operations.", icon: PlugZap, group: "Growth" },
  { title: "Customer engagement", description: "Support customer conversations, reviews and follow-up journeys from your commerce workflow.", icon: HeartHandshake, group: "Growth" },
  { title: "Domains", description: "Connect a domain to give your storefront a distinct web address.", icon: Globe2, group: "Store" },
  { title: "Email and notifications", description: "Keep important order and customer communications moving through supported delivery channels.", icon: Mail, group: "Operations" },
];

export const featureGroups = ["All", "Store", "Operations", "Growth"] as const;
export type FeatureGroup = (typeof featureGroups)[number];