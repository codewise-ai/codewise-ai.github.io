# codewise-ai.github.io

Static home page for Codewise, built with Astro, React 19, Tailwind CSS 4 and daisyUI 5 —
the same UI stack and design tokens as `Codewise.Ui` (`../cli/src/Codewise.Ui`).

## Run locally

```powershell
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run preview
```

## Structure

```text
src/
├─ pages/
│  ├─ index.astro                  # Home entry, imports global styles and mounts HomePage
│  └─ how-it-works.astro           # How it works entry, mounts HowItWorksPage
├─ wiring/style.css                # Tailwind + daisyUI + Codewise tokens (dark and light)
├─ modules/
│  ├─ shared/
│  │  ├─ application/constants/    # GitHub and releases links
│  │  └─ presentation/             # SiteHeader, SiteFooter, BrandLogo, CodePanel, Eyebrow, Mono, WindowDots, cn(), useTheme
│  ├─ home/
│  │  ├─ application/constants/    # install commands
│  │  └─ presentation/components/  # hero, trust strip, challenge, answer, outcomes, compare teaser, fits, get started, page
│  └─ how-it-works/
│     └─ presentation/components/  # intro, stages, agent integration, guardrails, example, compare, FAQ, final CTA, page
public/
├─ favicon.svg
└─ codewise-logo.svg
```

## Deployment

Pushes to `main` deploy through GitHub Actions (`.github/workflows/deploy.yml`).
In the repository settings set **Pages → Build and deployment → Source** to
**GitHub Actions**.
