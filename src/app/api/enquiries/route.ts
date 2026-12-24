import { parseEnquiry } from "@/lib/enquiry";

/**
 * Passes an enquiry to the address in LEADS_WEBHOOK_URL (a Google Sheet script, a CRM or an automation tool).
 * Without that address the contact page keeps its WhatsApp and email buttons and never calls this route.
 */
export async function POST(request: Request) {
  const target = process.env.LEADS_WEBHOOK_URL;
  if (!target) return Response.json({ error: "not_configured" }, { status: 503 });

  const text = await request.text();
  if (text.length > 5_000) return Response.json({ error: "invalid" }, { status: 413 });
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return Response.json({ error: "invalid" }, { status: 400 });
  }
  // People never see this field, so only an automated form filler answers it. Say yes and drop it.
  if (typeof body === "object" && body !== null && (body as { website?: unknown }).website) return Response.json({ ok: true });

  const enquiry = parseEnquiry(body);
  if (!enquiry) return Response.json({ error: "invalid" }, { status: 400 });

  try {
    const response = await fetch(target, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...enquiry, source: "zarefcommerce.in", receivedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(8_000),
    });
    if (!response.ok) throw new Error(`Leads address answered ${response.status}`);
    // A Google Apps Script that crashes still answers 200, with an error page. Ours answers "ok" once the row is written.
    if (new URL(target).hostname === "script.google.com" && (await response.text()).trim() !== "ok") throw new Error("The sheet script did not answer ok");
  } catch (error) {
    console.error("Enquiry was not saved:", error instanceof Error ? error.message : "unknown error");
    return Response.json({ error: "not_saved" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
