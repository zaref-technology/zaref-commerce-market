import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/contact/enquiry-form";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { PageHero } from "@/components/marketing/page-hero";
import { emailLink, siteConfig, whatsappLink } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact the ZAREF team",
  description: "Talk to the ZAREF team about starting your online store on ZAREF Commerce: WhatsApp, call or email, or send an enquiry.",
  alternates: { canonical: "/contact" },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Contact ZAREF Commerce" }], title: "Contact ZAREF Commerce", description: "WhatsApp, call or email the ZAREF team about your store.", url: siteConfig.url + "/contact" },
};

const { contact } = siteConfig;

const channels = [
  { icon: MessageCircle, label: "WhatsApp", value: contact.phoneDisplay, href: whatsappLink("Hi ZAREF, I'd like to know more about ZAREF Commerce."), external: true },
  { icon: Phone, label: "Call", value: contact.phoneDisplay, href: `tel:${contact.phone}`, external: false },
  { icon: Mail, label: "Email", value: contact.email, href: emailLink("ZAREF Commerce enquiry"), external: false },
];

const before = [
  { label: "See the plans and prices", href: "/pricing" },
  { label: "Read how setup works", href: "/docs" },
  { label: "Browse every feature", href: "/features" },
];

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          label="Contact"
          title="Talk to the ZAREF team"
          lead="Tell us what you sell and how you sell today. We will help you choose a plan and get your store set up."
        />
        <section className="py-16 sm:py-24">
          <div className="mx-auto grid max-w-310 gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <h2 className="text-xl font-medium text-ink">Send an enquiry</h2>
              <p className="mt-2 text-[15px] leading-6 text-ink-2">A few details, and your message is ready to send on WhatsApp or by email.</p>
              <div className="mt-6">
                <EnquiryForm />
              </div>
            </div>

            <aside className="lg:col-span-5">
              <h2 className="text-xl font-medium text-ink">Or reach us directly</h2>
              <ul className="mt-6 border-t border-line-strong">
                {channels.map(({ icon: Icon, label, value, href, external }) => (
                  <li key={label}>
                    <a
                      href={href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex min-h-20 items-center gap-4 border-b border-line py-4 transition-colors duration-150"
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-raised text-ink-2 transition-colors duration-150 group-hover:text-ink">
                        <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm text-ink-3">{label}</span>
                        <span className="mt-0.5 block truncate text-base text-ink">{value}</span>
                      </span>
                      <ArrowUpRight size={18} strokeWidth={1.5} className="shrink-0 text-ink-3 transition-colors duration-150 group-hover:text-ink" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-10">
                <h3 className="text-sm text-ink-3">Follow ZAREF</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {contact.social.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} target="_blank" rel="noopener noreferrer" className="flex h-9 items-center gap-1.5 rounded-lg border border-line-strong px-3 text-sm text-ink-2 transition-colors duration-150 hover:text-ink">
                        {link.label}
                        <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 rounded-2xl border border-line bg-card p-5">
                <h3 className="text-sm text-ink-3">Before you write</h3>
                <ul className="mt-2">
                  {before.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className="flex h-10 items-center justify-between text-[15px] text-ink transition-colors duration-150 hover:text-accent">
                        {item.label}
                        <ArrowRight size={16} strokeWidth={1.5} className="text-ink-3" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 border-t border-line pt-3 text-sm text-ink-2">
                  Already selling on ZAREF?{" "}
                  <a href={siteConfig.merchantLoginUrl} className="font-medium text-accent hover:text-accent-strong">Merchant login</a>
                </p>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
