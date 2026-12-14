"use client";

import {
  ArrowLeftRight, ArrowRight, Box, CheckCircle2, Gauge, LoaderCircle,
  MapPin, Package, RotateCcw, Weight,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { estimateRoute, pinPattern, postageSources, validPin, type PostalDirectory } from "@/lib/shipping";
import { ParcelRoute } from "./parcel-route";
import styles from "./parcel-route.module.css";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});
const fieldClass = "h-12 w-full rounded-xl border border-line-strong bg-page pl-11 text-base text-ink tabular-nums transition-shadow focus:border-accent focus:ring-3 focus:ring-accent/15 focus:outline-none";
const stops = [
  { id: "pickup", label: "Pick-up Area Pincode", placeholder: "110001" },
  { id: "delivery", label: "Delivery Area Pincode", placeholder: "400001" },
] as const;
const services = [
  { id: "parcel", name: "India Post Parcel", icon: Box },
  { id: "speed", name: "Speed Post Parcel", icon: Gauge },
] as const;

function formatRate({ min, max }: { min: number; max: number }) {
  return min === max ? currency.format(min) : `${currency.format(min)}–${currency.format(max)}`;
}

async function loadDirectory(): Promise<PostalDirectory> {
  const { default: directory } = await import("@/data/pincode-directory.json");
  return directory;
}

function LocationHint({ pin, directory, unavailable }: {
  pin: string;
  directory?: PostalDirectory;
  unavailable: boolean;
}) {
  if (!validPin.test(pin)) return null;
  if (!directory) return unavailable ? "Location lookup unavailable." : "Looking up PIN…";
  const location = directory[pin];
  if (!location) return <span className="text-caution">PIN not found in the postal directory.</span>;
  const { office, officeCount, districts, states } = location;
  const region = [districts, states.replaceAll("|", " / ")]
    .filter((part, i, parts) => part && part !== office && parts.indexOf(part) === i)
    .join(" · ");

  return (
    <span className="block motion-safe:animate-[rise_280ms_var(--ease-standard)]">
      <span className="flex items-start gap-1.5 font-medium text-ink">
        <CheckCircle2 className="mt-0.5 shrink-0 text-positive" size={15} aria-hidden="true" />
        <span>
          {office}
          {officeCount > 1 && (
            <span className="text-xs font-normal text-ink-2"> (+{officeCount - 1} more {officeCount === 2 ? "office" : "offices"})</span>
          )}
        </span>
      </span>
      {region && <span className="block pl-[21px] text-xs">{region}</span>}
    </span>
  );
}

