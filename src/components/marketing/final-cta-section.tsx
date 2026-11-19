import Link from "next/link";
import { ArrowUpRight, Compass } from "lucide-react";

export function FinalCtaSection() {
  return (
    <section id="contact" className="scroll-mt-24 bg-white px-5 py-20 sm:px-8 sm:py-28">
      <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[28px] bg-[#07152d] px-7 py-14 sm:px-14 sm:py-20">
        <div className="pointer-events-none absolute -right-20 -top-36 size-[440px] rounded-full border border-blue-400/15"/>
        <div className="pointer-events-none absolute -right-4 -top-20 size-[310px] rounded-full border border-blue-400/15"/>
        <div className="pointer-events-none absolute -bottom-44 right-1/4 size-[360px] rounded-full bg-blue-700/25 blur-[90px]"/>
        <div className="relative max-w-[700px]">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-sky-300">Start with a conversation</p>
          <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-.055em] text-white sm:text-[48px]">Let’s understand your store before we talk about software.</h2>
          <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">Merchant access is currently set up with the ZAREF team. Explore the platform to understand its current capabilities, or sign in if your workspace is already active.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/features" className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-[#07152d] hover:bg-sky-50">Explore the platform <Compass size={15}/></Link>
            <Link href="https://merchant.zaref.in/login" className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/20 px-6 text-sm font-semibold text-white hover:bg-white/10">Merchant sign in <ArrowUpRight size={16}/></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
