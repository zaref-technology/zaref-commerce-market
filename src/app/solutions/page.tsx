import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Building2, Package, Store } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Commerce Solutions for Growing Businesses",
  description: "Explore how ZAREF Commerce helps Indian product brands, independent retailers and growing teams build branded storefronts and organise catalogue, inventory and order workflows.",
  alternates: { canonical: "/solutions" },
  openGraph: {
    title: "Commerce Solutions for Growing Businesses | ZAREF Commerce",
    description: "A connected commerce workspace for the different ways businesses sell online.",
    url: siteConfig.url + "/solutions",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "ZAREF Commerce solutions" }]
  },
};

const audiences = [
  {
    icon: Package,
    eyebrow: "Product businesses",
    title: "Bring your products online with clarity.",
    description: "Create a customer-facing storefront, organise product information and keep the operations behind each order in view.",
    points: ["Product catalogue and categories", "Product images and details", "Storefront and checkout journey"],
  },
  {
    icon: Store,
    eyebrow: "Independent retailers",
    title: "Give everyday selling a more organised home.",
    description: "Keep your store information, stock availability and customer orders connected as your online business develops.",
    points: ["Inventory workflows", "Order management", "Product catalogue organisation"],
  },
  {
    icon: Building2,
    eyebrow: "Growing teams",
    title: "Create room for the next stage of commerce.",
    description: "Bring more of the work around your online store into a merchant workspace designed to support evolving business needs.",
    points: ["Merchant workspace", "Catalogue and order operations", "Payment provider configuration"],
  },
];

export default function SolutionsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="bg-[#f7faff]">
          <div className="mx-auto max-w-[1240px] px-5 pb-20 pt-20 sm:px-8 sm:pb-24 sm:pt-28">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-blue-700">Solutions</p>
            <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.04] tracking-[-.065em] text-[#07152d] sm:text-6xl">Commerce should fit the way your business works.</h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-600">For Indian product businesses moving towards a more organised online presence, ZAREF brings the branded storefront and essential merchant workflows into one workspace. Merchant access is currently arranged with the ZAREF team.</p>
            <Link href="https://merchant.zaref.in/login" className="mt-9 inline-flex h-12 items-center gap-2 rounded-full bg-blue-700 px-6 text-sm font-semibold text-white hover:bg-blue-800">Merchant login <ArrowUpRight size={16}/></Link>
          </div>
        </section>
        <section className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <div className="grid gap-5 lg:grid-cols-3">
              {audiences.map(({icon:Icon,eyebrow,title,description,points},index)=>(
                <article key={eyebrow} className="flex flex-col rounded-[22px] border border-slate-200 bg-white p-7 sm:p-8">
                  <div className="flex items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-2xl bg-blue-50 text-blue-700"><Icon size={21}/></span>
                    <span className="text-xs font-medium tabular-nums text-slate-300">0{index+1}</span>
                  </div>
                  <p className="mt-8 text-[11px] font-bold uppercase tracking-[.16em] text-blue-700">{eyebrow}</p>
                  <h2 className="mt-3 text-2xl font-semibold leading-tight tracking-[-.045em] text-[#07152d]">{title}</h2>
                  <p className="mt-4 text-sm leading-7 text-slate-600">{description}</p>
                  <ul className="mt-7 space-y-3 border-t border-slate-100 pt-6">
                    {points.map(point=><li key={point} className="flex items-start gap-2 text-sm text-slate-600"><span className="mt-1.5 size-1.5 rounded-full bg-blue-600"/>{point}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="bg-[#07152d] px-5 py-20 text-white sm:px-8 sm:py-24">
          <div className="mx-auto flex max-w-[1240px] flex-col justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[.18em] text-sky-300">A connected workspace</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-.05em] sm:text-4xl">Bring your storefront and operations closer together.</h2>
              <p className="mt-4 text-sm leading-7 text-slate-300">Explore the platform capabilities and see how they fit your business workflow.</p>
            </div>
            <Link href="/features" className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full border border-white/20 px-6 text-sm font-semibold text-white hover:bg-white/10">Explore features <ArrowUpRight size={16}/></Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}