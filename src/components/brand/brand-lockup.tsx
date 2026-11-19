import Image from "next/image";
import Link from "next/link";

interface BrandLockupProps {
  inverse?: boolean;
  compact?: boolean;
}

export function BrandLockup({ inverse = false, compact = false }: BrandLockupProps) {
  return (
    <Link href="/" aria-label="ZAREF Commerce home" className="inline-flex w-fit items-center">
      <Image
        src={inverse ? "/brand/zaref-logo-light.png" : "/brand/zaref-logo.png"}
        alt="ZAREF Commerce"
        width={640}
        height={202}
        priority
        className={compact ? "h-9 w-auto object-contain" : "h-10 w-auto object-contain sm:h-11"}
      />
    </Link>
  );
}
