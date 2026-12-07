# Hongze Wang — Academic Personal Homepage

A clean, modern, static academic homepage built with pure HTML, CSS, and JavaScript (zero build step required).

## Files

- `index.html` — Main page structure and content
- `styles.css` — Light/dark editorial minimalist theme & responsive styles
- `script.js` — Theme switcher, one-click email copy, and scroll navigation highlight
- `assets/avatar.jpg` — Cropped portrait image

## Local Preview

Simply double-click `index.html` to open it in your browser, or run a local static server in this directory:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploying to GitHub Pages

1. Create a public GitHub repository named **`HongzeWang0222.github.io`** under your account (`HongzeWang0222`).
2. Push the contents of this `homepage/` folder (`index.html`, `styles.css`, `script.js`, and `assets/`) to the `main` branch of that repository.
3. In the repository **Settings → Pages**, set Source to **Deploy from a branch** (`main` / `/ (root)`).
4. Within 1–2 minutes, your site will be live at `https://HongzeWang0222.github.io/`.

## Adding Publications Later

Open `index.html` and scroll to the `#publications` section. Replace the `.empty-state` block with the pre-styled `<ol class="pub-list">` template provided in the HTML comments right below it.
