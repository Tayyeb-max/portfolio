# tayyeb-aslam.vercel.app

Personal site of Tayyeb Aslam, full-stack developer.
Live: https://tayyeb-aslam.vercel.app

Plain HTML, CSS and JavaScript. No framework and no build step.

## Files

| Path                    | What it is                                                      |
|-------------------------|-----------------------------------------------------------------|
| `index.html`            | All content and markup, plus SEO and Open Graph tags            |
| `styles.css`            | The whole look: paper, ink, one vermilion accent, layout        |
| `main.js`               | Smooth scroll, line reveals, progress bar, marquee, nav state   |
| `hero3d.js`             | Optional WebGL shape in the hero (large screens only)           |
| `vendor/`               | Lenis 1.1.20 and Three.js r160, served from this site           |
| `img/`                  | Screenshots of my own live projects (WebP)                      |
| `Tayyeb-Aslam-CV.pdf`   | CV linked from the page                                         |
| `og.png`, `favicon.*`   | Link preview image and icons                                    |
| `vercel.json`           | Clean URLs, security headers, cache rules                       |
| `docs/references/`      | Design notes from studying other portfolios                     |

## Run locally

```bash
python -m http.server 8765
# open http://localhost:8765
```

Paths are root-relative (`/styles.css`), so serve the folder rather than opening the file.

## Deploy

```bash
vercel deploy --prod
```

`.vercelignore` keeps local files (`docs/`, `README.md`, stray system files) out of the upload.

## Performance and motion

- The WebGL hero only loads on screens 1024 px and wider with a mouse, after the page has
  loaded and the browser is idle. It is skipped for `prefers-reduced-motion`, Save-Data and
  low-memory devices, and pauses when the hero is off screen. Phones get the text hero.
- Everything is readable without JavaScript; reveal animations are only enabled once JS runs.
- `prefers-reduced-motion` turns off smooth scrolling, reveals and the marquee.

## Editing content

Projects live in `index.html` under `#work` (client work at VirtueNetz) and `#projects`
(my own projects). Each row is one `<li>`; copy one and change the text and tags.
