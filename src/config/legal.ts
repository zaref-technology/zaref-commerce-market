/**
 * Details the legal pages cannot be published without. While any of them is empty, /privacy, /terms and /refund-policy
 * answer 404 and nothing links to them. Fill them in, have a lawyer read the three pages, then deploy.
 */
export const legal = {
  /** The registered business name and address behind ZAREF Commerce. */
  businessName: "",
  address: "",
  /** The city whose courts apply to the terms. */
  courts: "",
  /** The date shown at the top of each page, for example "2 January 2027". */
  updated: "",
  /** What a merchant gets back after cancelling a plan. Write the full sentence shown on the page. */
  monthlyRefund: "",
  yearlyRefund: "",
};

export const legalReady = Object.values(legal).every((value) => value.trim().length > 0);

export const legalPages = {
  "/privacy": { label: "Privacy", title: "Privacy Policy | ZAREF Commerce", description: "What ZAREF Commerce collects on this website and in merchant stores, why, and how to ask for your data." },
  "/terms": { label: "Terms", title: "Terms of Service | ZAREF Commerce", description: "The terms for using ZAREF Commerce: free trial, plans, payment, your store and cancelling." },
  "/refund-policy": { label: "Refunds", title: "Refund Policy | ZAREF Commerce", description: "When ZAREF Commerce refunds a plan payment, and how to ask for one." },
} as const;

export type LegalPath = keyof typeof legalPages;
