import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { HeroFilm } from "@/components/marketing/hero-film";
import { WatchSetupButton } from "@/components/marketing/setup-video-dialog";
import { startAction } from "@/config/site";

export function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-night text-white">
      <div className="hero-copy mx-auto flex min-h-[min(100svh,64rem)] max-w-310 flex-col justify-end px-5 pt-24 pb-[max(3rem,8svh)] sm:px-8 lg:pb-[max(4rem,10svh)]">
        <h1 id="hero-title" className="rise text-[clamp(2.5rem,11.4vw,5rem)] leading-[0.99] font-medium tracking-[-0.045em] sm:text-[clamp(4rem,7vw,6.5rem)]">
          Take your brand<br />across India.
        </h1>
        <p className="rise mt-5 max-w-[29rem] text-base leading-[1.5] text-pretty text-white/90 [--i:1] sm:mt-6 sm:text-xl">
          Build your online store and manage payments, GST invoices and shipping in one place.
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
      </div>
      <HeroFilm />
    </section>
  );
}
