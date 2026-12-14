import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { FinalCtaSection } from "@/components/marketing/final-cta-section";
import { PageHero } from "@/components/marketing/page-hero";
import { SectionIntro } from "@/components/marketing/section-intro";
import { WhyZarefSection } from "@/components/marketing/why-zaref-section";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About ZAREF Commerce",
  description: "ZAREF Commerce is a product by ZAREF. Learn about its approach to bringing branded storefronts and practical merchant operations together.",
  alternates: { canonical: "/about" },
  openGraph: { images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "About ZAREF Commerce" }], title: "About ZAREF Commerce", description: "A practical commerce workspace for growing product businesses.", url: siteConfig.url + "/about" },
};

const principles = [
  { title: "Start with the customer-facing store", text: "A brand's online storefront is where customers discover products, understand the offer and decide what to buy." },
  { title: "Connect the work behind each order", text: "Catalogue, stock, customers and order workflows belong close to the storefront they support." },
  { title: "Be clear about what is ready", text: "Provider activation, onboarding and operational capabilities should be explained honestly, including where setup or verification is required." },
];

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          label="About"
          title="Commerce tools should make everyday store work easier to see"
          lead="ZAREF Commerce is a product by ZAREF, a software company that builds web and mobile applications and business systems. It brings a branded online storefront and the essential work around it into one merchant workspace for Indian product businesses."
        />
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-310 px-4 sm:px-8">
            <SectionIntro
              title="A connected view of running an online store"
              lead="Selling online involves more than publishing a website. Product information needs to stay organised, stock needs attention and orders need follow-through. ZAREF brings these workflows together without presenting every possible integration as already automated."
            />
            <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line-strong bg-line md:grid-cols-3">
              {principles.map((principle) => (
                <li key={principle.title} className="bg-card p-6 sm:p-8">
                  <h3 className="text-xl font-medium leading-snug text-ink">{principle.title}</h3>
                  <p className="mt-3 text-[15px] leading-7 text-ink-2">{principle.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <WhyZarefSection />
        <FinalCtaSection title="See what the workspace can do for your store" />
      </main>
      <SiteFooter />
    </>
  );
}
