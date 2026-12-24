import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { PageSchema } from "@/components/page-schema";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { FinalCtaSection } from "@/components/marketing/final-cta-section";
import { QuestionList } from "@/components/marketing/question-list";
import { buttonVariants } from "@/components/ui/button";
import { pageMetadata } from "@/config/pages";
import { startAction } from "@/config/site";
import { industries } from "@/data/industries";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => industries.map(({ slug }) => ({ slug }));

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return industries.find((item) => item.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const industry = await find(params);
  return industry ? pageMetadata(industry.path) : {};
}

export default async function IndustryPage({ params }: Props) {
  const industry = await find(params);
  if (!industry) notFound();
  const { path, name, title, lead, store, gains, points, questions } = industry;

  return (
    <>
      <PageSchema path={path} />
      <SiteHeader />
      <main>
        <section className="overflow-hidden">
          <div className="mx-auto grid max-w-310 items-center gap-12 px-4 py-14 sm:px-8 sm:py-20 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="rise text-sm text-ink-3">{name}</p>
              <h1 className="rise mt-4 text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[1.02] font-medium tracking-[-.045em] text-balance text-ink [--i:1]">{title}</h1>
              <p className="rise mt-6 max-w-[32rem] text-lg leading-[1.6] text-ink-2 [--i:2]">{lead}</p>
              <div className="rise mt-8 flex flex-col gap-3 sm:flex-row [--i:3]">
                <Link href={startAction.href} className={buttonVariants({ size: "lg" })}>{startAction.label}</Link>
                <Link href="/contact" className={buttonVariants({ variant: "secondary", size: "lg" })}>Talk to our team</Link>
              </div>
            </div>
            <figure className="lg:col-span-5 lg:col-start-8">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-raised">
                <Image src={store.photo} alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" priority className="object-cover" />
                <Image src={store.phone} alt={`${store.name} store on a phone`} width={780} height={1220} sizes="240px" className="absolute right-[7%] -bottom-[6%] h-auto w-[47%] rounded-3xl border-[6px] border-black shadow-2xl motion-safe:animate-[rise_700ms_var(--ease-standard)_300ms_both]" />
              </div>
              <figcaption className="mt-3 text-sm text-ink-3">{store.name}, a sample store on ZAREF Commerce</figcaption>
            </figure>
          </div>
        </section>

        <section aria-label="What you gain" className="border-t border-line py-20 sm:py-28">
          <div className="mx-auto max-w-310 px-4 sm:px-8">
            <ul className="grid gap-4 md:grid-cols-3">
              {gains.map((gain, index) => (
                <li key={gain.title} className={`flex min-h-72 flex-col justify-between rounded-3xl p-7 ${index === 0 ? "why-panel text-white" : "border border-line-strong bg-card text-ink"}`}>
                  <h2 className="text-[clamp(1.75rem,2.6vw,2.375rem)] leading-[1.06] font-medium tracking-[-.04em] text-balance">{gain.title}</h2>
                  <p className={`mt-10 text-base leading-7 ${index === 0 ? "text-white/80" : "text-ink-2"}`}>{gain.text}</p>
                </li>
              ))}
            </ul>
            <ul className="mt-12 grid gap-x-10 border-t border-line-strong sm:grid-cols-2">
              {points.map((point) => (
                <li key={point} className="flex min-h-14 items-center gap-3 border-b border-line text-base text-ink"><Check size={18} strokeWidth={1.75} className="shrink-0 text-accent" aria-hidden="true" />{point}</li>
              ))}
            </ul>
          </div>
        </section>
        <QuestionList items={questions} />
        <FinalCtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
