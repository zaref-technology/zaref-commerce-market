import { commerceFeatures } from "@/data/features";

export function FeatureCatalog() {
  const groups = [
    { key: "Store", title: "Build your storefront", intro: "Shape the experience customers see, from the product catalogue to the pages around it." },
    { key: "Operations", title: "Manage the work behind every order", intro: "Bring essential merchant operations into a single workspace." },
    { key: "Growth", title: "Understand and grow customer activity", intro: "Use customer, engagement and performance tools to support the next stage of your business." },
  ] as const;

  return (
    <div className="space-y-20">
      {groups.map((group) => {
        const items = commerceFeatures.filter((feature) => feature.group === group.key);
        return (
          <section key={group.key}>
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[.18em] text-blue-700">{group.key}</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-[-.045em] text-[#07152d] sm:text-3xl">{group.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">{group.intro}</p>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {items.map(({ icon: Icon, title, description }) => (
                <article key={title} className="rounded-[20px] border border-slate-200 bg-white p-6 transition-all hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_45px_rgba(15,38,78,.06)]">
                  <span className="grid size-11 place-items-center rounded-xl bg-blue-50 text-blue-700"><Icon size={20} strokeWidth={1.8}/></span>
                  <h3 className="mt-6 text-base font-semibold tracking-tight text-slate-900">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{description}</p>
                </article>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}