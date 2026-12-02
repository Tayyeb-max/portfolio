# Reference notes

Screenshots of each site are in this folder (`<name>-desktop.png`, and `-mobile.png`
for 390 px where captured). They are kept locally for study only and are not part of
the site or the repo.

Studied: brittanychiang.com, leerob.com, rauno.me, paco.me, joshwcomeau.com,
emilkowal.ski, dennissnellenberg.com, bruno-simon.com, three
Awwwards portfolio winners (gilhuybrecht.com, jesperlandberg.com, leoparpeix.com),
Godly's design feed and Dribbble's "developer portfolio" search. Awwwards' own
listing pages return 403 to a headless browser, so the winners were opened directly.

## What the good ones share

- **Who, what, where in the first screen.** Brittany Chiang: name, title, one line,
  social links, all visible at once, also on a phone. Gil Huybrecht puts availability
  and services on the first screen. Emil Kowalski and Paco Coursey: name + role +
  one or two sentences. Nobody makes you scroll to learn the job title.
- **Short hero copy.** One headline and one or two sentences. Long manifestos are
  rare; the work does the talking.
- **Few typefaces, big contrast in size.** One display face plus one text face
  (sometimes a mono for meta). Body 16-18 px, headings either huge (Dennis
  Snellenberg, Rauno) or deliberately small (Paco, Emil). Little in between.
- **Whitespace as structure.** Wide margins, long gaps between sections, hairline
  rules instead of boxes and shadows.
- **Work as rows, not cards.** Brittany: a date/meta column on the left, title, two
  or three lines, then tech chips. Leerob, Emil and Paco: plain lists with a title and
  one line. Award sites show one sentence per project next to big imagery.
- **Hover states are small.** Underline wipes, a nudged arrow, a colour change. No
  tilting cards.
- **Motion with restraint.** The minimal sites have almost none. The WebGL-heavy
  award sites (Jesper Landberg, Bruno Simon at ~6.8 MB, Gil Huybrecht with a loader
  still showing after 7 s) look great but cost load time; a recruiter would bounce.
- **Contact is direct.** A mailto, social links, sometimes a short form. No chatbots.
- **Light or dark, but one mood.** Warm off-whites (Emil, Leo Parpeix) and dark navy
  (Brittany) both work when the palette stays to one accent.
- **Load speed.** The minimal sites load in under a second with 0.5-1.8 MB.

## Applied to this site

1. First screen answers who / what / where / available, with Email and Download CV
   buttons, on desktop and at 390 px.
2. Work as numbered case-study rows: role line, title, short paragraph with real
   numbers, tech chips. Own projects as rows with a real screenshot and live links.
3. Kept the editorial direction (Fraunces + Newsreader + Spline Sans Mono, paper,
   one vermilion accent, hairline rules) and cut the gimmicks: no custom cursor, no
   handwriting signature, shorter hero.
4. Motion stays small: masked line reveals, a marquee, an optional WebGL form on
   large screens only, loaded after the page is idle, skipped for reduced motion,
   Save-Data and small screens.
