import { PageSchema } from "@/components/page-schema";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ComparisonTable, type ComparisonRow } from "@/components/marketing/comparison-table";
import { FeeComparison } from "@/components/marketing/fee-comparison";
import { FinalCtaSection } from "@/components/marketing/final-cta-section";
import { FitSection } from "@/components/marketing/fit-section";
import { PageHero } from "@/components/marketing/page-hero";
import { QuestionList, type Question } from "@/components/marketing/question-list";
import { pageMetadata } from "@/config/pages";
import { liveApps } from "@/data/integrations";
import { pricing } from "@/data/plans";
import { shopify } from "@/data/shopify";
import { rupees } from "@/lib/pricing";

export const metadata = pageMetadata("/compare/shopify");

const [starter, growth] = pricing.plans;
const limit = (value: number | null | undefined) => (value ?? 0).toLocaleString("en-IN");

const rows: readonly ComparisonRow[] = [
  ["Fee on each sale, with your own payment provider", "0%", shopify.plans.map((plan) => `${plan.feePercent}% on ${plan.name}`).join(", ")],
  ["Monthly price", `${rupees(starter.price.priceMinor)} for Starter`, `${rupees(shopify.basicMonthly * 100)} for Basic`],
  ...(starter.yearly ? [["Price when paid yearly", `${rupees(Math.round(starter.yearly.priceMinor / 1200) * 100)} a month`, `${rupees(shopify.basicYearlyPerMonth * 100)} a month`] as const] : []),
  ["Free trial", `${pricing.trial?.days} days, no card`, shopify.trial],
  ["Orders a month", `${limit(starter.limits.orders)} on Starter, ${limit(growth.limits.orders)} on Growth`, "No limit listed on its pricing page"],
  ["Asking COD buyers to confirm on WhatsApp", "Included", "Through apps in its app store"],
  ["Apps", `${liveApps.length} ready to connect`, "21,000+ in its app store"],
  ["Selling in a physical shop", "Not available", "Point of sale available"],
  ["Help", "Our team, on WhatsApp", "24/7 support"],
];

const questions: readonly Question[] = [
  { question: "Is ZAREF Commerce cheaper than Shopify?", answer: `The monthly plans cost almost the same, and Shopify Basic is cheaper when paid yearly. The difference is the fee on sales. On ₹5,00,000 of online sales a month, Shopify Basic adds ₹10,000 when you use another payment provider. ZAREF adds nothing.` },
  { question: "Can I move my products from Shopify?", answer: "Yes. Export your products from Shopify as a CSV file, then import them. Our team can help you match the columns." },
  { question: "Will my store go offline while I move?", answer: "No. Keep your current store open while you set up the new one. Point your domain to it when you are ready." },
  { question: "Do I still pay my payment gateway?", answer: "Yes. Razorpay, Cashfree, PayU and Stripe charge their own fee on either platform." },
];

export default function CompareShopifyPage() {
  return (
    <>
      <PageSchema path="/compare/shopify" />
      <SiteHeader />
      <main>
        <PageHero
          label="Compare"
          title="ZAREF Commerce or Shopify? See what each one takes."
          lead="Move the slider to your own sales. ZAREF takes 0%, whatever you sell."
        />
        <section aria-label="Fee on your sales" className="py-10 sm:py-14">
          <div className="mx-auto max-w-310 px-4 sm:px-8"><FeeComparison /></div>
        </section>

        <ComparisonTable other="Shopify" rows={rows} source={<>
          Shopify details from <a href={shopify.source} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">its India website</a>, checked {shopify.checked}. Prices can change.
        </>} />
        <FitSection
          other="Shopify"
          zaref={["You use Razorpay, Cashfree, PayU or Stripe", "You want to pay 0% on each sale", "You take cash on delivery", "You want a person to help you set up"]}
          theirs={["You need a special app from its store", "You also sell in a physical shop", "You already sell in many countries"]}
        />
        <QuestionList items={questions} />
        <FinalCtaSection title="Sell more. Pay us the same." />
      </main>
      <SiteFooter />
    </>
  );
}
