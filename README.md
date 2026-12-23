# Vertice Strategy & Systems (Astro 5 Flagship Showcase)

Clean-room B2B editorial showcase built with **Astro 5**, **TypeScript**, and **GSAP**. Designed as a production-grade reference architecture featuring multi-theme CSS tokens, reduced-motion safety, conditional Consent Mode v2, structured JSON-LD, AI crawler discovery (`llms.txt`), and Nginx security hardening.

## Key Engineering Features

- **3-Theme Live System (`Editorial Light`, `Swiss Grid`, `Midnight Executive`)**: Persisted via `?theme=` query parameter and `localStorage`, resolved synchronously in `<head>` before first paint.
- **Accessible Motion (`GSAP` + `ScrollTrigger`)**: Automatically bypasses animations when `prefers-reduced-motion: reduce` or `?static=1` is active, with a 3-second fail-safe reveal.
- **Conditional Consent Mode v2 & Self-Hosted Fonts**: Defaults all consent signals to `denied` and bundles `@fontsource/instrument-sans` + `@fontsource/newsreader` locally so zero third-party IP leaks occur before consent. Tracking initializes only when `PUBLIC_GTM_ID`, `PUBLIC_META_PIXEL_ID`, or `PUBLIC_LINKEDIN_PARTNER_ID` are provided and consent is granted.
- **SEO & AI Discovery**: `Organization` and `FAQPage` JSON-LD schemas, canonical URLs, `public/robots.txt`, and `public/llms.txt`.
- **Production Edge Hardening**: Reference `deploy/nginx-hardening.conf` with HSTS, CSP, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, and `Permissions-Policy`.
- **GitHub Pages Ready**: `astro.config.mjs` reads `GITHUB_PAGES_BASE` (default `/`) and `SITE_URL`, paired with `.github/workflows/deploy-pages.yml`.

## Local Development

```bash
npm install
npm run dev
```

## Type-Check & Production Build

```bash
npm run build
```

## Environment Variables (Optional)

| Variable | Description | Default |
| --- | --- | --- |
| `GITHUB_PAGES_BASE` | Base path for subpath deployments | `/` |
| `SITE_URL` | Canonical site origin | `https://verticestrategy.example` |
| `PUBLIC_GTM_ID` | Google Tag Manager container ID | unset |
| `PUBLIC_META_PIXEL_ID` | Meta Pixel ID (loaded only after consent) | unset |
| `PUBLIC_LINKEDIN_PARTNER_ID` | LinkedIn Insight Partner ID (loaded only after consent) | unset |

## License

MIT
