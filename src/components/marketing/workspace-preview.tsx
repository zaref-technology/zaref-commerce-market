import { BarChart3, Boxes, ChevronDown, Download, LayoutDashboard, Package, Search, ShoppingBag, Store, TicketPercent, Users } from "lucide-react";
import { OrderTrack } from "@/components/marketing/order-track";
import { cn } from "@/lib/utils";

/*
 * An illustration of the merchant workspace's Orders screen, built in code from the app's real
 * vocabulary (stages, "Cash due", "Send to courier") with an example store and plausible orders.
 */

const nav = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Orders", icon: ShoppingBag, active: true, count: "12" },
  { label: "Products", icon: Package },
  { label: "Inventory", icon: Boxes },
  { label: "Customers", icon: Users },
  { label: "Website", icon: Store },
  { label: "Reports", icon: BarChart3 },
  { label: "Discounts", icon: TicketPercent },
];

const tabs = [
  { label: "All", count: "128", active: true },
  { label: "To pack", count: "6" },
  { label: "To dispatch", count: "4" },
  { label: "Cash due", count: "3" },
];

const orders = [
  { number: "1046", buyer: "Ananya Rao", city: "Bengaluru 560038", payment: "Cash due", stage: 1, total: "₹2,349", selected: true },
  { number: "1045", buyer: "Kabir Mehta", city: "Pune 411014", payment: "Paid", stage: 0, total: "₹1,180" },
  { number: "1044", buyer: "Fatima Shaikh", city: "Lucknow 226010", payment: "Paid", stage: 2, total: "₹3,860" },
  { number: "1043", buyer: "Rohan Das", city: "Kolkata 700029", payment: "Paid", stage: 3, total: "₹749" },
  { number: "1042", buyer: "Meera Iyer", city: "Chennai 600041", payment: "Cash due", stage: 2, total: "₹5,215" },
  { number: "1041", buyer: "Arjun Nair", city: "Kochi 682016", payment: "Paid", stage: 3, total: "₹1,640" },
];

const items = [
  { name: "Handloom cotton kurta", variant: "Indigo · M", price: "₹1,899" },
  { name: "Block-print dupatta", variant: "Rust", price: "₹450" },
];

function PaymentTag({ value }: { value: string }) {
  const due = value === "Cash due";
  return (
    <span className={cn("inline-flex h-6 items-center rounded-md px-2 text-xs", due ? "bg-caution-soft text-caution" : "bg-positive-soft text-positive")}>
      {value}
    </span>
  );
}

