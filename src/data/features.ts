import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  Boxes,
  CreditCard,
  ClipboardList,
  FileText,
  Globe,
  Layers3,
  Mail,
  MessageCircle,
  PackageCheck,
  Percent,
  Settings2,
  ShoppingBag,
  Star,
  Store,
  Truck,
  Upload,
  Users,
} from "lucide-react";

export interface CommerceFeature {
  title: string;
  description: string;
  icon: LucideIcon;
  group: "Storefront" | "Catalog" | "Operations" | "Checkout" | "Connections" | "Setup";
}

export const commerceFeatures: CommerceFeature[] = [
  // Storefront
  { title: "Branded online storefront", description: "Give customers a dedicated place to browse your products, view details and place orders.", icon: ShoppingBag, group: "Storefront" },
  { title: "Homepage and content sections", description: "Shape the homepage with editable sections and organise the content customers see first.", icon: Layers3, group: "Storefront" },
  { title: "Pages, navigation and header/footer", description: "Manage store pages, navigation menus and the shared header and footer from your merchant workspace.", icon: Store, group: "Storefront" },
  { title: "Store SEO and custom domains", description: "Manage page-level SEO details and configure a custom store domain, subject to domain verification and setup.", icon: Globe, group: "Storefront" },

  // Catalog
  { title: "Product catalogue", description: "Create and maintain product details, images, categories, brands and product attributes.", icon: Boxes, group: "Catalog" },
  { title: "Variants and bundles", description: "Organise product options and bundle products while keeping catalogue information connected.", icon: Settings2, group: "Catalog" },
  { title: "Collections", description: "Group products into collections to make it easier for customers to browse your range.", icon: PackageCheck, group: "Catalog" },
  { title: "Bulk catalogue import", description: "Use CSV import workflows to bring product data into your catalogue more efficiently.", icon: Upload, group: "Setup" },

  // Operations
  { title: "Inventory and stock history", description: "Review stock levels, make inventory adjustments and follow stock movement history and reports.", icon: PackageCheck, group: "Operations" },
  { title: "Order management", description: "Review orders, update fulfilment stages, cancel eligible orders and manage cash collection.", icon: ClipboardList, group: "Operations" },
  { title: "Returns and manual dispatch tracking", description: "Record returns and dispatch orders with a courier name and tracking number. Automated courier booking is not currently enabled.", icon: Truck, group: "Operations" },
  { title: "Customer management", description: "Review customer profiles and order-related information, and manage customer account status.", icon: Users, group: "Operations" },
  { title: "Discount codes", description: "Create percentage or fixed-value coupons with minimum order values, date windows and usage limits.", icon: Percent, group: "Operations" },
  { title: "GST invoices and credit notes", description: "Generate order invoices and applicable credit notes using the store's configured tax details.", icon: FileText, group: "Operations" },
  { title: "Sales and inventory reports", description: "Review sales and stock information through the merchant reporting workspace.", icon: BarChart3, group: "Operations" },
  { title: "Product reviews and back-in-stock waitlist", description: "Manage product review activity and customer waitlist requests for unavailable products.", icon: Star, group: "Operations" },

  // Checkout
  { title: "Delivery and COD rules", description: "Configure shipping charges, free-shipping thresholds, delivery pincodes, COD fees and COD order limits.", icon: Truck, group: "Checkout" },
  { title: "Payment provider configuration", description: "Set up Razorpay, Cashfree, PayU or Stripe using merchant credentials. Live checkout requires successful connection, webhook and merchant verification.", icon: CreditCard, group: "Checkout" },

  // Connections
  { title: "Analytics and advertising tags", description: "Connect Google Analytics 4, Google Tag Manager and Meta Pixel to your storefront.", icon: BarChart3, group: "Connections" },
  { title: "Email, SMS and WhatsApp providers", description: "Configure supported email and messaging providers and manage message templates. Delivery depends on valid credentials and provider-approved templates.", icon: MessageCircle, group: "Connections" },
  { title: "Abandoned checkout reminders", description: "Configure email reminders for eligible unpaid checkouts. The feature is off by default and subject to plan access and email setup.", icon: Mail, group: "Connections" },

  // Setup
  { title: "Merchant workspace onboarding", description: "Get your merchant workspace provisioned with the ZAREF team. Public self-service signup is not currently the standard access path.", icon: Store, group: "Setup" },
];

export const featureGroups = ["All", "Storefront", "Catalog", "Operations", "Checkout", "Connections", "Setup"] as const;
export type FeatureGroup = (typeof featureGroups)[number];
