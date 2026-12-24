import { PageSchema } from "@/components/page-schema";
import { pageMetadata } from "@/config/pages";
import Link from "next/link";
import { Check } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { BrandScene, CustomScene, DealerScene, RetailScene, TeamScene } from "@/components/marketing/audience-scenes";
import { FinalCtaSection } from "@/components/marketing/final-cta-section";
import { PageHero } from "@/components/marketing/page-hero";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig, startAction } from "@/config/site";
import { slugify } from "@/lib/utils";

export const metadata = pageMetadata("/solutions");

const audiences = [
  {
    label: "Product businesses",
    title: "Bring your products online under your own name",
    description: "Create a storefront buyers remember, organise product information properly and keep the work behind each order in view.",
    Scene: BrandScene,
    points: ["Product catalogue, categories and collections", "Product images, variants and bundles", "Homepage, pages and menus you edit yourself", "A custom domain for your store", "Reviews from buyers, moderated by you"],
  },
  {
    label: "Independent retailers",
    title: "Stop losing orders in WhatsApp chats",
    description: "Move from scattered product lists and chat orders to one store where stock, orders and cash on delivery stay connected.",
    Scene: RetailScene,
    points: ["CSV import for an existing product list", "Stock levels and stock history", "Order desk from packed to delivered", "Cash on delivery with pincode rules", "GST invoices and credit notes"],
  },
  {
    label: "Growing teams",
    title: "Let your team work without seeing everything",
    description: "Give each person the role they need, see what sells and what buyers could not find, and hand repetitive drafting to the assistant.",
    Scene: TeamScene,
    points: ["Team members with one role each", "Sales, checkout and stock reports", "Search insights and back-in-stock requests", "Workspace assistant that drafts, you confirm", "Payments through your own account"],
  },
  {
    label: "B2B and wholesale",
    title: "Let dealers order without calling you",
    description: "Tell us your price lists, minimum quantities and approval steps. We plan the store around them and build it with you.",
    Scene: DealerScene,
    points: ["Prices for each dealer", "Minimum quantities and case packs", "Quotes and approvals", "Scope and price agreed first", "Built with the ZAREF team"],
  },
  {
    label: "Custom commerce",
    title: "Get the part no template covers",
    description: "ZAREF also builds software. If you need a portal, an app or a link to another system, our own team can build it.",
    Scene: CustomScene,
    points: ["Dealer and customer portals", "Android and iOS apps", "CRM and follow-ups", "Links to the software you use", "Reports for owners"],
  },
];

export default function SolutionsPage() {
  return (
    <>
      <PageSchema path="/solutions" />
      <SiteHeader />
      <main>
        <PageHero
          label="Solutions"
          title="Online stores for D2C, B2B and custom selling"
          lead={`Start a D2C brand on your own domain, bring an existing shop online, or plan a B2B or custom build with our team.${siteConfig.selfServeSignup ? "" : " Merchant access is set up with the ZAREF team."}`}
          actions={<Link href={startAction.href} className={buttonVariants({ size: "lg" })}>{startAction.label}</Link>}
        />
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-310 px-4 sm:px-8">
            <ul className="border-t border-line-strong">
              {audiences.map((audience) => (
                <li key={audience.label} id={slugify(audience.label)} className="scroll-mt-20 grid gap-8 border-b border-line py-12 lg:grid-cols-12 lg:gap-12 lg:py-16">
                  <div className="lg:col-span-6">
                    <p className="text-sm text-ink-3">{audience.label}</p>
                    <h2 className="mt-3 text-[clamp(1.625rem,2.6vw,2.125rem)] font-medium leading-[1.15] tracking-[-.02em] text-ink">{audience.title}</h2>
                    <p className="mt-4 max-w-[34rem] text-base leading-7 text-ink-2">{audience.description}</p>
                    <audience.Scene className="mt-8 aspect-[16/9] max-w-[34rem]" />
                  </div>
                  <ul className="content-start space-y-1 self-start rounded-2xl border border-line-strong bg-card p-3 lg:col-span-5 lg:col-start-8 lg:mt-24">
                    {audience.points.map((point) => (
                      <li key={point} className="flex min-h-10 items-center gap-3 rounded-lg px-3 text-[15px] text-ink">
                        <Check size={16} strokeWidth={1.75} className="shrink-0 text-accent" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <FinalCtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
