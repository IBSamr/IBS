# GitHub token setup for the shared Design Studio

The website is hosted by GitHub Pages, but saving requires permission to update `data/project.json` in the repository.

## Recommended token

Use a **fine-grained Personal Access Token** for each team member.

Give the token access to **only the repository containing this Design Studio** and grant:

- **Contents: Read and write**

No database, Actions secret, or FastAPI server is required.

## In the website

1. Open the Design Studio.
2. Go to **Settings**.
3. Click **Configure GitHub**.
4. Enter:
   - GitHub owner
   - Repository
   - Branch (`main`)
   - `data/project.json`
   - Your GitHub token
5. Click **Connect & Load**.

The token is stored in browser session storage by default. The optional **Remember the token on this browser** setting stores it in browser local storage; use that only on a trusted computer.

## Important security note

A GitHub Pages application is client-side code. Any token supplied to the browser is available to that browser session. Never use a token with broad account permissions. Use a fine-grained token restricted to this single repository.

If stronger centralized authentication is required later, add a server-side API or GitHub App. That is outside the no-server/no-database architecture of this version.
