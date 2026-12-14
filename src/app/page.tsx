import { PageSchema } from "@/components/page-schema";
import { pageMetadata } from "@/config/pages";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { FaqSection } from "@/components/marketing/faq-section";
import { FeaturesSection } from "@/components/marketing/features-section";
import { FinalCtaSection } from "@/components/marketing/final-cta-section";
import { AppsSection } from "@/components/marketing/apps-section";
import { HeroSection } from "@/components/marketing/hero-section";
import { OrderUpdatesSection } from "@/components/marketing/order-updates-section";
import { PlatformSection } from "@/components/marketing/platform-section";
import { SolutionsSection } from "@/components/marketing/solutions-section";
import { WhyZarefSection } from "@/components/marketing/why-zaref-section";

export const metadata = pageMetadata("/");

export default function HomePage() {
  return (
    <>
      <PageSchema path="/" />
      <SiteHeader overlay />
      <main>
        <HeroSection />
        <PlatformSection />
        <WhyZarefSection />
        <FeaturesSection />
        <AppsSection />
        <SolutionsSection />
        <OrderUpdatesSection />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
