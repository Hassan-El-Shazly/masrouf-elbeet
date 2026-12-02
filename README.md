# Masrouf El Beit (مصروف البيت)

A home expense tracker in Egyptian Arabic. It is built for a family: each person can log what they spent, the app adds up the day and the month, and it keeps track of money borrowed.

**Live demo:** https://hassan-el-shazly.github.io/masrouf-elbeet/

*Screenshot note: add a screenshot of the main screen here (for example `screenshot.png`) and link it. Do not put real family numbers or names in the picture.*

## What it does

- Quick entry with categories: food, drinks, transport, home, work, school, emergencies, and bills (gas, water, electricity, internet, and more)
- Daily list and monthly totals, with the money left after the monthly budget
- Borrowing record ("استلفت"): who you borrowed from and how much
- A 6-digit PIN to open the app. If the PIN is forgotten, the data can only be cleared, not recovered
- Backup: download the data as a file, and open the file later on the dashboard page
- Works offline after the first visit (service worker)
- Right-to-left layout with Arabic text

## Tech used

- A single HTML page (`index.html`) with React and CSS inside it
- Browser storage (`localStorage`) for the data
- The Web Crypto API (PBKDF2 and encryption) to protect the PIN and the saved data
- A service worker (`sw.js`) and a web app manifest (`manifest.json`) for offline use
- `dashboard.html` is a separate page for looking at the numbers and opening a backup file

## How to run it

There is nothing to install. Open the app through a local server (the service worker needs `localhost` or HTTPS):

```bash
git clone https://github.com/Hassan-El-Shazly/masrouf-elbeet.git
cd masrouf-elbeet
python3 -m http.server 8000
```

Then open http://localhost:8000. To install it on a phone, open the live demo in Chrome (Android) or Safari (iPhone) and choose **Add to Home Screen**.

## Files

- `index.html` - the app
- `dashboard.html` - the dashboard and backup viewer
- `manifest.json` - name, colors and icons for installing the app
- `sw.js` - the offline cache (network first, cached copy when offline)
- `v2/` - an old address that now redirects to the main app
- `app/` - older Android app files (APK), kept as they were

## Notes

- All data stays in the browser. Nothing is sent to a server.
- Keep a backup file from time to time. Clearing the browser data removes the app's records.
