import type { PagePath } from "@/config/pages";

export interface Industry {
  slug: string;
  path: PagePath;
  name: string;
  title: string;
  lead: string;
  /** A sample store that shows the look. Not a customer. */
  store: { name: string; photo: string; phone: string };
  gains: readonly Readonly<{ title: string; text: string }>[];
  points: readonly string[];
  questions: readonly Readonly<{ question: string; answer: string }>[];
}

export const industries: readonly Industry[] = [
  {
    slug: "fashion",
    path: "/industries/fashion",
    name: "Fashion",
    title: "Sell the look. Never sell a size you do not have.",
    lead: "An online store for clothing brands, with every size and colour counted for you.",
    store: { name: "Zone 11", photo: "/showcase/photo-zone-11.webp", phone: "/showcase/phone-zone-11-tall.webp" },
    gains: [
      { title: "No more “sorry, sold out”", text: "Each size and colour has its own stock, updated with every order." },
      { title: "New drop, first thing they see", text: "Group new pieces and put them at the top of your store." },
      { title: "Returns without the mess", text: "Take the piece back into stock and issue the credit note on the same order." },
    ],
    points: ["Sizes and colours with their own price and stock", "Collections for drops and seasons", "Launch codes for your followers", "Reviews from people who bought", "Instagram Shop from the same products"],
    questions: [
      { question: "Can each size have its own stock?", answer: "Yes. Every size and colour is a variant with its own price and stock." },
      { question: "Can I sell on Instagram too?", answer: "Yes. The Facebook and Instagram Shop uses the same products as your store." },
      { question: "Can I bring my products from Excel?", answer: "Yes. Import your list from a CSV or Excel file, then add photos." },
    ],
  },
  {
    slug: "food",
    path: "/industries/food",
    name: "Food",
    title: "Take only the orders you can deliver.",
    lead: "An online store for food and natural products, with delivery only where you can reach.",
    store: { name: "Oilence Naturals", photo: "/showcase/photo-oilence.webp", phone: "/showcase/phone-oilence-tall.webp" },
    gains: [
      { title: "No impossible orders", text: "Choose the PIN codes you deliver to." },
      { title: "Every pack size, one product", text: "Sell 250 g, 500 g and 1 kg as options, each with its own stock." },
      { title: "A reason to add one more", text: "Offer free shipping above an amount you choose." },
    ],
    points: ["Delivery rules by PIN code", "Pack sizes with their own price and stock", "Free shipping above your own limit", "GST invoice with every order", "Gift boxes for festivals"],
    questions: [
      { question: "Can I limit where I deliver?", answer: "Yes. Set the PIN codes you serve, and choose where you offer cash on delivery." },
      { question: "Can I sell gift boxes?", answer: "Yes. Make a bundle and sell it as one product." },
    ],
  },
];
