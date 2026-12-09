# مصروف البيت

Expense tracker for my family, in Egyptian Arabic. Everyone logs what they spent and the app adds it up for the day and the month. There's a borrowing record for the money we lend each other, and a PIN so nobody opens it by accident.

Live: https://hassan-el-shazly.github.io/masrouf-elbeet/

![](masrouf.png)

It's one HTML file. React and the CSS sit inside it, so there's no build step and no npm, you just open it. The data stays in localStorage on the phone. A service worker makes it work offline after the first visit, and there's a separate dashboard page for the monthly numbers and for opening a backup file.

To run it yourself, clone it and serve the folder with `python3 -m http.server`, then open localhost:8000. Opening the file straight from disk won't work because of the service worker.

The Android build installs from `app/install.html`.

The PIN can't be recovered if you forget it, only the data can be cleared, so keep a backup file from time to time.
