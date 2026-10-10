# NATH & JAID — MVP website

Static Astro site for the Fall Collection. Start with [`AGENT.md`](./AGENT.md): it defines the scope and maps every topic to its authoritative file in [`brand/`](./brand/).

## Commands

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs dist/
npm run check    # type + template diagnostics
```

Set `SITE_URL` (e.g. `SITE_URL=https://example.com npm run build`) so canonical and Open Graph URLs are absolute to the production domain.

## Where things live

| Path | Purpose |
|---|---|
| `src/data/collections.ts` | Collections: tagline, copy, hero, shared specs, scent moods, product order, featured candle (from `brand/product/<season>-collection.md`) |
| `src/data/products.ts` | Products: notes, structure, story, price, vessel accent color, images + alt text |
| `src/data/site.ts` | Navigation, announcement bar, social placeholders, seasonal accents |
| `src/styles/global.css` | Color + type tokens from `brand/color.md` and `brand/typography.md` |
| `src/components/` | Header, Footer, Logo, AnnouncementBar, Breadcrumb, CollectionHero, ScentMoodLinks, ProductCard/Grid/Gallery, ScentNotes, ProductSpecs, FeaturedCarousel, AddToBag, NewsletterSignup |
| `scripts/build-logos.mjs` | Crops the approved `brand/logo` SVGs into `public/brand/` (runs before dev/build) |

Product images are imported directly from `brand/product/images/<season>/` and optimized (AVIF + WebP, responsive widths) at build time.

## Adding a collection

1. Document the collection in `brand/product/<season>-collection.md` and add its images to `brand/product/images/<season>/`.
2. Add its products to `src/data/products.ts` and the collection (scent moods, product order, featured candle) to `src/data/collections.ts`.
3. Change `ACTIVE_COLLECTION` when it should lead the homepage, header, and footer.

Routes `/collections/<slug>` and `/products/<slug>` are generated automatically.

## Not wired up yet (MVP)

- Newsletter and contact forms validate and confirm on the page but do not send data anywhere.
- The bag is stored in `localStorage` on the visitor's device; there is no checkout.
- Social handles and policy pages are pending.
