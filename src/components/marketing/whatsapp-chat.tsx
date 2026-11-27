import { ArrowLeft, BatteryFull, CheckCheck, EllipsisVertical, ExternalLink, Mic, Phone, Plus, Reply, Signal, Video, Wifi } from "lucide-react";
import { cn } from "@/lib/utils";

/*
 * A WhatsApp chat, recreated in code so it stays sharp, carries no buyer data and is easy to reword.
 * Colours follow WhatsApp's light theme. The store is the site's example store; there is no verified
 * badge, since that is granted by Meta. Replace the wording below with the store's approved templates.
 */

type Button = { label: string; kind: "reply" | "link" };
type Entry =
  | { type: "day"; label: string }
  | { type: "in"; time: string; lines: string[]; buttons?: Button[] }
  | { type: "out"; time: string; text: string };

const chat: Entry[] = [
  { type: "day", label: "Today" },
  {
    type: "in",
    time: "11:42",
    lines: ["Hi Ananya, your Kora Handloom order #1046 of ₹2,349 is cash on delivery. Please confirm it so we can pack it."],
    buttons: [{ label: "Confirm order", kind: "reply" }, { label: "Cancel order", kind: "reply" }],
  },
  { type: "out", time: "11:44", text: "Confirm order" },
  { type: "in", time: "16:05", lines: ["Your order #1046 is packed and on its way with Delhivery."], buttons: [{ label: "Track your parcel", kind: "link" }] },
  { type: "day", label: "Saturday" },
  { type: "in", time: "09:12", lines: ["Your parcel arrives today. Please keep ₹2,349 ready."] },
  { type: "in", time: "13:30", lines: ["Delivered. Thank you for shopping with Kora Handloom."] },
];

const WA = {
  header: "#008069",
  wallpaper: "#efeae2",
  incoming: "#ffffff",
  outgoing: "#d9fdd3",
  text: "#111b21",
  meta: "#667781",
  link: "#027eb5",
  tick: "#53bdeb",
  bar: "#f0f2f5",
  send: "#00a884",
};

function Time({ time, read }: { time: string; read?: boolean }) {
  return (
    <span className="float-right ml-2 mt-1.5 flex translate-y-1 items-center gap-0.5 text-[11px] leading-none" style={{ color: WA.meta }}>
      {time}
      {read && <CheckCheck size={15} strokeWidth={2} style={{ color: WA.tick }} aria-label="Read" />}
    </span>
  );
}

function Incoming({ entry, first }: { entry: Extract<Entry, { type: "in" }>; first: boolean }) {
  return (
    <div className="flex max-w-[86%] flex-col gap-0.5 self-start">
      <div
        className={cn("relative px-2.5 pb-1.5 pt-1.5 text-[14px] leading-[19px] shadow-[0_1px_0.5px_rgba(11,20,26,.13)]", first ? "rounded-lg rounded-tl-none" : "rounded-lg")}
        style={{ background: WA.incoming, color: WA.text }}
      >
        {first && (
          <svg aria-hidden="true" viewBox="0 0 8 13" className="absolute -left-2 top-0 h-[13px] w-2" style={{ color: WA.incoming }}>
            <path fill="currentColor" d="M8 0H1.5C.4 0 0 .9.7 1.7L8 11V0z" />
          </svg>
        )}
        {entry.lines.map((line, index) => (
          <p key={line} className={cn(index > 0 && "mt-2")}>
            {line}
            {index === entry.lines.length - 1 && <Time time={entry.time} />}
          </p>
        ))}
      </div>
      {entry.buttons?.map((button) => (
        <span
          key={button.label}
          className="flex h-9 items-center justify-center gap-1.5 rounded-lg text-[14px] font-medium shadow-[0_1px_0.5px_rgba(11,20,26,.13)]"
          style={{ background: WA.incoming, color: WA.link }}
        >
          {button.kind === "link" ? <ExternalLink size={15} strokeWidth={2} aria-hidden="true" /> : <Reply size={15} strokeWidth={2} aria-hidden="true" />}
          {button.label}
        </span>
      ))}
    </div>
  );
}

