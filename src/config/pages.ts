import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { pricing } from "@/data/plans";
import { rupees } from "@/lib/pricing";

const monthly = pricing.plans.filter((plan) => plan.interval === "MONTH");
export const startingPrice = monthly.length
  ? rupees(Math.min(...monthly.map((plan) => plan.price.priceMinor)))
  : null;

/** Canonical public pages, shared by search metadata, the sitemap and structured data. */
export const pages = {
  "/": {
    label: "Home",
    title: "Ecommerce Platform for Brands & Retailers | ZAREF Commerce",
    description: siteConfig.description,
  },
  "/features": {
    label: "Features",
    title: "Online Store & Order Management Features | ZAREF Commerce",
    description: "Explore storefront design, product variants, inventory tracking, GST invoices, WhatsApp order updates and sales reports for your online store.",
  },
  "/solutions": {
    label: "Solutions",
    title: "D2C, B2B & Custom Ecommerce Solutions | ZAREF Commerce",
    description: "See how D2C brands, retailers and wholesalers sell online with ZAREF Commerce, from a branded store to dealer ordering and custom builds.",
  },
  "/integrations": {
    label: "Integrations",
    title: "Payment, Shipping & WhatsApp Integrations | ZAREF Commerce",
    description: "Find apps for your store, including Razorpay, Shiprocket, Delhivery and WhatsApp. See which integrations are available and what you need to connect them.",
  },
  "/shipping-calculator": {
    label: "Shipping calculator",
    title: "Free Shipping Cost Calculator for India | ZAREF Commerce",
    description: "Compare India Post Parcel and Speed Post charges by PIN code and weight. Enter pick-up and delivery PINs to estimate base postage in India before GST.",
  },
  "/cod-return-calculator": {
    label: "COD return calculator",
    title: "COD Return (RTO) Loss Calculator | ZAREF Commerce",
    description: "Work out what returned cash on delivery parcels cost you each month. Enter your orders, return rate, courier and packing costs. Free, with no sign-up.",
  },
  "/compare/shopify": {
    label: "ZAREF and Shopify",
    title: "Shopify Alternative with 0% Commission | ZAREF Commerce",
    description: "Compare ZAREF Commerce and Shopify on fees, plan prices, free trial, apps and help. Move the slider to see what each one takes from your sales.",
  },
  "/compare/dukaan": {
    label: "ZAREF and Dukaan",
    title: "Dukaan Alternative with No Order Fees | ZAREF Commerce",
    description: "Compare a full year on ZAREF Commerce and Dukaan, plan price and order fees together. Put in your own orders to see which one costs you less.",
  },
  "/industries/fashion": {
    label: "Fashion",
    title: "Online Store for Clothing Brands | ZAREF Commerce",
    description: "Open an online store for your clothing brand. Give every size and colour its own stock, launch new drops and sell on Instagram from one place.",
  },
  "/industries/food": {
    label: "Food",
    title: "Online Store for Food Brands | ZAREF Commerce",
    description: "Open an online store for food and natural products. Choose the PIN codes you deliver to, sell pack sizes and gift boxes, and take UPI or COD.",
  },
  "/blog": {
    label: "Blog",
    title: "Guides for Selling Online | ZAREF Commerce",
    description: "Short, practical guides for online sellers: opening a store, cutting cash on delivery returns, and WhatsApp messages you can copy.",
  },
  "/pricing": {
    label: "Pricing",
    title: "Ecommerce Plans & Pricing in India | ZAREF Commerce",
    description: `${startingPrice ? `Plans start at ${startingPrice} per month. ` : ""}Compare monthly and yearly pricing, product limits, orders, team seats and AI credits for your ZAREF Commerce store.`,
  },
  "/about": {
    label: "About",
    title: "About ZAREF Commerce | Who Builds It and Why",
    description: "Learn why ZAREF built an ecommerce platform that brings the online storefront, product catalogue, stock and orders together for merchants.",
  },
  "/contact": {
    label: "Contact",
    title: "Contact ZAREF Commerce | Plans & Store Setup",
    description: "Talk to the ZAREF team on WhatsApp, by phone or by email. Get help choosing a plan, setting up your merchant account and launching your store.",
  },
  "/docs": {
    label: "Getting started",
    title: "How to Set Up Your Online Store | ZAREF Commerce",
    description: "Follow the ZAREF Commerce setup guide and Hindi video tutorial. Add products, connect payments, configure shipping and prepare for your first order.",
  },
} as const;

export type PagePath = keyof typeof pages;
export const pagePaths = Object.keys(pages) as PagePath[];

export function socialImage(path: PagePath) {
  const shipping = path === "/shipping-calculator";
  return {
    url: siteConfig.url + (shipping ? "/shipping-calculator/opengraph-image" : "/opengraph-image"),
    width: 1200,
    height: 630,
    type: shipping ? "image/png" : "image/jpeg",
    alt: shipping
      ? "ZAREF Commerce free shipping calculator for India Post Parcel and Speed Post by PIN code and weight"
      : "ZAREF Commerce — Your brand’s online store, and every order behind it. A woman selects clothing from a rack.",
  };
}

export function pageMetadata(path: PagePath): Metadata {
  const { title, description } = pages[path];
  const url = siteConfig.url + path;
  const images = [socialImage(path)];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName: siteConfig.name, locale: siteConfig.locale, title, description, url, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
