import { PageSchema } from "@/components/page-schema";
import { pageMetadata } from "@/config/pages";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { FinalCtaSection } from "@/components/marketing/final-cta-section";
import { PageHero } from "@/components/marketing/page-hero";
import { SectionIntro } from "@/components/marketing/section-intro";
import { WhyZarefSection } from "@/components/marketing/why-zaref-section";

export const metadata = pageMetadata("/about");

const principles = [
  { title: "Start with the customer-facing store", text: "A brand's online storefront is where customers discover products, understand the offer and decide what to buy." },
  { title: "Connect the work behind each order", text: "Catalogue, stock, customers and order workflows belong close to the storefront they support." },
  { title: "Be clear about what is ready", text: "Provider activation, onboarding and operational capabilities should be explained honestly, including where setup or verification is required." },
];

export default function AboutPage() {
  return (
    <>
      <PageSchema path="/about" />
      <SiteHeader />
      <main>
        <PageHero
          label="About"
          title="Why we built ZAREF Commerce"
          lead="ZAREF Commerce is a product by ZAREF, a software company that builds web and mobile applications and business systems. It brings a branded online storefront and the essential work around it into one merchant workspace for Indian product businesses."
        />
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-310 px-4 sm:px-8">
            <SectionIntro
              title="A connected view of running an online store"
              lead="When a shopper places an order, the team needs to know what sold, how much stock is left and what to ship. ZAREF Commerce keeps those details together from checkout to delivery."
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
