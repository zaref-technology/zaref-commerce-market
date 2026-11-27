import { cn } from "@/lib/utils";

/** The four fulfilment stages a ZAREF order moves through. */
export const ORDER_STAGES = ["Placed", "Packed", "Dispatched", "Delivered"] as const;

interface OrderTrackProps {
  /** Index of the stage the order is at. */
  current: number;
  /** Dark surfaces use the lighter accent. */
  tone?: "light" | "dark";
  /** Hide the stage names, for tight rows. */
  compact?: boolean;
  className?: string;
}

/**
 * The signature detail: the order's own fulfilment track, with the stage it is at in the accent.
 * Used only where an order is shown.
 */
export function OrderTrack({ current, tone = "light", compact = false, className }: OrderTrackProps) {
  const dark = tone === "dark";
  return (
    <ol
      aria-label={`Order status: ${ORDER_STAGES[current]}`}
      className={cn("grid grid-cols-4", compact ? "w-24 gap-1" : "gap-2", className)}
    >
      {ORDER_STAGES.map((stage, index) => {
        const done = index <= current;
        return (
          <li key={stage} className="min-w-0" aria-current={index === current ? "step" : undefined}>
            <span
              className={cn(
                "block rounded-full",
                compact ? "h-1" : "h-1.5",
                done ? (dark ? "bg-night-accent" : "bg-accent") : dark ? "bg-night-3" : "bg-raised",
                index === current && !compact && (dark ? "shadow-[0_0_0_3px_rgba(111,160,255,.18)]" : "shadow-[0_0_0_3px_rgba(0,80,240,.12)]"),
              )}
            />
            {!compact && (
              <span
                className={cn(
                  "mt-2 block truncate text-xs leading-4",
                  index === current ? (dark ? "text-night-ink" : "text-ink") : dark ? "text-night-ink-3" : "text-ink-3",
                )}
              >
                {stage}
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
