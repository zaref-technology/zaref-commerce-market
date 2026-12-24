/** Blog articles. Add new ones at the top; the blog page, sitemap and article pages read from here. */

export interface PostSection {
  title: string;
  paragraphs?: readonly string[];
  list?: readonly string[];
  /** Ready-made messages a seller can copy. */
  messages?: readonly Readonly<{ label: string; text: string }>[];
  table?: readonly (readonly [string, string])[];
}

export interface Post {
  slug: string;
  topic: string;
  title: string;
  description: string;
  /** The whole answer in two sentences, for readers and search assistants. */
  answer: string;
  date: string;
  image: string;
  sections: readonly PostSection[];
  next: Readonly<{ href: string; label: string }>;
}

export const posts: readonly Post[] = [
  {
    slug: "cod-return-cost",
    topic: "Cash on delivery",
    title: "What a returned COD parcel really costs",
    description: "Courier out, courier back, packing and blocked stock: how to work out what each returned cash on delivery parcel costs, with a worked example.",
    answer: "Add the courier cost out, the courier cost back and the packing. In the example below each returned parcel costs ₹125, before counting the sale you missed while the item was away.",
    date: "2026-12-24",
    image: "/order/packed.webp",
    sections: [
      { title: "You pay for two trips and earn from none", paragraphs: ["The courier charges you to deliver the parcel. When the buyer refuses it, you usually pay again to bring it back. The packing is already used."] },
      { title: "A worked example", paragraphs: ["Use your own courier bill for the real numbers. These are only an example."], table: [["COD orders in a month", "200"], ["Parcels that came back", "40"], ["Courier out", "₹60 each"], ["Courier back", "₹50 each"], ["Packing", "₹15 each"], ["Loss in the month", "40 × ₹125 = ₹5,000"]] },
      { title: "The cost you do not see", paragraphs: ["While the parcel travels, nobody else can buy that item. If you keep one or two of each size, that can be a lost sale. Some items also come back damaged."] },
      { title: "What to do this week", list: ["Ask every COD buyer to confirm before you pack.", "Hold orders with no reply for a day, then cancel.", "Set a top value for cash orders and offer UPI above it.", "List the PIN codes that send parcels back most often, and stop COD there."] },
    ],
    next: { href: "/cod-return-calculator", label: "Work out your own loss" },
  },
  {
    slug: "cod-confirmation-messages",
    topic: "WhatsApp",
    title: "5 COD confirmation messages you can copy",
    description: "Short WhatsApp and SMS messages to confirm cash on delivery orders, remind buyers, offer UPI and tell them the parcel is coming.",
    answer: "Send one short message right after the order with the item, the amount and two choices: confirm or cancel. Send one reminder the next day, and do not pack until the buyer says yes.",
    date: "2026-12-24",
    image: "/order/placed.webp",
    sections: [
      { title: "Copy these", paragraphs: ["Change the words in brackets. Keep each message short, so it is read."], messages: [
        { label: "Right after the order", text: "Hi [name], thank you for your order from [store]. [Item], ₹[amount], cash on delivery. Reply YES to confirm or NO to cancel." },
        { label: "Reminder, next day", text: "Hi [name], we are holding your [item] for you. Reply YES today and we will send it out. No reply means we cancel the order." },
        { label: "Offer UPI", text: "Hi [name], want to skip the cash? Pay ₹[amount] by UPI here: [link]. Your order goes out first." },
        { label: "On its way", text: "Your [item] is on its way. Expected on [day]. Please keep ₹[amount] ready." },
        { label: "Delivery missed", text: "Our courier could not reach you today. Reply with a good time, or send us the right address." },
      ] },
      { title: "Three rules that help", list: ["Ask only one thing in each message.", "Write the amount every time, so there is no surprise at the door.", "Stop after one reminder. A buyer who ignores two messages may refuse the parcel too."] },
      { title: "Sending them automatically", paragraphs: ["WhatsApp messages from a business number need a verified Meta business and approved templates. In India, SMS needs templates registered on DLT. ZAREF sends the order messages for you once your account is connected."] },
    ],
    next: { href: "/#updates", label: "See the messages in action" },
  },
  {
    slug: "open-an-online-store",
    topic: "Getting started",
    title: "How to open an online store: the full checklist",
    description: "Everything to prepare before you open an online store in India: products, photos, payments, delivery, policies and a test order.",
    answer: "You need products with clear photos and prices, a payment account, a courier, and pages for returns and privacy. Place one test order from start to finish before you tell anyone.",
    date: "2026-12-24",
    image: "/features/storefront.webp",
    sections: [
      { title: "Before you start", list: ["Pick 10 to 20 products you can send tomorrow.", "Take three clear photos of each, in daylight.", "Weigh one packed parcel, so you know the courier cost.", "Ask an accountant which registrations, such as GST, you need."] },
      { title: "Set up the store", list: ["Choose a name and buy a domain.", "Write each product the way you would explain it to a customer.", "Set the stock for every size and colour.", "Group products into a few simple categories."] },
      { title: "Take money and deliver", list: ["Open an account with a payment provider. Approval can take a few days, so start early.", "Decide where you deliver and what you charge for it.", "Decide if you offer cash on delivery, and up to what amount."] },
      { title: "Be ready for questions", list: ["Write your return, privacy and shipping pages.", "Add a phone or WhatsApp number people can reach."] },
      { title: "Test, then tell people", paragraphs: ["Order from your own store on a phone. Pay, pack, ship and deliver it to a friend. Fix what felt slow, then share the link with the customers you already have."] },
    ],
    next: { href: "/docs", label: "Watch a store go live" },
  },
];
