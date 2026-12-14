import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { HeroFilm } from "@/components/marketing/hero-film";
import { WatchSetupButton } from "@/components/marketing/setup-video-dialog";
import { startAction } from "@/config/site";

export function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-night text-white">
      <HeroFilm>
        <p className="rise mt-5 max-w-[29rem] text-base leading-[1.5] text-pretty text-white/90 [--i:1] sm:mt-6 sm:text-xl">
          Build your online store with ZAREF Commerce. Manage payments, GST invoices and shipping across India in one place.
        </p>
        <div className="rise mt-7 flex flex-wrap items-center gap-x-3 gap-y-3 [--i:2] min-[365px]:gap-x-5 sm:mt-9 sm:gap-x-8">
          <Link
            href={startAction.href}
            className="group inline-flex h-12 items-center justify-center gap-3 rounded-full bg-white px-5 text-sm font-medium text-black transition-colors hover:bg-white/90 sm:h-14 sm:px-7 sm:text-base"
          >
            {startAction.label}
            <ArrowRight aria-hidden="true" size={18} className="hidden transition-transform group-hover:translate-x-1 min-[365px]:block" />
          </Link>
          <WatchSetupButton />
        </div>
      </HeroFilm>
    </section>
  );
}
