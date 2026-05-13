# Asset Manifest — Portfolio Project

## Folder Structure

```
portfolio/
├── index.html
├── style.css
├── script.js
├── ASSET_MANIFEST.md
└── assets/
    ├── images/
    │   ├── profile.jpg        ← Hero section profile photo (400×500) [PLACEHOLDER]
    │   ├── about.jpg          ← About section photo (400×500) [PLACEHOLDER]
    │   ├── project-1.jpg      ← FinTrack Dashboard mockup (600×380) [PLACEHOLDER]
    │   ├── project-2.jpg      ← Bloom Brand Identity (600×380) [PLACEHOLDER]
    │   ├── project-3.jpg      ← ShopEase E-Commerce (600×380) [PLACEHOLDER]
    │   ├── project-4.jpg      ← Medico Health App (600×380) [PLACEHOLDER]
    │   ├── project-5.jpg      ← Nomad Travel Brand (600×380) [PLACEHOLDER]
    │   └── project-6.jpg      ← TaskFlow SaaS App (600×380) [PLACEHOLDER]
    ├── icons/
    │   └── favicon.svg        ← Site favicon (32×32)
    ├── logos/
    │   └── logo.svg           ← Brand logo mark (48×48)
    └── illustrations/
        └── hero-blob.svg      ← Hero background blob shape
```

---

## Asset Details

| File | Section | Dimensions | Status | Notes |
|------|---------|-----------|--------|-------|
| `assets/images/profile.jpg` | Hero | 400×500px | Placeholder SVG | Replace with real portrait photo |
| `assets/images/about.jpg` | About | 400×500px | Placeholder SVG | Replace with real working photo |
| `assets/images/project-1.jpg` | Work | 600×380px | Placeholder SVG | FinTrack Dashboard screenshot/mockup |
| `assets/images/project-2.jpg` | Work | 600×380px | Placeholder SVG | Bloom Brand Identity visual |
| `assets/images/project-3.jpg` | Work | 600×380px | Placeholder SVG | ShopEase website screenshot |
| `assets/images/project-4.jpg` | Work | 600×380px | Placeholder SVG | Medico app mockup |
| `assets/images/project-5.jpg` | Work | 600×380px | Placeholder SVG | Nomad Travel brand visual |
| `assets/images/project-6.jpg` | Work | 600×380px | Placeholder SVG | TaskFlow SaaS screenshot |
| `assets/icons/favicon.svg` | Global | 32×32px | Generated SVG | Lime "A" on dark background |
| `assets/logos/logo.svg` | Navbar | 48×48px | Generated SVG | Lime square with "A" lettermark |
| `assets/illustrations/hero-blob.svg` | Hero | 500×500px | Generated SVG | Decorative radial gradient blob |
| `assets/cv.pdf` | About | — | **MISSING** | Add your CV/resume PDF here |

---

## Design Tokens (CSS Variables)

| Token | Value | Usage |
|-------|-------|-------|
| `--color-bg-primary` | `#0a0a0a` | Page background |
| `--color-bg-secondary` | `#111111` | Alternate section bg |
| `--color-bg-card` | `#161616` | Card backgrounds |
| `--color-accent` | `#c8f135` | Lime green accent |
| `--color-text-primary` | `#ffffff` | Main text |
| `--color-text-secondary` | `#999999` | Muted text |
| `--font-display` | `'Syne'` | Headings |
| `--font-sans` | `'Inter'` | Body text |

---

## What's Missing / Cannot Be Extracted

Since the Figma file is a community design (not directly exportable via API without auth):

1. **Real profile/about photos** — Replace `assets/images/profile.jpg` and `assets/images/about.jpg` with actual photos
2. **Project screenshots/mockups** — Replace `assets/images/project-*.jpg` with real project visuals
3. **CV/Resume PDF** — Add `assets/cv.pdf` for the "Download CV" button to work
4. **Exact font weights** — Using Inter + Syne which match the design's aesthetic closely
5. **Exact pixel measurements** — Approximated from design description; adjust CSS variables as needed

---

## How to Replace Placeholders

1. Drop your real images into `assets/images/` with the same filenames
2. Supported formats: `.jpg`, `.png`, `.webp`, `.avif`
3. Recommended dimensions: profile/about at `4:5` ratio, projects at `16:10` ratio
4. The `onerror` fallback in HTML will show a styled placeholder if images fail to load
