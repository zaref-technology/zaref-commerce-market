declare global {
  interface Window { gtag?: (...args: unknown[]) => void }
}

/** Counts something a visitor did. Does nothing while analytics is off. Never pass names, numbers or messages. */
export function track(event: string, details: Record<string, string> = {}) {
  if (typeof window !== "undefined") window.gtag?.("event", event, details);
}
