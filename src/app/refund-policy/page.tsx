import { LegalPage, legalMetadata, type LegalSection } from "@/components/legal/legal-page";
import { legal } from "@/config/legal";
import { siteConfig } from "@/config/site";

export const metadata = legalMetadata("/refund-policy");

const sections: readonly LegalSection[] = [
  { title: "Monthly plans", text: legal.monthlyRefund },
  { title: "Yearly plans", text: legal.yearlyRefund },
  { title: "Charged by mistake", text: "Tell us and we will return the amount to the payment method you used." },
  { title: "How to ask", text: `Write to ${siteConfig.contact.email} with your store name and payment date.` },
  { title: "Bought from a ZAREF store?", text: "Each store sets its own refund rules. Please contact the store you bought from." },
];

export default function RefundPolicyPage() {
  return <LegalPage heading="Refund policy" sections={sections} />;
}
