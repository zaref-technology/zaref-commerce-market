import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BrandScene, CustomScene, DealerScene } from "@/components/marketing/audience-scenes";
import { SectionIntro } from "@/components/marketing/section-intro";

/** Who ZAREF is for, each shown with the part of the workspace they lean on most. */
const audiences = [
  { title: "D2C brands", description: "Your own store and your own customers, not a marketplace’s.", Scene: BrandScene },
  { title: "B2B and wholesale", description: "Dealers order without calling you. Planned and built with our team.", Scene: DealerScene },
  { title: "Custom commerce", description: "Portals, apps and links to the tools you already run, built by ZAREF.", Scene: CustomScene },
];

export function SolutionsSection() {
  return (
    <section id="solutions" aria-labelledby="solutions-title" className="scroll-mt-16 border-t border-line py-24 sm:py-32">
      <div className="mx-auto max-w-310 px-4 sm:px-8">
        <SectionIntro
          id="solutions-title"
          split
          title="However you sell, start here"
          lead={
            <>
              Open a D2C store yourself, or plan a B2B or custom build with our team.
              <Link href="/solutions" className="mt-4 flex w-fit items-center gap-1.5 font-medium text-accent transition-colors duration-150 hover:text-accent-strong">
                How each business uses ZAREF <ArrowRight size={16} strokeWidth={1.5} />
              </Link>
            </>
          }
        />
        <ul className="mt-14 grid gap-12 md:grid-cols-3 md:gap-6">
          {audiences.map(({ title, description, Scene }) => (
            <li key={title}>
              <Scene />
              <h3 className="mt-6 text-xl font-medium text-ink">{title}</h3>
              <p className="mt-2 text-[15px] leading-6 text-ink-2">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
