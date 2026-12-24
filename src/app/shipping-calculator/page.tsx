import { postageSources } from "@/lib/shipping";
import { PageSchema } from "@/components/page-schema";
import { pageMetadata } from "@/config/pages";
import Link from "next/link";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ShippingCalculator } from "@/components/marketing/shipping-calculator";

export const metadata = pageMetadata("/shipping-calculator");

export default function ShippingCalculatorPage() {
  return (
    <>
      <PageSchema path="/shipping-calculator" />
      <SiteHeader />
      <main className="mx-auto max-w-310 px-4 py-6 sm:px-8 sm:py-10 xl:py-12">
        <div className="mb-5 motion-safe:animate-[rise_420ms_var(--ease-standard)_both] sm:mb-8">
          <h1 className="text-[clamp(2.1rem,4.6vw,3.75rem)] leading-[1.06] font-medium tracking-[-.045em] text-balance">Shipping cost calculator for India</h1>
          <p className="mt-3 text-[15px] leading-relaxed text-pretty text-ink-2 sm:text-lg">Compare India Post Parcel and Speed Post rates for free.</p>
        </div>
        <ShippingCalculator />
        <section aria-labelledby="postage-guide" className="mt-14 grid gap-7 border-t border-line-strong pt-8 md:grid-cols-[1fr_1.5fr]">
          <h2 id="postage-guide" className="text-3xl font-medium tracking-tight">How shipping costs are calculated</h2>
          <div className="space-y-6 text-[15px] leading-7 text-ink-2">
            <div>
              <h3 className="font-medium text-ink">Which parcel weight should I enter?</h3>
              <p>Enter the chargeable weight in grams, up to 35 kg. Weigh your parcel with the box and padding. Volumetric weight accounts for how much space the parcel takes up and can be higher than the packed weight. Use the chargeable weight given by India Post if you know it.</p>
            </div>
            <div>
              <h3 className="font-medium text-ink">How much does it cost to send a 500 g parcel?</h3>
              <p>At 500 g, the published within-state rates are ₹65 for <a href={postageSources.parcel} className="text-accent underline underline-offset-4">India Post Parcel</a> and ₹76 for <a href={postageSources.speed} className="text-accent underline underline-offset-4">Speed Post Parcel</a> before GST. The calculator uses tariffs effective 1 August 2026 and excludes insurance, cash on delivery and other optional services.</p>
            </div>
            <div>
              <h3 className="font-medium text-ink">Why does my PIN code show another area?</h3>
              <p>Several post offices can share one PIN. The calculator shows one office name and counts the other offices listed for that PIN in the May 2024 directory. A newer PIN may be missing.</p>
            </div>
            <div>
              <h3 className="font-medium text-ink">Why does the calculator show a price range?</h3>
              <p>PIN codes identify the states on your route, but the exact postal zone can vary. The calculator uses the <a href="https://data.gov.in/resource/all-india-pincode-directory-till-last-month" className="text-accent underline underline-offset-4">Department of Posts PIN directory</a> to show the possible rates for your route. Your final postage depends on the exact zone and services selected.</p>
              <p className="mt-2"><Link href="/integrations#shipping" className="text-accent underline underline-offset-4">See the couriers you can connect</Link> to compare prices and book from your orders.</p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
