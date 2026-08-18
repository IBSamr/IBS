# GitHub Pages + shared JSON persistence

This build is designed for GitHub Pages. It does **not** use FastAPI, Node, a database, or a server.

## Publish
1. Put the repository contents on GitHub.
2. In **Settings → Pages**, choose **Deploy from a branch** and the repository root.
3. Open the published site.

## Configure shared storage
Open **Settings → Configure GitHub** in the app. Confirm:
- Owner
- Repository
- Branch (`main`)
- Project JSON path (`data/project.json`)

Saving requires a fine-grained GitHub Personal Access Token with repository **Contents: Read and write** permission. Each teammate should use their own token. The token is kept in browser session storage by default and is never committed to the repository.

## Conflict protection
Every save includes the SHA of the version that was loaded. If another team member changes the file first, GitHub rejects the stale SHA. The app then blocks the save and offers **Download my edits** or **Reload shared project**, preventing silent overwrites.

## Automatic backups
Approximately every 10 minutes while saving, the app writes a timestamped snapshot under `data/backups/`. GitHub commit history is also available for recovery.

## Security
Never hard-code a GitHub token in HTML, JavaScript, or JSON. For a private repository, a token is required even to read the project.
