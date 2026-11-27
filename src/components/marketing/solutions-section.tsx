import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BrandScene, RetailScene, TeamScene } from "@/components/marketing/audience-scenes";
import { SectionIntro } from "@/components/marketing/section-intro";

/** Who ZAREF is for, each shown with the part of the workspace they lean on most. */
const audiences = [
  { title: "Product-led brands", description: "A store at your own address, in a theme that fits your brand, for fashion, beauty, home, food, books and more.", Scene: BrandScene },
  { title: "Retailers moving online", description: "Bring an existing product list in from a spreadsheet, then run stock and orders from one place.", Scene: RetailScene },
  { title: "Growing commerce teams", description: "Give each person one role, so they see and change only the work they handle.", Scene: TeamScene },
];

export function SolutionsSection() {
  return (
    <section id="solutions" aria-labelledby="solutions-title" className="scroll-mt-16 border-t border-line py-24 sm:py-32">
      <div className="mx-auto max-w-310 px-4 sm:px-8">
        <SectionIntro
          id="solutions-title"
          split
          title="For anyone with products to sell and a brand to build"
          lead={
            <>
              Whether you are starting a brand, moving a shop online or growing a team, the same workspace fits.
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
