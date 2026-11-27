# `src/assets/`

Vite-bundled static assets — importable as modules
(`import img from "@/assets/x.png"`), which gives hashed URLs and
build-time checks. Use this folder only for art the build must hash;
public-facing, URL-addressed images belong in `../../public/assets/`.

Current contents:

- `home/hero-laptop.png` — laptop cut-out in the home hero collage.
- `home/hero-portrait.png` — portrait cut-out in the home hero collage.

Both are wired through `constants/home.ts` (`HERO_IMAGES`) and rendered
by `Hero → HeroArt → PhotoFrame`.

Guidelines for new assets:

- Group by feature (`home/`, `about/`, …) as the folder grows.
- Name by section + variant (`about-portrait.png`), not `final2.png`.
- Optimize before commit (SVGs hand-tuned; PNG/WebP ≤ ~200 KB).
- Public-facing, hash-free assets (favicon, robots, share card) go in
  `../../public/` instead.
