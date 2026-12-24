"use client";
import { CircleCheck, Mail, MessageCircle } from "lucide-react";
import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { buttonVariants } from "@/components/ui/button";
import { legalReady } from "@/config/legal";
import { emailLink, whatsappLink } from "@/config/site";
import { track } from "@/lib/analytics";
import type { EnquiryFields as Fields } from "@/lib/enquiry";
import { cn } from "@/lib/utils";

/*
 * With `save`, the form sends the enquiry to our own server, which passes it to the leads address.
 * Without it, or if saving fails, it writes the message and opens WhatsApp or the visitor's email app with it,
 * and nothing is sent until the visitor presses send there.
 */

const NEEDS = ["An online store", "A B2B or wholesale store", "Something custom"] as const;
const SIZES = ["Just starting", "Under 100 products", "100 to 1,000 products", "More than 1,000 products"] as const;

type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = { need: "", name: "", phone: "", business: "", sells: "", size: "", message: "" };

function check(fields: Fields, needsPhone: boolean): Errors {
  const errors: Errors = {};
  if (fields.name.trim().length < 2) errors.name = "Enter your name.";
  if (fields.sells.trim().length < 3) errors.sells = "Tell us what you sell, in a few words.";
  const digits = fields.phone.replace(/\D/g, "");
  if ((needsPhone || fields.phone.trim()) && (digits.length < 10 || digits.length > 13)) errors.phone = needsPhone ? "Enter a 10-digit mobile number." : "Enter a 10-digit mobile number, or leave it empty.";
  return errors;
}

/** The message the ZAREF team receives: one line per answer, optional answers only when given. */
export function compose(fields: Fields) {
  const details: Array<[string, string]> = [
    ["Name", fields.name],
    ["Business", fields.business],
    ["What I need", fields.need],
    ["What I sell", fields.sells],
    ["Catalogue", fields.size],
    ["Phone", fields.phone],
  ];
  const lines = details.filter(([, value]) => value.trim()).map(([label, value]) => `${label}: ${value.trim()}`);
  const note = fields.message.trim();
  return ["Hi ZAREF, I'd like to start selling with ZAREF Commerce.", "", ...lines, ...(note ? ["", note] : [])].join("\n");
}

const control =
  "w-full rounded-lg border border-line-strong bg-page px-3.5 text-[15px] text-ink placeholder:text-ink-3 transition-colors duration-150 focus:border-accent focus:outline-none aria-[invalid=true]:border-[#e5484d]";

