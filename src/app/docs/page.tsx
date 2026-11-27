import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { PageHero } from "@/components/marketing/page-hero";
import { SetupVideo } from "@/components/marketing/setup-video";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Getting Started Guide",
  description: "A practical getting-started guide for ZAREF Commerce merchants, from workspace onboarding to catalogue, storefront and checkout setup.",
  alternates: { canonical: "/docs" },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "ZAREF Commerce getting started" }], title: "ZAREF Commerce Getting Started Guide", description: "Understand the merchant onboarding and store setup journey.", url: siteConfig.url + "/docs" },
};

const steps = [
  siteConfig.selfServeSignup
    ? { title: "Create your merchant account", text: "Start a 14-day free trial from the merchant app. No card is needed, and the trial starts when you build your store." }
    : { title: "Arrange merchant workspace access", text: "Merchant workspaces are currently provisioned with the ZAREF team. Public self-service signup is not the standard access path." },
  { title: "Set up your storefront", text: "Work through store details, homepage content, pages, navigation and your customer-facing brand experience." },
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
      <SiteHeader />
      <main>
        <PageHero
          label="Resources · Getting started"
          title="From a new workspace to your first order"
          lead="The current onboarding journey, and the main areas to prepare before your store goes live."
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
                <li key={step.title} className="relative grid grid-cols-[40px_1fr] gap-5 pb-12 last:pb-0">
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
          <p className="mx-auto mt-16 max-w-310 px-4 text-sm leading-6 text-ink-3 sm:px-8">This is a product orientation guide, not API or developer documentation. Detailed merchant instructions are provided as the relevant workspace and integrations are provisioned.</p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
