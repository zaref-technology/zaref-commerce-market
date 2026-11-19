import Link from "next/link";
import { ArrowUpRight, Boxes, CreditCard, PackageCheck, Store } from "lucide-react";

const items = [
  { icon: Store, title: "A storefront under your brand", description: "Manage homepage sections, store pages, navigation and the customer-facing product experience." },
  { icon: Boxes, title: "A catalogue that can grow with you", description: "Organise products, attributes, categories, variants, bundles and collections in one catalogue." },
  { icon: PackageCheck, title: "The work behind every order", description: "Manage stock, fulfilment updates, customer records, discounts, returns and order documents." },
  { icon: CreditCard, title: "Checkout configured around your store", description: "Set delivery and COD rules, then configure supported payment providers subject to successful verification." },
];

export function PlatformSection() {
  return (
    <section id="platform" className="scroll-mt-24 bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="max-w-[680px]">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-blue-700">What ZAREF brings together</p>
          <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-.055em] text-[#07152d] sm:text-[44px]">Your storefront is one part of running an online business.</h2>
          <p className="mt-5 text-base leading-8 text-slate-600">ZAREF Commerce connects the customer-facing store with the everyday work behind it — from maintaining your catalogue and stock to processing orders and configuring checkout.</p>
        </div>
        <div className="mt-14 grid gap-px overflow-hidden rounded-[24px] border border-slate-200 bg-slate-200 sm:grid-cols-2">
          {items.map(({ icon: Icon, title, description }, i) => (
            <article key={title} className="group bg-white p-8 transition-colors hover:bg-[#f8fbff] sm:p-10">
              <div className="flex items-center justify-between">
                <span className="grid size-12 place-items-center rounded-2xl bg-blue-50 text-blue-700 group-hover:bg-blue-700 group-hover:text-white"><Icon size={21} strokeWidth={1.8}/></span>
                <span className="text-xs font-medium tabular-nums text-slate-300">0{i + 1}</span>
              </div>
              <h3 className="mt-8 text-xl font-semibold tracking-tight text-slate-900">{title}</h3>
              <p className="mt-3 max-w-md text-sm leading-7 text-slate-600">{description}</p>
              <Link href="/features" className="mt-7 inline-flex items-center gap-2 text-xs font-semibold text-blue-700 hover:text-blue-800">Explore capability details <ArrowUpRight size={14}/></Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
