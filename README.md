# Horizon Soft Pixel — Official Website

Official static website for **Horizon Soft Pixel**, an independent gaming and software development studio.

- **Intended GitHub Pages URL:** https://horizonsoftpixel-bit.github.io/
- **Support & Studio Email:** [horizonsoftpixel@gmail.com](mailto:horizonsoftpixel@gmail.com)

## Local Development

**Prerequisites:** Node.js (v20.19+ or v22.12+ LTS) and npm.

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server (`http://localhost:3000/`):
   ```bash
   npm run dev
   ```
3. Run TypeScript type checks:
   ```bash
   npm run lint
   ```
4. Build the static production site into `dist/`:
   ```bash
   npm run build
   ```
5. Preview the production build locally (`http://localhost:4173/`):
   ```bash
   npm run preview
   ```

## Static Public Routes & Publishing Assets

The production build generates dedicated static HTML files for GitHub Pages (returning HTTP 200 with page-specific titles, canonical URLs, and Open Graph metadata):

- `/` — Studio homepage and full 10-title catalogue
- `/chicken-buddy/` — Chicken Buddy overview (Coming Soon)
- `/chicken-buddy/privacy-policy.html` — Official approved Privacy Policy (accessible with or without JavaScript)
- `/chicken-buddy/terms-and-conditions.html` — Official approved Terms and Conditions (effective 14 December 2026; accessible with or without JavaScript)
- `/chicken-buddy/support.html` — Chicken Buddy Game Support
- `/games/artsozo/`, `/games/candy-blush/`, `/games/block-crush-challenge/`, `/games/moksha-patam/`, `/games/snake-game/`, `/games/zoopcraft/`, `/games/deer-and-tiger/`, `/games/sky-and-terrain/`, `/games/iron-wake/` — Individual catalogue detail pages
- `/robots.txt`, `/sitemap.xml`, `/site.webmanifest`, `/favicon.ico`, `/favicon.svg`, `/favicon-16x16.png`, `/favicon-32x32.png`, `/apple-touch-icon.png`, `/android-chrome-192x192.png`, `/android-chrome-512x512.png`, `/assets/brand/horizon-logo.png`, `/assets/brand/horizon-mark.png`, `/404.html`, and `/.nojekyll`

## Public Deployment Instructions (GitHub Pages)

> **Note:** Do not push or deploy until the owner approves the release and completes manual responsive review.

1. Confirm local checks pass:
   ```bash
   npm run lint
   npm run build
   git status
   ```
2. On GitHub, open repository settings for `horizonsoftpixel-bit/horizonsoftpixel-bit.github.io`:
   - Navigate to **Settings → Pages → Build and deployment**.
   - Set **Source** to **GitHub Actions**.
3. Push `main` and checkpoint tags from the local workspace:
   ```bash
   git push -u origin main
   git push origin --tags
   ```
4. Monitor the **Actions → Deploy Horizon Soft Pixel to GitHub Pages** workflow until both `build` and `deploy` jobs succeed.
5. Verify the live URLs after deployment:
   - `https://horizonsoftpixel-bit.github.io/`
   - `https://horizonsoftpixel-bit.github.io/chicken-buddy/`
   - `https://horizonsoftpixel-bit.github.io/chicken-buddy/privacy-policy.html`
   - `https://horizonsoftpixel-bit.github.io/chicken-buddy/terms-and-conditions.html`
   - `https://horizonsoftpixel-bit.github.io/chicken-buddy/support.html`
   - `https://horizonsoftpixel-bit.github.io/games/iron-wake/`
   - `https://horizonsoftpixel-bit.github.io/robots.txt`
   - `https://horizonsoftpixel-bit.github.io/sitemap.xml`

## Repository Hygiene

This repository contains **only** the public static website source code and approved web artwork. Private game source code, credentials, `.env*` secrets, `.apk`/`.aab` binaries, and signing keystores are excluded via `.gitignore`.
