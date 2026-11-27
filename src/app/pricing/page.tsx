import type { Metadata } from "next";
import { CreditCard, MessageCircle, Sparkles, Truck } from "lucide-react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { FinalCtaSection } from "@/components/marketing/final-cta-section";
import { PageHero } from "@/components/marketing/page-hero";
import { SectionIntro } from "@/components/marketing/section-intro";
import { PlanComparison } from "@/components/pricing/plan-comparison";
import { PricingPlans } from "@/components/pricing/pricing-plans";
import { siteConfig } from "@/config/site";
import { limitValue } from "@/data/plan-labels";
import { pricing as data } from "@/data/plans";

export const metadata: Metadata = {
  title: "Pricing",
  description: "ZAREF Commerce plans for Indian product businesses: a branded storefront and merchant workspace, priced in rupees, monthly or yearly.",
  alternates: { canonical: "/pricing" },
  openGraph: { title: "ZAREF Commerce Pricing", description: "Plans for every size of store, priced in rupees.", url: siteConfig.url + "/pricing", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "ZAREF Commerce pricing" }] },
};

const otherCosts = [
  { icon: CreditCard, title: "Payment gateways", text: "Razorpay, Cashfree, PayU and Stripe charge their own fee on each payment, paid to them from your account." },
  { icon: Truck, title: "Couriers", text: "Shiprocket and iThink Logistics bill parcels to your account with them; Delhivery charges as per your own contract." },
  { icon: MessageCircle, title: "WhatsApp and SMS", text: "Message charges are billed by Meta and your SMS provider, on the account you connect." },
  { icon: Sparkles, title: "AI credits", text: "Plans include AI credits each month. If you need more, credit packs can be bought from your workspace." },
];

/** The plans come from data/plans.ts, kept in step with the merchant app's billing page. */
export default function PricingPage() {
  const trial = siteConfig.selfServeSignup ? data.trial : null;

  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          label="Pricing"
          title={data.plans.length === 1 ? "One plan with everything your store needs" : "Pick a plan for the size of your store"}
          lead={
            <>
              {data.plans.length > 1
                ? "Every plan includes your branded storefront and the merchant workspace. Plans differ in their limits and features, compared below. Prices are in rupees."
                : "Your branded storefront and the merchant workspace, with everything below included. Prices are in rupees."}
              {trial && (
                <span className="mt-4 block text-base text-ink">
                  Try it free for {trial.days} days
                  {"products" in trial.limits && <>, with {limitValue("products", trial.limits.products).toLowerCase()} products</>}
                  {"orders" in trial.limits && <> and {limitValue("orders", trial.limits.orders).toLowerCase()} orders</>}. No card needed.
                </span>
              )}
            </>
          }
        />

        <section aria-label="Plans" className="py-16 sm:py-20">
          <div className="mx-auto max-w-310 px-4 sm:px-8">
            <PricingPlans plans={data.plans} gstBps={data.gstBps} />
          </div>
        </section>

        {data.plans.length > 1 && (
          <section aria-labelledby="compare-title" className="border-t border-line py-20 sm:py-28">
            <div className="mx-auto max-w-310 px-4 sm:px-8">
              <h2 id="compare-title" className="text-[clamp(1.625rem,2.6vw,2.125rem)] font-normal leading-[1.15] tracking-[-.02em] text-ink">Compare every plan</h2>
              <div className="mt-10">
                <PlanComparison plans={data.plans} />
              </div>
            </div>
          </section>
        )}

        <section aria-labelledby="costs-title" className="border-t border-line py-20 sm:py-28">
          <div className="mx-auto max-w-310 px-4 sm:px-8">
            <SectionIntro
              id="costs-title"
              split
              title="What else you pay, and to whom"
              lead="Services you connect charge you directly, on your own account with them, separately from your ZAREF plan."
            />
            <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
              {otherCosts.map(({ icon: Icon, title, text }) => (
                <li key={title} className="bg-card p-6">
                  <Icon size={20} strokeWidth={1.5} className="text-ink-3" aria-hidden="true" />
                  <h3 className="mt-4 text-base font-medium text-ink">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-ink-2">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <FinalCtaSection title="Not sure which plan fits? Tell us what you sell." />
      </main>
      <SiteFooter />
    </>
  );
}
