import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, ClipboardList, CreditCard, Package, Store } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Getting Started Guide",
  description: "A practical getting-started guide for ZAREF Commerce merchants, from workspace onboarding to catalogue, storefront and checkout setup.",
  alternates: { canonical: "/docs" },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "ZAREF Commerce getting started" }], title: "ZAREF Commerce Getting Started Guide", description: "Understand the merchant onboarding and store setup journey.", url: siteConfig.url + "/docs" },
};

const steps = [
  { icon: ClipboardList, title: "Arrange merchant workspace access", text: "Merchant workspaces are currently provisioned with the ZAREF team. Public self-service signup is not the standard access path." },
  { icon: Store, title: "Set up your storefront", text: "Work through store details, homepage content, pages, navigation and your customer-facing brand experience." },
  { icon: Package, title: "Organise your catalogue and stock", text: "Add products and images, organise categories and collections, configure variants or bundles, and review inventory." },
  { icon: CreditCard, title: "Configure checkout and fulfilment", text: "Set delivery and COD rules. Configure a supported payment provider and complete the required credential, connection and webhook verification before live activation." },
];

export default function DocsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="bg-[#f7faff]">
          <div className="mx-auto max-w-[1240px] px-5 pb-20 pt-20 sm:px-8 sm:pb-24 sm:pt-28">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-blue-700">Help centre · Getting started</p>
            <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.04] tracking-[-.065em] text-[#07152d] sm:text-6xl">A clear starting point for your store.</h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-600">Use this guide to understand the current merchant onboarding journey and the main areas to prepare before your store goes live.</p>
          </div>
        </section>
        <section className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
            <div className="space-y-5">
              {steps.map(({icon:Icon,title,text},index)=><article key={title} className="flex gap-5 rounded-[22px] border border-slate-200 p-6 sm:gap-7 sm:p-8"><span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-blue-50 text-blue-700"><Icon size={21}/></span><div><p className="text-xs font-semibold uppercase tracking-[.14em] text-blue-700">Step 0{index+1}</p><h2 className="mt-2 text-xl font-semibold tracking-tight text-[#07152d]">{title}</h2><p className="mt-3 text-sm leading-7 text-slate-600">{text}</p></div></article>)}
            </div>
            <div className="mt-10 rounded-[22px] bg-[#f7faff] p-7 sm:p-9"><div className="flex items-center gap-3"><CheckCircle2 className="text-blue-700" size={21}/><h2 className="text-xl font-semibold text-[#07152d]">Before accepting live orders</h2></div><ul className="mt-5 space-y-3 text-sm leading-7 text-slate-600"><li>Confirm product details, prices, stock and storefront content.</li><li>Review shipping charges, delivery pincodes, COD fees and order limits.</li><li>Complete payment provider credentials, connection and webhook verification.</li><li>Check order, dispatch and customer communication workflows with your team.</li></ul></div>
            <div className="mt-10 flex flex-wrap gap-3"><Link href="/features" className="inline-flex h-11 items-center gap-2 rounded-full bg-blue-700 px-5 text-sm font-semibold text-white">Explore platform features <ArrowUpRight size={15}/></Link><Link href="/integrations" className="inline-flex h-11 items-center rounded-full border border-slate-300 px-5 text-sm font-semibold text-slate-700">View integrations</Link></div>
            <p className="mt-8 text-xs leading-6 text-slate-500">This is a product orientation guide, not API or developer documentation. Detailed merchant instructions are provided as the relevant workspace and integrations are provisioned.</p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}