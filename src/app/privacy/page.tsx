import { LegalPage, legalMetadata, type LegalSection } from "@/components/legal/legal-page";
import { legal } from "@/config/legal";
import { siteConfig } from "@/config/site";

export const metadata = legalMetadata("/privacy");

const sections: readonly LegalSection[] = [
  { title: "Who we are", text: `${legal.businessName}, ${legal.address}, runs ZAREF Commerce. Write to ${siteConfig.contact.email} about your data.` },
  { title: "What we collect here", text: "When you send an enquiry: your name, mobile number, business name, what you sell and your message. We may also measure which pages are visited and which buttons are used." },
  { title: "Why we collect it", text: "To reply to you, help you set up your store and improve this website. We do not sell your details." },
  { title: "Who else handles it", text: "Companies that host this website, measure visits, and carry WhatsApp, SMS and email messages for us. They may use your details only to do that work." },
  { title: "Buyers in a merchant’s store", text: "Each merchant decides what to collect from their buyers. We process it for them so that the store works. Please contact the store first about an order." },
  { title: "How long we keep it", text: "We keep enquiries while we are helping you, and delete them when you ask, unless the law requires us to keep a record." },
  { title: "Your choices", text: `Ask to see, correct or delete your details at any time. Write to ${siteConfig.contact.email}.` },
];

export default function PrivacyPage() {
  return <LegalPage heading="Privacy policy" sections={sections} />;
}
