"use client";
import { Mail, MessageCircle } from "lucide-react";
import { useId, useState, type FormEvent, type ReactNode } from "react";
import { buttonVariants } from "@/components/ui/button";
import { emailLink, whatsappLink } from "@/config/site";
import { cn } from "@/lib/utils";

/*
 * The enquiry form has no server of its own: it writes the message and opens WhatsApp or the visitor's email app with it,
 * addressed to the ZAREF team. Nothing is sent until the visitor presses send there.
 */

const SIZES = ["Just starting", "Under 100 products", "100 to 1,000 products", "More than 1,000 products"] as const;

type Fields = { name: string; phone: string; business: string; sells: string; size: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = { name: "", phone: "", business: "", sells: "", size: "", message: "" };

function check(fields: Fields): Errors {
  const errors: Errors = {};
  if (fields.name.trim().length < 2) errors.name = "Enter your name.";
  if (fields.sells.trim().length < 3) errors.sells = "Tell us what you sell, in a few words.";
  const digits = fields.phone.replace(/\D/g, "");
  if (fields.phone.trim() && (digits.length < 10 || digits.length > 13)) errors.phone = "Enter a 10-digit mobile number, or leave it empty.";
  return errors;
}

/** The message the ZAREF team receives: one line per answer, optional answers only when given. */
export function compose(fields: Fields) {
  const details: Array<[string, string]> = [
    ["Name", fields.name],
    ["Business", fields.business],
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

export function EnquiryForm() {
  const id = useId();
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const set = (key: keyof Fields) => (value: string) => {
    setFields((current) => ({ ...current, [key]: value }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const send = (via: "whatsapp" | "email") => (event?: FormEvent) => {
    event?.preventDefault();
    const found = check(fields);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      document.getElementById(`${id}-${Object.keys(found)[0]}`)?.focus();
      return;
    }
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

  return (
    <form onSubmit={send("whatsapp")} noValidate className="rounded-2xl border border-line-strong bg-card p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        {field("name", "Your name", (
          <input id={`${id}-name`} value={fields.name} onChange={(e) => set("name")(e.target.value)} autoComplete="name" className={cn(control, "h-11")} aria-invalid={Boolean(errors.name)} aria-describedby={describedBy("name")} required />
        ))}
        {field("phone", "Mobile number", (
          <input id={`${id}-phone`} value={fields.phone} onChange={(e) => set("phone")(e.target.value)} type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" className={cn(control, "h-11")} aria-invalid={Boolean(errors.phone)} aria-describedby={describedBy("phone")} />
        ), "Optional, if you would like a call back")}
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
      <div className="mt-7 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center">
        <button type="submit" className={buttonVariants({ size: "lg" })}>
          <MessageCircle size={18} strokeWidth={1.5} aria-hidden="true" />
          Send on WhatsApp
        </button>
        <button type="button" onClick={() => send("email")()} className={buttonVariants({ variant: "secondary", size: "lg" })}>
          <Mail size={18} strokeWidth={1.5} aria-hidden="true" />
          Send by email
        </button>
        <p className="text-xs leading-5 text-ink-3 sm:ml-2">Opens WhatsApp or your email app with your message written. Nothing is sent until you press send there.</p>
      </div>
    </form>
  );
}
