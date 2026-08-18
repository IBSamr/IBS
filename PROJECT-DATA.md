# Project Data

`data/project.json` is the shared source of truth for the Design Studio when GitHub shared storage is configured.

The GitHub Pages application reads and writes this file through the GitHub REST API. The application does not use browser localStorage for project data.

## Backups

Automatic snapshots are stored under `data/backups/` approximately every 10 minutes while the project is being saved. GitHub commit history is also available for rollback.

## Conflict protection

Each project save uses the SHA of the version loaded from GitHub. If the file changed since that SHA was loaded, GitHub rejects the update and the application asks the user to reload or download their local edits.

## Static fallback

If GitHub storage is not configured or cannot be read, `data/project.json` can still be served as a read-only static fallback by GitHub Pages.
