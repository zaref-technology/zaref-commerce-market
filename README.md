# ZAREF Commerce Marketing Website

The public marketing and discovery website for ZAREF Commerce.

## Domain boundaries
- `zarefcommerce.in`: Public marketing pages, SEO content, product education and future free tools.
- `merchant.zarefcommerce.in`: Separate merchant application. Login and account CTAs redirect to this application. The public site links to the 14-day free trial at `/signup`.
- Commerce Core remains a separate API backend. This repository does not contain merchant authentication, dashboard features or commerce business logic.

## Stack
- Next.js 16 App Router + TypeScript
- React 19
- Tailwind CSS v4
- shadcn/ui conventions (New York style, CSS variables, Lucide icons)
- Server Components by default; Client Components only for interactive UI
- pnpm 10

## Local development
Requirements: Node.js 24+ and pnpm 10.

```bash
pnpm install
pnpm dev
```

## Quality checks
```bash
pnpm lint
pnpm typecheck
pnpm build
```

## Project structure
- `src/app`: routes, layouts, metadata, sitemap and robots.
- `src/components/brand`: official brand lockup.
- `src/components/layout`: shared site header and footer.
- `src/components/marketing`: homepage and landing-page sections.
- `src/components/ui`: reusable shadcn-style primitives.
- `src/config`: site and navigation configuration.
- `src/data`: typed marketing content.
- `src/lib`: shared utilities.
- `src/types`: shared types.
- `public/brand`: official ZAREF brand assets copied from the Commerce Apps brand master.

Add hooks, services and stores only when an actual interactive or data-backed feature needs them; avoid empty abstraction folders.

## Product accuracy
Feature copy is based on the current Commerce Apps and Core development branches. Provider availability and other gated capabilities depend on merchant configuration and verification. Do not publish unverified pricing, customer counts, testimonials, guarantees or unsupported integrations.

## Homepage video
The 15-second silent loop in `public/video/merchant-*` uses five clips under the [Pexels license](https://www.pexels.com/license/). The people shown are illustrative. Keep each MP4 and its first-frame WebP together when replacing the desktop and portrait edits.

1. [Choosing clothes](https://www.pexels.com/video/fashion-girl-designer-clothes-3917742/)
2. [Working on a tablet](https://www.pexels.com/video/a-businessman-using-his-tablet-8246440/)
3. [Working in a fashion studio](https://www.pexels.com/video/a-woman-working-as-a-fashion-designer-8400744/)
4. [Organising parcels](https://www.pexels.com/video/young-delivery-guy-arranging-cardboard-box-in-the-rack-6170317/)
5. [Arranging flowers](https://www.pexels.com/video/a-female-florist-arranging-flowers-5399644/)

## Order journey photography

The four photos in `public/order/` illustrate an example order. They are used under the [Pexels license](https://www.pexels.com/license/), which permits commercial website use. The photographers retain copyright. The people pictured do not represent customer endorsements.

- [Placed — Helena Lopes](https://www.pexels.com/photo/young-woman-using-smartphone-on-couch-6957647/)
- [Packed — Kampus Production](https://www.pexels.com/photo/close-up-of-person-packing-an-order-into-a-cardboard-box-7857523/)
- [Dispatched — Tima Miroshnichenko](https://www.pexels.com/photo/delivery-man-carrying-a-box-6169584/)
- [Delivered — Mike Jones](https://www.pexels.com/photo/a-delivery-person-handing-out-a-package-9461230/)

## Why ZAREF Commerce previews

The four WebP files in `public/why/` are edited illustrations based on supplied storefront, payment, catalogue and analytics screenshots. The figures are examples. Keep personal details, browser chrome, order identifiers and payment QR codes out of replacement assets.

## Homepage feature cards

The photos in `public/features/` are from Pexels and use the [Pexels license](https://www.pexels.com/license/). The domain, stock, payment, discount and visitor figures are examples.

- [Storefront](https://images.pexels.com/photos/8484138/pexels-photo-8484138.jpeg)
- [Catalogue and stock](https://images.pexels.com/photos/4484151/pexels-photo-4484151.jpeg)
- [Orders and checkout](https://images.pexels.com/photos/7620904/pexels-photo-7620904.jpeg)
- [Customers](https://images.pexels.com/photos/3932728/pexels-photo-3932728.jpeg)
- [Reports and team](https://images.pexels.com/photos/5410067/pexels-photo-5410067.jpeg)

## Shipping calculator data

`src/data/pincode-directory.json` maps PIN codes to post office, district and state information using the Department of Posts [All India PIN Code Directory](https://data.gov.in/resource/all-india-pincode-directory-till-last-month) under GODL-India. The May 2024 snapshot is [mirrored on GitHub](https://github.com/dropdevrahul/pincodes-india/blob/d262069/pincode.csv). Test-office rows are removed. The lookup shows one representative office per PIN and counts other distinct office names. Head offices are preferred, followed by sub offices. Districts and states are deduplicated.

Retail rate tables and their official sources are in `src/lib/shipping.ts`. The calculator uses the local slab for equal PINs, a local-to-within-state range for different PINs in the same state, and a zone-to-other-states range for inter-state routes.

## Search and link previews

Keep public routes, titles and descriptions in `src/config/pages.ts`. Each page uses the same path for `pageMetadata` and `PageSchema`. The sitemap uses that list. Update `public/llms.txt` when routes or product capabilities change.

The site shares the 1200 × 630 JPEG in `src/assets/zaref-commerce.jpg` at `/opengraph-image`. The image uses the first frame of the “Choosing clothes” clip credited above, the ZAREF logo and the homepage tagline. Only the shipping calculator uses `/shipping-calculator/opengraph-image`. After a production build, check the generated HTML and both image responses in `.next/server/app`. The preview files end in `.body` and contain JPEG and PNG data respectively.

## Settings before launch

- `NEXT_PUBLIC_GA_ID` turns on Google Analytics and counts trial, WhatsApp, call, email and enquiry clicks.
- `LEADS_WEBHOOK_URL` makes the contact form save each enquiry through `/api/enquiries`. See `docs/leads-google-sheet.md` for a Google Sheet. Both are read when the site is built.
- `src/config/legal.ts` holds the business details for `/privacy`, `/terms` and `/refund-policy`. The three pages answer 404 and stay out of the footer and sitemap until every value is filled in.
- `src/data/shopify.ts` holds the Shopify prices on `/compare/shopify`, with the date they were checked. The cost article in `src/data/posts.ts` and the key facts in `public/llms.txt` repeat plan prices in words, so update them together.
- `src/data/industries.ts` and `src/data/posts.ts` hold the industry pages and blog articles.
