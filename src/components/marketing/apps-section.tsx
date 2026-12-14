import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AppTile } from "@/components/marketing/app-tile";
import { appsWithLogos, liveApps } from "@/data/integrations";
import { slugify } from "@/lib/utils";

// Pair the positions on each side of the store. Availability comes from the catalogue.
const featured = [
  "Razorpay", "Shiprocket", "WhatsApp (Meta Cloud API)", "Stripe", "Delhivery", "Facebook & Instagram Shop",
  "PhonePe Payment Gateway", "Amazon", "Mailchimp", "Flipkart", "Zoho Books", "Freshdesk",
];
const displayNames: Record<string, string> = {
  "WhatsApp (Meta Cloud API)": "WhatsApp",
  "Facebook & Instagram Shop": "Instagram",
  "PhonePe Payment Gateway": "PhonePe",
};
const rank = (name: string) => featured.includes(name) ? featured.indexOf(name) : featured.length;
const ranked = [...appsWithLogos].sort((a, b) => rank(a.name) - rank(b.name));

const paths = [
  "M144 54 H192 C262 54 226 158 300 158",
  "M456 54 H408 C338 54 374 158 300 158",
  "M72 180 H300",
  "M528 180 H300",
  "M144 306 H192 C262 306 226 202 300 202",
  "M456 306 H408 C338 306 374 202 300 202",
];

function AppConnections() {
  return (
    <fieldset className="app-connections mx-auto flex w-full min-w-0 max-w-[40rem] flex-col items-center">
      <legend className="sr-only">Featured integrations by availability</legend>
      <div className="order-last mt-8 flex rounded-full border border-line-strong bg-card p-1 text-sm font-medium">
        {["Available now", "Coming soon"].map((label, index) => (
          <label key={label} className="cursor-pointer rounded-full px-4 py-2 text-ink-2 transition-colors hover:text-ink has-checked:bg-ink has-checked:text-page has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent">
            <input className="sr-only" type="radio" name="app-status" value={index === 0 ? "available" : "soon"} defaultChecked={index === 0} />
            {label}
          </label>
        ))}
      </div>
      <div className="app-map relative isolate w-full">
        <svg className="absolute inset-0 size-full" viewBox="0 0 600 360" preserveAspectRatio="none" fill="none" aria-hidden="true">
          {paths.map((d, index) => (
            <g key={d}>
              <path d={d} stroke="var(--accent)" strokeOpacity=".35" vectorEffect="non-scaling-stroke" />
              <path d={d} pathLength="100" className="app-signal" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" style={{ animationDelay: `-${index * 0.65}s` }} />
            </g>
          ))}
        </svg>
        <div className="app-hub absolute top-1/2 left-1/2 -translate-1/2" aria-hidden="true">
          <AppTile app={{ name: "ZAREF Commerce", logo: "/brand/zaref-mark.png" }} size={84} inline />
        </div>
        {[true, false].map((live) => (
          <ul key={String(live)} aria-label={live ? "Available apps" : "Upcoming apps"} className={live ? "available-apps" : "upcoming-apps"}>
            {ranked.filter((app) => app.live === live).slice(0, paths.length).map((app) => (
              <li key={app.name} className="app-node absolute -translate-1/2">
                {/* Native fragment navigation also activates the directory card's :target styling. */}
                <a href={`/integrations#app-${slugify(app.name)}`} className="group flex flex-col items-center rounded-xl" aria-label={app.name}>
                  <AppTile app={app} size={60} inline className="transition-transform duration-300 ease-standard motion-safe:group-hover:-translate-y-1 motion-safe:group-focus-visible:-translate-y-1" />
                  <span className="absolute top-full mt-2 text-[13px] font-medium whitespace-nowrap text-ink-2 transition-colors group-hover:text-accent group-focus-visible:text-accent sm:text-sm">
                    {displayNames[app.name] ?? app.name}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </fieldset>
  );
}

export function AppsSection() {
  return (
    <section id="apps" aria-labelledby="apps-title" className="scroll-mt-16 overflow-hidden border-t border-line py-16 sm:py-24">
      <div className="mx-auto grid max-w-310 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        <div className="text-center lg:col-span-5 lg:text-left">
          <h2 id="apps-title" className="text-[clamp(2rem,4.4vw,3.625rem)] leading-[1.05] font-medium tracking-[-.045em] text-ink">
            Connect the tools<br /> you already use
          </h2>
          <p className="mx-auto mt-5 max-w-[26rem] text-base leading-relaxed text-pretty text-ink-2 sm:text-lg lg:mx-0">
            Choose from {liveApps.length} apps to take payments, ship orders and keep customers updated.
          </p>
          <Link href="/integrations" className="group mt-7 inline-flex h-12 items-center gap-3 rounded-full bg-ink px-6 text-[15px] font-medium text-page transition-opacity hover:opacity-85">
            Explore all apps <ArrowRight aria-hidden="true" size={18} className="transition-transform motion-safe:group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="lg:col-span-7">
          <AppConnections />
        </div>
      </div>
    </section>
  );
}
