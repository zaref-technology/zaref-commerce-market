import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { commerceFeatures } from "@/data/features";

const highlights = [
  "Branded online storefront",
  "Product catalogue",
  "Variants and bundles",
  "Inventory and stock history",
  "Order management",
  "Customer management",
  "Discount codes",
  "GST invoices and credit notes",
  "Delivery and COD rules",
];

export function FeaturesSection() {
  const featured = highlights
    .map((title) => commerceFeatures.find((feature) => feature.title === title))
    .filter((feature): feature is (typeof commerceFeatures)[number] => Boolean(feature));

  return (
    <section id="features" className="scroll-mt-24 bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-[680px]">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-blue-700">What you can do</p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-.055em] text-[#07152d] sm:text-[44px]">
              The work of running a store, connected in one place.
            </h2>
          </div>
          <div className="max-w-sm">
            <p className="text-sm leading-7 text-slate-600">
              Beyond the storefront, manage the catalogue, stock, customers and day-to-day order operations from your merchant workspace.
            </p>
            <Link href="/features" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800">
              Explore all platform capabilities <ArrowUpRight size={15}/>
            </Link>
          </div>
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map(({ icon: Icon, title, description }, index) => (
            <article key={title} className="group rounded-[20px] border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_45px_rgba(15,38,78,.07)] sm:p-7">
              <div className="flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-xl bg-[#f0f5ff] text-blue-700 transition-colors group-hover:bg-blue-700 group-hover:text-white">
                  <Icon size={20} strokeWidth={1.8} />
                </span>
                <span className="text-[11px] font-medium tabular-nums text-slate-300">0{index + 1}</span>
              </div>
              <h3 className="mt-7 text-[17px] font-semibold tracking-tight text-slate-900">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
            </article>
          ))}
        </div>
        <p className="mt-7 text-xs leading-6 text-slate-400">
          Some capabilities depend on merchant permissions, plan access, configuration and provider verification.
        </p>
      </div>
    </section>
  );
}
