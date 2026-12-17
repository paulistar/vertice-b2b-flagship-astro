# Contributing to Vertice B2B Flagship (Astro 5)

Thank you for your interest in contributing to this open-source reference architecture.

## Development Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the local dev server:
   ```bash
   npm run dev
   ```
3. Run type-checking and production build before opening a PR:
   ```bash
   npm run build
   ```

## Clean-Room & Style Guidelines

- Keep all brand names, copy, and assets 100% fictional or original.
- Do not hardcode third-party tracking IDs; use `PUBLIC_*` environment variables.
- Ensure all motion respects `prefers-reduced-motion: reduce` and the `?static=1` query parameter.
- Maintain WCAG AA contrast across all three themes (`editorial`, `swiss`, `midnight`).
