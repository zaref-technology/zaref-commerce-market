import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AppTile } from "@/components/marketing/app-tile";
import { appsWithLogos, liveApps } from "@/data/integrations";
import { cn } from "@/lib/utils";

const ROWS = 3;

/**
 * Every app once, dealt across three rows so no row repeats a logo next to itself.
 * Each row is laid out twice over so one copy is wider than any screen.
 */
const rows = Array.from({ length: ROWS }, (_, row) => {
  const apps = appsWithLogos.filter((_, index) => index % ROWS === row);
  return [...apps, ...apps];
});

/** Seconds for one full loop of each row; rows drift at different speeds and in alternate directions. */
const durations = [80, 95, 70];

export function AppsSection() {
  return (
    <section aria-labelledby="apps-title" className="overflow-hidden border-t border-line py-24 sm:py-32">
      <div className="mx-auto max-w-310 px-4 sm:px-8">
        <div className="max-w-[46rem]">
          <h2 id="apps-title" className="text-[clamp(2.25rem,4.6vw,3.75rem)] font-normal leading-[1.05] tracking-[-.035em] text-ink">
            Connect the tools
            <br />
            you already use
          </h2>
          <p className="mt-6 max-w-[36rem] text-lg leading-[1.6] text-ink-2">
            <span className="text-ink">{liveApps.length} apps</span> ready to connect today, from payments and couriers to WhatsApp and Google Shopping, with more on the way.
          </p>
          <Link href="/integrations" className="mt-6 flex w-fit items-center gap-1.5 text-[15px] font-medium text-accent transition-colors duration-150 hover:text-accent-strong">
            See every app <ArrowRight size={16} strokeWidth={1.5} />
          </Link>
        </div>
      </div>

      <div className="group mt-16 space-y-4 mask-[linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]">
        {rows.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className={cn(
              "flex w-max animate-[marquee_var(--duration)_linear_infinite] group-hover:[animation-play-state:paused]",
              rowIndex % 2 === 1 && "[animation-direction:reverse]",
            )}
            style={{ "--duration": `${durations[rowIndex]}s` } as CSSProperties}
          >
            {/* Two identical copies make the loop seamless; the second is hidden from assistive tech. */}
            {[0, 1].map((copy) => (
              <ul key={copy} className="flex" aria-hidden={copy === 1 ? true : undefined} aria-label={copy === 0 ? "Apps that connect to ZAREF Commerce" : undefined}>
                {row.map((app, index) => (
                  <li key={`${app.name}-${index}`} title={app.live ? app.name : `${app.name} · coming soon`} className={cn("pr-4", !app.live && "opacity-35")}>
                    <AppTile app={app} size={64} />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        ))}
      </div>

      <p className="mx-auto mt-10 max-w-310 px-4 text-sm text-ink-3 sm:px-8">Faded logos are coming soon</p>
    </section>
  );
}
