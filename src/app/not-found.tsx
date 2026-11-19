import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#f7faff] px-6">
      <div className="max-w-md text-center">
        <p className="text-xs font-bold uppercase tracking-[.2em] text-blue-700">404 · Page not found</p>
        <h1 className="mt-5 text-4xl font-semibold tracking-tight text-[#07152d]">This page has moved on.</h1>
        <p className="mt-4 text-sm leading-7 text-slate-600">The page you are looking for may have moved or is no longer available.</p>
        <Link href="/" className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-blue-700 px-5 text-sm font-semibold text-white hover:bg-blue-800"><ArrowLeft size={15}/> Back to home</Link>
      </div>
    </main>
  );
}