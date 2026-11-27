import Link from "next/link";
import { BrandLockup } from "@/components/brand/brand-lockup";
import { OrderTrack } from "@/components/marketing/order-track";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-page px-4">
      <div className="w-full max-w-md">
        <BrandLockup compact />
        <p className="mt-12 font-mono text-sm text-ink-3">404</p>
        <h1 className="mt-3 text-4xl font-medium tracking-[-.025em] text-ink">This page did not arrive</h1>
        <p className="mt-4 text-[15px] leading-7 text-ink-2">The page you are looking for may have moved or is no longer available.</p>
        <OrderTrack current={2} className="mt-8 max-w-xs" />
        <Link href="/" className={buttonVariants({ className: "mt-10" })}>Back to home</Link>
      </div>
    </main>
  );
}
