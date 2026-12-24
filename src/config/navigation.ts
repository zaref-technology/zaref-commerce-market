import type { LucideIcon } from "lucide-react";
import {
  BarChart3, BookOpen, Building2, Calculator, CirclePlay, CircleHelp, CreditCard, Mail, MessageCircle, Newspaper, Package, PlugZap, Scale, Shirt, ShoppingBag, Store, Truck, Users,
  UsersRound, Utensils, Workflow, Youtube,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { commerceFeatures } from "@/data/features";
import { integrationCategories, liveApps } from "@/data/integrations";
import { slugify } from "@/lib/utils";

/*
 * The header's menus. Every link lands somewhere real: a page, a section, or one feature on the Features page.
 * The Product menu is built from the feature list itself, so a feature added there appears here too.
 */

export type NavLink = Readonly<{ label: string; href: string; icon?: LucideIcon; note?: string; external?: boolean }>;
export type NavGroup = Readonly<{ title: string; links: readonly NavLink[] }>;
export type NavMenu = Readonly<{
  id: string;
  label: string;
  /** Columns, each holding one or more titled groups. */
  columns: readonly (readonly NavGroup[])[];
  /** The strip along the bottom of the open menu. */
  footer?: readonly NavLink[];
  /** A highlighted card on the right of the menu. */
  feature?: Readonly<{ title: string; text: string; href: string; image: string }>;
}>;
export type NavItem = NavMenu | Readonly<{ id: string; label: string; href: string }>;

export const isMenu = (item: NavItem): item is NavMenu => "columns" in item;

/** A short list of features for the menu, each linking to its place on the Features page. The full list is one click away. */
const featurePicks = (title: string, picks: readonly string[]): NavGroup => ({
  title,
  links: picks.map((pick) => {
    const feature = commerceFeatures.find((item) => item.title === pick);
    if (!feature) throw new Error(`Menu lists a feature that does not exist: ${pick}`);
    return { label: feature.title, href: `/features#${slugify(feature.title)}`, icon: feature.icon };
  }),
});

const appCategory = (key: string, icon: LucideIcon): NavLink => {
  const category = integrationCategories.find((item) => item.key === key);
  const live = category?.apps.filter((app) => app.live).length ?? 0;
  return { label: category?.title ?? key, href: `/integrations#${key}`, icon, note: live ? `${live} ready` : undefined };
};

export const navigation: readonly NavItem[] = [
  {
    id: "product",
    label: "Product",
    columns: [
      [featurePicks("Build your store", ["Branded online storefront", "Store SEO and custom domains", "Product catalogue", "Bulk catalogue import", "Storefront assistant"])],
      [featurePicks("Run every order", ["Order management", "Courier booking and tracking", "COD confirmation", "GST invoices and credit notes", "Returns"])],
      [featurePicks("Grow your sales", ["WhatsApp order updates", "Google Shopping and Instagram", "Discount codes", "Product reviews", "Sales and inventory reports"])],
    ],
    feature: { title: "Watch a store go live", text: "From the store name to the first delivered order, in two and a half minutes.", href: "/docs#setup-video", image: "/video/setup-thumbnail.webp" },
    footer: [
      { label: "Every feature", href: "/features", note: `All ${commerceFeatures.length}, in one place` },
      { label: "Apps and integrations", href: "/integrations", note: `${liveApps.length} ready to connect` },
      { label: "Pricing", href: "/pricing", note: "Monthly or yearly" },
    ],
  },
  {
    id: "solutions",
    label: "Solutions",
    columns: [
      [
        {
          title: "By business",
          links: [
            { label: "Product-led brands", href: `/solutions#${slugify("Product businesses")}`, icon: Package },
            { label: "Retailers moving online", href: `/solutions#${slugify("Independent retailers")}`, icon: Store },
            { label: "Growing commerce teams", href: `/solutions#${slugify("Growing teams")}`, icon: UsersRound },
            { label: "B2B and wholesale", href: `/solutions#${slugify("B2B and wholesale")}`, icon: Truck },
            { label: "Custom commerce", href: `/solutions#${slugify("Custom commerce")}`, icon: Workflow },
          ],
        },
        {
          title: "See it working",
          links: [
            { label: "Why ZAREF Commerce?", href: "/#why-zaref", icon: Store },
            { label: "One order, start to finish", href: "/#platform", icon: Workflow },
            { label: "WhatsApp order updates", href: "/#updates", icon: MessageCircle },
          ],
        },
      ],
      [
        {
          title: "By industry",
          links: [
            { label: "Fashion", href: "/industries/fashion", icon: Shirt },
            { label: "Food", href: "/industries/food", icon: Utensils },
          ],
        },
        {
          title: "Compare",
          links: [
            { label: "ZAREF and Shopify", href: "/compare/shopify", icon: Scale },
            { label: "ZAREF and Dukaan", href: "/compare/dukaan", icon: Scale },
          ],
        },
      ],
      [
        {
          title: "Connect your services",
          links: [
            appCategory("shipping", Truck),
            appCategory("payments", CreditCard),
            appCategory("messaging", MessageCircle),
            appCategory("email", Mail),
            appCategory("channels", ShoppingBag),
            appCategory("analytics", BarChart3),
          ],
        },
      ],
    ],
    footer: [
      { label: "All solutions", href: "/solutions" },
      { label: "Every app", href: "/integrations", note: `${liveApps.length} ready to connect` },
    ],
  },
  { id: "integrations", label: "Integrations", href: "/integrations" },
  { id: "pricing", label: "Pricing", href: "/pricing" },
  {
    id: "resources",
    label: "Resources",
    columns: [
      [
        {
          title: "Learn",
          links: [
            { label: "Getting started", href: "/docs", icon: BookOpen },
            { label: "Setup video", href: "/docs#setup-video", icon: CirclePlay, note: "2:30, in Hindi" },
            { label: "Shipping calculator", href: "/shipping-calculator", icon: Calculator },
            { label: "COD return calculator", href: "/cod-return-calculator", icon: Calculator },
            { label: "Blog", href: "/blog", icon: Newspaper },
            { label: "Questions and answers", href: "/#faq", icon: CircleHelp },
          ],
        },
      ],
      [
        {
          title: "Company",
          links: [
            { label: "About ZAREF Commerce", href: "/about", icon: Building2 },
            { label: "Contact the team", href: "/contact", icon: Users },
            { label: "ZAREF", href: siteConfig.company.url, icon: Building2, note: "The company behind it", external: true },
          ],
        },
      ],
      [
        {
          title: "Merchants",
          links: [
            { label: "Merchant login", href: siteConfig.merchantLoginUrl, icon: PlugZap, external: true },
            { label: "ZAREF on YouTube", href: "https://www.youtube.com/@zaref-technology", icon: Youtube, external: true },
          ],
        },
      ],
    ],
  },
];
