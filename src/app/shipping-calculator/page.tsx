import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ShippingCalculator } from "@/components/marketing/shipping-calculator";

const title = "Free Shipping Cost Calculator for India";
const description = "Estimate domestic shipping charges by parcel weight and route zone. Compare India Post Parcel and Speed Post retail postage free, without signing up.";
const path = "/shipping-calculator";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, type: "website", images: ["/opengraph-image"] },
  twitter: { title, description, card: "summary_large_image", images: ["/opengraph-image"] },
};

export default function ShippingCalculatorPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-310 px-5 py-12 sm:px-8 sm:py-20">
        <div className="mb-8 max-w-3xl sm:mb-10">
          <h1 className="text-[clamp(2.4rem,6vw,4.5rem)] leading-[1.04] font-medium tracking-[-.05em] text-balance">Shipping cost calculator for India</h1>
          <p className="mt-5 text-base leading-relaxed text-ink-2 sm:text-lg">Compare India Post Parcel and Speed Post postage by chargeable weight and route zone. Free to use with no sign-up.</p>
        </div>
        <ShippingCalculator />
        <section aria-labelledby="postage-guide" className="mt-14 grid gap-7 border-t border-line-strong pt-8 md:grid-cols-[1fr_1.5fr]">
          <h2 id="postage-guide" className="text-3xl font-medium tracking-tight">How shipping costs are calculated</h2>
          <div className="space-y-6 text-[15px] leading-7 text-ink-2">
            <div>
              <h3 className="font-medium text-ink">Weigh the parcel after packing</h3>
              <p>Include the box and padding. Volumetric weight accounts for how much space the parcel takes up and can be higher than the packed weight. Use the chargeable weight given by India Post if you know it.</p>
            </div>
            <div>
              <h3 className="font-medium text-ink">Use the retail weight slab for your route</h3>
              <p>At 500 g, the published within-state rates are ₹65 for India Post Parcel and ₹76 for Speed Post Parcel before GST. The calculator uses tariffs effective 1 August 2026 and excludes insurance, cash on delivery and other optional services.</p>
            </div>
            <div>
              <h3 className="font-medium text-ink">Check before you ship</h3>
              <p>For exact PIN-to-PIN postage, check directly with India Post. Rates for private couriers and merchant accounts can vary by agreement. <Link href="/integrations#shipping" className="text-accent underline underline-offset-4">Explore ZAREF’s shipping integrations</Link>.</p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
