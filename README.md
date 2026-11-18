# ZAREF Commerce Marketing Website

Public marketing, discovery and growth website for ZAREF Commerce.

## Domains
- `commerce.zaref.in`: public marketing website, SEO pages, resources and merchant tools.
- `merchant.zaref.in`: separate merchant application. Login and signup CTAs redirect here.
- Commerce Core remains a separate backend used by the merchant application through versioned APIs.

## Stack
- Next.js App Router + TypeScript
- Tailwind CSS v4
- shadcn/ui conventions (New York style, CSS variables, Lucide icons)
- Server Components by default; Client Components only for interactive UI

## Local development
Requirements: Node.js 20.9+.

```bash
npm install
npm run dev
```

## Quality checks
```bash
npm run lint
npm run typecheck
npm run build
```

## Architecture
- `src/app`: routes, layouts, metadata, sitemap and robots.
- `src/components/brand`: brand components.
- `src/components/layout`: shared site chrome.
- `src/components/marketing`: marketing page sections.
- `src/config`: site and navigation configuration.
- `src/lib`: reusable utilities.
- `src/hooks`, `src/services`, `src/stores`, `src/types`: add when supported by actual requirements; avoid empty abstractions.

This repository does not implement merchant authentication, dashboard features or commerce business logic.

Initial marketing copy is conservative. Verify capabilities against Commerce Apps and Core before publishing feature-specific claims, pricing, integrations, customer stories or performance statements.
