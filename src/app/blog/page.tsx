import Image from "next/image";
import Link from "next/link";
import { PageSchema } from "@/components/page-schema";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { FinalCtaSection } from "@/components/marketing/final-cta-section";
import { PageHero } from "@/components/marketing/page-hero";
import { pageMetadata } from "@/config/pages";
import { posts } from "@/data/posts";

export const metadata = pageMetadata("/blog");

export default function BlogPage() {
  return (
    <>
      <PageSchema path="/blog" />
      <SiteHeader />
      <main>
        <PageHero label="Blog" title="Selling online, explained simply" lead="Short guides you can use today." />
        <ul className="mx-auto grid max-w-310 gap-x-6 gap-y-14 px-4 py-16 sm:px-8 sm:py-20 md:grid-cols-3">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="group block">
                <span className="relative block aspect-[4/3] overflow-hidden rounded-3xl bg-raised">
                  <Image src={post.image} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover duration-700 ease-standard motion-safe:transition-transform motion-safe:group-hover:scale-105" />
                </span>
                <span className="mt-5 block text-sm text-ink-3">{post.topic}</span>
                <h2 className="mt-2 text-2xl leading-[1.15] font-medium tracking-[-.03em] text-ink">{post.title}</h2>
              </Link>
            </li>
          ))}
        </ul>
        <FinalCtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
