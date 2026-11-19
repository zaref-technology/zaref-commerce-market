const faqs = [
  { question: "What is ZAREF Commerce?", answer: "ZAREF Commerce is a commerce platform with a customer-facing storefront and a merchant workspace for managing products, inventory, orders and related business activity." },
  { question: "Can I manage products and inventory?", answer: "The merchant workspace includes product catalogue and inventory workflows. The available actions depend on your account setup and enabled capabilities." },
  { question: "Which payment providers are available?", answer: "The platform's payment provider registry includes Razorpay, Cashfree Payments, PayU and Stripe. Activating a provider requires the appropriate merchant credentials and verification." },
  { question: "Can I use my own domain?", answer: "Domain connection and store-domain management are part of the platform. Your domain must be configured and verified before it can serve your storefront." },
  { question: "How do I get merchant access?", answer: "Merchant accounts are currently created by ZAREF. If you already have an account, use the merchant sign-in page at merchant.zaref.in/login." },
];

export function FaqSection() {
  return (
    <section className="bg-[#f7faff] py-24 sm:py-28">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr]">
        <div className="max-w-md">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-blue-700">Questions, answered</p>
          <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-.055em] text-[#07152d] sm:text-[40px]">A few things worth knowing.</h2>
          <p className="mt-5 text-sm leading-7 text-slate-600">Merchant accounts are provisioned by ZAREF. Existing merchants can access their workspace through the secure sign-in page.</p>
          <a href="https://merchant.zaref.in/login" className="mt-6 inline-flex text-sm font-semibold text-blue-700 hover:text-blue-800">Merchant sign in <span aria-hidden="true" className="ml-2">→</span></a>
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