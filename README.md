# RedMan website

The website of RedMan, live at https://redmanstores.github.io/. Plain HTML, CSS and JavaScript, nothing to install. Open `index.html` to see it.

## Add a new app or game

1. Put the file in `downloads/` (for example `downloads/new-app.apk`).
2. Put one or two screenshots in `img/`, as `.webp` or `.jpg`.
3. Open `apps.js`, copy one whole block in `APPS` from `{` to `},`, paste it at the end and change the words.

`on` picks the icon and who the button is for: `android`, `windows`, `web` or `file`.
If the app has releases on GitHub, add `latest: 'owner/repo'` to its Windows button and the link follows the newest `.exe` by itself.

## Prices

Open `prices.js` and put the number in place of 0, for example `page: 15000`. The page then shows "From KES 15,000". While it is 0 the page shows "Ask for the price". `CARE` is the monthly price for looking after a site.

## Reviews

Send a client https://redmanstores.github.io/review.html. Their review comes to WhatsApp and says if you may show it. Copy the ones you may show into `REVIEWS` in `prices.js`. The reviews part of the page stays hidden until there is one.

## Who visits

`visits.js` tells the BlitzMall server about every page and button. See the list in BlitzMall HQ, under Website (owner only): date, time, device, IP address and rough place. Visits are deleted after 90 days. If you change what is kept, change `privacy.html` too.

To see where people come from, add a word to the link you share: `https://redmanstores.github.io/?from=status` on WhatsApp, `?from=receipt` on receipts, `?from=poster` on a poster. Use small letters, numbers and dashes.

## Google

`sitemap.xml` lists the pages for Google. Add a line when you add a page. Sign in at https://search.google.com/search-console, add https://redmanstores.github.io/ and send it `sitemap.xml`. Keep `google1a117954fe52f43a.html` where it is, Google checks it to know the site is mine.

## Update BlitzMall for Android

Copy the new APK into `downloads/`, then in `apps.js` change `href`, `note` (version and size) and `check`. To get `check`, run this in PowerShell:

    Get-FileHash downloads\blitzmall-v11.apk

## Update the games

The games live in `games/`. The phone and PC apps are made from that same folder by the `redman-games` project next to this one. Run `build.ps1` there and both files in `downloads/` are replaced.

## Names

The site says RedMan. Mark and the full name are only in the Portfolio tab of `index.html`, in `cv.html` and in the CV PDF.

## Where things are

| Place | What it is |
| --- | --- |
| `index.html`, `style.css`, `site.js` | The main page with its three tabs |
| `apps.js` | The list of apps and games |
| `prices.js` | Prices and client reviews |
| `visits.js` | Sends visits to the server |
| `blitzmall.html` | The BlitzMall story |
| `review.html` | Where clients write a review |
| `privacy.html` | What is kept about visitors |
| `cv.html` | The CV. After a change, print it to PDF over `downloads/Mark-Njoroge-CV.pdf` |
| `designs/` | Sixteen website templates, one folder each. Copy the `visits.js` line at the top of another template, so its visits are counted. A new one also needs a line in `WALL` in `site.js` and a picture in `img/designs/` |
| `games/` | The games |
| `favicon.ico`, `apple-touch-icon.png` | The site icon for browsers, Google and iPhones, made from `img/favicon.svg` |

The phone number is in `index.html`, `cv.html`, `site.js`, `visits.js`, `review.html` and `privacy.html`. The email is in `index.html` and `cv.html`.
