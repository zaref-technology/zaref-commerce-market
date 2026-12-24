import { Plus } from "lucide-react";
import type { ReactNode } from "react";

export type Question = Readonly<{ question: string; answer: ReactNode }>;

/** Questions about one page, in the same style as the homepage FAQ. */
export function QuestionList({ title = "Common questions", items }: { title?: string; items: readonly Question[] }) {
  return (
    <section aria-labelledby="questions-title" className="border-t border-line py-20 sm:py-28">
      <div className="mx-auto grid max-w-310 gap-12 px-4 sm:px-8 lg:grid-cols-12">
        <h2 id="questions-title" className="text-[clamp(1.875rem,3.4vw,2.625rem)] font-normal leading-[1.12] tracking-[-.025em] text-ink lg:col-span-4">{title}</h2>
        <div className="border-t border-line-strong lg:col-span-8">
          {items.map(({ question, answer }) => (
            <details key={question} className="group border-b border-line">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-left text-base font-medium text-ink marker:content-none [&::-webkit-details-marker]:hidden">
                {question}
                <Plus size={18} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-ink-3 transition-transform duration-200 ease-[var(--ease-standard)] group-open:rotate-45" />
              </summary>
              <p className="max-w-[40rem] pb-6 pr-10 text-[15px] leading-7 text-ink-2">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
