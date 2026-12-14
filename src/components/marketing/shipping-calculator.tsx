"use client";

import { Box, Gauge } from "lucide-react";
import { useState } from "react";
import { estimatePostage, postageSources, postageZones } from "@/lib/shipping";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});
const fieldClass = "mt-2 h-12 w-full rounded-xl border border-line-strong bg-page px-3 text-base text-ink";

export function ShippingCalculator() {
  const [weight, setWeight] = useState("500");
  const [zone, setZone] = useState(1);
  const estimate = estimatePostage(Number(weight), zone);
  const services = [
    { name: "India Post Parcel", amount: estimate?.parcel, icon: Box, url: postageSources.parcel },
    { name: "Speed Post Parcel", amount: estimate?.speed, icon: Gauge, url: postageSources.speed },
  ];

  return (
    <div className="grid overflow-hidden rounded-3xl border border-line-strong bg-card md:grid-cols-[1fr_1.12fr]">
      <fieldset className="min-w-0 p-5 sm:p-8">
        <legend className="sr-only">Parcel details</legend>
        <h2 className="text-xl font-medium tracking-tight text-ink">Parcel details</h2>
        <label htmlFor="parcel-weight" className="mt-6 block text-sm font-medium">Chargeable weight (g)</label>
        <input
          id="parcel-weight"
          className={fieldClass}
          type="number"
          min={1}
          max={35000}
          step={1}
          inputMode="numeric"
          value={weight}
          aria-invalid={!estimate}
          aria-describedby="parcel-weight-help"
          onChange={(event) => setWeight(event.target.value)}
        />
        <p id="parcel-weight-help" className="mt-2 text-sm leading-relaxed text-ink-2">Enter 1 to 35,000 whole grams. Use the higher of packed and volumetric weight.</p>
        <label htmlFor="parcel-zone" className="mt-6 block text-sm font-medium">India Post rate zone</label>
        <select id="parcel-zone" value={zone} className={fieldClass} onChange={(event) => setZone(Number(event.target.value))}>
          {postageZones.map((name, index) => <option key={name} value={index}>{name}</option>)}
        </select>
        <a href={postageSources.pincode} className="mt-3 inline-block text-sm text-accent underline underline-offset-4">
          Check postage using PIN codes on India Post
        </a>
      </fieldset>

      <div className="why-panel p-5 text-white sm:p-8">
        <h2 className="text-xl font-medium tracking-tight">Estimated base postage</h2>
        <p className="mt-2 text-sm text-white/75">Domestic retail rates before GST and extras.</p>
        <ul className="mt-5 grid gap-3">
          {services.map(({ name, amount, icon: Icon, url }) => (
            <li key={name} className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/8 p-3 sm:p-4">
              <Icon size={21} className="shrink-0 text-night-accent" aria-hidden="true" />
              <a href={url} className="text-sm font-medium hover:underline sm:text-[15px]">{name}</a>
              <span className="ml-auto shrink-0 text-xl font-medium tabular-nums">{amount === undefined ? "—" : currency.format(amount)}</span>
            </li>
          ))}
        </ul>
        <p className="sr-only" role="status">
          {estimate ? `For ${postageZones[zone]}, Parcel costs ${currency.format(estimate.parcel)} and Speed Post costs ${currency.format(estimate.speed)} before GST.` : "Enter a valid chargeable weight to calculate postage."}
        </p>
        <p className="mt-5 text-sm leading-relaxed text-white/75">Confirm your route, parcel eligibility and final amount with India Post before booking.</p>
      </div>
    </div>
  );
}
