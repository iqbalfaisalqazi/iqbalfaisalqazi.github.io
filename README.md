# Iqbal Faisal Qazi · Project Archive

A personal project site with a digital-forensics "case file" look and a 3.4-second secure-channel intro. Plain HTML, CSS and JavaScript. No build step, no frameworks, no trackers. Fonts (IBM Plex) are bundled.

## See it

Double-click `index.html`, or run `python3 -m http.server 8000` in this folder and open http://localhost:8000

## Edit your projects

Everything is in **`js/projects.js`**:

| What | Where |
| --- | --- |
| MDCAT & ECAT Testing System link | `url:` in the first block (`http://203.80.128.100/exam_ccp/`) |
| Cadet College Petaro website link | `url:` in the second block (`https://ccpetaro.edu.pk`) |
| GitHub / LinkedIn links, name | the `window.SITE` block at the top |

- `status: 'online'` with a `url` shows the **Launch** button. `status: 'offline'` shows the details only.
- **Certificates** and **activities** are the two lists at the bottom of `js/projects.js`. PDFs go in `assets/certificates/`, pictures in `assets/img/`.
- To add a project, copy one whole `{ ... }` block, paste it after the last one, and change the text.
- Screenshots (optional): put them in `assets/img/` and list them under `images: [{ src, alt, caption }]`.
- Education, skills and the profile paragraph are plain text in `index.html` (search for "Subject profile").

The testing system link is plain `http://`, so browsers will show "Not secure" when it opens. That is a property of that server, not this site.

## The intro

- Plays once per visit (session). Click, tap or any key skips it. Skipped automatically for people who ask their device for reduced motion.
- "Replay intro" in the footer plays it again.
- Speed: `SPEED` at the top of `js/intro.js` (1.3 ≈ 3.4 s; use 1 for the slower 4.4 s version).
- To remove it, delete the `<div class="intro">` block and the gate `<script>` in `index.html`, plus `css/intro.css` and `js/intro.js`.

## Put it online

It is a static site, so any static host works:

- **GitHub Pages (free):** upload the files inside this folder (not the folder itself) to a repo, then Settings → Pages → Deploy from a branch → main / (root).
- **Render Static Site (free):** New + → Static Site, pick the repo, leave Build Command empty, set Publish Directory to `.`
- **Netlify or Cloudflare Pages:** drag the folder in.

## Files

```
index.html          page shell, intro markup, profile text
css/style.css       site theme (colours are variables at the top)
css/intro.css       intro animation
js/projects.js      YOUR DATA: edit this one
js/app.js           builds the project cards, filters
js/extras.js        builds the certificates and activities
assets/certificates/  downloadable PDFs
assets/img/         screenshots and certificate pictures
js/intro.js         intro background and timing
assets/fonts/       IBM Plex Sans and Mono (SIL Open Font License)
```
