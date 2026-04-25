# SquidnSplash

A playful ecommerce site for **SquidnSplash** — children's swim caps with attached play hair. Built on TanStack Start and deployed to Netlify, with Stripe Checkout for purchases.

## Products

Two products, two variants each:

- **Girls SquidnSplash Cap** — polyurethane cap with a waterproof inner layer and attached heat-resistant synthetic play hair.
  - *Bubblegum Dream* — pink cap, 30" pink hair
  - *Rainbow Splash* — pink cap, 28" rainbow hair
- **Boys SquidnSplash Cap** — polyurethane cap with a waterproof inner layer and attached 10" loc-style hair made from 100% real human hair.
  - *Sandbar Locs* — black cap, black & brown locs
  - *Lava Locs* — black cap, black & red locs

All caps feature a built-in adjustable strap and are sized for children ages 3 and up.

## Tech

| Layer | Tech |
|------|------|
| Framework | TanStack Start |
| Routing | TanStack Router v1 (file-based) |
| UI | React 19 + Tailwind CSS 4 |
| Payments | Stripe Checkout |
| Deploy | Netlify |
| Language | TypeScript 5.7 (strict) |

## Run it locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build → dist/
npm run preview  # preview the build
```

To run with the Netlify emulation layer (recommended for a production-like dev experience):

```bash
netlify dev      # http://localhost:8888
```

## Environment variables

| Name | Purpose |
|------|---------|
| `STRIPE_SECRET_KEY` | Stripe secret key. Required for checkout to work — when unset, the Buy button shows "Checkout Unavailable". |
| `SITE_URL` | Public site URL used for Stripe success/cancel redirects. Defaults to `http://localhost:3000`. |

## Project layout

```
public/              Brand assets, product photography, logo
src/
  components/        Header, BuyButton
  data/products.ts   Product catalog with variants
  lib/stripe.ts      Server functions for Stripe checkout
  routes/            File-based routes (home, product detail, checkout)
  styles.css         Tailwind + brand tokens
```

See [AGENTS.md](./AGENTS.md) for a deeper tour of the architecture.
