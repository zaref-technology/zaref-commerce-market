const faqs = [
  { question: "What is ZAREF Commerce?", answer: "ZAREF Commerce is commerce infrastructure for growing product businesses. It combines a branded online storefront with a merchant workspace for catalogue, inventory and order workflows." },
  { question: "Who is ZAREF Commerce designed for?", answer: "It is focused on Indian product businesses, including growing D2C brands, independent retailers and sellers moving towards a more organised online store. It is not limited to one product category." },
  { question: "Can I manage product variants, bundles and collections?", answer: "The product catalogue supports product organisation workflows including variants, bundles and collections. Bulk CSV workflows are also available for catalogue operations." },
  { question: "Which payment providers can I connect?", answer: "The provider registry includes Razorpay, Cashfree Payments, PayU and Stripe. Live use depends on merchant credentials, provider-side checks and successful verification. Availability should be confirmed during onboarding." },
  { question: "Can I create an account instantly?", answer: "Not currently. Merchant workspaces are provisioned by the ZAREF team. Get in touch with the team to discuss your store and onboarding; existing merchants can sign in through the merchant application." },
  { question: "Does ZAREF include native WhatsApp or AI automation today?", answer: "WhatsApp, social-channel automation and AI-assisted workflows are areas being explored, but they should not be treated as generally available native features today. Current capabilities are described on the Features page." },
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
