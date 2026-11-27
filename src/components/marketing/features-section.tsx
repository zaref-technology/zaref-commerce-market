import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionIntro } from "@/components/marketing/section-intro";
import { featureGroups, featuresIn } from "@/data/features";

/** The homepage overview: each part of the workspace as a row, its tools listed by name. */
const shown = featureGroups.filter((group) => !["Connections", "Setup"].includes(group.key));

export function FeaturesSection() {
  return (
    <section id="features" aria-labelledby="features-title" className="scroll-mt-16 py-24 sm:py-32">
      <div className="mx-auto max-w-310 px-4 sm:px-8">
        <SectionIntro
          id="features-title"
          split
          title="Everything a product business runs on, in one workspace"
          lead={
            <>
              From the first product photo to the last return, each part shares the same catalogue, stock and orders.
              <Link href="/features" className="mt-4 flex w-fit items-center gap-1.5 font-medium text-accent transition-colors duration-150 hover:text-accent-strong">
                See every feature <ArrowRight size={16} strokeWidth={1.5} />
              </Link>
            </>
          }
        />
        <div className="mt-16 border-t border-line-strong">
          {shown.map((group) => (
            <div key={group.key} className="grid gap-6 border-b border-line py-8 lg:grid-cols-12 lg:gap-12 lg:py-10">
              <div className="lg:col-span-4">
                <h3 className="text-xl font-medium text-ink">{group.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-2">{group.intro}</p>
              </div>
              <ul className="grid content-start gap-x-8 gap-y-1 sm:grid-cols-2 lg:col-span-8">
                {featuresIn(group.key).map(({ title, icon: Icon }) => (
                  <li key={title} className="flex h-10 items-center gap-2.5 text-[15px] text-ink">
                    <Icon size={18} strokeWidth={1.5} className="shrink-0 text-ink-3" aria-hidden="true" />
                    {title}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-ink-3">Some features depend on your plan, permissions, configuration and provider verification.</p>
      </div>
    </section>
  );
}
