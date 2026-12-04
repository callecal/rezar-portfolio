# Rezar Septian Juhana — Portfolio

A bilingual (English / Indonesian) professional portfolio built with Next.js 15, React, TypeScript, Tailwind CSS, and custom CSS.

## Run locally

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm run start
```

## Deployment

1. Push this project to a GitHub repository.
2. Import the repository into Vercel.
3. Keep the framework preset as Next.js.
4. No environment variables are required by the current portfolio source.
5. Verify the English / Indonesian switch, CV downloads, credential links, certificate PDF downloads, and HNMS case-study PDF.

## Content and assets

- `public/Rezar_Septian_Juhana_CV_EN.pdf` — English CV
- `public/Rezar_Septian_Juhana_CV_ID.pdf` — Indonesian CV
- `public/images/hnms/` — HNMS overview, diagrams, and supporting visuals
- `public/images/hnms/screenshots/` — dashboard screenshots for Network, MikroTik, Clients, AdGuard, NAS, SMB, HDD Health, and History
- `public/certificates/` — certificate PDFs for Hikvision, Fortinet NSE 2, IBM, and Cisco credentials
- `public/projects/hnms/HNMS-Technical-Case-Study.pdf` — HNMS technical case study
- `public/logos/` — certification issuer logos

## Notes

- The website defaults to English; the EN / ID switch updates the visible content and matching CV download.
- The hero section uses a technical illustration instead of a personal portrait.
- The HNMS gallery is a collection of static screenshots, not a public live connection to the private dashboard.
- Screenshots are cropped to remove browser chrome and taskbar; local network identifiers and device-specific details are obscured where visible.
- Education GPA and school average are intentionally omitted.
- Experience dates and role descriptions are aligned with the supplied CV.
- HNMS test figures are presented as observed validation results, not as performance guarantees.
- Review public contact details and credential URLs before deployment.
