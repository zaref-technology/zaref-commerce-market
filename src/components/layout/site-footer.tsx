import Link from "next/link";
import { BrandLockup } from "@/components/brand/brand-lockup";
import { legalPages, legalReady } from "@/config/legal";
import { siteConfig } from "@/config/site";

const groups = [
  { title: "Platform", links: [{ label: "Overview", href: "/#platform" }, { label: "Features", href: "/features" }, { label: "Solutions", href: "/solutions" }, { label: "Integrations", href: "/integrations" }, { label: "Pricing", href: "/pricing" }] },
  { title: "Company", links: [{ label: "About", href: "/about" }, { label: "Contact", href: "/contact" }, { label: "Getting started", href: "/docs" }, { label: "ZAREF", href: siteConfig.company.url }] },
  { title: "Merchants", links: [{ label: "Merchant login", href: siteConfig.merchantLoginUrl }, { label: "Blog", href: "/blog" }, { label: "COD return calculator", href: "/cod-return-calculator" }, { label: "Shipping calculator", href: "/shipping-calculator" }] },
  { title: "Industries", links: [{ label: "Fashion", href: "/industries/fashion" }, { label: "Food", href: "/industries/food" }] },
  { title: "Compare", links: [{ label: "ZAREF and Shopify", href: "/compare/shopify" }, { label: "ZAREF and Dukaan", href: "/compare/dukaan" }] },
  ...(legalReady ? [{ title: "Legal", links: Object.entries(legalPages).map(([href, { label }]) => ({ label, href })) }] : []),
];

export function SiteFooter() {
  return (
    <footer className="border-t border-night-line bg-night text-night-ink">
      <div className="mx-auto max-w-310 px-4 pb-8 pt-16 sm:px-8">
        <div className="grid gap-12 border-b border-night-line pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandLockup inverse />
            <p className="mt-6 max-w-sm text-sm leading-6 text-night-ink-2">A branded storefront and one merchant workspace for the catalogue, stock and every order behind it.</p>
            <p className="mt-4 text-sm text-night-ink-2">
              A product by{" "}
              <a href={siteConfig.company.url} target="_blank" rel="noopener" className="font-medium text-night-ink underline decoration-night-ink-3 underline-offset-4 transition-colors duration-150 hover:decoration-night-ink">
                {siteConfig.company.name}
              </a>
            </p>
            <ul className="mt-6 space-y-2 text-sm">
              <li><a href={`mailto:${siteConfig.contact.email}`} className="text-night-ink-2 transition-colors duration-150 hover:text-night-ink">{siteConfig.contact.email}</a></li>
              <li><a href={`tel:${siteConfig.contact.phone}`} className="text-night-ink-2 transition-colors duration-150 hover:text-night-ink">{siteConfig.contact.phoneDisplay}</a></li>
            </ul>
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {siteConfig.contact.social.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-night-ink-2 transition-colors duration-150 hover:text-night-ink">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            {groups.map((group) => (
              <div key={group.title}>
                <h2 className="text-sm font-medium text-night-ink">{group.title}</h2>
                <ul className="mt-4 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="text-sm text-night-ink-2 transition-colors duration-150 hover:text-night-ink">{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-2 pt-6 font-mono text-xs text-night-ink-3 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.company.name}. {siteConfig.name} is a product by {siteConfig.company.name}.</p>
          <p>0% commission on your sales</p>
        </div>
      </div>
    </footer>
  );
}
