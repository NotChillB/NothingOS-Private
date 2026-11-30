# Nothing / Private — iPhone PWA

A self-contained, offline-capable progressive web app prototype with a Nothing-inspired visual system and a GrapheneOS-inspired privacy mindset.

## What it does
- Standalone home-screen experience with clock and essential shortcuts
- App directory with search
- Privacy review checklist with locally saved progress
- Device maintenance log stored locally in the browser
- Focus-mode guidance and Settings shortcuts
- Dark/light themes
- Offline caching after the first successful load

## Important iOS limitations
This is an app-like interface, not an iOS launcher or operating-system replacement. iOS does not allow a PWA to replace SpringBoard, alter system Settings, enforce app permissions, read battery health, inspect installed apps, or manage OS updates. The privacy and device sections are guides and local notes; they do not automatically inspect or change iOS settings.

## Install on iPhone for free
A PWA must be served from HTTPS (or localhost). Opening `index.html` directly from Files will not enable full PWA installation/offline behavior.

### Easiest free hosting: GitHub Pages
1. Create a free GitHub account if needed.
2. Create a new public repository, e.g. `nothing-private`.
3. Upload the contents of this folder (not the outer folder itself).
4. In the repository, open **Settings → Pages**.
5. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
6. Wait for GitHub Pages to publish the site. It will provide an HTTPS URL.
7. On the iPhone, open that URL in Safari.
8. Tap **Share → Add to Home Screen**. If offered, enable **Open as Web App**, then tap Add.
9. Launch the new home-screen icon.

The app can also be hosted on another static HTTPS host. No server-side account or database is required. Checklist and device notes stay in the browser's local storage on that device.

## Files
- `index.html` — app structure
- `styles.css` — visual design
- `app.js` — navigation and local interactions
- `manifest.webmanifest` — PWA metadata
- `sw.js` — offline cache
- `icons/` — install icons

## Next iteration
Before relying on it as your daily start screen, test the shortcuts and install behavior on the target iPhone. The next build can add user-configurable favorites, a more complete app index, export/import of local settings, and a more refined Nothing-style icon set.
