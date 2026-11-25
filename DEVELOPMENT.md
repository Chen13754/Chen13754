# Academic homepage

The homepage and web CV are static HTML with a shared stylesheet. Vite provides local preview and builds both routes for GitHub Pages under `/Chen13754/`.

## Preview

Use Node.js 22.12 or newer.

```sh
npm ci
npm run dev
```

The homepage is at `http://127.0.0.1:5173/Chen13754/`. Add `cv/` for the web CV. npm installs dependencies into the project and uses its local `.npm-cache`.

```sh
npm run format:check
npm run build
npm run preview
```

The production preview uses port 4173. The build checks both routes, their internal links and anchors, and the packaged PDF.

## Edit the site

- Edit `index.html` for the introduction and the research and education summaries.
- Edit `cv/index.html` for full research, education, and honors. Update the homepage if a shared fact changes.
- Edit `src/styles.css` for layout and typography.
- Use `%BASE_URL%` for links to site routes and files in `public/`.

## Public CV

Publish only `public/documents/yuyang-chen-cv.pdf`. Keep the private source outside the repository. To regenerate the public PDF, use PyMuPDF in a project-local Python environment.

```sh
python scripts/prepare_cv.py /private/path/CVChenYuyang.pdf
npm run verify:cv
```

The preparation script removes the phone number and its link. Inspect both pages after regeneration.

## GitHub Pages

The `Deploy academic homepage to GitHub Pages` workflow builds and deploys on pushes to `main`. The Pages source is **GitHub Actions** in the repository settings.

Review the production preview before publishing. The previous Research Garden source can be recovered from commit `80eae9f18a4150ce1b94e1962e5a8121382791e8`. The local source and deployment ZIPs are under `.local/archives/2026-11-25-research-garden-80eae9f/`.
