import { LegalPage, legalMetadata, type LegalSection } from "@/components/legal/legal-page";
import { legal } from "@/config/legal";
import { pricing } from "@/data/plans";

export const metadata = legalMetadata("/terms");

const trial = pricing.trial;
const sections: readonly LegalSection[] = [
  { title: "The agreement", text: `These terms apply when you use ZAREF Commerce, provided by ${legal.businessName}, ${legal.address}.` },
  ...(trial ? [{ title: "Free trial", text: `The trial lasts ${trial.days} days and needs no card. It covers ${trial.limits.products} products and ${trial.limits.orders} orders.` }] : []),
  { title: "Plans and payment", text: "Prices and limits are on the pricing page. Plans are paid in advance, monthly or yearly. ZAREF takes no commission on your sales." },
  { title: "Your store", text: "You are responsible for your products, prices, taxes, deliveries and the promises you make to buyers. Do not sell anything the law forbids." },
  { title: "Other services", text: "Payment providers, couriers and messaging services have their own terms and charge you directly." },
  { title: "Leaving", text: "You can cancel at any time. Download your orders and products before your plan ends." },
  { title: "Law", text: `Indian law applies to these terms. The courts of ${legal.courts} will hear any dispute.` },
];

export default function TermsPage() {
  return <LegalPage heading="Terms of service" sections={sections} />;
}
