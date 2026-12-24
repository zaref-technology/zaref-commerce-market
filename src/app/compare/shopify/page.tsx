import Link from "next/link";
import { Check } from "lucide-react";
import { PageSchema } from "@/components/page-schema";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { FeeComparison } from "@/components/marketing/fee-comparison";
import { FinalCtaSection } from "@/components/marketing/final-cta-section";
import { PageHero } from "@/components/marketing/page-hero";
import { QuestionList, type Question } from "@/components/marketing/question-list";
import { buttonVariants } from "@/components/ui/button";
import { pageMetadata } from "@/config/pages";
import { startAction } from "@/config/site";
import { liveApps } from "@/data/integrations";
import { pricing } from "@/data/plans";
import { shopify } from "@/data/shopify";
import { rupees } from "@/lib/pricing";

export const metadata = pageMetadata("/compare/shopify");

const [starter, growth] = pricing.plans;
const limit = (value: number | null | undefined) => (value ?? 0).toLocaleString("en-IN");

const rows: readonly (readonly [string, string, string])[] = [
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

const fits = [
  { title: "Choose ZAREF Commerce if", points: ["You use Razorpay, Cashfree, PayU or Stripe", "You want to pay 0% on each sale", "You take cash on delivery", "You want a person to help you set up"] },
  { title: "Choose Shopify if", points: ["You need a special app from its store", "You also sell in a physical shop", "You already sell in many countries"] },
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

        <section aria-labelledby="side-by-side" className="border-t border-line py-20 sm:py-28">
          <div className="mx-auto max-w-310 px-4 sm:px-8">
            <h2 id="side-by-side" className="text-[clamp(1.875rem,3.4vw,2.625rem)] font-normal leading-[1.12] tracking-[-.025em] text-ink">Side by side</h2>
            <div className="mt-10">
              <table className="w-full table-fixed border-collapse text-left text-sm sm:text-[15px]">
                <caption className="sr-only">ZAREF Commerce compared with Shopify</caption>
                <thead>
                  <tr className="border-b border-line-strong">
                    <th scope="col" className="h-12 w-[32%] pr-3 font-normal text-ink-3">What matters</th>
                    <th scope="col" className="h-12 pr-3 font-medium text-ink">ZAREF Commerce</th>
                    <th scope="col" className="h-12 font-medium text-ink">Shopify</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map(([label, zaref, other]) => (
                    <tr key={label} className="border-b border-line">
                      <th scope="row" className="py-4 pr-3 font-normal leading-6 text-ink-2">{label}</th>
                      <td className="py-4 pr-3 font-medium leading-6 text-ink">{zaref}</td>
                      <td className="py-4 leading-6 text-ink-2">{other}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-5 text-sm leading-6 text-ink-3">
              Shopify details from <a href={shopify.source} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">its India website</a>, checked {shopify.checked}. Prices can change.
            </p>
          </div>
        </section>

        <section aria-labelledby="fit-title" className="border-t border-line py-20 sm:py-28">
          <div className="mx-auto max-w-310 px-4 sm:px-8">
            <h2 id="fit-title" className="text-[clamp(1.875rem,3.4vw,2.625rem)] font-normal leading-[1.12] tracking-[-.025em] text-ink">Which one fits you?</h2>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {fits.map(({ title, points }) => (
                <div key={title} className="rounded-3xl border border-line-strong bg-card p-6 sm:p-8">
                  <h3 className="text-xl font-medium text-ink">{title}</h3>
                  <ul className="mt-5 space-y-3">
                    {points.map((point) => (
                      <li key={point} className="flex gap-3 text-[15px] leading-6 text-ink"><Check size={18} strokeWidth={1.75} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href={startAction.href} className={buttonVariants({ size: "lg" })}>{startAction.label}</Link>
              <Link href="/contact" className={buttonVariants({ variant: "secondary", size: "lg" })}>Help me choose</Link>
            </div>
          </div>
        </section>
        <QuestionList items={questions} />
        <FinalCtaSection title="Sell more. Pay us the same." />
      </main>
      <SiteFooter />
    </>
  );
}
