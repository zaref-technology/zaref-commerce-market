import { PageSchema } from "@/components/page-schema";
import { pageMetadata } from "@/config/pages";
import Link from "next/link";
import { Check } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { PageHero } from "@/components/marketing/page-hero";
import { SetupVideo } from "@/components/marketing/setup-video";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

export const metadata = pageMetadata("/docs");

const steps = [
  siteConfig.selfServeSignup
    ? { title: "Create your merchant account", text: "Start a 14-day free trial from the merchant app. No card is needed, and the trial starts when you build your store." }
    : { title: "Arrange merchant workspace access", text: "Contact the ZAREF team to set up a merchant account. Once you have access, sign in to the merchant workspace to add your store details." },
  { title: "Set up your storefront", text: "Add your store name and logo, choose a theme and arrange the collections, pages and menus shoppers will see." },
  { title: "Organise your catalogue and stock", text: "Add products and images, organise categories and collections, configure variants or bundles, and review inventory." },
  { title: "Configure checkout and fulfilment", text: "Set delivery and COD rules. Configure a supported payment provider and complete the required credential, connection and webhook verification before live activation." },
];

const checks = [
  "Confirm product details, prices, stock and storefront content",
  "Review shipping charges, delivery pincodes, COD fees and order limits",
  "Complete payment provider credentials, connection and webhook verification",
  "Check order, dispatch and customer communication workflows with your team",
];

export default function DocsPage() {
  return (
    <>
      <PageSchema path="/docs" mainEntity={{
        "@type": "HowTo",
        name: "How to set up a ZAREF Commerce store",
        step: steps.map(({ title, text }, index) => ({
          "@type": "HowToStep", name: title, text, position: index + 1,
          url: siteConfig.url + "/docs#step-" + (index + 1),
        })),
      }} />
      <SiteHeader />
      <main>
        <PageHero
          label="Resources · Getting started"
          title="From a new workspace to your first order"
          lead="Set up your ZAREF Commerce store in four steps. Get merchant access, design your storefront, add products and configure payments and delivery."
        />
        <section id="setup-video" aria-labelledby="video-title" className="scroll-mt-20 pt-16 sm:pt-24">
          <div className="mx-auto max-w-310 px-4 sm:px-8">
            <h2 id="video-title" className="text-2xl font-medium tracking-[-.015em] text-ink">Watch the setup, start to first delivery</h2>
            <p className="mt-2 text-[15px] text-ink-2">Two and a half minutes, in Hindi. Pick a chapter to jump to it.</p>
            <div className="mt-8">
              <SetupVideo />
            </div>
          </div>
        </section>
        <section className="py-16 sm:py-24">
          <div className="mx-auto grid max-w-310 gap-16 px-4 sm:px-8 lg:grid-cols-12 lg:gap-12">
            <ol className="lg:col-span-7">
              {steps.map((step, index) => (
                <li key={step.title} id={`step-${index + 1}`} className="relative scroll-mt-20 grid grid-cols-[40px_1fr] gap-5 pb-12 last:pb-0">
                  {index < steps.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-5 top-12 w-px bg-line-strong" />}
                  <span className="grid size-10 place-items-center rounded-full border border-line-strong bg-card font-mono text-sm text-ink">{index + 1}</span>
                  <div className="pt-1.5">
                    <h2 className="text-xl font-medium text-ink">{step.title}</h2>
                    <p className="mt-2 text-[15px] leading-7 text-ink-2">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <aside className="lg:col-span-5">
              <div className="rounded-2xl border border-line-strong bg-card p-6 sm:p-8 lg:sticky lg:top-24">
                <h2 className="text-xl font-medium text-ink">Before accepting live orders</h2>
                <ul className="mt-5 space-y-3">
                  {checks.map((check) => (
                    <li key={check} className="flex gap-3 text-[15px] leading-6 text-ink-2">
                      <Check size={16} strokeWidth={1.75} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                      {check}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                  <Link href="/features" className={buttonVariants()}>Explore features</Link>
                  <Link href="/integrations" className={buttonVariants({ variant: "secondary" })}>View integrations</Link>
                </div>
              </div>
            </aside>
          </div>
          <p className="mx-auto mt-16 max-w-310 px-4 text-sm leading-6 text-ink-3 sm:px-8">Need help with your first order? <Link className="text-accent underline underline-offset-4" href="/contact">Contact the ZAREF team</Link> for store setup and integration support.</p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
