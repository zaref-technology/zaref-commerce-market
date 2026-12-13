const merchantUrl = "https://merchant.zarefcommerce.in";

export const siteConfig = {
  name: "ZAREF Commerce",
  description: "Commerce infrastructure for growing Indian product businesses: build a branded storefront and manage product catalogue, inventory and orders from one merchant workspace.",
  url: "https://commerce.zaref.in",
  merchantUrl,
  merchantLoginUrl: `${merchantUrl}/login`,
  merchantSignupUrl: `${merchantUrl}/signup`,
  /**
   * The merchant app has a 14-day free trial at /signup that the platform can switch on or off.
   * While it is off, new merchants are set up with the ZAREF team and the site says so.
   * Turn this on only when sign-up is open in production: every primary call to action follows it.
   */
  selfServeSignup: false,
  locale: "en_IN",
  /** The company behind the product. */
  company: { name: "ZAREF", url: "https://www.zaref.in" },
  /** How to reach the ZAREF team, as listed on www.zaref.in/contact. */
  contact: {
    email: "support.zaref@gmail.com",
    phone: "+919823856261",
    phoneDisplay: "+91 98238 56261",
    /** WhatsApp click-to-chat on the same number (wa.me takes digits only, with the country code). */
    whatsapp: "919823856261",
    social: [
      { label: "LinkedIn", href: "https://www.linkedin.com/company/zaref-technology" },
      { label: "Instagram", href: "https://www.instagram.com/zaref.in/" },
      { label: "YouTube", href: "https://www.youtube.com/@zaref-technology" },
    ],
  },
} as const;

/** A WhatsApp chat with the ZAREF team, with the first message written for the visitor. */
export const whatsappLink = (text: string) => `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(text)}`;
export const emailLink = (subject: string, body = "") =>
  `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;

/** The primary action for a new merchant, which depends on whether sign-up is open. */
export const startAction = siteConfig.selfServeSignup
  ? { label: "Start your free trial", href: siteConfig.merchantSignupUrl }
  : { label: "Get started", href: "/contact" };

