export type EnquiryFields = { need: string; name: string; phone: string; business: string; sells: string; size: string; message: string };

const LIMITS: Record<keyof EnquiryFields, number> = { need: 40, name: 100, phone: 20, business: 120, sells: 200, size: 40, message: 800 };

/** Reads an enquiry sent to the server. Returns null when a needed answer is missing or anything is too long. */
export function parseEnquiry(body: unknown): EnquiryFields | null {
  if (typeof body !== "object" || body === null) return null;
  const source = body as Record<string, unknown>;
  const fields = {} as EnquiryFields;
  for (const key of Object.keys(LIMITS) as (keyof EnquiryFields)[]) {
    const value = source[key] ?? "";
    if (typeof value !== "string" || value.length > LIMITS[key]) return null;
    fields[key] = value.trim();
  }
  const digits = fields.phone.replace(/\D/g, "");
  if (fields.name.length < 2 || fields.sells.length < 3 || digits.length < 10 || digits.length > 13) return null;
  return fields;
}
