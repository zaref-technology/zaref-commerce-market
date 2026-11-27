import { siteConfig } from "@/config/site";

/** ZAREF, the company; ZAREF Commerce is one of its products. */
const company = {
  "@type": "Organization",
  name: siteConfig.company.name,
  url: siteConfig.company.url,
};

export const organizationJsonLd = {
  "@context": "https://schema.org",
  ...company,
  logo: siteConfig.url + "/brand/zaref-logo.png",
  brand: { "@type": "Brand", name: siteConfig.name, url: siteConfig.url },
  email: siteConfig.contact.email,
  telephone: siteConfig.contact.phone,
  contactPoint: [{ "@type": "ContactPoint", contactType: "sales", email: siteConfig.contact.email, telephone: siteConfig.contact.phone, areaServed: "IN", availableLanguage: ["en", "hi"] }],
  sameAs: siteConfig.contact.social.map((link) => link.href),
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteConfig.name,
  url: siteConfig.url,
  inLanguage: "en-IN",
  publisher: company,
};

export const softwareApplicationJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: siteConfig.name,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: siteConfig.url,
  description: siteConfig.description,
  publisher: company,
  creator: company,
};
