import { PageSchema } from "@/components/page-schema";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { CodReturnCalculator } from "@/components/marketing/cod-return-calculator";
import { FinalCtaSection } from "@/components/marketing/final-cta-section";
import { QuestionList, type Question } from "@/components/marketing/question-list";
import { pageMetadata } from "@/config/pages";

export const metadata = pageMetadata("/cod-return-calculator");

const steps = [
  { title: "Ask", text: "Every cash order gets a WhatsApp message before you pack." },
  { title: "Wait", text: "Pack only the orders the buyer confirms." },
  { title: "Limit", text: "Set a top value for cash orders and choose where you offer COD." },
];

const questions: readonly Question[] = [
  { question: "What is an RTO or COD return?", answer: "RTO means return to origin. It is a cash on delivery parcel that comes back because the buyer refused it, was not there, or gave a wrong address." },
  { question: "How is the loss worked out?", answer: "Returned parcels multiplied by courier cost out, courier cost back and packing. Damaged goods and missed sales are not counted, so your real loss can be higher." },
  { question: "How can I reduce COD returns?", answer: "Confirm each order before you ship, hold the ones with no reply, set a limit on cash orders, and stop COD in PIN codes where parcels keep coming back." },
  { question: "Do you save my numbers?", answer: "No. The sum runs in your browser." },
];

export default function CodReturnCalculatorPage() {
  return (
    <>
      <PageSchema path="/cod-return-calculator" />
      <SiteHeader />
      <main>
        <div className="mx-auto max-w-310 px-4 pt-10 pb-16 sm:px-8 sm:pt-14 sm:pb-20">
          <h1 className="text-[clamp(2.1rem,4.6vw,3.75rem)] leading-[1.06] font-medium tracking-[-.045em] text-balance text-ink">What do COD returns cost you?</h1>
          <p className="mt-3 mb-8 text-[15px] leading-relaxed text-ink-2 sm:text-lg">Move the sliders. Free, with no sign-up.</p>
          <CodReturnCalculator />
        </div>
        <section aria-labelledby="stop-title" className="border-t border-line py-20 sm:py-28">
          <div className="mx-auto max-w-310 px-4 sm:px-8">
            <h2 id="stop-title" className="text-[clamp(1.875rem,3.4vw,2.625rem)] font-normal leading-[1.12] tracking-[-.025em] text-ink">Stop the loss before you pack</h2>
            <ol className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-line-strong bg-line md:grid-cols-3">
              {steps.map(({ title, text }) => (
                <li key={title} className="bg-card p-6 sm:p-8">
                  <h3 className="text-3xl font-medium tracking-[-.035em] text-ink">{title}</h3>
                  <p className="mt-3 text-[15px] leading-7 text-ink-2">{text}</p>
                </li>
              ))}
            </ol>
            <p className="mt-5 text-sm leading-6 text-ink-3">WhatsApp needs a verified Meta business and approved message templates. SMS works too.</p>
          </div>
        </section>
        <QuestionList items={questions} />
        <FinalCtaSection title="Pack only what the buyer still wants." />
      </main>
      <SiteFooter />
    </>
  );
}
