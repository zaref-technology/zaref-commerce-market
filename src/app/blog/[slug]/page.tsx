import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { FinalCtaSection } from "@/components/marketing/final-cta-section";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { posts } from "@/data/posts";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return posts.find((post) => post.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await find(params);
  if (!post) return {};
  const url = `${siteConfig.url}/blog/${post.slug}`;
  const title = `${post.title} | ${siteConfig.name}`;
  const images = [siteConfig.url + post.image];
  return {
    title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: { type: "article", siteName: siteConfig.name, locale: siteConfig.locale, title, description: post.description, url, images, publishedTime: post.date },
    twitter: { card: "summary_large_image", title, description: post.description, images },
  };
}

export default async function PostPage({ params }: Props) {
  const post = await find(params);
  if (!post) notFound();
  const url = `${siteConfig.url}/blog/${post.slug}`;
  const publisher = { "@id": `${siteConfig.url}/#organization` };
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", ...publisher, name: siteConfig.company.name, url: siteConfig.company.url },
      { "@type": "BlogPosting", headline: post.title, description: post.description, datePublished: post.date, image: siteConfig.url + post.image, mainEntityOfPage: url, author: publisher, publisher, inLanguage: "en-IN" },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.url}/` },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${siteConfig.url}/blog` },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ] },
    ],
  };
  const date = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(post.date));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <SiteHeader />
      <main>
        <article className="mx-auto max-w-[46rem] px-4 py-14 sm:px-8 sm:py-20">
          <p className="text-sm text-ink-3"><Link href="/blog" className="hover:text-ink">Blog</Link>, {post.topic}</p>
          <h1 className="mt-4 text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.04] font-medium tracking-[-.045em] text-balance text-ink">{post.title}</h1>
          <p className="mt-5 text-sm text-ink-3">By the ZAREF team, {date}</p>
          <div className="relative mt-9 aspect-[16/9] overflow-hidden rounded-3xl bg-raised">
            <Image src={post.image} alt="" fill priority sizes="(min-width: 768px) 46rem, 100vw" className="object-cover" />
          </div>
          <div className="why-panel mt-8 rounded-3xl p-6 text-white sm:p-8">
            <p className="text-sm text-white/75">Short answer</p>
            <p className="mt-2 text-xl leading-[1.5] tracking-[-.01em]">{post.answer}</p>
          </div>
          {post.sections.map((section) => (
            <section key={section.title} className="mt-14">
              <h2 className="text-[clamp(1.625rem,3vw,2.125rem)] leading-[1.15] font-medium tracking-[-.03em] text-ink">{section.title}</h2>
              {section.paragraphs?.map((text) => <p key={text} className="mt-4 text-[17px] leading-8 text-ink-2">{text}</p>)}
              {section.table && (
                <table className="mt-6 w-full border-collapse text-left text-[15px]">
                  <tbody>
                    {section.table.map(([label, value]) => (
                      <tr key={label} className="border-t border-line last:border-b last:font-medium">
                        <th scope="row" className="py-3.5 pr-4 font-normal text-ink-2">{label}</th>
                        <td className="py-3.5 text-right text-ink tabular-nums">{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              {section.messages && (
                <dl className="mt-6 space-y-4">
                  {section.messages.map(({ label, text }) => (
                    <div key={label} className="rounded-3xl border border-line-strong bg-card p-5 sm:p-6">
                      <dt className="text-sm text-ink-3">{label}</dt>
                      <dd className="mt-3 w-fit max-w-[90%] rounded-2xl rounded-tl-sm bg-[#d9fdd3] px-4 py-3 text-base leading-7 text-[#111b21]">{text}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {section.list && (
                <ul className="mt-5 border-t border-line">
                  {section.list.map((item) => <li key={item} className="border-b border-line py-3.5 text-[17px] leading-7 text-ink">{item}</li>)}
                </ul>
              )}
            </section>
          ))}
          <Link href={post.next.href} className={buttonVariants({ size: "lg" }) + " mt-14"}>{post.next.label} <ArrowRight size={18} aria-hidden="true" /></Link>
          <nav aria-label="More guides" className="mt-16 border-t border-line-strong pt-8">
            <h2 className="text-sm text-ink-3">More guides</h2>
            <ul className="mt-3">
              {posts.filter((item) => item.slug !== post.slug).slice(0, 3).map((item) => (
                <li key={item.slug} className="border-b border-line">
                  <Link href={`/blog/${item.slug}`} className="flex min-h-14 items-center justify-between gap-4 py-3 text-[17px] text-ink hover:text-accent">{item.title}<ArrowRight size={18} strokeWidth={1.5} className="shrink-0 text-ink-3" aria-hidden="true" /></Link>
                </li>
              ))}
            </ul>
          </nav>
        </article>
        <FinalCtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
