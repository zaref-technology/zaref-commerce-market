import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { PageHero } from "@/components/marketing/page-hero";
import { legal, legalPages, legalReady, type LegalPath } from "@/config/legal";
import { siteConfig } from "@/config/site";

export type LegalSection = Readonly<{ title: string; text: ReactNode }>;

export function legalMetadata(path: LegalPath): Metadata {
  const { title, description } = legalPages[path];
  return { title, description, alternates: { canonical: siteConfig.url + path } };
}

export function LegalPage({ heading, sections }: { heading: string; sections: readonly LegalSection[] }) {
  if (!legalReady) notFound();
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero label="Legal" title={heading} lead={`Last updated ${legal.updated}`} />
        <div className="mx-auto max-w-310 px-4 py-16 sm:px-8 sm:py-20">
          <div className="max-w-[44rem] divide-y divide-line">
            {sections.map(({ title, text }) => (
              <section key={title} className="py-8 first:pt-0">
                <h2 className="text-2xl font-medium tracking-[-.015em] text-ink">{title}</h2>
                <p className="mt-3 text-base leading-7 text-ink-2">{text}</p>
              </section>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
