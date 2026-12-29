# Plus Point Tailors & Cloth Website

## Files
- `index.html` — complete responsive website
- `admin.html` — hidden price manager page (click the footer copyright line)
- `catalog.js` — shared Fabric & Tailor items, image paths, and starting prices
- `assets/` — locally bundled website photography, lookbook, and fabric images

## How to preview
1. Extract the ZIP file.
2. Open `index.html` in Chrome, Edge, or another modern browser.
3. Keep an internet connection enabled for Google Fonts, Tailwind CDN styling, Google Maps, WhatsApp, Google reviews search, and Instagram search links.

## Auto-publish to GitHub

The repo includes `.github/workflows/deploy.yml`, which builds nothing (the site is static) and publishes the repo root to GitHub Pages automatically on every push to `main`.

One-time setup (repo owner):

1. Go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
2. Push to `main` (or run the **Deploy to GitHub Pages** workflow manually from the Actions tab).
3. The site is served at `https://<username>.github.io/<repo>/`.

`.github/workflows/deploy.yml` only needs `main` as the deploy branch — change it in the workflow if you deploy from another branch.

## Image Names (`assets/` folder)
All paths are already set in `catalog.js`. Just save your downloaded images inside the `assets/` folder using these **exact names**:

### Fabric Images (Add these files)
| Occasion | Fabric Item | Exact Filename | Full Path |
| --- | --- | --- | --- |
| Office & Formal | Pure Cotton & Poplin Shirting | `fabric-formal-cotton.webp` | `assets/fabric-formal-cotton.webp` |
| Suits & Blazers | Terry-Wool & Formal Suiting | `fabric-suiting.webp` | `assets/fabric-suiting.webp` |
| Wedding & Royal | Silk, Brocade & Jacquard | `fabric-wedding-silk.webp` | `assets/fabric-wedding-silk.webp` |
| Festive & Ethnic | Cotton-Silk & Chanderi | `fabric-festive-kurta.webp` | `assets/fabric-festive-kurta.webp` |
| Summer & Casual | Pure Linen & Linen Blends | `fabric-linen.webp` | `assets/fabric-linen.webp` |
| Party & Reception | Velvet, Tweed & Textured Weaves | `fabric-party-velvet.webp` | `assets/fabric-party-velvet.webp` |

> Tip: If your downloaded image is `.jpg` or `.png`, either convert it to `.webp` or update that filename extension in `catalog.js`. Recommended ratio: **4:3** landscape.

### Tailor Images (Already in `assets/`)
| Service | Exact Filename | Full Path |
| --- | --- | --- |
| Sherwani | `sher.webp` | `assets/sher.webp` |
| Formal Shirt | `shirt.webp` | `assets/shirt.webp` |
| Trouser | `pant.webp` | `assets/pant.webp` |
| Kurta-Pajama | `kurta.webp` | `assets/kurta.webp` |
| Alterations | `alt.webp` | `assets/alt.webp` |



## Cloud Sync (Supabase) — animations live on ALL devices

Code + table already use `public.website_settings` (JSONB) and `public.website_admins` allowlist.

1. Create a free Supabase project.
2. Paste the **Project URL** into `catalog.js` `SUPABASE_CONFIG.url` (the publishable key is already added).
3. Run `supabase-setup.sql` in Supabase SQL Editor.
4. In Supabase Authentication → Users, create the email `yashmori98@gmail.com` with a password.
5. Sign in to `admin.html` with that email/password.
6. Toggle Website Animations OFF/ON → saves to Supabase → live for every visitor immediately.

cmdkey /delete:git:https://github.com