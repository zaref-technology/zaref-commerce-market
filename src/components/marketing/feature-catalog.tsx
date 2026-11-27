import { featureGroups, featuresIn } from "@/data/features";
import { slugify } from "@/lib/utils";

/** Every feature, grouped by the part of the workspace it belongs to. Rows, not cards. */
export function FeatureCatalog() {
  return (
    <div className="border-t border-line-strong">
      {featureGroups.map((group) => (
        <section key={group.key} id={group.key.toLowerCase()} aria-labelledby={`group-${group.key}`} className="grid scroll-mt-20 gap-8 border-b border-line py-12 lg:grid-cols-12 lg:gap-12 lg:py-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <h2 id={`group-${group.key}`} className="text-2xl font-medium tracking-[-.015em] text-ink">{group.title}</h2>
              <p className="mt-3 text-[15px] leading-7 text-ink-2">{group.intro}</p>
            </div>
          </div>
          <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-8">
            {featuresIn(group.key).map(({ icon: Icon, title, description }) => (
              <li key={title} id={slugify(title)} className="scroll-mt-24">
                <Icon size={20} strokeWidth={1.5} className="text-ink-3" aria-hidden="true" />
                <h3 className="mt-3 text-base font-medium text-ink">{title}</h3>
                <p className="mt-1.5 text-[15px] leading-6 text-ink-2">{description}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
