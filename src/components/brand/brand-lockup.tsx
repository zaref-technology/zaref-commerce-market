import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLockupProps {
  /** Always the light logo, for surfaces that stay dark in both themes (the footer). */
  inverse?: boolean;
  compact?: boolean;
}

/**
 * The ZAREF Commerce logo. Without `inverse` both versions are in the page and CSS shows the one drawn for the current
 * theme (see globals.css), so the right logo is there from the first paint, with no flash when the theme is read.
 */
export function BrandLockup({ inverse = false, compact = false }: BrandLockupProps) {
  const size = compact ? "h-8 w-auto object-contain" : "h-9 w-auto object-contain";
  const logo = (src: string, className?: string) => (
    <Image src={src} alt="ZAREF Commerce" width={640} height={202} priority className={cn(size, className)} />
  );
  return (
    <Link href="/" aria-label="ZAREF Commerce home" className="inline-flex w-fit items-center">
      {inverse ? logo("/brand/zaref-logo-light.png") : (
        <>
          {logo("/brand/zaref-logo-light.png", "only-dark")}
          {logo("/brand/zaref-logo.png", "only-light")}
        </>
      )}
    </Link>
  );
}
