# Darren Mok · Design Fabrication

Portfolio site for Darren Mok, a design fabricator in Singapore. It's plain HTML, CSS and JavaScript: no build step and no dependencies. Any static host can serve it as is. The map uses Leaflet and OpenStreetMap tiles, both loaded from the web, so it needs no API key.

## Preview it on your computer

```bash
cd darren-mok-website
python3 -m http.server 8000
# then open http://localhost:8000
```

You can also double-click `index.html`.

## Edit the content

| What | Where |
|---|---|
| Projects: title, details table, write-up, photos | `js/projects.js`, the `PROJECTS` list |
| Category descriptions ("What we make") | `js/projects.js`, `CATEGORY_TEXT` |
| Work-in-progress strip ("From the workshop") | `js/projects.js`, `PROCESS` |
| Full-screen photos at the top, and their order | `js/projects.js`, the `STACK` list at the bottom |
| Headline, About text, address, contact details | `index.html` |
| Map pin position | `js/main.js`, search for `const here` |
| Colours and fonts | `css/styles.css`, the `:root` block at the top |
| Photos | `img/work/` (JPG, about 2400px on the long edge) |

To add a project, put its photos in `img/work/` and add an entry to `PROJECTS`. The category must be one of `furniture`, `sculptures`, `set-builds` or `everything-else`.

## What's in this repo

| Folder | What | Used by the site? |
|---|---|---|
| `index.html`, `css/`, `js/`, `img/work/` | The website itself. Photos are web-sized (max 2400px). | Yes |
| `hi-res/` | 4K AI-upscaled versions of the original 11 project photos (PNG). Use them for print, proposals or social. | No |
| `source-photos/` | Every original photo as first received (WhatsApp/phone quality). | No |
| `docs/` | Strategy notes, photo-to-project mapping, and the colour palette. | No |

`source-photos/` file names from 13 Dec 2026, mapped to projects (the first 11 are also listed in `docs/STRATEGY.md`):
- `14.58.20`: time capsule installed. `14.58.19 (2)`: launch event. `14.58.19 (3)`: raw metal in the workshop. `14.58.19` and `14.58.19 (1)`: 3D model renders.
- `15.32.23`: shell headboard. `15.32.23 (1)`: two-tone cabinet. `15.32.23 (2)`: birch table.

The `hi-res/` and `source-photos/` folders can be deleted before hosting if you want a lighter deploy. The site doesn't reference them.

## Host it and connect your domain

Pick one option. All three are free for a site like this.

### Option A: GitHub Pages (simplest if you keep the code on GitHub)
1. Fork or copy this repo to your own GitHub account.
2. Open the repo's **Settings → Pages**. Set **Source** to *Deploy from a branch*, choose `main`, then `/ (root)`, and save.
3. The site goes live at `https://<your-username>.github.io/<repo-name>/` within about a minute.
4. **Custom domain:** in the same Pages screen, enter your domain (e.g. `cutanything.co`) and save. Then add these records at your domain provider:
   - For the root domain: four `A` records pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`.
   - For `www`: a `CNAME` record pointing to `<your-username>.github.io`.
5. Once the DNS check passes, tick **Enforce HTTPS**.

### Option B: Netlify or Cloudflare Pages
1. Sign up and choose **Import from Git**, then pick this repo.
2. Leave the build command **empty** and set the publish/output directory to `/`.
3. Deploy, then add your domain under **Domain settings** (Netlify) or **Custom domains** (Cloudflare) and follow the DNS records it shows you.

### Option C: Your own server
Copy every file into the web root, for example `/var/www/html` behind nginx or Apache. Nothing needs to be built or installed.

## Still to fill in
- WhatsApp number for the contact section (`index.html`)
- Photos and a description for The Kirin project
- The Michelin restaurant's name, if it can be credited
