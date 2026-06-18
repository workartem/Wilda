# Wilda — flower studio

A rebrand of the floral delivery landing page, rebuilt as a real frontend project.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript 5.9 (strict) · Tailwind CSS 4 · Biome

---

## Getting started

```bash
pnpm install
pnpm dev
```

Then open http://localhost:3000.

Other scripts:

```bash
pnpm build    # production build
pnpm start    # serve the production build
pnpm lint     # Biome lint + checks
pnpm format   # Biome format --write
```

> Requires Node 18.18+ (Node 20+ recommended) and pnpm 10. npm/yarn/bun work too.

---

## The rebrand

**Name:** Floréal → **Wilda** — short, warm, ownable, and easy to say out loud. It keeps
the "wild / flora" association without sounding like a generic flower shop.

**Logo:** a hand-built SVG bloom mark — five petals rotated around a dark seed center, in
terracotta. It scales cleanly from favicon to hero and lives in `public/logo-mark.svg`,
`src/app/icon.svg`, and the `<Logo />` React component.

**Type:**

- Display — Bricolage Grotesque (tight, characterful caps)
- Body — Hanken Grotesk (clean, warm)
- Accent — Fraunces italic (one editorial serif moment, used in the testimonial)

Loaded via `next/font/google`, so there are no blocking font requests.

**Palette** (defined as Tailwind v4 tokens in `src/app/globals.css`):

| Token         | Hex       |
| ------------- | --------- |
| paper         | `#F3EFE6` |
| sand          | `#E3DBCF` |
| sage          | `#C2C9B2` |
| taupe         | `#766161` |
| espresso      | `#1C0101` |
| terracotta    | `#C0552B` |

---

## Structure

```
src/
  app/
    layout.tsx       # fonts + metadata
    page.tsx         # composes the sections
    globals.css      # Tailwind v4 @theme tokens, animations
    icon.svg         # favicon / app icon
  components/        # one file per section + Logo / Reveal primitives
  lib/
    bouquets.ts      # all copy + product data
    utils.ts         # cn(), formatPrice(), bg()
public/
  logo-mark.svg
  flowers/           # imagery
```

The **Build your bouquet** section (`components/bouquet-builder.tsx`) is the signature
interaction: choosing a palette swaps the preview image and name, size updates the live
price, and Add to cart fires a toast. It respects `prefers-reduced-motion`.

## Notes

- The flower photos in `public/flowers/` are AI-generated placeholders. Swap them for real
  product photography before going live.
- Copy, prices, and addresses are sample content.
