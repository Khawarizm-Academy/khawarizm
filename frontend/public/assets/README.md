# `public/assets/` — where every asset is used

Served hash-free at `/assets/…`. Files are grouped by the feature that
uses them, not by their original Figma export name. Use this map before
adding or moving anything.

```
assets/
├── brand/            Khawarizm identity (header, favicon, share card)
├── home/             Home-page illustrations
├── about/            About-page story + team photos
├── projects/         Project cards and project-page gallery
├── testimonials/     Client avatars + rating strips
├── shared/           Art reused by several pages
└── figma-reference/  Art used only by the FigmaReference pages
```

| Folder | Files | Used by |
| ------ | ----- | ------- |
| `brand/` | `logo.svg` | `components/layout/logo.tsx`, both `FigmaReference.tsx` pages |
| `home/` | `hero-illustration.svg` | `pages/home/sections/hero.tsx` |
| | `about-illustration.svg` | `pages/home/sections/about.tsx` |
| | `cta-illustration.svg` | `pages/home/sections/cta.tsx` |
| `about/` | `story-main.webp` | `pages/about/sections/story.tsx` |
| | `story-gallery-1…4.webp` | `pages/about/sections/story.tsx` |
| | `team-1…4.webp` | `constants/about.ts` |
| `projects/` | `project-1…4.webp` | `constants/home.ts`, `pages/project/index.tsx` |
| `testimonials/` | `avatar-1…4.webp` | `constants/home.ts` |
| | `rating-1…4.svg` | `components/blocks/testimonial-card.tsx` |
| `shared/` | `cta-illustration.svg` | About / Project / Services / Works CTA bands |
| `figma-reference/` | `triangle.svg`, `combined-shape.svg`, `arrow.svg`, `social-about.svg`, `social-home.svg` | `pages/about/FigmaReference.tsx`, `pages/home/FigmaReference.tsx` only |

## Conventions

- **Name by role, not by export id.** `team-1.webp`, not `41-3145.webp`.
- **One folder per feature.** If an asset is used by two unrelated
  pages, put it in `shared/` instead of duplicating it.
- **`figma-reference/` is not production art.** Those files exist only
  so the archived Figma-reference pages keep rendering; do not reuse
  them in live sections.
- **Keep the brand square in sync.** `brand/logo.svg`, `../favicon.svg`
  and the `og-image.png` share card all represent the same identity.
- **Root-level public files are conventions:** `favicon.svg`,
  `og-image.png`, `robots.txt`, `sitemap.xml`. Do not move them into
  `assets/` without updating `index.html` and `src/seo/`.

## Adding an asset

1. Drop it in the matching feature folder (create one only when a new
   feature genuinely needs it).
2. Reference it by absolute URL: `/assets/<folder>/<name>.<ext>`.
3. Add a row to the table above.
4. Optimize first: SVG hand-tuned, PNG/WebP ≤ ~200 KB.
