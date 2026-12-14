import { readFileSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import type { IntegrationApp } from "@/data/integrations";
import { cn } from "@/lib/utils";

interface AppTileProps {
  app: Pick<IntegrationApp, "name" | "logo" | "padLogo">;
  size: number;
  inline?: boolean;
  className?: string;
}

// The homepage is prerendered. Include its small featured marks in the HTML
// so even a fast scroll doesn't need a round trip for each logo.
function inlineLogo(path: string) {
  const mime = path.endsWith(".jpg") ? "image/jpeg" : "image/png";
  const bytes = readFileSync(join(process.cwd(), "public", path));
  return `data:${mime};base64,${bytes.toString("base64")}`;
}

export function AppTile({ app, size, inline, className }: AppTileProps) {
  const edge = `var(--app-size, ${size}px)`;
  const style = { width: edge, height: edge, borderRadius: "22%" };
  const box = cn("block shrink-0 overflow-hidden ring-1 ring-line", className);

  if (!app.logo) {
    const initials = app.name.split(/\s+/).map((word) => word[0]).join("").slice(0, 2).toUpperCase();
    return (
      <span className={cn(box, "grid place-items-center bg-raised font-medium text-ink-2")} style={{ ...style, fontSize: size * 0.3 }} aria-hidden="true">
        {initials}
      </span>
    );
  }
  return (
    <span className={cn(box, "bg-white")} style={style}>
      <Image
        src={inline ? inlineLogo(app.logo) : app.logo}
        unoptimized
        alt=""
        width={size}
        height={size}
        className={cn("size-full", app.padLogo ? "object-contain p-[18%]" : "object-cover")}
      />
    </span>
  );
}
