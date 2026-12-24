import Link from "next/link";
import { startingPrice } from "@/config/pages";
import { slugify } from "@/lib/utils";
import { Plus } from "lucide-react";
import { siteConfig } from "@/config/site";

const faqs = [
  { question: "What is ZAREF Commerce?", answer: "ZAREF Commerce is an ecommerce platform for businesses that sell products. You can build a store on your own domain and manage products, payments, stock, orders and shipping from one workspace." },
  { question: "Who is ZAREF Commerce designed for?", answer: "ZAREF Commerce is designed for D2C brands, independent retailers and teams moving from in-store or chat-based sales to their own online store." },
  {
    question: "How much does ZAREF Commerce cost?",
    answer: `${startingPrice ? `Plans start at ${startingPrice} per month. ` : ""}ZAREF takes no commission on your sales. Your payment gateway, courier and messaging providers charge separately.`,
    link: { href: "/pricing", label: "Compare plans and prices" },
  },
  {
    question: "Do you build B2B and custom stores?",
    answer: "Yes, together with our team. Tell us how your dealers order or how your business works, and we agree the scope and price with you before any work starts.",
    link: { href: "/contact", label: "Talk to the team" },
  },
  { question: "Which countries do you support?", answer: "We serve merchants in India today. If you sell somewhere else, tell us where and we will tell you what is ready.", link: { href: "/contact", label: "Tell us where you sell" } },
  { question: "Can I manage product variants, bundles and collections?", answer: "Yes. The catalogue includes product details, images, categories, brands, attributes, variants, bundles and collections. CSV-based bulk catalogue workflows are also available." },
  { question: "Which payment providers can I connect?", answer: "Razorpay, Cashfree Payments, PayU and Stripe, through your own account, so the money comes to you. We help you connect it. PhonePe, Paytm and Snapmint are coming soon." },
  { question: "Can I configure shipping and cash on delivery?", answer: "Yes. Set shipping charges, free-shipping thresholds, delivery pincodes and cash-on-delivery rules, including fees and order limits. The COD confirmation app asks cash-on-delivery buyers to confirm by WhatsApp or SMS before you ship." },
  { question: "Can ZAREF book couriers and print labels?", answer: "Yes. Connect your Shiprocket, Delhivery or iThink Logistics account to compare prices, print labels, book pickups and track parcels. Blue Dart, DTDC, Xpressbees and Shipway are coming soon. You can still dispatch by hand with a courier name and tracking number." },
  {
    question: "Can I estimate postage before I open a store?",
    answer: "Yes. The free shipping calculator compares India Post Parcel and Speed Post base charges using two PIN codes and your parcel weight. You can use it without a merchant account.",
    link: { href: "/shipping-calculator", label: "Calculate shipping costs" },
  },
  { question: "What does the AI assistant do?", answer: "There are two. The storefront assistant answers buyers’ questions from your own product information, and you can read those chats in your workspace. The workspace assistant drafts things like a discount code or a refund policy, and nothing is created until you confirm it. Each answer or draft uses an AI credit." },
  { question: "Do buyers get WhatsApp updates for their orders?", answer: "Yes. Buyers get a message when an order is placed, paid, shipped, out for delivery, delivered, returned, cancelled or refunded, on WhatsApp from your own business number (Meta Cloud API), by SMS or by email. WhatsApp needs a verified Meta business and approved templates; SMS in India needs DLT-registered templates." },
  { question: "Can I sell on Google, Instagram and marketplaces?", answer: "Google Shopping and the Facebook & Instagram Shop connect today, from the same products. Amazon, Flipkart and Meesho are coming soon." },
  siteConfig.selfServeSignup
    ? { question: "Can I create an account myself?", answer: "Yes. Start a 14-day free trial from the merchant app, with no card needed. Existing merchants sign in through the same app." }
    : { question: "Can I create an account instantly?", answer: "Not currently. Contact the ZAREF team to set up your merchant account. Existing merchants can sign in through the merchant application.", link: { href: "/contact", label: "Contact the team" } },
];

export function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-16 border-t border-line py-24 sm:py-32">
      <div className="mx-auto grid max-w-310 gap-12 px-4 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="faq-title" className="text-[clamp(1.875rem,3.4vw,2.625rem)] font-normal leading-[1.12] tracking-[-.025em] text-ink">Questions before you start</h2>
          <p className="mt-5 text-base leading-[1.65] text-ink-2">Find answers about pricing, payments, deliveries and setting up your online store.</p>
        </div>
        <div className="border-t border-line-strong lg:col-span-8">
          {faqs.map((faq) => (
            <details key={faq.question} id={slugify(faq.question)} className="group scroll-mt-20 border-b border-line">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-left text-base font-medium text-ink marker:content-none [&::-webkit-details-marker]:hidden">
                {faq.question}
                <Plus size={18} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-ink-3 transition-transform duration-200 ease-[var(--ease-standard)] group-open:rotate-45" />
              </summary>
              <p className="max-w-[40rem] pb-6 pr-10 text-[15px] leading-7 text-ink-2">
                {faq.answer}
                {faq.link && <Link href={faq.link.href} className="mt-2 block w-fit font-medium text-accent hover:underline">{faq.link.label}</Link>}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
