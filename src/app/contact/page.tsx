import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Compass, MessageSquareText } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact and Merchant Onboarding",
  description: "Learn how to start a conversation about ZAREF Commerce and arrange merchant workspace onboarding.",
  alternates: { canonical: "/contact" },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Contact ZAREF Commerce" }], title: "Contact ZAREF Commerce", description: "Discuss your store and merchant onboarding with the ZAREF team.", url: siteConfig.url + "/contact" },
};

const paths = [
  { icon: Compass, title: "Understand the platform", text: "Review current storefront, catalogue, inventory, order and checkout capabilities before discussing your requirements.", href: "/features", label: "Explore features" },
  { icon: BookOpen, title: "Prepare for onboarding", text: "See the current setup journey and what to prepare before your store begins accepting orders.", href: "/docs", label: "Read getting started" },
  { icon: MessageSquareText, title: "Already have a merchant workspace?", text: "Existing merchants can use the merchant application to access their provisioned workspace.", href: "https://merchant.zaref.in/login", label: "Merchant sign in" },
];

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="bg-[#f7faff]">
          <div className="mx-auto max-w-[1240px] px-5 pb-20 pt-20 sm:px-8 sm:pb-24 sm:pt-28">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-blue-700">Contact</p>
            <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.04] tracking-[-.065em] text-[#07152d] sm:text-6xl">Let’s understand what your store needs.</h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-600">New merchant workspaces are currently arranged with the ZAREF team. Start by reviewing the platform and onboarding information, then use the appropriate route below to continue.</p>
          </div>
        </section>
        <section className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <div className="grid gap-5 lg:grid-cols-3">
              {paths.map(({icon:Icon,title,text,href,label})=><article key={title} className="rounded-[22px] border border-slate-200 p-7"><span className="grid size-12 place-items-center rounded-2xl bg-blue-50 text-blue-700"><Icon size={21}/></span><h2 className="mt-7 text-xl font-semibold text-[#07152d]">{title}</h2><p className="mt-3 min-h-[112px] text-sm leading-7 text-slate-600">{text}</p><Link href={href} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-700">{label} <ArrowUpRight size={15}/></Link></article>)}
            </div>
            <div className="mt-10 rounded-[22px] bg-[#f7faff] p-7 sm:p-9"><h2 className="text-xl font-semibold text-[#07152d]">What to have ready for an onboarding conversation</h2><p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">A short description of your business, the products you sell, your current online sales setup, approximate catalogue size and the payment or delivery services you want to use will help the team understand your requirements.</p></div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}