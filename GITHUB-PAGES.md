# GitHub Pages deployment

This build is intentionally self-contained: `index.html` contains the CSS and JavaScript, so GitHub Pages does not need to resolve separate asset paths.

## Recommended
1. Extract the ZIP.
2. Upload the **contents** of the extracted folder to the repository root.
3. In GitHub: **Settings → Pages → Deploy from a branch**.
4. Select the branch containing `index.html` and folder `/ (root)`.
5. Save and wait for deployment.

The `docs/` folder is also included if you prefer GitHub Pages source `/docs`. Do not upload the ZIP itself as the Pages site.

No server, npm, React build, database, or API is required for this prototype.
