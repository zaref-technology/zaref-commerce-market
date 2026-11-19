"use client";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { BrandLockup } from "@/components/brand/brand-lockup";
import { primaryNavigation } from "@/config/site";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-[1240px] items-center justify-between px-5 sm:px-8">
        <BrandLockup />
        <nav aria-label="Main navigation" className="hidden items-center gap-9 lg:flex">
          {primaryNavigation.map((item) => <Link key={item.href} href={item.href} className="text-[13px] font-medium text-slate-600 transition-colors hover:text-blue-700">{item.label}</Link>)}
        </nav>
        <div className="hidden items-center gap-5 lg:flex">
          <Link href="https://merchant.zaref.in/login" className="text-[13px] font-semibold text-slate-700 transition-colors hover:text-blue-700">Merchant login</Link>
          <Link href="https://merchant.zaref.in/login" className="inline-flex h-11 items-center gap-2 rounded-full bg-blue-700 px-5 text-[13px] font-semibold text-white shadow-[0_8px_20px_rgba(29,78,216,.18)] transition-all hover:-translate-y-0.5 hover:bg-blue-800">Open merchant app <ArrowUpRight size={15}/></Link>
        </div>
        <button type="button" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)} className="grid size-10 place-items-center rounded-full border border-slate-200 text-slate-700 lg:hidden">
          {menuOpen ? <X size={19}/> : <Menu size={19}/>}
        </button>
      </div>
      {menuOpen && (
        <nav aria-label="Mobile navigation" className="border-t border-slate-100 bg-white px-5 py-5 lg:hidden">
          <div className="mx-auto flex max-w-[1240px] flex-col gap-1">
            {primaryNavigation.map((item) => <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="rounded-xl px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50">{item.label}</Link>)}
            <Link href="https://merchant.zaref.in/login" className="mt-2 flex items-center justify-center gap-2 rounded-full bg-blue-700 px-4 py-3 text-sm font-semibold text-white">Merchant login <ArrowUpRight size={15}/></Link>
          </div>
        </nav>
      )}
    </header>
  );
}