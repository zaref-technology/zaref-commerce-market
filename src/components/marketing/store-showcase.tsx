import Image from "next/image";
import { SectionIntro } from "@/components/marketing/section-intro";

/** Real ZAREF stores: each brand's own photography, with its live storefront on a phone in front of it. */
const stores = [
  { name: "Nayab Publications", sells: "Urdu books, bookmarks and literary gifts, delivered across India", photo: "/showcase/photo-nayab.webp", phone: "/showcase/phone-nayab-tall.webp", photoAlt: "Urdu books and bookmarks from Nayab Publications by lantern light" },
  { name: "Zone 11 Fashion Store", sells: "Streetwear and everyday clothing for men, women and children", photo: "/showcase/photo-zone-11.webp", phone: "/showcase/phone-zone-11-tall.webp", photoAlt: "A Zone 11 graphic tee worn on a city street" },
  { name: "Oilence Naturals", sells: "Cold-pressed oils, premium dates and natural wellness products", photo: "/showcase/photo-oilence.webp", phone: "/showcase/phone-oilence-tall.webp", photoAlt: "A pouch of Oilence Naturals Ajwa dates" },
];

export function StoreShowcase() {
  return (
    <section id="showcase" aria-labelledby="showcase-title" className="scroll-mt-16 border-t border-line py-24 sm:py-32">
      <div className="mx-auto max-w-310 px-4 sm:px-8">
        <SectionIntro
          id="showcase-title"
          split
          title="Real brands, already selling on ZAREF"
          lead="Each one is its own brand at its own address, with its catalogue, stock and orders run from a ZAREF workspace."
        />
        <ul className="mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
          {stores.map((store) => (
            <li key={store.name}>
              <figure>
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-card">
                  <Image src={store.photo} alt={store.photoAlt} fill sizes="(min-width: 768px) 400px, 100vw" className="object-cover" />
                  {/* The phone starts just past the middle and runs off the bottom edge, as if rising out of the photo. */}
                  <div className="absolute -bottom-1 right-[6%] top-[51.5%] w-[40%] rounded-t-[22px] border-x-[5px] border-t-[5px] border-[#000000] bg-[#000000] shadow-[0_24px_48px_-12px_rgba(0,0,0,.75)]">
                    <div className="relative h-full overflow-hidden rounded-t-[17px]">
                      <Image
                        src={store.phone}
                        alt={`The ${store.name} storefront on a phone`}
                        fill
                        sizes="170px"
                        className="object-cover object-top"
                      />
                    </div>
                  </div>
                </div>
                <figcaption className="mt-5">
                  <p className="text-lg font-medium text-ink">{store.name}</p>
                  <p className="mt-1 text-[15px] leading-6 text-ink-2">{store.sells}</p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
