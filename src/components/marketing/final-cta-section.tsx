import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig, startAction } from "@/config/site";

interface FinalCtaSectionProps {
  title?: string;
  lead?: string;
}

/** The closing call to action, shared by every page. */
export function FinalCtaSection({
  title = "Tell us what you sell. We will help you set up the store around it.",
  lead = siteConfig.selfServeSignup
    ? "Start a 14-day free trial, no card needed, or sign in if your workspace is already active."
    : "New merchant workspaces are set up with the ZAREF team. Start with a conversation, or sign in if your workspace is already active.",
}: FinalCtaSectionProps) {
  return (
    <section id="contact" aria-labelledby="cta-title" className="scroll-mt-16 border-t border-line bg-card">
      <div className="mx-auto grid max-w-310 gap-8 px-4 py-20 sm:px-8 sm:py-28 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <h2 id="cta-title" className="max-w-[40rem] text-[clamp(1.875rem,3.6vw,2.875rem)] font-normal leading-[1.1] tracking-[-.025em] text-ink">{title}</h2>
          <p className="mt-5 max-w-[36rem] text-base leading-[1.65] text-ink-2">{lead}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:justify-end">
          <Link href={startAction.href} className={buttonVariants({ size: "lg" })}>{startAction.label}</Link>
          <Link href={siteConfig.merchantLoginUrl} className={buttonVariants({ variant: "secondary", size: "lg" })}>Merchant login</Link>
        </div>
      </div>
    </section>
  );
}
