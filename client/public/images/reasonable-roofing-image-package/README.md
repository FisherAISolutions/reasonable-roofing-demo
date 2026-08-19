# Reasonable Roofing Image Package

This folder contains every image currently used by the exported homepage, renamed for easy local use.

## Quick installation for the exported project

1. Open your extracted website folder.
2. Create this folder if it does not exist: `client/public/images/`.
3. Copy the **contents** of this package’s `images/` folder into `client/public/images/`.
4. Replace the current `/manus-storage/...` references in the website code with the matching `/images/...` paths below.
5. Run `pnpm install` and then `pnpm build` before uploading the project to GitHub or importing it into Vercel.

## Image replacement map

| New local path | Used for | Replace the current image reference in |
|---|---|---|
| `/images/hero-roof-home.jpg` | Main hero background | `client/src/index.css` |
| `/images/pnw-rainy-roof.jpg` | Pacific Northwest weather-section photo | `client/src/index.css` |
| `/images/rr-concept-logo.png` | Proposed RR concept logo | `client/src/components/LogoMark.tsx` |
| `/images/finished-residential-roof.webp` | Roof Replacement service card and gallery image | `client/src/data/site.ts` |
| `/images/roofing-crew.jpg` | Roof Repair service card and gallery image | `client/src/data/site.ts` |
| `/images/roof-cleaning.jpg` | Roof Cleaning service card and gallery image | `client/src/data/site.ts` |
| `/images/moss-removal.jpg` | Moss Removal service card | `client/src/data/site.ts` |
| `/images/roof-installation.webp` | Project-gallery “Roof installation” image | `client/src/data/site.ts` |
| `/images/residential-roofline.png` | Project-gallery “Residential roofline” image | `client/src/data/site.ts` |
| `/images/on-the-roofline.jpg` | About-section roofing-team photo | `client/src/pages/Home.tsx` |

> The `rr-concept-logo.png` file is a proposed concept mark, not a representation of the company’s existing brand identity. The gallery photographs remain labeled **CONCEPT IMAGE** in the website because they are not presented as the company’s verified work.
