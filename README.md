# ZAREF Commerce Marketing Website

The public marketing and discovery website for ZAREF Commerce.

## Domain boundaries
- `commerce.zaref.in`: Public marketing pages, SEO content, product education and future free tools.
- `merchant.zaref.in`: Separate merchant application. Login and account CTAs redirect to this application. Merchant accounts are provisioned by ZAREF; the public site does not advertise self-service signup.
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
