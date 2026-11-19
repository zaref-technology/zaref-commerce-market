export const siteConfig = {
  name: "ZAREF Commerce",
  description: "Commerce infrastructure for growing Indian product businesses: build a branded storefront and manage product catalogue, inventory and orders from one merchant workspace.",
  url: "https://commerce.zaref.in",
  merchantUrl: "https://merchant.zaref.in",
  locale: "en_IN",
} as const;

export const primaryNavigation = [
  { label: "Platform", href: "/#platform" },
  { label: "Features", href: "/features" },
  { label: "Solutions", href: "/solutions" },
  { label: "Integrations", href: "/integrations" },
  { label: "Resources", href: "/docs" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;