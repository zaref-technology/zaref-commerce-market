import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";

const points = [
  "A clearer view of your commerce",
  "Tools that work together",
  "Room to grow at your pace",
];

const chartBars = [30, 44, 36, 58, 48, 70, 61, 88, 74, 100, 82, 94];

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#f7faff]">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_20%,rgba(59,130,246,.13),transparent_38%),radial-gradient(ellipse_at_10%_80%,rgba(14,165,233,.08),transparent_32%)]" />

      <div className="mx-auto grid max-w-[1240px] items-center gap-14 px-5 pb-20 pt-20 sm:px-8 sm:pb-28 sm:pt-28 lg:grid-cols-[1.04fr_.96fr] lg:gap-10">
        <div className="max-w-[650px]">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[.14em] text-blue-700 shadow-sm">
            <span className="size-1.5 rounded-full bg-blue-600" />
            Commerce, made clearer
          </div>

          <h1 className="mt-7 text-[clamp(2.8rem,6.1vw,5.35rem)] font-semibold leading-[.99] tracking-[-.075em] text-[#07152d]">
            Build your business.
            <span className="mt-2 block text-blue-700">Bring commerce together.</span>
          </h1>

          <p className="mt-7 max-w-[540px] text-base leading-8 text-slate-600 sm:text-[17px]">
            A considered commerce platform for businesses ready to create a stronger online presence and manage their next stage of growth.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/features"
              className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-blue-700 px-7 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(29,78,216,.2)] transition-all hover:-translate-y-0.5 hover:bg-blue-800"
            >
              Explore features <ArrowUpRight size={17} />
            </Link>
            <Link
              href="https://merchant.zaref.in/login"
              className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-7 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Merchant login <ArrowRight size={16} />
            </Link>
          </div>

          <ul className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6">
            {points.map((point) => (
              <li key={point} className="inline-flex items-center gap-2 text-xs font-medium text-slate-500">
                <span className="grid size-4 place-items-center rounded-full bg-blue-100 text-blue-700">
                  <Check size={10} strokeWidth={3} />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[570px]">
          <div className="absolute -inset-7 rounded-[42px] bg-blue-200/30 blur-3xl" />

          <div className="relative overflow-hidden rounded-[26px] border border-white bg-white p-3 shadow-[0_32px_90px_rgba(15,38,78,.16)] sm:rounded-[30px] sm:p-4">
            <div className="flex items-center justify-between border-b border-slate-100 px-2 pb-4 pt-1">
              <div className="flex gap-2" aria-hidden="true">
                <span className="size-2 rounded-full bg-[#ff6b63]" />
                <span className="size-2 rounded-full bg-[#f6c65b]" />
                <span className="size-2 rounded-full bg-[#48bd83]" />
              </div>
              <span className="text-[10px] font-medium tracking-wide text-slate-400">
                WORKSPACE PREVIEW
              </span>
              <span className="size-5 rounded-full bg-slate-100" />
            </div>

            <div className="grid grid-cols-[1fr_1.2fr] gap-3 p-2 pt-5 sm:gap-4 sm:p-4">
              <div className="space-y-3">
                <div className="rounded-2xl bg-[#f5f8ff] p-4">
                  <p className="text-[10px] text-slate-500">Workspace</p>
                  <p className="mt-2 text-sm font-semibold text-slate-800">Your business</p>
                  <div className="mt-4 h-1.5 rounded-full bg-blue-100">
                    <div className="h-1.5 w-3/4 rounded-full bg-blue-600" />
                  </div>
                  <p className="mt-2 text-[9px] text-slate-400">A clearer way to stay organised</p>
                </div>

                <div className="rounded-2xl border border-slate-100 p-4">
                  <div className="flex justify-between">
                    <span className="text-[10px] text-slate-500">Store setup</span>
                    <span className="text-[9px] font-semibold text-emerald-600">In progress</span>
                  </div>
                  <div className="mt-3 space-y-2.5">
                    {[1, 2, 3].map((item, index) => (
                      <div key={item} className="flex items-center gap-2">
                        <span className={"grid size-4 place-items-center rounded-full " + (index < 2 ? "bg-emerald-50 text-emerald-600" : "bg-slate-100 text-slate-400")}>
                          {index < 2 ? <Check size={9} /> : <span className="size-1 rounded-full bg-current" />}
                        </span>
                        <span className="h-1.5 flex-1 rounded-full bg-slate-100" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="rounded-2xl bg-[#07152d] p-4 text-white sm:p-5">
                  <p className="text-[10px] text-slate-400">Illustrative interface</p>
                  <p className="mt-2 text-lg font-semibold tracking-tight sm:text-2xl">Built around your workflow.</p>
                  <div className="mt-6 flex h-20 items-end gap-1.5" aria-hidden="true">
                    {chartBars.map((height, index) => (
                      <span
                        key={index}
                        style={{ height: height + "%" }}
                        className="flex-1 rounded-t-sm bg-gradient-to-t from-blue-700 to-sky-300/90"
                      />
                    ))}
                  </div>
                  <div className="mt-2 flex justify-between text-[8px] text-slate-500">
                    <span>Start</span>
                    <span>Build</span>
                    <span>Grow</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {["bg-blue-50", "bg-emerald-50"].map((background) => (
                    <div key={background} className="rounded-2xl border border-slate-100 p-3">
                      <span className={"block size-6 rounded-lg " + background} />
                      <span className="mt-3 block h-1.5 w-12 rounded-full bg-slate-200" />
                      <span className="mt-2 block h-1 w-16 rounded-full bg-slate-100" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mx-2 mb-2 flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-3">
              <div>
                <p className="text-[10px] font-semibold text-slate-700">One place to move forward</p>
                <p className="mt-0.5 text-[9px] text-slate-400">A workspace shaped around your business</p>
              </div>
              <span className="grid size-8 place-items-center rounded-full bg-blue-700 text-white">
                <ArrowUpRight size={14} />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
