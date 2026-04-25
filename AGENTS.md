# AGENTS.md

Overview of the SquidnSplash storefront for developers and AI agents.

## Project

Ecommerce site for **SquidnSplash**, a children's swim cap brand. Caps come with attached "play hair" (synthetic for girls, human hair for boys). Two products with two variants each, paid via Stripe Checkout. Built on TanStack Start, deployed to Netlify.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 (via `@tailwindcss/vite`) |
| Payments | Stripe Checkout (`stripe` SDK) |
| Validation | Zod (route search params) |
| Language | TypeScript 5.7 (strict) |
| Deployment | Netlify |

## Directory Structure

```
public/
  logo.png              SquidnSplash logo used in header + favicon
  hero-splash.png       Hero hero image
  hero-summer.png       Parent-trust section image
  products/             Product + variant photography (4 images)
src/
  components/
    BuyButton.tsx       Stripe checkout trigger; supports productId + variantId
    Header.tsx          Sticky brand header with nav
  data/
    products.ts         Product catalog: Product/ProductVariant types + data
  lib/
    stripe.ts           Server functions: getStripeEnabled, createCheckoutSession
  routes/
    __root.tsx          Root shell: meta/fonts, <Header/>, <Outlet/>, footer
    index.tsx           Marketing home: hero, trust bar, product showcase,
                        audience sections (girls/boys/unisex), parent trust,
                        how-it-works, care, CTA band
    products/
      $productId.tsx    Detail page with variant swatches + gallery
    checkout/
      success.tsx       Post-checkout success screen
      cancel.tsx        Post-checkout cancel screen
  router.tsx            TanStack Router setup from generated routeTree
  styles.css            Tailwind entry + brand tokens + animations
netlify.toml            Netlify build/dev config
vite.config.ts          Vite + TanStack Start + Tailwind + Netlify plugin
```

## Key Concepts

### File-Based Routing (TanStack Router)

Routes live in `src/routes/`:
- `__root.tsx` — HTML shell (`shellComponent`) wrapping every page with the brand header/footer
- `index.tsx` — `/` marketing + storefront
- `products/$productId.tsx` — `/products/:productId`, variant selected via `?variant=` search param (validated with Zod)
- `checkout/success.tsx` and `checkout/cancel.tsx` — Stripe redirect destinations

### Product Data Model

`src/data/products.ts` exports:

```ts
interface Product {
  id: number
  slug: string
  name: string
  audience: 'girls' | 'boys'
  tagline: string
  shortDescription: string
  description: string
  highlights: string[]
  material: string
  hairType: string
  ageRange: string
  care: string[]
  price: number            // whole dollars
  variants: ProductVariant[]
}

interface ProductVariant {
  id: string               // kebab style, used in URL search param
  name: string
  colorLabel: string
  hairLabel: string
  hairLength: string       // display string, e.g. '30"'
  swatch: string           // CSS color or gradient for the selector dot
  accent: string
  image: string
  gallery?: string[]
}
```

Helpers: `findProduct(idOrSlug)` and `findVariant(product, variantId?)` (falls back to the first variant).

### Stripe Checkout

`src/lib/stripe.ts` defines two TanStack Start server functions:

- `getStripeEnabled()` — boolean, returned to the client so the Buy button can render a disabled state when `STRIPE_SECRET_KEY` is missing.
- `createCheckoutSession({ productId, variantId })` — builds a Stripe Checkout Session with variant-specific name, description, and product image, redirecting to `/checkout/success` or `/checkout/cancel` under `SITE_URL`.

The `BuyButton` component in `src/components/BuyButton.tsx` wraps these server functions and redirects the browser to the Stripe-hosted checkout URL.

### Styling

- Tailwind CSS 4 with the `@import "tailwindcss"` entry in `styles.css`.
- Brand palette: pink/fuchsia/sky gradient is the core identity; amber accents for the unisex band.
- Fonts: `Fredoka` (display) and `Nunito` (body) loaded from Google Fonts via `__root.tsx`.
- Small custom utilities in `styles.css`: `.hero-shadow`, `.pattern-wave`, `.bubble`, `.animate-float-soft`, `.animate-wiggle`.

## Conventions

- **TypeScript**: strict mode; import with `@/` alias (`tsconfig.json` maps `@/*` → `src/*`).
- **Components**: PascalCase files; route files kebab/lowercase following TanStack Router conventions.
- **State**: colocated `useState` on the home/product pages for variant selection — no global store needed.
- **Server access**: always via `createServerFn` from `@tanstack/react-start`. No direct fetches to the Stripe API from the browser.

## Non-obvious decisions

- **Boys product is priced higher** ($69 vs $39) because it ships with real human hair. This is reflected in `price` on `products.ts` and communicated on the detail page and homepage.
- **Variant images live with the product, not at the line-item level in Stripe.** We pass a fully qualified image URL to Stripe so it renders correctly on Checkout.
- **`SITE_URL`** falls back to `http://localhost:3000` to make Stripe redirects work during local dev without extra setup.
- **Footer + header** live inside the `__root.tsx` `shellComponent` so they wrap every route without each route having to opt in.
- **Search params validated with Zod** on the product route so `?variant=` is typed and optional.

## Development Commands

```bash
npm run dev      # vite dev server on :3000
npm run build    # production build
netlify dev      # Netlify emulation on :8888 (proxies to :3000)
```

## Environment Variables

| Name | Purpose |
|------|---------|
| `STRIPE_SECRET_KEY` | Required for checkout; absent → "Checkout Unavailable" button state |
| `SITE_URL` | Base URL used for Stripe success/cancel redirects |

## Safety / copy note

Product messaging emphasizes that SquidnSplash caps are intended for splash play and general swim fun, and that adult supervision is always recommended around water. Keep this framing in mind when editing copy.
