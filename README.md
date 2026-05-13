# Rigved Thorat Portfolio

Personal portfolio for Rigved Thorat, focused on AI engineering, RAG systems, multimodal AI products, and production-oriented full-stack work.

Live site: https://rigved-thorat-portfolio.vercel.app/

## What It Includes

- Static, zero-build portfolio built with vanilla HTML, CSS, and JavaScript.
- Interactive client-side "Ask my resume anything" demo.
- Open Graph and Twitter preview metadata.
- Responsive hero, project, experience, skills, education, and contact sections.
- Social preview assets in `assets/`.

## Local Development

Open `index.html` directly in a browser, or run a local static server:

```bash
python3 -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

## Deployment

This site can be deployed as a static project on Vercel, Netlify, GitHub Pages, or Cloudflare Pages.

For Vercel:

```bash
vercel deploy --prod
```

No build command is required.

## Resume Files

Resume PDFs are intentionally not committed to this repository. The portfolio links to:

```text
Rigved Thorat Resume.pdf
```

Place that file locally before deploying if you want the resume download button to work on a fresh deployment.

## Project Structure

```text
.
├── index.html
├── styles.css
├── script.js
├── assets/
│   ├── favicon.svg
│   ├── og-image.png
│   └── og-image.svg
├── .gitignore
└── README.md
```

## Customization

- Update hero rotating phrases in the `phrases` array near the top of `script.js`.
- Update resume demo facts in the `resumeChunks` array in `script.js`.
- Update colors and spacing in `styles.css`.
- Update social preview content in the metadata block in `index.html`.
