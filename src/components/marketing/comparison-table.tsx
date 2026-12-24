import type { ReactNode } from "react";

export type ComparisonRow = readonly [label: string, zaref: string, other: string];

/** ZAREF beside one other platform, line by line, with where the other platform's details came from. */
export function ComparisonTable({ other, rows, source }: { other: string; rows: readonly ComparisonRow[]; source: ReactNode }) {
  return (
    <section aria-labelledby="side-by-side" className="border-t border-line py-20 sm:py-28">
      <div className="mx-auto max-w-310 px-4 sm:px-8">
        <h2 id="side-by-side" className="text-[clamp(1.875rem,3.4vw,2.625rem)] font-normal leading-[1.12] tracking-[-.025em] text-ink">Side by side</h2>
        <table className="mt-10 w-full table-fixed border-collapse text-left text-sm sm:text-[15px]">
          <caption className="sr-only">ZAREF Commerce compared with {other}</caption>
          <thead>
            <tr className="border-b border-line-strong">
              <th scope="col" className="h-12 w-[32%] pr-3 font-normal text-ink-3">What matters</th>
              <th scope="col" className="h-12 pr-3 font-medium text-ink">ZAREF Commerce</th>
              <th scope="col" className="h-12 font-medium text-ink">{other}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, zaref, theirs]) => (
              <tr key={label} className="border-b border-line">
                <th scope="row" className="py-4 pr-3 font-normal leading-6 text-ink-2">{label}</th>
                <td className="py-4 pr-3 font-medium leading-6 text-ink">{zaref}</td>
                <td className="py-4 leading-6 text-ink-2">{theirs}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-5 text-sm leading-6 text-ink-3">{source}</p>
      </div>
    </section>
  );
}
