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
├─ pages/index.astro              # Astro entry, imports global styles and mounts HomePage
├─ wiring/style.css               # Tailwind + daisyUI + Codewise tokens (dark and light)
├─ modules/
│  ├─ shared/presentation/        # BrandLogo (from Codewise.Ui), cn(), CodePanel, useTheme
│  └─ home/
│     ├─ application/constants/   # site copy, install commands, links
│     └─ presentation/components/ # header, hero, features, get-started, footer, page
public/
├─ favicon.svg
└─ codewise-logo.svg
```

## Deployment

Pushes to `main` deploy through GitHub Actions (`.github/workflows/deploy.yml`).
In the repository settings set **Pages → Build and deployment → Source** to
**GitHub Actions**.
