import { ArrowRight, BadgeCheck, Check, ChevronRight, LockKeyhole, MousePointer2, Package, TicketPercent } from "lucide-react";
import Link from "next/link";
import { FeatureCard, type FeaturePreview } from "@/components/marketing/feature-card";
import { FeatureCarousel } from "@/components/marketing/feature-carousel";
import { commerceFeatures, featureGroups, featuresIn, type FeatureGroupKey } from "@/data/features";
import { slugify } from "@/lib/utils";
import storefront from "../../../public/features/storefront.webp";
import catalogue from "../../../public/features/catalogue.webp";
import orders from "../../../public/features/orders.webp";
import customers from "../../../public/features/customers.webp";
import reports from "../../../public/features/reports.webp";

const cards: Partial<Record<FeatureGroupKey, FeaturePreview>> = {
  Storefront: {
    photo: storefront,
    position: "36% 40%",
    intro: "Choose what shoppers see first, organise your pages and publish your store on your own domain.",
    preview: (
      <span aria-hidden="true" className="feature-preview top-[24%] right-[6%] origin-right gap-2 rounded-full px-4 py-3 @max-xs:top-[48%] @md:right-[8%]">
        <LockKeyhole size={15} className="text-neutral-500" />
        yourbrand.in
        <BadgeCheck size={18} className="fill-brand text-white" />
        <MousePointer2 size={32} className="absolute -bottom-6 left-2/3 fill-brand text-white drop-shadow-md transition-transform duration-500 ease-standard motion-safe:group-hover:-translate-y-2" />
      </span>
    ),
  },
  Catalogue: {
    photo: catalogue,
    position: "64% 38%",
    intro: "Add products, group them into collections and see how much stock you have as orders come in.",
    preview: (
      <span aria-hidden="true" className="feature-preview top-[23%] left-[7%] origin-left flex-col gap-2 rounded-2xl p-4">
        <span className="flex items-center gap-2 text-xs text-neutral-600"><Package size={16} /> Stock on hand</span>
        <span className="text-xl leading-none tracking-tight">24 units</span>
        <span className="mt-1 h-1.5 w-32 overflow-hidden rounded-full bg-neutral-200">
          <span className="block h-full w-3/4 origin-left rounded-full bg-brand" />
        </span>
      </span>
    ),
  },
  Orders: {
    photo: orders,
    position: "50% 25%",
    intro: "Set payment and delivery options, book pickups and handle invoices and returns from the order.",
    preview: (
      <span aria-hidden="true" className="feature-preview bottom-[30%] left-5 origin-left items-center gap-3 rounded-2xl p-3 pr-5 @xs:left-6">
        <span className="grid size-8 place-items-center rounded-full bg-emerald-600 text-white"><Check size={18} strokeWidth={2.5} /></span>
        <span>Payment received<span className="block text-xs font-normal text-neutral-600">₹499 by card</span></span>
      </span>
    ),
  },
  Customers: {
    photo: customers,
    position: "50% 20%",
    intro: "Read buyer chats and reviews, see which products shoppers want back and create offers for their next order.",
    preview: (
      <span aria-hidden="true" className="feature-preview bottom-[30%] left-5 origin-left items-center gap-3 rounded-xl px-4 py-3 @xs:left-6">
        <TicketPercent size={22} className="text-brand" />
        WELCOME10
        <span className="border-l border-dashed border-neutral-400 pl-3 text-brand">10% off</span>
      </span>
    ),
  },
  Reports: {
    photo: reports,
    position: "30% 33%",
    intro: "See what sells, find out what shoppers searched for and give teammates access to the tools they need.",
    preview: (
      <span aria-hidden="true" className="feature-preview bottom-[30%] left-5 origin-left items-end gap-3 rounded-2xl px-4 py-3 @max-[370px]:scale-85 @xs:left-6">
        <span><span className="block text-xs text-neutral-600">Visitors</span><span className="text-xl tracking-tight">172</span></span>
        <svg viewBox="0 0 96 36" width="78" height="36" fill="none" className="pb-1 text-brand">
          <path d="M1 31 14 24 22 27 36 16 46 21 54 18 60 23 74 9 81 12 92 4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="92" cy="4" r="3.5" fill="currentColor" />
        </svg>
      </span>
    ),
  },
};

const shown = featureGroups.flatMap(({ key, title }) => {
  const card = cards[key];
  return card ? [{ key, title, card }] : [];
});

export function FeaturesSection() {
  return (
    <section id="features" aria-labelledby="features-title" className="scroll-mt-16 py-16 sm:py-20 lg:py-24 [@media(max-height:760px)]:py-10">
      <div className="mx-auto max-w-310 px-5 sm:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 sm:mb-10">
          <h2 id="features-title" className="text-[clamp(2rem,4.4vw,3.625rem)] leading-[1.06] font-medium tracking-[-.045em] text-balance text-ink">
            Run your store from one workspace
          </h2>
          <Link href="/features" className="group inline-flex items-center gap-2 text-[15px] font-medium text-accent transition-colors hover:text-accent-strong">
            See all {commerceFeatures.length} features <ArrowRight aria-hidden="true" size={17} className="transition-transform motion-safe:group-hover:translate-x-1" />
          </Link>
        </div>
        <FeatureCarousel titles={shown.map(({ title }) => title)}>
          {shown.map(({ key, title, card }) => (
            <li key={key} className="@container max-sm:snap-start sm:last:col-span-2 lg:col-span-2 lg:nth-[-n+2]:col-span-3">
              <FeatureCard title={title} {...card}>
                <ul className="divide-y divide-line border-t border-line">
                  {featuresIn(key).map(({ title: feature, icon: Icon }) => (
                    <li key={feature}>
                      <Link href={`/features#${slugify(feature)}`} prefetch={false} className="group flex min-h-13 items-center gap-3 py-3 text-sm font-medium text-ink transition-colors hover:text-accent focus-visible:text-accent sm:text-[15px]">
                        <Icon size={18} strokeWidth={1.6} className="shrink-0 text-accent" aria-hidden="true" />
                        {feature}
                        <ChevronRight size={17} aria-hidden="true" className="ml-auto shrink-0 text-ink-3 transition-transform group-hover:text-accent motion-safe:group-hover:translate-x-0.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </FeatureCard>
            </li>
          ))}
        </FeatureCarousel>
        <p className="mt-6 text-sm leading-relaxed text-ink-2">Some features depend on your plan, permissions, configuration and provider verification.</p>
      </div>
    </section>
  );
}
