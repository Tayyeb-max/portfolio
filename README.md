# tayyabaslam.dev

Personal site of Tayyeb Aslam, full-stack developer.
Live: https://tayyabaslam.dev

Plain HTML, CSS and JavaScript. No framework and no build step.

## Files

| Path                    | What it is                                                      |
|-------------------------|-----------------------------------------------------------------|
| `index.html`            | All content and markup, plus SEO and Open Graph tags            |
| `styles.css`            | The whole look: paper, ink, one vermilion accent, layout        |
| `main.js`               | Smooth scroll, line reveals, progress bar, marquee, nav state   |
| `hero3d.js`             | Optional WebGL shape in the hero (large screens only)           |
| `vendor/`               | Lenis 1.1.20 and Three.js r160, served from this site           |
| `img/`, `img/work/`     | Project screenshots (WebP, 1400 px and 640 px)                  |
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

A client row can lead with a big screenshot: add the `project--feature` class to the `<li>`
and a `<figure class="project__hero">` before `.project__main` (see the HR Recruitment Platform
row). Extra screenshots go in a `.project__shots` block after the tags. Screenshots live in
`img/work/<project>/` as lazy-loaded WebP, 1400 px and 640 px wide (16:10). Rows without a
usable screenshot stay text-only. Never use a sign-in page as a project picture, and never
show anything with real people's data.

The DentaFlow row has a comment marking where its screenshots and live links go once they exist.
`assets/work-candidates/` holds raw screenshot candidates and is not committed or deployed.
