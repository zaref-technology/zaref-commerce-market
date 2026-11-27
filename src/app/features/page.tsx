import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { FeatureCatalog } from "@/components/marketing/feature-catalog";
import { FaqSection } from "@/components/marketing/faq-section";
import { FinalCtaSection } from "@/components/marketing/final-cta-section";
import { PageHero } from "@/components/marketing/page-hero";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig, startAction } from "@/config/site";
import { featureGroups } from "@/data/features";

export const metadata: Metadata = {
  title: "Commerce Platform Features",
  description: "Explore ZAREF Commerce capabilities for branded storefronts, product catalogues, variants, collections, inventory, orders, customers, reports and payment configuration.",
  alternates: { canonical: "/features" },
  openGraph: {
    title: "ZAREF Commerce Platform Features",
    description: "Explore the tools that connect your storefront and merchant operations.",
    url: siteConfig.url + "/features",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "ZAREF Commerce platform features" }]
  },
};

const providers = ["Razorpay", "Cashfree Payments", "PayU", "Stripe"];

export default function FeaturesPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          label="Features"
          title="Everything around your online store, in one workspace"
          lead="Build a branded storefront, organise products and run the orders, customers and reports behind it from one merchant workspace, made for Indian product businesses."
          actions={
            <>
              <Link href={startAction.href} className={buttonVariants({ size: "lg" })}>{startAction.label}</Link>
              <Link href="/solutions" className={buttonVariants({ variant: "secondary", size: "lg" })}>See who it is for</Link>
            </>
          }
          aside={
            <nav aria-label="Feature groups" className="border-t border-line-strong">
              {featureGroups.map((group) => (
                <Link key={group.key} href={`#${group.key.toLowerCase()}`} className="flex h-11 items-center justify-between border-b border-line text-[15px] text-ink-2 transition-colors duration-150 hover:text-ink">
                  {group.title}
                  <ArrowDown size={16} strokeWidth={1.5} aria-hidden="true" className="text-ink-3" />
                </Link>
              ))}
            </nav>
          }
        />
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-310 px-4 sm:px-8">
            <FeatureCatalog />
            <div className="mt-16 grid gap-8 rounded-2xl border border-line-strong bg-card p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <h2 className="text-2xl font-medium tracking-[-.015em] text-ink">Connect the payment provider you already use</h2>
                <p className="mt-3 text-[15px] leading-7 text-ink-2">Live activation depends on merchant credentials, provider-side checks and successful verification. Confirm the setup available for your business during onboarding.</p>
              </div>
              <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:col-span-5">
                {providers.map((name) => (
                  <li key={name} className="flex h-16 items-center justify-center bg-card text-[15px] font-medium text-ink">{name}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <FaqSection />
        <FinalCtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
