# Fountain Hills Guide — Primrose Palace

A digital guest guidebook for **Primrose Palace**, 15843 E Primrose Dr, Fountain Hills, AZ.
Built with the same stack and structure as the Cottonwood guide (`cottonwood-guide`), themed
"Desert Dusk" — copper, twilight violet, and saguaro sage — to feel like a sibling guide rather
than a copy.

## Before you publish — fill these in

Two things in the source need real values before you send this link to a guest:

1. **WiFi network / password, check-in & check-out times, and entry instructions.**
   Search `client/src/pages/Home.tsx` for `[add before sharing with guests]` — there are four
   placeholders in the "Your Home" section's info box.
2. **Area photos.** Six of the local-area cards (The Fountain, McDowell Mountains, Old Town
   Scottsdale, Taliesin West, Saguaro Lake, Fort McDowell / Four Peaks) currently hot-link free
   Wikimedia Commons photos. I verified the filenames against Commons search results and computed
   their image paths, but this sandbox has no network access to Wikimedia, so I could not literally
   load the URLs to confirm they resolve. Each of those cards has a copper→dusk gradient behind the
   `<img>` and fails gracefully (the gradient just shows through) if a URL is ever wrong — nothing
   will look broken either way — but it's worth a 30-second look at the live site after your first
   deploy. Swap in your own photos any time by editing the constants at the top of `Home.tsx`
   (`FOUNTAIN_IMG`, `MCDOWELL_IMG`, etc.) — see `CREDITS.md` for the current source of each one.

Your 50 original property photos are all in `source-photos/` at the project root (untouched, full
resolution, not deployed to the live site) in case you want to swap any of the 15 currently used
in the gallery — just resize/optimize a replacement and drop it into `client/public/images/`.

## Local development

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # outputs to dist/
npm run preview   # serve the production build locally
```

## Publishing this as a new GitHub repo

This project is already a git repo with one commit, and is **not** connected to any remote.
From inside this folder:

```bash
git remote add origin https://github.com/<your-username>/fountainhills-guide.git
git branch -M main
git push -u origin main
```

(Create the empty repo on GitHub first — github.com/new — name it whatever you like, e.g.
`fountainhills-guide`. Don't initialize it with a README/license, since this folder already has one.)

## Turning on GitHub Pages

1. On GitHub, go to the repo's **Settings → Pages**.
2. Under "Build and deployment", set **Source** to **GitHub Actions**.
3. Push to `main` (or re-run the "Deploy to GitHub Pages" workflow under the **Actions** tab) —
   `.github/workflows/deploy.yml` builds and deploys automatically.
4. Your site will be live at `https://<your-username>.github.io/fountainhills-guide/`.

The build defaults to the `/fountainhills-guide/` base path to match that URL. If you rename the
repo, update the `--base=` flag in `.github/workflows/deploy.yml` and the `.github.io` check in
`client/src/App.tsx` and `client/src/pages/Home.tsx` to match.

### Using a custom domain instead (like `guide.grapevinestays.com`)

Add a `client/public/CNAME` file containing just your domain (one line, e.g.
`guide.veedustays.com`), point that domain's DNS at GitHub Pages per
[GitHub's custom domain docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site),
and change the workflow's build step to `npm run build` (no `--base=` flag) since a custom domain
serves from the root.

## Project structure

```
client/
  src/pages/Home.tsx    ← all guide content lives here
  src/index.css         ← "Desert Dusk" color theme
  public/images/        ← property photos + full photo library
.github/workflows/      ← GitHub Pages deploy workflow
CREDITS.md              ← image attributions
```