export function ShippingCalculator() {
  const [estimate, setEstimate] = useState<ReturnType<typeof estimateRoute>>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [pins, setPins] = useState({ pickup: "", delivery: "" });
  const [weight, setWeight] = useState("500");
  const [directory, setDirectory] = useState<PostalDirectory>();
  const [directoryError, setDirectoryError] = useState(false);
  const results = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const panel = results.current;
    if (estimate && panel && panel.getBoundingClientRect().bottom > window.innerHeight) {
      panel.scrollIntoView({ block: "nearest" });
    }
  }, [estimate]);

  function clearResult() {
    setEstimate(null);
    setError("");
  }

  async function updatePin(id: keyof typeof pins, value: string) {
    clearResult();
    setPins((current) => ({ ...current, [id]: value }));
    if (directory || !validPin.test(value)) return;
    setDirectoryError(false);
    try {
      setDirectory(await loadDirectory());
    } catch {
      setDirectoryError(true);
    }
  }

  function updateWeight(value: string) {
    clearResult();
    setWeight(value);
  }

  function reset() {
    clearResult();
    setPins({ pickup: "", delivery: "" });
    setWeight("500");
  }

  function swap() {
    clearResult();
    setPins({ pickup: pins.delivery, delivery: pins.pickup });
  }

  async function calculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    clearResult();
    setLoading(true);

    try {
      const postalDirectory = directory ?? await loadDirectory();
      setDirectory(postalDirectory);
      const result = estimateRoute(pins.pickup, pins.delivery, Number(weight), postalDirectory);
      if (result) {
        setEstimate(result);
      } else {
        setError("Check both PIN codes. We couldn’t find this route in the postal directory.");
      }
    } catch {
      setError("The PIN directory couldn’t load. Try calculating again.");
    } finally {
      setLoading(false);
    }
  }

  function stop(pin: string) {
    const location = directory?.[pin];
    return { pin, name: location?.office || location?.districts || "" };
  }

  return (
    <div className="mx-auto grid max-w-2xl gap-4 lg:max-w-none lg:grid-cols-[1.06fr_1fr] lg:gap-6">
      <form method="post" onSubmit={calculate} className="min-w-0 rounded-3xl border border-line-strong bg-card p-4 sm:p-8">
        <fieldset disabled={loading} className="min-w-0">
          <legend className="sr-only">Parcel details</legend>
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2.5 text-xl font-medium tracking-tight">
              <Package className="text-accent" size={22} aria-hidden="true" /> Parcel details
            </h2>
            <button type="button" onClick={reset} className="flex min-h-10 cursor-pointer items-center gap-1.5 text-sm text-ink-2 hover:text-accent">
              <RotateCcw size={15} aria-hidden="true" /> Reset
            </button>
          </div>

          <div className="relative mt-3 grid gap-y-3 sm:mt-5 sm:grid-cols-2 sm:gap-x-14">
            {stops.map(({ id, label, placeholder }) => (
              <div key={id} className="min-w-0">
                <label htmlFor={`parcel-${id}`} className="block text-sm font-medium">{label} <span aria-hidden="true">*</span></label>
                <div className="relative mt-2">
                  <MapPin size={18} className="absolute top-1/2 left-4 -translate-y-1/2 text-ink-3 pointer-events-none" aria-hidden="true" />
                  <input
                    id={`parcel-${id}`}
                    name={id}
                    className={fieldClass + " pr-3"}
                    inputMode="numeric"
                    maxLength={6}
                    pattern={pinPattern}
                    title="Enter a six-digit Indian PIN code."
                    placeholder={placeholder}
                    value={pins[id]}
                    aria-describedby={`parcel-${id}-location`}
                    onChange={(event) => void updatePin(id, event.target.value)}
                    required
                  />
                </div>
                <p id={`parcel-${id}-location`} className="mt-1.5 text-sm leading-5 text-ink-2 empty:mt-0" aria-live="polite">
                  <LocationHint key={pins[id]} pin={pins[id]} directory={directory} unavailable={directoryError} />
                </p>
              </div>
            ))}
            <button
              type="button"
              aria-label="Swap pick-up and delivery PIN codes"
              onClick={swap}
              disabled={!pins.pickup && !pins.delivery}
              className="absolute right-0 -top-3 grid size-11 cursor-pointer place-items-center rounded-full text-accent transition-colors hover:bg-accent-soft disabled:cursor-default disabled:text-ink-3 sm:top-7 sm:right-1/2 sm:translate-x-1/2"
            >
              <ArrowLeftRight size={19} className="rotate-90 sm:rotate-0" aria-hidden="true" />
            </button>
          </div>

          <label htmlFor="parcel-weight" className="mt-4 block text-sm font-medium sm:mt-6">Chargeable weight</label>
          <div className="relative mt-2">
            <Weight size={18} className="absolute top-1/2 left-4 -translate-y-1/2 text-ink-3 pointer-events-none" aria-hidden="true" />
            <input
              id="parcel-weight"
              name="weight"
              className={fieldClass + " pr-16"}
              type="number"
              min={1}
              max={35000}
              step={1}
              required
              inputMode="numeric"
              value={weight}
              onChange={(event) => updateWeight(event.target.value)}
              aria-describedby="parcel-weight-help"
            />
            <span className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-sm text-ink-2">grams</span>
          </div>
          <div className="mt-3 grid grid-cols-4 gap-2">
            {[250, 500, 1000, 2000].map((grams) => (
              <button
                key={grams}
                type="button"
                aria-pressed={Number(weight) === grams}
                onClick={() => updateWeight(String(grams))}
                className="min-h-10 cursor-pointer rounded-xl border border-line-strong bg-page text-sm text-ink-2 transition-colors hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent-soft aria-pressed:text-accent"
              >
                {grams >= 1000 ? `${grams / 1000} kg` : `${grams} g`}
              </button>
            ))}
          </div>
          <p id="parcel-weight-help" className="mt-2.5 text-sm leading-relaxed text-ink-2">Use packed or volumetric weight, whichever is higher. Max 35 kg.</p>
          <button type="submit" className="group mt-4 flex sm:mt-6 min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2 font-medium text-white transition-colors hover:bg-brand-strong disabled:cursor-wait disabled:opacity-65">
            {loading ? <>Calculating… <LoaderCircle size={18} className="motion-safe:animate-spin" aria-hidden="true" /></> : (
              <>Calculate shipping <ArrowRight size={18} className="transition-transform motion-safe:group-hover:translate-x-1" aria-hidden="true" /></>
            )}
          </button>
          {error && <p role="alert" className="mt-3 text-sm leading-relaxed text-caution">{error}</p>}
        </fieldset>
      </form>

      <div ref={results} className={styles.panel + " flex min-w-0 scroll-mt-20 scroll-mb-4 flex-col justify-between gap-5 rounded-3xl p-5 text-white sm:p-8"}>
        <h2 className="text-xl font-medium tracking-tight">Estimated base postage</h2>
        <ParcelRoute pickup={stop(pins.pickup)} delivery={stop(pins.delivery)} calculated={!!estimate} />
        <div role="status" aria-atomic="true">
          <p className="mb-3 text-sm leading-relaxed text-white/80">
            {estimate
              ? `${estimate.pickupStates.join(" / ")} → ${estimate.deliveryStates.join(" / ")} · ${weight} g`
              : "Enter both PIN codes and the weight to compare rates."}
          </p>
          <ul className="grid gap-3">
            {services.map(({ name, id, icon: Icon }, index) => (
              <li key={id} className="flex flex-wrap items-center gap-x-2 gap-y-1 rounded-xl border border-white/15 bg-white/8 p-3 sm:gap-x-3 sm:px-4">
                <Icon size={19} className="text-[#b1d2ff]" aria-hidden="true" />
                <a href={postageSources[id]} className="text-sm font-medium hover:underline sm:text-[15px]">{name}</a>
                <span key={estimate ? "rate" : "waiting"} className="ml-auto text-xl font-medium tracking-tight tabular-nums motion-safe:animate-[rise_420ms_var(--ease-standard)_both]" style={{ animationDelay: index * 100 + "ms" }}>
                  {estimate ? formatRate(estimate[id]) : "—"}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <p className="text-sm leading-relaxed text-white/70">Rates exclude GST and optional services. A range covers possible postal zones for your route.</p>
      </div>
    </div>
  );
}