export function WhatsAppChat() {
  // The first message after a day chip or a change of sender gets the bubble tail.
  const tails = chat.map((entry, index) => entry.type !== "day" && chat[index - 1]?.type !== entry.type);

  return (
    <figure className="mx-auto w-full max-w-[360px]">
      <div className="rounded-[48px] border border-white/10 bg-[#000000] p-2.5 shadow-[var(--shadow-float)]">
        <div
          className="flex h-[720px] flex-col overflow-hidden rounded-[38px]"
          style={{ background: WA.wallpaper, fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif' }}
        >
          <div className="text-white" style={{ background: WA.header }}>
            <div className="flex h-9 items-center justify-between px-6 pt-1 text-[12px] font-medium">
              <span>13:30</span>
              <span className="flex items-center gap-1" aria-hidden="true">
                <Signal size={13} strokeWidth={2.5} />
                <Wifi size={13} strokeWidth={2.5} />
                <BatteryFull size={16} strokeWidth={2} />
              </span>
            </div>
            <div className="flex h-14 items-center gap-2 px-2">
              <ArrowLeft size={20} strokeWidth={2} aria-hidden="true" />
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#dfe5e7] text-[15px] font-medium text-[#54656f]">K</span>
              <span className="min-w-0 flex-1 leading-tight">
                <span className="block truncate text-[16px] font-medium">Kora Handloom</span>
                <span className="block truncate text-[12px] text-white/80">Business account</span>
              </span>
              <span className="flex items-center gap-4 pr-1" aria-hidden="true">
                <Video size={20} strokeWidth={2} />
                <Phone size={18} strokeWidth={2} />
                <EllipsisVertical size={20} strokeWidth={2} />
              </span>
            </div>
          </div>

          {/* Pinned to the bottom like a chat scrolled to the latest message; older messages run off the top. */}
          <div className="flex min-h-0 flex-1 flex-col justify-end gap-1.5 overflow-hidden px-3 pb-2 pt-3">
            {chat.map((entry, index) => {
              if (entry.type === "day") {
                return (
                  <span key={entry.label} className="my-1.5 self-center rounded-md px-3 py-1 text-[12px] shadow-[0_1px_0.5px_rgba(11,20,26,.13)]" style={{ background: WA.incoming, color: "#54656f" }}>
                    {entry.label}
                  </span>
                );
              }
              if (entry.type === "out") {
                return (
                  <div
                    key={entry.time}
                    className="relative max-w-[80%] self-end rounded-lg rounded-tr-none px-2.5 pb-1.5 pt-1.5 text-[14px] leading-[19px] shadow-[0_1px_0.5px_rgba(11,20,26,.13)]"
                    style={{ background: WA.outgoing, color: WA.text }}
                  >
                    <svg aria-hidden="true" viewBox="0 0 8 13" className="absolute -right-2 top-0 h-[13px] w-2" style={{ color: WA.outgoing }}>
                      <path fill="currentColor" d="M0 0h6.5c1.1 0 1.5.9.8 1.7L0 11V0z" />
                    </svg>
                    {entry.text}
                    <Time time={entry.time} read />
                  </div>
                );
              }
              return <Incoming key={entry.time} entry={entry} first={tails[index]} />;
            })}
          </div>

          <div className="flex items-center gap-2 px-2 pb-5 pt-2" style={{ background: WA.bar }} aria-hidden="true">
            <Plus size={22} strokeWidth={2} style={{ color: "#54656f" }} />
            <span className="flex h-10 flex-1 items-center rounded-full bg-white px-4 text-[15px]" style={{ color: WA.meta }}>Message</span>
            <span className="grid size-10 place-items-center rounded-full text-white" style={{ background: WA.send }}>
              <Mic size={18} strokeWidth={2} />
            </span>
          </div>
        </div>
      </div>
      <figcaption className="sr-only">
        An example WhatsApp chat from the store Kora Handloom: the buyer confirms a cash-on-delivery order, then gets messages when it ships with a tracking button, when it is out for delivery and when it is delivered.
      </figcaption>
    </figure>
  );
}
