# Shayan Ali Zafar — Portfolio

Editorial monochrome portfolio for **Shayan Ali Zafar**, AI Enabled Data Driven Marketeer. Built with Vite, React, TypeScript, Tailwind CSS, GSAP (ScrollTrigger), and Lenis. No backend or API keys required.

## Highlights

- **Signature Kinetic Hero**: Giant `SHAYAN ALI ZAFAR` typography that distorts smoothly around the cursor or touch input, then shrinks into the fixed navigation bar on scroll.
- **Selected Work**: Pinned horizontal gallery on desktop (`>= 1024px`), clean vertical editorial stack on mobile, with an accessible full-screen case study lightbox.
- **Word-by-Word About Manifesto**: Scroll-scrubbed editorial copy reveal paired with a monochrome portrait, operating principles, and experience ledger.
- **Interactive Capabilities Index**: Large keyboard-accessible service list with expandable deliverables, benchmarks, and tooling.
- **Inverted Contact Stage**: Stark white-on-black contrast shift featuring magnetic email copy-to-clipboard and a validated client-side inquiry modal that prepares a pre-filled `mailto:` brief.
- **Performance & Accessibility**: Strictly two font families (`Archivo` + `Manrope`), optimized lazy-loaded WebP photography, `prefers-reduced-motion` support, semantic landmarks, focus-visible rings, and complete OpenGraph/Twitter/JSON-LD metadata.

## Edit Your Content

All copy, links, metrics, case studies, services, and social URLs live in **one file**:

```text
src/content/portfolio.ts
```

Swap your images inside `src/assets/images/` (WebP recommended) and update the ES imports at the top of `src/content/portfolio.ts`.

## Local Development

```bash
npm install
npm run dev
```

Run the production build check:

```bash
npm run build
npm run preview
```

Run the unit test suite for motion math and validation:

```bash
npx tsx --test src/utils/portfolioMath.test.ts
```

## Deploy to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository into Vercel.
3. Vercel automatically detects Vite and reads `vercel.json` (`npm run build` -> `dist/`). No environment variables are required.
