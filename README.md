# My Roster

A personal staff roster and monthly-hours report. Shift data, profile details, and the PIN are saved in this browser's local storage; the app has no cloud sync or server-side storage. Export a JSON backup from **Settings** to move data between devices.

Monthly bonuses are saved separately for each month and included in that month's salary report.

The app interface is available in Sinhala, Tamil, and English. Choose a language on the welcome screen or in **Settings**; the selection is saved in this browser.

The PIN is a convenience lock, not secure authentication: it is stored locally in the browser, and the default PIN is `1111`. Change it in **Settings** before relying on the lock. Avoid using this app on a shared device for sensitive information.

## Run locally

```sh
npm install
npm run dev
```

## Deploy

Pushing to `main` builds the Vite app and deploys it to GitHub Pages at `https://dilaa2002.github.io/my-roster/`.
