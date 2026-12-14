import Link from "next/link";
import { siteConfig } from "@/config/site";
import { PageSchema } from "@/components/page-schema";
import { pageMetadata } from "@/config/pages";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { AppTile } from "@/components/marketing/app-tile";
import { FinalCtaSection } from "@/components/marketing/final-cta-section";
import { PageHero } from "@/components/marketing/page-hero";
import { integrationCategories, liveApps } from "@/data/integrations";
import { cn, slugify } from "@/lib/utils";

export const metadata = pageMetadata("/integrations");

export default function IntegrationsPage() {
  return (
    <>
      <PageSchema path="/integrations" mainEntity={{
        "@type": "ItemList",
        name: "Available integrations",
        numberOfItems: liveApps.length,
        itemListElement: liveApps.map((app, index) => ({
          "@type": "ListItem", name: app.name, position: index + 1,
          url: siteConfig.url + "/integrations#app-" + slugify(app.name),
        })),
      }} />
      <SiteHeader />
      <main>
        <PageHero
          label="Apps"
          title="Connect the tools you already use"
          lead={`${liveApps.length} apps ready today across couriers, payments, WhatsApp and SMS, email, sales channels and analytics, with more on the way. Each one uses your own account with the provider, and keys are stored encrypted.`}
          aside={
            <nav aria-label="App categories" className="border-t border-line-strong">
              {integrationCategories.map((category) => (
                <a key={category.key} href={`#${category.key}`} className="flex h-11 items-center justify-between border-b border-line text-[15px] text-ink-2 transition-colors duration-150 hover:text-ink">
                  {category.title}
                  <span className="font-mono text-xs text-ink-3">{category.apps.filter((app) => app.live).length || "Soon"}</span>
                </a>
              ))}
            </nav>
          }
        />
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-310 px-4 sm:px-8">
            <div className="border-t border-line-strong">
            {integrationCategories.map((category) => (
              <section key={category.key} id={category.key} aria-labelledby={`cat-${category.key}`} className="grid scroll-mt-20 gap-8 border-b border-line py-12 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-4">
                  <div className="lg:sticky lg:top-24">
                    <h2 id={`cat-${category.key}`} className="text-2xl font-medium tracking-[-.015em] text-ink">{category.title}</h2>
                    <p className="mt-3 text-[15px] leading-7 text-ink-2">{category.intro}</p>
                    {category.key === "shipping" && (
                      <Link href="/shipping-calculator" className="mt-4 inline-block text-sm font-medium text-accent hover:underline">
                        Compare India Post rates with the free shipping calculator
                      </Link>
                    )}
                  </div>
                </div>
                <ul className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:col-span-8">
                  {category.apps.map((app) => (
                    <li key={app.name} id={`app-${slugify(app.name)}`} className="@container flex scroll-mt-24 flex-col bg-page p-5 target:bg-accent-soft">
                      <div className="flex flex-col items-start justify-between gap-3 @min-[18rem]:flex-row">
                        <div className="flex items-center gap-3">
                          <AppTile app={app} size={40} />
                          <div>
                            <h3 className={cn("text-base font-medium", app.live ? "text-ink" : "text-ink-2")}>{app.name}</h3>
                            <p className="mt-0.5 text-xs text-ink-3">By {app.by}</p>
                          </div>
                        </div>
                        <span className={cn("flex h-6 shrink-0 items-center rounded-md px-2 text-xs", app.live ? "bg-positive-soft text-positive" : "border border-line-strong text-ink-3")}>
                          {app.live ? "Available" : "Coming soon"}
                        </span>
                      </div>
                      <p className="mt-3 text-sm leading-6 text-ink-2">{app.description}</p>
                    </li>
                  ))}
                  {category.apps.length % 2 === 1 && <li aria-hidden="true" className="hidden bg-page sm:block" />}
                </ul>
              </section>
            ))}
            </div>
          </div>
        </section>
        <FinalCtaSection title="Cannot find the tool you use? Tell us and we will look at it." />
      </main>
      <SiteFooter />
    </>
  );
}
