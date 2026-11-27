import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  BellRing,
  Boxes,
  ClipboardList,
  CreditCard,
  FileText,
  Globe,
  Layers3,
  Mail,
  MessageCircle,
  MessageCircleQuestion,
  MessagesSquare,
  PackageCheck,
  PenLine,
  PhoneCall,
  Percent,
  Search,
  Settings2,
  ShoppingBag,
  Star,
  Store,
  Truck,
  Upload,
  Users,
  UsersRound,
} from "lucide-react";

export type FeatureGroupKey = "Storefront" | "Catalogue" | "Orders" | "Customers" | "Reports" | "Connections" | "Setup";

export interface CommerceFeature {
  title: string;
  description: string;
  icon: LucideIcon;
  group: FeatureGroupKey;
}

export interface FeatureGroup {
  key: FeatureGroupKey;
  title: string;
  intro: string;
}

export const featureGroups: FeatureGroup[] = [
  { key: "Storefront", title: "Your storefront", intro: "The store buyers see, under your name and address, with its pages, menus and an assistant that knows your products." },
  { key: "Catalogue", title: "Catalogue and stock", intro: "Products, options and collections in one catalogue, with stock that moves with every order." },
  { key: "Orders", title: "Orders and checkout", intro: "How buyers pay and receive orders, and the work after the sale: packing, dispatch, invoices, cash and returns." },
  { key: "Customers", title: "Customers", intro: "The people who buy, what they ask and say, and the offers that bring them back." },
  { key: "Reports", title: "Reports and team", intro: "What sells and what buyers could not find, an assistant for the busywork, and the people who help you run it." },
  { key: "Connections", title: "Messages, channels and ads", intro: "WhatsApp, SMS and email updates for buyers, the places you sell beyond your store, and measurement for your ads." },
  { key: "Setup", title: "Setup", intro: "How a new store gets its workspace and its first products." },
];

