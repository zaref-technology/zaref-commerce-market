import Link from "next/link";
import { ArrowUpRight, Building2, Package, Store } from "lucide-react";

const audiences = [
  { icon: Package, title: "Product-led brands", description: "For fashion, beauty, home, lifestyle and other product businesses building a recognisable online brand." },
  { icon: Store, title: "Retailers moving online", description: "For sellers who want to move beyond scattered product lists and create a more organised storefront and order workflow." },
  { icon: Building2, title: "Growing commerce teams", description: "For teams that need a shared merchant workspace for catalogue, stock and order operations as the business develops." },
];

export function SolutionsSection() {
  return (
    <section id="solutions" className="scroll-mt-24 bg-[#f7faff] py-24 sm:py-28">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-[650px]">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-blue-700">Who it is built for</p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-.055em] text-[#07152d] sm:text-[44px]">For businesses with products to sell and a brand to build.</h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-slate-600">ZAREF Commerce is focused on product businesses that want a branded online presence and more organised store operations.</p>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {audiences.map(({ icon: Icon, title, description }) => (
            <article key={title} className="flex flex-col rounded-[22px] border border-slate-200/80 bg-white p-7 shadow-[0_8px_30px_rgba(15,38,78,.025)] transition-all hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(15,38,78,.08)]">
              <span className="grid size-11 place-items-center rounded-xl bg-blue-50 text-blue-700"><Icon size={20}/></span>
              <h3 className="mt-7 text-lg font-semibold tracking-tight text-slate-900">{title}</h3>
              <p className="mt-3 min-h-[84px] text-sm leading-7 text-slate-600">{description}</p>
              <Link href="/features" className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-blue-700">Explore relevant features <ArrowUpRight size={14}/></Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
