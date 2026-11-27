# `unused-assets/`

Figma exports that no route or component references. They are kept here
for provenance, **outside `public/`**, so they are not served or shipped.

| File | Why it is here |
| ---- | -------------- |
| `41-54.svg`, `41-3070.svg` | Old placeholder wordmarks replaced by `public/assets/brand/logo.svg` |
| `khawarizm-logo-source.svg` | Original 1300×1300 source for the brand logo (the shipped copy adds a `viewBox`) |
| `41-129.webp`, `41-133.webp`, `41-3255.webp`, `41-711.webp` | Unreferenced Figma bitmaps |
| `41-3248.svg`, `41-704.svg`, `41-85.svg`, `64-108.svg`, `I41-3142;31-83.svg` | Unreferenced Figma vector exports |
| `icons.svg` | Legacy icon sprite; the app uses lucide-react |

Safe to delete once the design source is no longer needed. To bring a
file back, move it into `public/assets/<feature>/`, rename it by role,
and add it to `public/assets/README.md`.