function Sidebar() {
  return (
    <aside className="hidden w-52 shrink-0 flex-col bg-night p-3 text-night-ink-2 lg:flex">
      <div className="flex h-10 items-center gap-2 rounded-lg px-2">
        <span className="grid size-6 place-items-center rounded-md bg-night-3 text-[11px] font-medium text-night-ink">K</span>
        <span className="truncate text-sm font-medium text-night-ink">Kora Handloom</span>
        <ChevronDown size={14} strokeWidth={1.5} className="ml-auto" />
      </div>
      <p className="mt-6 px-2 text-xs text-night-ink-3">Store</p>
      <ul className="mt-2 space-y-0.5">
        {nav.map(({ label, icon: Icon, active, count }) => (
          <li
            key={label}
            className={cn(
              "flex h-8 items-center gap-2.5 rounded-md px-2 text-[13px]",
              active && "bg-night-3 text-night-ink shadow-[inset_0_1px_0_rgba(255,255,255,.06)]",
            )}
          >
            <Icon size={16} strokeWidth={1.5} className="shrink-0" />
            {label}
            {count && <span className="ml-auto font-mono text-[11px] text-night-ink-2">{count}</span>}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex items-center gap-2 rounded-lg px-2 py-2 text-xs">
        <span className="size-1.5 rounded-full bg-[#6fd49b]" />
        Store is live
      </div>
    </aside>
  );
}

function OrderPanel() {
  return (
    <aside className="hidden w-[320px] shrink-0 flex-col border-l border-line p-5 xl:flex">
      <div className="flex items-baseline justify-between">
        <p className="text-base font-medium text-ink">Order #1046</p>
        <p className="font-mono text-xs text-ink-3">Today, 11:42</p>
      </div>
      <OrderTrack current={1} className="mt-5" />
      <div className="mt-6 border-t border-line pt-4">
        <p className="text-sm text-ink">Ananya Rao</p>
        <p className="mt-0.5 text-xs leading-5 text-ink-3">14 Jakkasandra Main Road, Koramangala, Bengaluru 560038</p>
      </div>
      <ul className="mt-4 space-y-3 border-t border-line pt-4">
        {items.map((item) => (
          <li key={item.name} className="flex items-start justify-between gap-3 text-sm">
            <span>
              <span className="block text-ink">{item.name}</span>
              <span className="block text-xs text-ink-3">{item.variant} · Qty 1</span>
            </span>
            <span className="font-mono text-[13px] tabular-nums text-ink">{item.price}</span>
          </li>
        ))}
      </ul>
      <dl className="mt-4 space-y-1.5 border-t border-line pt-4 text-[13px]">
        <div className="flex justify-between text-ink-2"><dt>Shipping</dt><dd>Free</dd></div>
        <div className="flex justify-between font-medium text-ink"><dt>Total</dt><dd className="font-mono tabular-nums">₹2,349</dd></div>
        <div className="flex items-center justify-between pt-1 text-ink-2"><dt>Cash on delivery</dt><dd><PaymentTag value="Cash due" /></dd></div>
      </dl>
      <span className="mt-5 flex h-9 items-center justify-center rounded-lg bg-brand text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,.14)]">
        Send to courier
      </span>
    </aside>
  );
}

function Invoice() {
  return (
    <div
      aria-hidden="true"
      className="absolute -bottom-16 right-8 hidden w-64 rotate-[2.5deg] rounded-lg border border-black/5 bg-[#fffefb] p-5 shadow-[var(--shadow-float)] xl:block"
    >
      <div className="flex items-baseline justify-between">
        <p className="text-sm font-medium text-[#111827]">Tax invoice</p>
        <p className="font-mono text-[11px] text-[#66708a]">INV/26-27/0412</p>
      </div>
      <dl className="mt-3 space-y-1.5 border-t border-dashed border-[#111827]/15 pt-3 font-mono text-[11px] tabular-nums text-[#4b5565]">
        <div className="flex justify-between"><dt>Taxable value</dt><dd>₹2,237.14</dd></div>
        <div className="flex justify-between"><dt>CGST 2.5%</dt><dd>₹55.93</dd></div>
        <div className="flex justify-between"><dt>SGST 2.5%</dt><dd>₹55.93</dd></div>
        <div className="flex justify-between border-t border-dashed border-[#111827]/15 pt-1.5 text-xs text-[#111827]"><dt>Total</dt><dd>₹2,349.00</dd></div>
      </dl>
    </div>
  );
}

export function WorkspacePreview() {
  return (
    <figure className="relative">
      <div className="overflow-hidden rounded-2xl border border-line-strong bg-card shadow-[var(--shadow-float)]">
        <div className="flex lg:min-h-[620px]">
          <Sidebar />
          <div className="flex min-w-0 flex-1">
            <div className="min-w-0 flex-1 p-4 sm:p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-lg font-medium text-ink sm:text-xl">Orders</p>
                  <p className="mt-0.5 font-mono text-xs text-ink-3">Thursday, 27 Nov</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="hidden h-8 w-44 items-center gap-2 rounded-lg border border-line-strong px-2.5 text-[13px] text-ink-3 md:flex">
                    <Search size={14} strokeWidth={1.5} /> Search
                  </span>
                  <span className="flex h-8 items-center gap-1.5 rounded-lg border border-line-strong px-2.5 text-[13px] text-ink">
                    <Download size={14} strokeWidth={1.5} /> Export
                  </span>
                </div>
              </div>
              <ul className="mt-5 flex gap-1 overflow-hidden border-b border-line text-[13px]">
                {tabs.map((tab) => (
                  <li
                    key={tab.label}
                    className={cn(
                      "-mb-px flex h-9 shrink-0 items-center gap-1.5 border-b px-2.5",
                      tab.active ? "border-ink text-ink" : "border-transparent text-ink-3",
                      tab.label === "Cash due" && "hidden sm:flex",
                    )}
                  >
                    {tab.label}
                    <span className="font-mono text-[11px] text-ink-3">{tab.count}</span>
                  </li>
                ))}
              </ul>
              <table className="mt-2 w-full text-left text-[13px]">
                <thead>
                  <tr className="text-xs text-ink-3">
                    <th scope="col" className="h-9 font-normal">Order</th>
                    <th scope="col" className="h-9 font-normal">Buyer</th>
                    <th scope="col" className="hidden h-9 font-normal md:table-cell">Payment</th>
                    <th scope="col" className="hidden h-9 font-normal sm:table-cell">Status</th>
                    <th scope="col" className="h-9 text-right font-normal">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.number} className={cn("border-t border-line", order.selected && "bg-accent-soft/60")}>
                      <td className={cn("h-12 pl-1 font-mono text-xs text-ink", order.selected && "shadow-[inset_2px_0_0_var(--color-accent)]")}>#{order.number}</td>
                      <td className="h-12 pr-3">
                        <span className="block truncate text-ink">{order.buyer}</span>
                        <span className="block truncate text-xs text-ink-3">{order.city}</span>
                      </td>
                      <td className="hidden h-12 md:table-cell"><PaymentTag value={order.payment} /></td>
                      <td className="hidden h-12 sm:table-cell"><OrderTrack current={order.stage} compact /></td>
                      <td className="h-12 pr-1 text-right font-mono text-xs tabular-nums text-ink">{order.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <OrderPanel />
          </div>
        </div>
      </div>
      <Invoice />
      <figcaption className="sr-only">
        Illustration of the ZAREF merchant workspace: the orders list of an example store, with order 1046 packed and ready to send to the courier, and its GST invoice.
      </figcaption>
    </figure>
  );
}
