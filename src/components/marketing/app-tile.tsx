import Image from "next/image";
import type { IntegrationApp } from "@/data/integrations";
import { cn } from "@/lib/utils";

interface AppTileProps {
  app: IntegrationApp;
  /** Tile edge in pixels. */
  size?: number;
  className?: string;
}

/** An app's square logo tile. Small or transparent logos sit padded on white; apps without a logo show their initials. */
export function AppTile({ app, size = 64, className }: AppTileProps) {
  const radius = Math.round(size * 0.22);
  const box = cn("relative block shrink-0 overflow-hidden shadow-[inset_0_0_0_1px_var(--line-strong)]", className);
  if (!app.logo) {
    const initials = app.name.split(/\s+/).map((word) => word[0]).join("").slice(0, 2).toUpperCase();
    return (
      <span className={cn(box, "grid place-items-center bg-raised font-medium text-ink-2")} style={{ width: size, height: size, borderRadius: radius, fontSize: size * 0.3 }} aria-hidden="true">
        {initials}
      </span>
    );
  }
  return (
    <span className={cn(box, app.padLogo && "bg-white")} style={{ width: size, height: size, borderRadius: radius }}>
      <Image
        src={app.logo}
        alt={`${app.name} logo`}
        width={size * 2}
        height={size * 2}
        className={cn("size-full", app.padLogo ? "object-contain p-[18%]" : "object-cover")}
      />
    </span>
  );
}
