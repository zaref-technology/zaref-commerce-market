import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { WatchSetupButton } from "@/components/marketing/setup-video-dialog";
import { WorkspacePreview } from "@/components/marketing/workspace-preview";
import { siteConfig, startAction } from "@/config/site";

export function HeroSection() {
  return (
    // overflow-x: clip (not hidden) keeps the page as the scroll the tilt below follows.
    <section className="overflow-x-clip">
      <div className="mx-auto grid max-w-310 gap-8 px-4 pt-14 sm:px-8 sm:pt-16 lg:grid-cols-12 lg:items-end lg:gap-12 lg:pt-20">
        <div className="lg:col-span-7">
          <h1 className="rise text-[clamp(2.5rem,6vw,4.75rem)] font-normal leading-[1.02] tracking-[-.04em]">
            <span className="text-ink">Your brand’s online store,</span>{" "}
            <span className="text-ink-3">and every order behind it</span>
          </h1>
        </div>
        <div className="lg:col-span-5">
          <p className="rise text-lg leading-[1.6] text-ink-2 [--i:1]">
            A storefront under your own name, and one workspace for stock, GST invoices, cash on delivery and every order after the sale. Made for Indian product businesses.
            {!siteConfig.selfServeSignup && " Your workspace is set up with the ZAREF team."}
          </p>
          <div className="rise mt-8 flex flex-col gap-3 sm:flex-row [--i:2]">
            <Link href={startAction.href} className={buttonVariants({ size: "lg" })}>{startAction.label}</Link>
            <WatchSetupButton />
          </div>
        </div>
      </div>

      <div className="rise mx-auto mt-12 max-w-310 px-4 pb-24 sm:mt-14 sm:px-8 sm:pb-32 [--i:4]">
        {/* Tilted back a little at first, flattening as the visitor scrolls to it (see .hero-tilt in globals.css). */}
        <div className="hero-tilt">
          <WorkspacePreview />
        </div>
      </div>
    </section>
  );
}
