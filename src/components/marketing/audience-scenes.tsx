import type { ReactNode } from "react";
import { Check, FileSpreadsheet, Globe, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

/*
 * One small piece of the real workspace for each kind of business, in one shared style.
 * Wording follows the merchant app: theme names, "Import products", and the four team roles.
 * DealerScene and CustomScene illustrate work the ZAREF team builds with a merchant, not screens in the merchant app.
 */

function Frame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl border border-line bg-page p-4 sm:p-5", className)}>
      {children}
    </div>
  );
}

const themes = [
  { name: "Atelier", colors: ["#f4efe6", "#2b2622"] },
  { name: "Heritage", colors: ["#7a2e1f", "#e9d6b4"] },
  { name: "Noir", colors: ["#111111", "#f2f2f2"] },
  { name: "Bloom", colors: ["#f6d9df", "#7d3b4f"] },
  { name: "Sage", colors: ["#dfe6d8", "#3f5a45"] },
];

/** A store at its own address, with the theme being chosen. */
export function BrandScene({ className }: { className?: string }) {
  return (
    <Frame className={className}>
      <div className="w-full overflow-hidden rounded-xl border border-line-strong bg-card">
        <div className="flex h-9 items-center gap-2 border-b border-line px-3">
          <span className="flex h-6 flex-1 items-center gap-1.5 rounded-md bg-raised px-2 font-mono text-[11px] text-ink-2">
            <Lock size={11} strokeWidth={2} aria-hidden="true" />
            korahandloom.in
          </span>
          <Globe size={14} strokeWidth={1.5} className="text-ink-3" aria-hidden="true" />
        </div>
        <div className="p-4">
          <p className="text-xs text-ink-3">Theme</p>
          <ul className="mt-2.5 grid grid-cols-5 gap-2">
            {themes.map((theme) => {
              const chosen = theme.name === "Heritage";
              return (
                <li key={theme.name}>
                  <span className={cn("block aspect-[3/4] overflow-hidden rounded-md", chosen ? "ring-2 ring-accent ring-offset-2 ring-offset-card" : "ring-1 ring-line-strong")}>
                    <span className="block h-3/5" style={{ background: theme.colors[0] }} />
                    <span className="block h-2/5" style={{ background: theme.colors[1] }} />
                  </span>
                  <span className={cn("mt-2 block truncate text-center text-[11px]", chosen ? "text-ink" : "text-ink-3")}>{theme.name}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </Frame>
  );
}

const imported = [
  { name: "Handloom cotton kurta", price: "₹1,899", stock: "14" },
  { name: "Block-print dupatta", price: "₹450", stock: "31" },
  { name: "Ikat cushion cover", price: "₹699", stock: "22" },
];

/** A product sheet coming in as a catalogue. */
export function RetailScene({ className }: { className?: string }) {
  return (
    <Frame className={className}>
      <div className="w-full rounded-xl border border-line-strong bg-card p-4">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-medium text-ink">Import products</p>
          <p className="font-mono text-[11px] tabular-nums text-ink-3">180 of 248</p>
        </div>
        <div className="mt-3 flex items-center gap-2 text-xs text-ink-2">
          <FileSpreadsheet size={14} strokeWidth={1.5} className="shrink-0 text-ink-3" aria-hidden="true" />
          <span className="truncate">kora-products.xlsx</span>
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-raised" role="img" aria-label="Import 73% done">
          <div className="h-full w-[73%] rounded-full bg-accent" />
        </div>
        <ul className="mt-4 divide-y divide-line border-t border-line">
          {imported.map((product) => (
            <li key={product.name} className="flex h-9 items-center justify-between gap-3 text-xs">
              <span className="truncate text-ink">{product.name}</span>
              <span className="flex shrink-0 gap-4 font-mono tabular-nums text-ink-2">
                <span>{product.price}</span>
                <span className="w-6 text-right text-ink-3">{product.stock}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Frame>
  );
}

const members = [
  { initials: "SK", name: "Sana Khan", role: "Owner" },
  { initials: "RV", name: "Rahul Verma", role: "Manager" },
  { initials: "MI", name: "Meera Iyer", role: "Editor", selected: true },
  { initials: "AN", name: "Arjun Nair", role: "Viewer" },
];

/** The team, each person with one role. */
export function TeamScene({ className }: { className?: string }) {
  return (
    <Frame className={className}>
      <div className="w-full rounded-xl border border-line-strong bg-card p-4">
        <ul className="space-y-1">
          {members.map((member) => (
            <li key={member.name} className={cn("flex h-8 items-center gap-2.5 rounded-lg px-2 text-xs", member.selected && "bg-raised")}>
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-raised text-[10px] font-medium text-ink-2">{member.initials}</span>
              <span className="flex-1 truncate text-ink">{member.name}</span>
              <span className={cn("rounded-md px-1.5 py-0.5", member.selected ? "bg-accent-soft text-accent" : "text-ink-3")}>{member.role}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 border-t border-line pt-3 text-xs leading-5 text-ink-2">Editor: products and stock. Can see orders but not pack, ship or cancel them.</p>
      </div>
    </Frame>
  );
}

const dealerLines = [
  { name: "Linen shirt", quantity: "120", total: "50,400" },
  { name: "Canvas tote", quantity: "80", total: "14,400" },
  { name: "Cushion cover", quantity: "60", total: "9,600" },
];

/** A dealer's bulk order at their own prices. */
export function DealerScene({ className }: { className?: string }) {
  return (
    <Frame className={className}>
      <div className="w-full rounded-xl border border-line-strong bg-card p-4">
        <div className="flex items-center justify-between gap-3">
          <p className="truncate text-sm font-medium text-ink">Northside Retail</p>
          <span className="shrink-0 rounded-md bg-accent-soft px-1.5 py-0.5 text-xs text-accent">Dealer prices</span>
        </div>
        <ul className="mt-4 divide-y divide-line border-t border-line">
          {dealerLines.map((line) => (
            <li key={line.name} className="flex h-9 items-center justify-between gap-3 text-xs">
              <span className="truncate text-ink">{line.name}</span>
              <span className="flex shrink-0 gap-4 font-mono tabular-nums text-ink-2">
                <span className="text-ink-3">{line.quantity}</span>
                <span className="w-12 text-right">{line.total}</span>
              </span>
            </li>
          ))}
        </ul>
        <p className="flex h-9 items-center justify-between border-t border-line-strong text-xs font-medium text-ink">
          Total <span className="font-mono tabular-nums">74,400</span>
        </p>
      </div>
    </Frame>
  );
}

const links = [
  { name: "Dealer portal", note: "Orders in" },
  { name: "Warehouse", note: "Stock updated" },
  { name: "Accounts", note: "Invoice sent" },
  { name: "Mobile app", note: "Owner notified" },
];

/** Systems built around one business, passing an order along. */
export function CustomScene({ className }: { className?: string }) {
  return (
    <Frame className={className}>
      <div className="w-full rounded-xl border border-line-strong bg-card p-4">
        <p className="text-sm font-medium text-ink">Your workflow</p>
        <ul className="mt-3 space-y-1.5">
          {links.map((link) => (
            <li key={link.name} className="flex h-9 items-center gap-2.5 rounded-lg bg-raised px-3 text-xs">
              <Check size={14} strokeWidth={1.75} className="shrink-0 text-accent" aria-hidden="true" />
              <span className="flex-1 truncate text-ink">{link.name}</span>
              <span className="text-ink-3">{link.note}</span>
            </li>
          ))}
        </ul>
      </div>
    </Frame>
  );
}
