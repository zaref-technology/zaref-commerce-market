import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { FeatureCatalog } from "@/components/marketing/feature-catalog";
import { FaqSection } from "@/components/marketing/faq-section";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Commerce Platform Features",
  description: "Explore ZAREF Commerce capabilities for branded storefronts, product catalogues, variants, collections, inventory, orders and payment configuration.",
  alternates: { canonical: "/features" },
  openGraph: {
    title: "ZAREF Commerce Platform Features",
    description: "Explore the tools that connect your storefront and merchant operations.",
    url: siteConfig.url + "/features",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "ZAREF Commerce platform features" }]
  },
};

export default function FeaturesPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="relative isolate overflow-hidden bg-[#f7faff]">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_15%,rgba(59,130,246,.14),transparent_38%)]"/>
          <div className="mx-auto max-w-[1240px] px-5 pb-20 pt-20 sm:px-8 sm:pb-24 sm:pt-28">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-blue-700">Platform capabilities</p>
            <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.04] tracking-[-.065em] text-[#07152d] sm:text-6xl">Everything around your online store, more connected.</h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-600">Build a branded storefront, organise products and manage essential inventory and order workflows from one merchant workspace. Designed for Indian product businesses, with onboarding currently arranged through the ZAREF team.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="https://merchant.zaref.in/login" className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-blue-700 px-6 text-sm font-semibold text-white hover:bg-blue-800">Merchant login <ArrowUpRight size={16}/></Link>
              <Link href="/solutions" className="inline-flex h-12 items-center justify-center rounded-full border border-slate-300 bg-white px-6 text-sm font-semibold text-slate-700 hover:bg-slate-50">Explore solutions</Link>
            </div>
          </div>
        </section>
        <section className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <FeatureCatalog />
          </div>
        </section>
        <section className="bg-white pb-20">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <div className="rounded-[24px] border border-blue-100 bg-[#f7faff] p-8 sm:p-10">
              <p className="text-xs font-bold uppercase tracking-[.18em] text-blue-700">Payment provider options</p>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight text-[#07152d]">Connect the payment providers your business uses.</h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">The provider registry includes Razorpay, Cashfree Payments, PayU and Stripe. Live activation depends on merchant credentials, provider-side checks and successful verification. Confirm the provider setup available for your business during onboarding.</p>
              <div className="mt-7 flex flex-wrap gap-2">
                {["Razorpay","Cashfree Payments","PayU","Stripe"].map((name)=><span key={name} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700">{name}</span>)}
              </div>
            </div>
          </div>
        </section>
        <FaqSection />
      </main>
      <SiteFooter />
    </>
  );
}