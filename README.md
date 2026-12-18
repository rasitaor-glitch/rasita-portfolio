# Rasita Supawatrai (Mind) — Portfolio

A responsive, single-page portfolio website for Rasita Supawatrai, built with semantic HTML5, CSS3, and vanilla JavaScript.

## Files

- `index.html` — page structure and content
- `styles.css` — responsive collage/scrapbook styling and animations
- `script.js` — hamburger menu, smooth scroll, active navigation, scroll reveal, and video performance handling
- `Assets/` — all original SVGs and local videos from the design brief

## Run locally

Open `index.html` directly in a browser, or serve the folder:

```bash
cd "/Users/rasita/Documents/Default Project"
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Deploy to GitHub Pages

1. Create a new **public** repository on GitHub, e.g. `rasita-portfolio`.
2. In this folder, initialize Git and commit everything:

```bash
cd "/Users/rasita/Documents/Default Project"
git init -b main
git add .
git commit -m "Build Rasita Supawatrai portfolio site"
```

3. Add the GitHub repository as the remote (replace the URL with your own):

```bash
git remote add origin https://github.com/YOUR_USERNAME/rasita-portfolio.git
git push -u origin main
```

4. On GitHub, go to **Settings → Pages**.
5. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
6. Select branch `main` and folder `/ (root)`, then click **Save**.
7. Your site will be live at:

```text
https://YOUR_USERNAME.github.io/rasita-portfolio/
```

## Notes

- Navigation links use smooth scrolling to section IDs.
- Social and video links open in new tabs with `rel="noopener noreferrer"`.
- Videos use responsive HTML5 `<video>` elements with `controls` and `playsinline`.
- On screens up to 768px, the navigation becomes a hamburger menu.
