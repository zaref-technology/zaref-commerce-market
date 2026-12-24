import Link from "next/link";
import { Check } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { startAction } from "@/config/site";

/** Who should pick ZAREF and who should pick the other platform, said plainly. */
export function FitSection({ other, zaref, theirs }: { other: string; zaref: readonly string[]; theirs: readonly string[] }) {
  const sides = [{ title: "Choose ZAREF Commerce if", points: zaref }, { title: `Choose ${other} if`, points: theirs }];
  return (
    <section aria-labelledby="fit-title" className="border-t border-line py-20 sm:py-28">
      <div className="mx-auto max-w-310 px-4 sm:px-8">
        <h2 id="fit-title" className="text-[clamp(1.875rem,3.4vw,2.625rem)] font-normal leading-[1.12] tracking-[-.025em] text-ink">Which one fits you?</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {sides.map(({ title, points }) => (
            <div key={title} className="rounded-3xl border border-line-strong bg-card p-6 sm:p-8">
              <h3 className="text-xl font-medium text-ink">{title}</h3>
              <ul className="mt-5 space-y-3">
                {points.map((point) => (
                  <li key={point} className="flex gap-3 text-[15px] leading-6 text-ink"><Check size={18} strokeWidth={1.75} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href={startAction.href} className={buttonVariants({ size: "lg" })}>{startAction.label}</Link>
          <Link href="/contact" className={buttonVariants({ variant: "secondary", size: "lg" })}>Help me choose</Link>
        </div>
      </div>
    </section>
  );
}
