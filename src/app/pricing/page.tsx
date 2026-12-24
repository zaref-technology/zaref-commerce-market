import { PageSchema } from "@/components/page-schema";
import { pageMetadata, startingPrice } from "@/config/pages";
import Link from "next/link";
import { CreditCard, MessageCircle, Sparkles, Truck } from "lucide-react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { FinalCtaSection } from "@/components/marketing/final-cta-section";
import { PageHero } from "@/components/marketing/page-hero";
import { SectionIntro } from "@/components/marketing/section-intro";
import { PlanComparison } from "@/components/pricing/plan-comparison";
import { PricingPlans } from "@/components/pricing/pricing-plans";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { limitValue } from "@/data/plan-labels";
import { pricing as data } from "@/data/plans";

export const metadata = pageMetadata("/pricing");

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
      <PageSchema path="/pricing" />
      <SiteHeader />
      <main>
        <PageHero
          label="Pricing"
          title={data.plans.length === 1 ? "One plan with everything your store needs" : "One fixed price. No commission on your sales."}
          lead={
            <>
              {startingPrice && `Plans start at ${startingPrice} per month. `}
              {data.plans.length > 1
                ? "Every plan includes your branded storefront and merchant workspace. Sell more and your plan price stays the same, up to its order limit."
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
            <div className="mt-4 flex flex-col gap-6 rounded-2xl border border-line-strong bg-card p-6 sm:p-7 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-xl font-medium text-ink">B2B and custom</h2>
                <p className="mt-2 max-w-[36rem] text-sm leading-6 text-ink-2">Selling to dealers, or need something a plan does not cover? Our team plans it with you and agrees the price first.</p>
              </div>
              <Link href="/contact" className={buttonVariants({ variant: "secondary" })}>Talk to our team</Link>
            </div>
            <div className="mt-4 flex flex-col gap-6 rounded-2xl border border-line-strong bg-card p-6 sm:p-7 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-xl font-medium text-ink">Thinking about Shopify?</h2>
                <p className="mt-2 max-w-[36rem] text-sm leading-6 text-ink-2">Put in your monthly sales and see what each one costs you, fees included.</p>
              </div>
              <Link href="/compare/shopify" className={buttonVariants({ variant: "secondary" })}>Compare the cost</Link>
            </div>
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
              title="No hidden charges. Here is what else you pay."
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
