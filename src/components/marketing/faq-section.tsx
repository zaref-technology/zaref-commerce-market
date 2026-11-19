const faqs = [
  { question: "What is ZAREF Commerce?", answer: "ZAREF Commerce combines a customer-facing online storefront with a merchant workspace for products, inventory, orders, customers, checkout settings and related store operations." },
  { question: "Who is ZAREF Commerce designed for?", answer: "It is focused on Indian product businesses, including growing D2C brands, independent retailers and sellers moving towards a more organised online store. It is not limited to one product category." },
  { question: "Can I manage product variants, bundles and collections?", answer: "Yes. The catalogue includes product details, images, categories, brands, attributes, variants, bundles and collections. CSV-based bulk catalogue workflows are also available." },
  { question: "Which payment providers can I connect?", answer: "The payment provider registry includes Razorpay, Cashfree Payments, PayU and Stripe. Live checkout activation requires valid merchant credentials, a verified connection, a verified webhook and merchant approval." },
  { question: "Can I configure shipping and cash on delivery?", answer: "You can configure shipping charges, free-shipping thresholds, delivery pincodes and cash-on-delivery rules, including applicable fees and order limits. Courier booking and live courier-rate integrations are not currently enabled." },
  { question: "Can ZAREF book courier pickups and generate tracking labels?", answer: "Not automatically at present. Merchants can update an order with a courier name and tracking number, and manage return workflows. Automated courier booking, rate comparison and label generation are not currently available." },
  { question: "Can I connect analytics, email, SMS and WhatsApp services?", answer: "The platform includes configuration for Google Analytics 4, Google Tag Manager, Meta Pixel and supported email and messaging providers. Messaging delivery depends on valid provider credentials and approved templates; this is not a promise of social-channel campaign automation." },
  { question: "Can I create an account instantly?", answer: "Not currently. Merchant workspaces are provisioned with the ZAREF team. Existing merchants can sign in through the merchant application." },
];

export function FaqSection() {
  return (
    <section className="bg-[#f7faff] py-24 sm:py-28">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr]">
        <div className="max-w-md">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-blue-700">Questions, answered</p>
          <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-.055em] text-[#07152d] sm:text-[40px]">Know what is available before you get started.</h2>
          <p className="mt-5 text-sm leading-7 text-slate-600">We want you to understand the current product, onboarding process and provider requirements clearly.</p>
          <a href="https://merchant.zaref.in/login" className="mt-6 inline-flex text-sm font-semibold text-blue-700 hover:text-blue-800">Existing merchant sign in <span aria-hidden="true" className="ml-2">→</span></a>
        </div>
        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {faqs.map((faq) => (
            <details key={faq.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-left text-sm font-semibold text-slate-900 marker:content-none">
                {faq.question}
                <span className="grid size-7 shrink-0 place-items-center rounded-full border border-slate-200 text-lg font-normal text-slate-500 transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-2xl pr-10 pt-4 text-sm leading-7 text-slate-600">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