export function EnquiryForm({ save = false }: { save?: boolean }) {
  const id = useId();
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const trap = useRef<HTMLInputElement>(null);
  const set = (key: keyof Fields) => (value: string) => {
    setFields((current) => ({ ...current, [key]: value }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
  };

  function valid() {
    const found = check(fields, save);
    setErrors(found);
    if (Object.keys(found).length === 0) return true;
    document.getElementById(`${id}-${Object.keys(found)[0]}`)?.focus();
    return false;
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (status === "sending" || !valid()) return;
    setStatus("sending");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, website: trap.current?.value ?? "" }),
      });
      if (!response.ok) throw new Error("not saved");
      setStatus("sent");
      track("enquiry_sent");
    } catch {
      setStatus("failed");
    }
  }

  const send = (via: "whatsapp" | "email") => (event?: FormEvent) => {
    event?.preventDefault();
    if (!valid()) return;
    track(via === "whatsapp" ? "enquiry_whatsapp" : "enquiry_email");
    const text = compose(fields);
    const subject = `ZAREF Commerce enquiry: ${fields.business.trim() || fields.name.trim()}`;
    window.open(via === "whatsapp" ? whatsappLink(text) : emailLink(subject, text), via === "whatsapp" ? "_blank" : "_self", "noopener");
  };

  const field = (key: keyof Fields, label: string, input: ReactNode, hint?: string) => (
    <div>
      <label htmlFor={`${id}-${key}`} className="text-sm text-ink">{label}</label>
      <div className="mt-2">{input}</div>
      {errors[key] ? (
        <p id={`${id}-${key}-error`} className="mt-1.5 text-xs text-[#ff8a80]">{errors[key]}</p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-ink-3">{hint}</p>
      ) : null}
    </div>
  );
  const describedBy = (key: keyof Fields) => (errors[key] ? `${id}-${key}-error` : undefined);

  if (status === "sent") {
    return (
      <div role="status" className="rounded-2xl border border-line-strong bg-card p-6 motion-safe:animate-[rise_420ms_var(--ease-standard)_both] sm:p-8">
        <CircleCheck size={40} strokeWidth={1.5} className="text-accent" aria-hidden="true" />
        <h3 className="mt-5 text-2xl font-medium tracking-[-.02em] text-ink">Thank you. We have your details.</h3>
        <p className="mt-2 text-[15px] leading-7 text-ink-2">Our team will message you about your store. In a hurry? Write to us now.</p>
        <a href={whatsappLink(compose(fields))} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ size: "lg" }), "mt-6")}>
          <MessageCircle size={18} strokeWidth={1.5} aria-hidden="true" />
          Message us on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={save && status !== "failed" ? submit : send("whatsapp")} noValidate className="rounded-2xl border border-line-strong bg-card p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        {field("name", "Your name", (
          <input id={`${id}-name`} value={fields.name} onChange={(e) => set("name")(e.target.value)} autoComplete="name" className={cn(control, "h-11")} aria-invalid={Boolean(errors.name)} aria-describedby={describedBy("name")} required />
        ))}
        {field("phone", "Mobile number", (
          <input id={`${id}-phone`} value={fields.phone} onChange={(e) => set("phone")(e.target.value)} type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" className={cn(control, "h-11")} aria-invalid={Boolean(errors.phone)} aria-describedby={describedBy("phone")} />
        ), save ? undefined : "Optional, if you would like a call back")}
        {field("business", "Business or brand name", (
          <input id={`${id}-business`} value={fields.business} onChange={(e) => set("business")(e.target.value)} autoComplete="organization" className={cn(control, "h-11")} />
        ), "Optional")}
        {field("size", "Catalogue size", (
          <select id={`${id}-size`} value={fields.size} onChange={(e) => set("size")(e.target.value)} className={cn(control, "h-11 appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 fill=%22none%22 stroke=%22%238590a6%22 stroke-width=%221.5%22><path d=%22m4 6 4 4 4-4%22/></svg>')] bg-[position:right_12px_center] bg-no-repeat pr-10", !fields.size && "text-ink-3")}>
            <option value="">Choose one</option>
            {SIZES.map((size) => <option key={size} value={size}>{size}</option>)}
          </select>
        ), "Optional")}
        <div className="sm:col-span-2">
          {field("need", "What do you need?", (
            <select id={`${id}-need`} value={fields.need} onChange={(e) => set("need")(e.target.value)} className={cn(control, "h-11 appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 fill=%22none%22 stroke=%22%238590a6%22 stroke-width=%221.5%22><path d=%22m4 6 4 4 4-4%22/></svg>')] bg-[position:right_12px_center] bg-no-repeat pr-10", !fields.need && "text-ink-3")}>
              <option value="">Choose one</option>
              {NEEDS.map((need) => <option key={need} value={need}>{need}</option>)}
            </select>
          ), "Optional")}
        </div>
        <div className="sm:col-span-2">
          {field("sells", "What do you sell?", (
            <input id={`${id}-sells`} value={fields.sells} onChange={(e) => set("sells")(e.target.value)} placeholder="Handloom kurtas and dupattas" className={cn(control, "h-11")} aria-invalid={Boolean(errors.sells)} aria-describedby={describedBy("sells")} required />
          ))}
        </div>
        <div className="sm:col-span-2">
          {field("message", "Anything else?", (
            <textarea id={`${id}-message`} value={fields.message} onChange={(e) => set("message")(e.target.value)} rows={4} maxLength={800} placeholder="How you sell today, the payment or courier services you use, or a question" className={cn(control, "resize-y py-3 leading-6")} />
          ), "Optional")}
        </div>
      </div>
      {save && <input ref={trap} type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] size-px" />}
      {status === "failed" && <p role="alert" className="mt-6 text-[15px] leading-6 text-ink">We could not save your enquiry. Please send it on WhatsApp or by email.</p>}
      <div className="mt-7 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center">
        {save && status !== "failed" ? (<>
          <button type="submit" disabled={status === "sending"} className={buttonVariants({ size: "lg" })}>{status === "sending" ? "Sending…" : "Send enquiry"}</button>
          <p className="text-xs leading-5 text-ink-3 sm:ml-2">Your details go to the ZAREF team.{legalReady && <> See our <a href="/privacy" className="text-accent hover:underline">privacy policy</a>.</>}</p>
        </>) : <>
        <button type="submit" className={buttonVariants({ size: "lg" })}>
          <MessageCircle size={18} strokeWidth={1.5} aria-hidden="true" />
          Send on WhatsApp
        </button>
        <button type="button" onClick={() => send("email")()} className={buttonVariants({ variant: "secondary", size: "lg" })}>
          <Mail size={18} strokeWidth={1.5} aria-hidden="true" />
          Send by email
        </button>
        <p className="text-xs leading-5 text-ink-3 sm:ml-2">Opens WhatsApp or your email app with your message written. Nothing is sent until you press send there.</p>
        </>}
      </div>
    </form>
  );
}
