import { PageSchema } from "@/components/page-schema";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ComparisonTable, type ComparisonRow } from "@/components/marketing/comparison-table";
import { DukaanComparison } from "@/components/marketing/dukaan-comparison";
import { FinalCtaSection } from "@/components/marketing/final-cta-section";
import { FitSection } from "@/components/marketing/fit-section";
import { PageHero } from "@/components/marketing/page-hero";
import { QuestionList, type Question } from "@/components/marketing/question-list";
import { pageMetadata } from "@/config/pages";
import { dukaan } from "@/data/dukaan";
import { pricing } from "@/data/plans";
import { rupees } from "@/lib/pricing";

export const metadata = pageMetadata("/compare/dukaan");

const [starter, growth] = pricing.plans;
const [free, theirStarter, theirGrowth, infinity] = dukaan.plans;
const limit = (value: number | null | undefined) => (value ?? 0).toLocaleString("en-IN");

const rows: readonly ComparisonRow[] = [
  ["Fee on each order", "0%", `${free.feePercent}% on Free, ${theirStarter.feePercent}% on Starter, ${theirGrowth.feePercent}% on Growth, ${infinity.feePercent}% on Infinity, up to ₹${dukaan.feeCap} an order`],
  ["Price for a year", `${rupees(Math.round((starter.yearly?.priceMinor ?? 0) / 100) * 100)} for Starter`, `${rupees(theirStarter.offerYearly * 100)} for Starter, ${rupees(theirGrowth.offerYearly * 100)} for Growth, on sale now`],
  ["Pay month by month", `Yes, from ${rupees(starter.price.priceMinor)}`, "Yes, monthly option available"],
  ["Free to start", `${pricing.trial?.days}-day trial, no card`, "Free plan, no end date"],
  ["Orders a month", `${limit(starter.limits.orders)} on Starter, ${limit(growth.limits.orders)} on Growth`, "No limit listed on its pricing page"],
  ["Your own domain", "On every plan", "From Starter"],
  ["Your own courier account", "On every plan", "From Growth"],
  ["Delivery rules by PIN code", "On every plan", "From Growth"],
  ["Loyalty points and referrals", "Not available", "From Growth"],
];

const questions: readonly Question[] = [
  { question: "Is ZAREF Commerce cheaper than Dukaan?", answer: "It depends on your sales. Dukaan’s plans cost less, so it is cheaper while you are small. It also charges a fee on every order, so ZAREF becomes cheaper as you grow. Use the sliders above to find your own point." },
  { question: "Does ZAREF charge a fee on each order?", answer: "No. You pay for the plan. Your payment provider and courier charge you directly." },
  { question: "Can I move my products from Dukaan?", answer: "If you can export your products as a CSV or Excel file, you can import them here. Our team can help you match the columns." },
];

export default function CompareDukaanPage() {
  return (
    <>
      <PageSchema path="/compare/dukaan" />
      <SiteHeader />
      <main>
        <PageHero label="Compare" title="ZAREF Commerce or Dukaan? Add up the whole year." lead="A low plan price is only half the bill. Put in your own orders and see the total." />
        <section aria-label="Your cost for a year" className="py-10 sm:py-14">
          <div className="mx-auto max-w-310 px-4 sm:px-8"><DukaanComparison /></div>
        </section>
        <ComparisonTable other="Dukaan" rows={rows} source={<>
          Dukaan details from <a href={dukaan.source} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">its pricing page</a>, checked {dukaan.checked}. Its sale ends on 10 January 2027. Prices can change.
        </>} />
        <FitSection
          other="Dukaan"
          zaref={["You sell every day and want 0% on each order", "You want your own courier account from the start", "You want a person to help you set up", "You may need B2B or custom work later"]}
          theirs={["You are testing an idea with very few orders", "You want a free plan with no end date", "You need loyalty points today"]}
        />
        <QuestionList items={questions} />
        <FinalCtaSection title="Grow your orders, not your fees." />
      </main>
      <SiteFooter />
    </>
  );
}
