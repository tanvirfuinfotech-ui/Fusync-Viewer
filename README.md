# Fusync Viewer

| Part | Files | Where it runs |
|---|---|---|
| Website | `index.html` | Vercel |
| Desktop app | `package.json`, `main.js`, `app.html` | Windows |
| Installer build | `.github/workflows/build.yml` | GitHub Actions |

> **Starter UI only.** `app.html` cannot control another computer. The ID and password are random demo values and "Connect to partner" does nothing but show a notice. Real remote control needs WebRTC, a signaling server (usually with STUN/TURN), authentication and an input-control backend.

## 1. Upload to GitHub
Upload everything in this folder to the repository root, including the hidden `.github` folder. The repository must be public so visitors can download the installer.

## 2. Build and publish the installer
Open **Actions > Build Windows installer > Run workflow**. It builds `FusyncViewerSetup.exe` and publishes it to Releases (tag `v1.0.0`, taken from `package.json`).

For later versions, change `version` in `package.json`, commit, then run the workflow again or push a matching tag such as `v1.0.1`.

The website downloads from:
https://github.com/tanvirfuinfotech-ui/Fusync-Viewer/releases/latest/download/FusyncViewerSetup.exe

## 3. Deploy the website
In Vercel choose **Add New > Project**, import the repository and deploy. `vercel.json` already tells Vercel to serve the files without installing or building anything.

## Notes
- The installer is unsigned, so Windows SmartScreen may warn users.
- The header logo is temporary text; replace it in `index.html` with the real logo.
- To run the app locally: `npm install`, then `npm start`.
