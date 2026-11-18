# ZAREF Commerce Marketing Website

Public marketing, discovery, and growth website for ZAREF Commerce.

## Domain responsibilities

- `commerce.zaref.in`: Public marketing website, SEO pages, resources, and free merchant tools.
- `merchant.zaref.in`: Merchant application. Authentication and merchant operations remain in the separate application repository.
- Commerce Core remains a separate backend accessed through its versioned APIs by the merchant application.

## Engineering principles

- Next.js App Router and TypeScript.
- Tailwind CSS and shadcn/ui.
- Lucide icons with a consistent icon system.
- Server Components by default; Client Components only for interactive UI.
- Feature-oriented, reusable components with separate configuration, content, hooks, libraries, services, stores, and types where justified.
- SEO-first routing, metadata, canonical URLs, structured data, sitemap, and robots directives.
- Accessible, responsive, performance-conscious implementation.
- No invented customer counts, testimonials, integrations, or product capabilities.

## Repository scope

This repository contains only the public marketing website. It must not duplicate merchant authentication, dashboard functionality, or commerce business logic.

## Local development

Setup instructions will be added with the application scaffold.
