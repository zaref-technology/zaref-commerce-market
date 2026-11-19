import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Compass, Layers3, Store } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About ZAREF Commerce",
  description: "Learn about ZAREF Commerce and its approach to bringing branded storefronts and practical merchant operations together.",
  alternates: { canonical: "/about" },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "About ZAREF Commerce" }], title: "About ZAREF Commerce", description: "A practical commerce workspace for growing product businesses.", url: siteConfig.url + "/about" },
};

const principles = [
  { icon: Store, title: "Start with the customer-facing store", text: "A brand's online storefront is where customers discover products, understand the offer and decide what to buy." },
  { icon: Layers3, title: "Connect the work behind each order", text: "Catalogue, stock, customers and order workflows belong close to the storefront they support." },
  { icon: Compass, title: "Be clear about what is ready", text: "Provider activation, onboarding and operational capabilities should be explained honestly, including where setup or verification is required." },
];

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="bg-[#f7faff]">
          <div className="mx-auto max-w-[1240px] px-5 pb-20 pt-20 sm:px-8 sm:pb-24 sm:pt-28">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-blue-700">About ZAREF Commerce</p>
            <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.04] tracking-[-.065em] text-[#07152d] sm:text-6xl">Commerce tools should make the everyday work feel clearer.</h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-600">ZAREF Commerce is being built to bring a branded online storefront and the essential work around it into one merchant workspace for Indian product businesses.</p>
          </div>
        </section>
        <section className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[.18em] text-blue-700">Our approach</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-.05em] text-[#07152d] sm:text-4xl">A connected view of running an online store.</h2>
              <p className="mt-5 text-sm leading-7 text-slate-600">Selling online involves more than publishing a website. Product information needs to stay organised, stock needs attention and orders need follow-through. ZAREF Commerce brings these practical workflows closer together without presenting every possible integration as already automated.</p>
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {principles.map(({icon:Icon,title,text},index)=><article key={title} className="rounded-[22px] border border-slate-200 p-7"><span className="grid size-12 place-items-center rounded-2xl bg-blue-50 text-blue-700"><Icon size={21}/></span><p className="mt-8 text-xs font-semibold text-slate-300">0{index+1}</p><h3 className="mt-3 text-xl font-semibold tracking-tight text-[#07152d]">{title}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{text}</p></article>)}
            </div>
          </div>
        </section>
        <section className="bg-[#07152d] px-5 py-20 text-white sm:px-8 sm:py-24">
          <div className="mx-auto flex max-w-[1240px] flex-col justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[.18em] text-sky-300">Explore the product</p><h2 className="mt-4 text-3xl font-semibold tracking-[-.05em] sm:text-4xl">See what the workspace can do today.</h2><p className="mt-4 text-sm leading-7 text-slate-300">Review the current platform capabilities and onboarding model before getting started.</p></div>
            <Link href="/features" className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-[#07152d]">Explore features <ArrowUpRight size={16}/></Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}