export const commerceFeatures: CommerceFeature[] = [
  // Storefront
  { title: "Branded online storefront", description: "Give customers a dedicated place to browse your products, view details and place orders.", icon: ShoppingBag, group: "Storefront" },
  { title: "Homepage and content sections", description: "Shape the homepage with editable sections and organise the content customers see first.", icon: Layers3, group: "Storefront" },
  { title: "Pages, navigation and header/footer", description: "Manage store pages, navigation menus and the shared header and footer from your merchant workspace.", icon: Store, group: "Storefront" },
  { title: "Store SEO and custom domains", description: "Manage page-level SEO details and open your store at an address you own, subject to domain verification and setup.", icon: Globe, group: "Storefront" },
  { title: "Storefront assistant", description: "A chat on your store that answers buyers’ questions from your own product information. Each answer uses an AI credit.", icon: MessageCircleQuestion, group: "Storefront" },

  // Catalogue
  { title: "Product catalogue", description: "Create and maintain product details, images, categories, brands and product attributes.", icon: Boxes, group: "Catalogue" },
  { title: "Variants and bundles", description: "Organise product options and bundle products while keeping catalogue information connected.", icon: Settings2, group: "Catalogue" },
  { title: "Collections", description: "Group products into collections to make it easier for customers to browse your range.", icon: PackageCheck, group: "Catalogue" },
  { title: "Bulk catalogue import", description: "Use CSV import workflows to bring product data into your catalogue more efficiently.", icon: Upload, group: "Catalogue" },
  { title: "Inventory and stock history", description: "Review stock levels, make inventory adjustments and follow stock movement history and reports.", icon: ClipboardList, group: "Catalogue" },

  // Orders and checkout
  { title: "Order management", description: "Review orders, move them from packed to dispatched to delivered, cancel eligible orders and record cash collection.", icon: ShoppingBag, group: "Orders" },
  { title: "Delivery and COD rules", description: "Configure shipping charges, free-shipping thresholds, delivery pincodes, COD fees and COD order limits.", icon: Truck, group: "Orders" },
  { title: "GST invoices and credit notes", description: "Generate order invoices and applicable credit notes using the store's configured tax details.", icon: FileText, group: "Orders" },
  { title: "Courier booking and tracking", description: "Book parcels through Shiprocket, Delhivery or iThink Logistics: compare prices, print labels, schedule pickups and track without typing tracking numbers.", icon: Truck, group: "Orders" },
  { title: "COD confirmation", description: "Ask every cash-on-delivery buyer to confirm by WhatsApp or SMS before you ship, and flag orders likely to come back.", icon: PhoneCall, group: "Orders" },
  { title: "Returns", description: "Record returns as parcels come back, receive them into stock and issue credit notes on the same order.", icon: PackageCheck, group: "Orders" },
  { title: "Payment provider configuration", description: "Set up Razorpay, Cashfree, PayU or Stripe using merchant credentials. Live checkout requires successful connection, webhook and merchant verification.", icon: CreditCard, group: "Orders" },

  // Customers
  { title: "Customer management", description: "Review customer profiles and order-related information, and manage customer account status.", icon: Users, group: "Customers" },
  { title: "Buyer chats", description: "Read what buyers asked your storefront assistant, and what they were looking for.", icon: MessagesSquare, group: "Customers" },
  { title: "Product reviews", description: "Reviews from buyers on products they bought. Abusive words, links and phone numbers are refused, and you decide what is shown.", icon: Star, group: "Customers" },
  { title: "Back-in-stock requests", description: "Buyers ask to hear when a sold-out product returns, so you can see which products to restock first.", icon: BellRing, group: "Customers" },
  { title: "Discount codes", description: "Create percentage or fixed-value coupons with minimum order values, date windows and usage limits.", icon: Percent, group: "Customers" },

  // Reports and team
  { title: "Sales and inventory reports", description: "Who visits, how far they get through checkout and what sells, with CSV exports that leave out buyer names, emails and phone numbers.", icon: BarChart3, group: "Reports" },
  { title: "Search insights", description: "See what buyers searched for and did not find, so you know what to add next.", icon: Search, group: "Reports" },
  { title: "Workspace assistant", description: "Ask it to draft a discount code or a refund policy. Nothing is created until you confirm it.", icon: PenLine, group: "Reports" },
  { title: "Team and roles", description: "Add people to help with products, stock or orders. Each person has one role and access to your store only.", icon: UsersRound, group: "Reports" },

  // Connections
  { title: "WhatsApp order updates", description: "Buyers hear about every order step on WhatsApp from your own business number (Meta Cloud API). Needs a verified Meta business and approved templates.", icon: MessageCircle, group: "Connections" },
  { title: "Google Shopping and Instagram", description: "Show your products on Google Shopping and the Facebook & Instagram Shop from the same catalogue. Amazon, Flipkart and Meesho are coming soon.", icon: ShoppingBag, group: "Connections" },
  { title: "Analytics and advertising", description: "Google Analytics 4, Google Tag Manager, Meta Pixel and the Meta Conversions API, so ads are measured even when a browser blocks the pixel.", icon: BarChart3, group: "Connections" },
  { title: "SMS and email from your own provider", description: "SMS through MSG91, 2Factor, Twilio, Fast2SMS, Textlocal or Gupshup with DLT templates, and email through your own SMTP server, Resend, SendGrid, Brevo, Postmark or Mailgun.", icon: Mail, group: "Connections" },
  { title: "Abandoned checkout reminders", description: "Configure email reminders for eligible unpaid checkouts. The feature is off by default and subject to plan access and email setup.", icon: Mail, group: "Connections" },

  // Setup
  { title: "Merchant workspace onboarding", description: "Get your merchant workspace provisioned with the ZAREF team. Public self-service signup is not currently the standard access path.", icon: Store, group: "Setup" },
];

export const featuresIn = (group: FeatureGroupKey) => commerceFeatures.filter((feature) => feature.group === group);
