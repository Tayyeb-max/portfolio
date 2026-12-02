# tayyabaslam.dev

Personal site of Tayyeb Aslam, full-stack developer.
Live: https://tayyabaslam.dev

Plain HTML, CSS and JavaScript. No framework and no build step.

The current design is a light, glassy case-study layout: a hero with a tilted collage of real
project screenshots, one large panel per project with its own colour mesh, and a dark contact
panel. The previous design ("editorial ink") is kept on the `editorial-ink` branch.

## Files

| Path                     | What it is                                                     |
|--------------------------|----------------------------------------------------------------|
| `index.html`             | All content and markup, plus SEO, Open Graph and JSON-LD       |
| `styles.css`             | The whole look: tokens, frames, case panels, layout            |
| `main.js`                | Scroll reveals, nav state, frames that straighten on scroll, hero collage tilt |
| `fonts/`                 | Geist, Geist Mono and Instrument Serif italic (self-hosted woff2) |
| `img/`, `img/work/`      | Project screenshots (WebP, 1400 px and 640 px), `img/tayyeb.webp` photo |
| `Tayyeb-Aslam-CV.pdf`    | CV linked from the page                                        |
| `og.png`, `favicon.*`, `icon-*.png`, `site.webmanifest` | Link preview image, icons and manifest |
| `robots.txt`, `sitemap.xml` | Crawling rules and sitemap                                  |
| `vercel.json`            | Clean URLs, security headers, cache rules                      |
| `docs/`                  | Design notes and project inventory (not deployed)              |

## Run locally

```bash
python -m http.server 8765
# open http://localhost:8765
```

Paths are root-relative (`/styles.css`), so serve the folder rather than opening the file.

## Deploy

Pushing to `main` deploys to Vercel (project `tayyeb-aslam`). `.vercelignore` keeps local files
(`docs/`, `assets/`, `README.md`, stray system files) out of the upload.

## Editing content

Client work lives in `index.html` under `#work`, own projects under `#projects`. Each project is
an `<article class="case ...">` with `case__head`, `case__visual`, `case__body` and an optional
`case__gallery` of three smaller screenshots. Add `case--flip` to put the picture on the left and
`case--dark` for a dark panel; each project's colours are set by its `case--<name>` rule in
`styles.css`.

Projects without a usable screenshot use a generated `.poster` panel (icon, name, key numbers
and what was built) instead of a fake screenshot. Smaller work sits under "Also built" as cards
with a gradient header (`built__vis`), which can be swapped for a `built__shot` browser frame.

Screenshots live in `img/work/<project>/` as lazy-loaded WebP, 1400 px and 640 px wide. Never
use a sign-in page as a project picture, and never show anything with real people's data.
`assets/work-candidates/` holds raw screenshot candidates and is not committed or deployed.

## Checks

- Floating extras (phone, second window, post design) stay inside their panel at every width.
- Everything is readable without JavaScript; reveal animations only run once JS is on.
- `prefers-reduced-motion` turns off the reveals, the collage tilt and the scroll straightening.
