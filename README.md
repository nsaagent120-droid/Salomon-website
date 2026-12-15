# SALOMON Website

Static website for SALOMON, an embedded systems security research and consulting initiative.

## Local preview

Run a local static server from the project directory:

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080`.

## Structure

- `index.html` - home page
- `services.html` - security service descriptions
- `research.html` - research and development areas
- `compliance.html` - regulatory and standards support
- `about.html` - mission and technical philosophy
- `contact.html` - email-based project inquiry
- `css/style.css` - shared responsive design system
- `js/main.js` - navigation, reveal effects and email inquiry

Before deployment, replace the placeholder email address `contact@salomon.security` in `contact.html` and `js/main.js`.

## GitHub Pages

1. Push the repository to GitHub.
2. Open **Settings > Pages**.
3. Set **Source** to **Deploy from a branch**.
4. Select the `main` branch and `/ (root)` directory.
5. Save. The site will be available through the repository Pages URL.

## Cloudflare Pages

1. Create a new Pages project and connect the GitHub repository.
2. Set Framework preset to **None**.
3. Set Build command to empty.
4. Set Build output directory to `/`.
5. Deploy.

No build step or runtime dependencies are required.
