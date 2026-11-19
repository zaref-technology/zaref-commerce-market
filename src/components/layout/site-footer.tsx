import Link from "next/link";
import { BrandLockup } from "@/components/brand/brand-lockup";
import { siteConfig } from "@/config/site";

const groups = [
  { title: "Platform", links: [{ label: "Overview", href: "/#platform" }, { label: "Features", href: "/features" }, { label: "Solutions", href: "/solutions" }, { label: "Integrations", href: "/integrations" }] },
  { title: "Company", links: [{ label: "About ZAREF", href: "/about" }, { label: "Contact", href: "/contact" }, { label: "Getting started", href: "/docs" }] },
  { title: "Merchant", links: [{ label: "Sign in", href: "https://merchant.zaref.in/login" }] },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-[#07152d] text-white">
      <div className="mx-auto max-w-[1240px] px-5 pb-8 pt-16 sm:px-8">
        <div className="grid gap-12 border-b border-white/10 pb-14 md:grid-cols-[1.5fr_1fr]">
          <div className="max-w-sm">
            <BrandLockup inverse />
            <p className="mt-6 text-sm leading-7 text-slate-400">A connected commerce workspace for your storefront, products and the work behind every order.</p>
            <p className="mt-4 text-xs leading-6 text-slate-500">Merchant accounts are provisioned by ZAREF.</p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {groups.map((group) => (
              <div key={group.title}>
                <h2 className="text-xs font-semibold uppercase tracking-[.16em] text-slate-400">{group.title}</h2>
                <ul className="mt-5 space-y-3">
                  {group.links.map((link) => <li key={link.label}><Link href={link.href} className="text-sm text-slate-300 transition-colors hover:text-white">{link.label}</Link></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p>commerce.zaref.in</p>
        </div>
      </div>
    </footer>
  );
}