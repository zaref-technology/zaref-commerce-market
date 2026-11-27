/**
 * The app catalogue as merchants see it in the workspace (Apps). `live` apps can be connected today;
 * the rest are listed as coming soon. Keep this in step with the merchant app's catalogue.
 */

export interface IntegrationApp {
  name: string;
  by: string;
  description: string;
  live: boolean;
  /** A square logo from the provider, served from /public. Apps without one show their initials. */
  logo?: string;
  /** Small or transparent logos sit padded on a white tile instead of filling it. */
  padLogo?: boolean;
}

export interface IntegrationCategory {
  key: string;
  title: string;
  intro: string;
  apps: IntegrationApp[];
}

export const integrationCategories: IntegrationCategory[] = [
  {
    key: "shipping",
    title: "Shipping",
    intro: "Couriers and shipping platforms: live prices, labels, pickups and tracking.",
    apps: [
      { name: "Shiprocket", logo: "/apps/shiprocket.png", by: "Shiprocket", live: true, description: "One account, many couriers: compare prices for each parcel, print labels, book pickups and track automatically." },
      { name: "Delhivery", logo: "/apps/delhivery.png", by: "Delhivery", live: true, description: "Your own Delhivery contract: book, print labels, schedule pickups and track without typing a tracking number." },
      { name: "iThink Logistics", logo: "/apps/ithink.png", by: "iThink Logistics", live: true, description: "Compare courier rates, book parcels and follow them without typing tracking numbers." },
      { name: "Shipway", logo: "/apps/shipway.png", padLogo: true, by: "Shipway", live: false, description: "Book parcels across several couriers and send tracking updates to buyers." },
      { name: "Blue Dart", by: "Blue Dart", live: false, description: "Book parcels with your Blue Dart account and track them automatically." },
      { name: "DTDC", logo: "/apps/dtdc.png", padLogo: true, by: "DTDC", live: false, description: "Book parcels with your DTDC account and track them automatically." },
      { name: "Xpressbees", logo: "/apps/xpressbees.png", padLogo: true, by: "Xpressbees", live: false, description: "Book parcels with your Xpressbees account and track them automatically." },
    ],
  },
  {
    key: "payments",
    title: "Payments",
    intro: "Take online payments from buyers: UPI, cards, net banking and wallets.",
    apps: [
      { name: "Razorpay", logo: "/apps/pay-razorpay.png", by: "Razorpay", live: true, description: "UPI, cards, net banking and wallets through your Razorpay account." },
      { name: "Cashfree", logo: "/apps/pay-cashfree.png", by: "Cashfree Payments", live: true, description: "UPI, cards and net banking with fast settlements to your Cashfree account." },
      { name: "PayU", logo: "/apps/pay-payu.png", padLogo: true, by: "PayU", live: true, description: "UPI, cards, net banking and EMI through your PayU account." },
      { name: "Stripe", logo: "/apps/pay-stripe.png", by: "Stripe", live: true, description: "Cards from buyers in India and abroad, through your Stripe account." },
      { name: "PhonePe Payment Gateway", logo: "/apps/phonepe-pg.png", by: "PhonePe", live: false, description: "UPI, cards and net banking through your PhonePe business account." },
      { name: "Paytm Payment Gateway", logo: "/apps/paytm-pg.png", padLogo: true, by: "Paytm", live: false, description: "UPI, cards, wallets and net banking through Paytm." },
      { name: "Snapmint", logo: "/apps/snapmint.png", by: "Snapmint", live: false, description: "Buy now, pay later in easy monthly instalments, no credit card needed." },
    ],
  },
  {
    key: "orders",
    title: "Orders and COD",
    intro: "Fewer parcels that come back.",
    apps: [
      { name: "COD confirmation", logo: "/brand/zaref-mark.png", padLogo: true, by: "ZAREF", live: true, description: "Ask every cash-on-delivery buyer to confirm by WhatsApp or SMS before you ship, and flag orders likely to come back." },
    ],
  },
  {
    key: "messaging",
    title: "WhatsApp and SMS",
    intro: "Order updates, sign-in codes and back-in-stock messages. One SMS and one WhatsApp service at a time.",
    apps: [
      { name: "WhatsApp (Meta Cloud API)", logo: "/apps/whatsapp-cloud.png", padLogo: true, by: "Meta", live: true, description: "WhatsApp messages from your own business number. Needs a verified Meta business and approved message templates." },
      { name: "MSG91", logo: "/apps/msg91.png", padLogo: true, by: "MSG91", live: true, description: "SMS in India with DLT-registered templates. Needs a DLT entity, a sender ID and approved templates." },
      { name: "2Factor", logo: "/apps/2factor.png", padLogo: true, by: "2Factor", live: true, description: "Transactional SMS in India with DLT-registered templates and your approved sender ID." },
      { name: "Twilio SMS", logo: "/apps/twilio-sms.png", by: "Twilio", live: true, description: "SMS worldwide. In India the sender and templates must also be registered on DLT." },
      { name: "Fast2SMS", logo: "/apps/fast2sms.png", padLogo: true, by: "Fast2SMS", live: true, description: "DLT SMS in India, to Indian mobile numbers." },
      { name: "Textlocal", by: "Textlocal", live: true, description: "SMS in India. The text sent must match a DLT template exactly." },
      { name: "Gupshup SMS", logo: "/apps/gupshup-sms.png", by: "Gupshup", live: true, description: "Enterprise SMS in India, with DLT template and entity IDs sent with every message." },
    ],
  },
  {
    key: "email",
    title: "Email",
    intro: "Send order emails from your own provider and domain. One at a time.",
    apps: [
      { name: "SMTP server", by: "Your own mail server", live: true, description: "Any mail server you already have: Google Workspace, Zoho Mail, Amazon SES, Microsoft 365 or your host." },
      { name: "Resend", logo: "/apps/email-resend.png", by: "Resend", live: true, description: "Verify your domain in Resend, then paste an API key." },
      { name: "SendGrid", logo: "/apps/email-sendgrid.png", by: "Twilio SendGrid", live: true, description: "Verify a sender or domain in SendGrid, then paste an API key with Mail Send access." },
      { name: "Brevo", logo: "/apps/email-brevo.png", by: "Brevo", live: true, description: "Add and verify your sender in Brevo, then paste an API key." },
      { name: "Postmark", logo: "/apps/email-postmark.png", by: "Postmark", live: true, description: "Fast, reliable order emails. Confirm your sender signature, then paste the server token." },
      { name: "Mailgun", logo: "/apps/email-mailgun.png", by: "Mailgun", live: true, description: "Add and verify your sending domain, then paste a sending API key." },
    ],
  },
  {
    key: "channels",
    title: "Sales channels",
    intro: "Sell where buyers already look, from the same products and stock.",
    apps: [
      { name: "Google Shopping", logo: "/apps/google-merchant.png", by: "Google", live: true, description: "Show your products on Google Shopping from your catalogue." },
      { name: "Facebook & Instagram Shop", logo: "/apps/meta-catalog.png", by: "Meta", live: true, description: "Sell on Facebook and Instagram from the same products." },
      { name: "Amazon", logo: "/apps/amazon.png", padLogo: true, by: "Amazon", live: false, description: "Sell on Amazon from the same products and stock." },
      { name: "Flipkart", logo: "/apps/flipkart.png", by: "Flipkart", live: false, description: "Sell on Flipkart from the same products and stock." },
      { name: "Meesho", logo: "/apps/meesho.png", padLogo: true, by: "Meesho", live: false, description: "Sell on Meesho from the same products and stock." },
    ],
  },
  {
    key: "analytics",
    title: "Analytics and ads",
    intro: "See who visits and measure your ads.",
    apps: [
      { name: "Google Analytics 4", logo: "/apps/ga4.png", by: "Google", live: true, description: "See visits, where buyers come from and what they look at." },
      { name: "Google Tag Manager", logo: "/apps/gtm.png", padLogo: true, by: "Google", live: true, description: "Manage Google Ads, Search Console and other tags without changing the store." },
      { name: "Meta Pixel", logo: "/apps/meta-pixel.jpg", by: "Meta", live: true, description: "Measure and retarget visitors from Facebook and Instagram ads." },
      { name: "Meta Conversions API", logo: "/apps/meta-capi.jpg", by: "Meta", live: true, description: "Send every sale and checkout to Meta from the server, so ads are measured even when a browser blocks the pixel." },
      { name: "Google Ads conversions", logo: "/apps/google-ads.jpg", by: "Google", live: false, description: "Count sales from your Google ads, so bidding learns what sells." },
      { name: "Microsoft Clarity", logo: "/apps/microsoft-clarity.png", by: "Microsoft", live: false, description: "Free heatmaps and session recordings." },
      { name: "Hotjar", logo: "/apps/hotjar.png", by: "Hotjar", live: false, description: "Heatmaps, recordings and quick surveys." },
    ],
  },
  {
    key: "later",
    title: "Marketing, accounting and operations",
    intro: "Being built next.",
    apps: [
      { name: "Mailchimp", logo: "/apps/mailchimp.png", by: "Intuit Mailchimp", live: false, description: "Email newsletters and campaigns to your customers." },
      { name: "Klaviyo", logo: "/apps/klaviyo.png", by: "Klaviyo", live: false, description: "Email and SMS marketing driven by what buyers do." },
      { name: "CleverTap", logo: "/apps/clevertap.png", by: "CleverTap", live: false, description: "Customer journeys and push campaigns." },
      { name: "Zoho Books", logo: "/apps/zoho-books.png", padLogo: true, by: "Zoho", live: false, description: "Paid orders become invoices and payments in Zoho Books, and refunds become credit notes." },
      { name: "E-way bill and e-invoice", by: "GST", live: false, description: "E-way bills and GST e-invoices for your orders without the government portal." },
      { name: "Tally", logo: "/apps/tally.png", padLogo: true, by: "Tally Solutions", live: false, description: "Export sales vouchers for your accountant to import into Tally." },
      { name: "Freshdesk", logo: "/apps/freshdesk.png", by: "Freshworks", live: false, description: "Turn buyer emails and chats into support tickets." },
      { name: "Zendesk", logo: "/apps/zendesk.jpg", by: "Zendesk", live: false, description: "Support tickets and a help centre for your buyers." },
      { name: "Unicommerce", by: "Unicommerce", live: false, description: "Warehouse and multi-channel order management." },
      { name: "EasyEcom", logo: "/apps/easyecom.png", by: "EasyEcom", live: false, description: "Inventory and orders across every channel in one place." },
    ],
  },
];

export const liveApps = integrationCategories.flatMap((category) => category.apps.filter((app) => app.live));

export const appsWithLogos = integrationCategories.flatMap((category) => category.apps.filter((app) => app.logo));
