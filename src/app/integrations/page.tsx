import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BarChart3, CreditCard, Mail, MessageCircle } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Integrations and Connections",
  description: "Explore payment, analytics, email and messaging provider configuration available in ZAREF Commerce, including activation requirements.",
  alternates: { canonical: "/integrations" },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "ZAREF Commerce integrations" }], title: "ZAREF Commerce Integrations", description: "Understand supported provider configuration and activation requirements.", url: siteConfig.url + "/integrations" },
};

const groups = [
  { icon: CreditCard, title: "Payment providers", status: "Provider registry", items: ["Razorpay", "Cashfree Payments", "PayU", "Stripe"], note: "Live checkout requires valid merchant credentials, a verified connection, webhook verification and merchant approval." },
  { icon: BarChart3, title: "Analytics and advertising", status: "Configuration available", items: ["Google Analytics 4", "Google Tag Manager", "Meta Pixel"], note: "Connect your measurement tags to understand storefront activity. Account ownership, IDs and configuration are managed by the merchant." },
  { icon: Mail, title: "Email services", status: "Provider configuration", items: ["Email provider setup", "Message templates", "Abandoned checkout reminders"], note: "Delivery depends on valid provider credentials, sender configuration, plan access and enabled workflows." },
  { icon: MessageCircle, title: "Messaging services", status: "Provider configuration", items: ["SMS providers", "WhatsApp providers", "Message templates"], note: "Provider setup does not mean social-channel campaign automation is included. Delivery depends on credentials, approvals and provider policies." },
];

export default function IntegrationsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="bg-[#f7faff]">
          <div className="mx-auto max-w-[1240px] px-5 pb-20 pt-20 sm:px-8 sm:pb-24 sm:pt-28">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-blue-700">Integrations</p>
            <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.04] tracking-[-.065em] text-[#07152d] sm:text-6xl">Connect the services around your store.</h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-600">ZAREF Commerce includes configuration for payment, analytics, email and messaging providers. The exact live capability depends on merchant credentials, provider approval, verification and setup.</p>
          </div>
        </section>
        <section className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <div className="grid gap-5 md:grid-cols-2">
              {groups.map(({icon:Icon,title,status,items,note})=><article key={title} className="rounded-[22px] border border-slate-200 p-7 sm:p-8">
                <div className="flex items-start justify-between gap-4"><span className="grid size-12 place-items-center rounded-2xl bg-blue-50 text-blue-700"><Icon size={21}/></span><span className="rounded-full bg-slate-100 px-3 py-1.5 text-[10px] font-semibold text-slate-600">{status}</span></div>
                <h2 className="mt-7 text-2xl font-semibold tracking-tight text-[#07152d]">{title}</h2>
                <ul className="mt-5 flex flex-wrap gap-2">{items.map(item=><li key={item} className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-700">{item}</li>)}</ul>
                <p className="mt-6 border-t border-slate-100 pt-5 text-sm leading-7 text-slate-600">{note}</p>
              </article>)}
            </div>
            <div className="mt-10 rounded-[22px] bg-[#f7faff] p-7 sm:p-9"><h2 className="text-xl font-semibold text-[#07152d]">What about courier integrations?</h2><p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">Shipping charges, free-shipping thresholds, delivery pincodes and COD rules can be configured. Automated courier booking, live courier-rate comparison, AWB or label generation and pickup automation are not currently enabled. Merchants can record courier details and tracking numbers during manual dispatch.</p></div>
          </div>
        </section>
        <section className="bg-white pb-20"><div className="mx-auto max-w-[1240px] px-5 sm:px-8"><div className="flex flex-col justify-between gap-5 rounded-[22px] bg-[#07152d] p-8 text-white sm:flex-row sm:items-center sm:p-10"><div><h2 className="text-2xl font-semibold">Need to understand a provider requirement?</h2><p className="mt-2 text-sm leading-7 text-slate-300">Review the platform capabilities and onboarding process before connecting services.</p></div><Link href="/contact" className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-[#07152d]">Talk to the team <ArrowUpRight size={15}/></Link></div></div></section>
      </main>
      <SiteFooter />
    </>
  );
}