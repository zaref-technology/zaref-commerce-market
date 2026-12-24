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
    slug: "ecommerce-platform-cost-india",
    topic: "Costs",
    title: "What does an ecommerce platform really cost in India?",
    description: "Plan price is only one part. See how payment fees, order limits and cash on delivery change what Shopify and ZAREF Commerce cost each month.",
    answer: "Add three things: the plan, the platform’s fee on sales paid online, and your payment provider’s fee. In our example of 500 orders a month, Shopify Basic comes to ₹7,994 and ZAREF Commerce Growth to ₹4,499, before tax and payment provider fees.",
    date: "2026-12-24",
    image: "/features/reports.webp",
    sections: [
      { title: "The four costs to add up", list: ["The plan: a fixed price each month or year.", "The platform fee: a share of each sale, on top of the plan. Some platforms charge it and some do not.", "The payment provider fee: what Razorpay, Cashfree or PayU charge. You pay this on any platform.", "Apps: extra monthly charges for things the plan leaves out."] },
      { title: "A worked example", paragraphs: ["A brand gets 500 orders a month at ₹1,000 each, ₹5,00,000 in all. Buyers pay ₹3,00,000 of it online and the rest is cash on delivery. It uses its own Indian payment provider. Prices were checked on 24 December 2026, before tax."], table: [["Shopify Basic plan, paid monthly", "₹1,994"], ["Shopify fee, 2% of ₹3,00,000", "₹6,000"], ["Shopify Basic in total", "₹7,994"], ["ZAREF Commerce Growth plan, paid monthly", "₹4,499"], ["ZAREF fee on sales", "₹0"], ["ZAREF Commerce in total", "₹4,499"]] },
      { title: "When Shopify costs less", paragraphs: ["Shopify does not add its fee to cash on delivery. If nearly all your orders are COD, Shopify Basic at ₹1,994 is cheaper than ZAREF Growth at ₹4,499.", "Against the Growth plan, the point where they cost the same is about ₹1,25,000 a month paid online. Below that Shopify Basic is cheaper. Above it, ZAREF is."] },
      { title: "Check the order limit", paragraphs: ["ZAREF Commerce plans have an order limit: 300 a month on Starter and 1,000 on Growth. Count your orders in your busiest month, not an average one. Shopify lists no order limit on its pricing page."] },
      { title: "Questions to ask any platform", list: ["Do you take a share of each sale? Does it change with my payment provider?", "Is cash on delivery charged the same way?", "What happens when I cross the order limit?", "Which apps will I need, and what does each one cost?", "Can I export my products, customers and orders if I leave?"] },
      { title: "Who wrote this", paragraphs: ["We make ZAREF Commerce, so we are not neutral. The Shopify figures come from its India pricing page and help centre, and you can check each one there."] },
    ],
    next: { href: "/compare/shopify", label: "Try it with your own sales" },
  },
  {
    slug: "b2b-dealer-ordering-checklist",
    topic: "B2B",
    title: "Taking dealer orders online: what to decide first",
    description: "A checklist for manufacturers and wholesalers moving dealer orders from phone and WhatsApp to an online portal: prices, minimums, credit and approvals.",
    answer: "Before you choose software, write down who can order, what price each dealer sees, the minimum quantity, who approves an order and how dealers pay. Those five answers decide whether a ready-made plan is enough or you need a custom portal.",
    date: "2026-12-24",
    image: "/features/orders.webp",
    sections: [
      { title: "Who can order", list: ["Can anyone register, or do you approve each dealer?", "Does one dealer need several logins, for a buyer and an owner?", "Should prices stay hidden until a dealer signs in?"] },
      { title: "What each dealer pays", paragraphs: ["Most wholesalers have more than one price for the same item. Write down every reason a price changes."], list: ["A price list for each dealer or group.", "A lower price for a bigger quantity.", "Prices that change with city or transport."] },
      { title: "Quantities and stock", list: ["The smallest order you accept, for each item and in total.", "Case packs, such as 12 or 24 pieces.", "Whether dealers may order what is not in stock."] },
      { title: "Approval and payment", list: ["Which orders need your approval before packing?", "Who gets credit, how much and for how many days?", "How do you stop new orders when old bills are unpaid?", "Which details must go on the GST invoice?"] },
      { title: "What it must connect to", paragraphs: ["If your stock and bills are already in accounting software, decide which system is the main one. Two systems that both change stock will disagree."] },
      { title: "Start small", paragraphs: ["Begin with ten dealers who already order often and your fifty best-selling items. Keep taking phone orders while they try it. Fix what confuses them, then add the rest."] },
      { title: "How ZAREF does it", paragraphs: ["B2B ordering is not a switch in our standard plans. Our team plans it with you and builds it, with the scope and price agreed first."] },
    ],
    next: { href: "/contact", label: "Tell us how your dealers order" },
  },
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
