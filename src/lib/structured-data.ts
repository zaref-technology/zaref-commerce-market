import { type PagePath, pages, socialImage } from "@/config/pages";
import { siteConfig } from "@/config/site";
import { pricing } from "@/data/plans";

const home = siteConfig.url + "/";
const publisher = { "@id": home + "#organization" };
const website = { "@id": home + "#website" };
const product = { "@id": home + "#software" };

const organization = {
  ...publisher,
  "@type": "Organization",
  ...siteConfig.company,
  logo: siteConfig.url + "/brand/zaref-logo.png",
  brand: { "@type": "Brand", name: siteConfig.name, url: home },
  email: siteConfig.contact.email,
  telephone: siteConfig.contact.phone,
  contactPoint: [{ "@type": "ContactPoint", contactType: "sales", email: siteConfig.contact.email, telephone: siteConfig.contact.phone, areaServed: "IN", availableLanguage: ["en", "hi"] }],
  sameAs: siteConfig.contact.social.map((link) => link.href),
};

function planOffers() {
  return pricing.plans.flatMap((plan) => {
    function offer(amount: number, yearly: boolean) {
      const price = amount / 100;
      return {
        "@type": "Offer",
        name: `${plan.name} (${yearly ? "yearly" : "monthly"})`,
        url: siteConfig.url + "/pricing",
        price,
        priceCurrency: pricing.currency,
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price,
          priceCurrency: pricing.currency,
          billingDuration: yearly ? "P1Y" : "P1M",
        },
      };
    }
    return [
      offer(plan.price.totalMinor, plan.interval === "YEAR"),
      ...(plan.yearly ? [offer(plan.yearly.totalMinor, true)] : []),
    ];
  });
}

export function pageGraph(path: PagePath, mainEntity?: object) {
  const { label, title, description } = pages[path];
  const url = siteConfig.url + path;
  const image = socialImage(path);
  const type = path === "/contact" ? "ContactPage" : path === "/about" ? "AboutPage" : "WebPage";
  const calculator = path === "/shipping-calculator" || path === "/cod-return-calculator";
  const software = calculator ? {
    "@type": "WebApplication",
    "@id": url + "#calculator",
    name: path === "/shipping-calculator" ? "Shipping cost calculator for India" : "COD return cost calculator",
    description,
    url,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    publisher,
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: 0, priceCurrency: "INR", url },
  } : {
    ...product,
    "@type": "SoftwareApplication",
    name: siteConfig.name,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: home,
    description: siteConfig.description,
    publisher,
    creator: publisher,
    offers: path === "/pricing" ? planOffers() : undefined,
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      { ...website, "@type": "WebSite", name: siteConfig.name, url: home, inLanguage: "en-IN", publisher },
      software,
      {
        "@type": type,
        "@id": url + "#page",
        url,
        name: title,
        description,
        inLanguage: "en-IN",
        isPartOf: website,
        publisher,
        about: path === "/contact" ? publisher : { "@id": software["@id"] },
        mainEntity,
        image: { "@type": "ImageObject", url: image.url, width: image.width, height: image.height, caption: image.alt },
        breadcrumb: path === "/" ? undefined : {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: pages["/"].label, item: home },
            { "@type": "ListItem", position: 2, name: label, item: url },
          ],
        },
      },
    ],
  };
}
