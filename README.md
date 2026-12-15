# RedMan website

The portfolio of Mark Njoroge (RedMan), live at https://redmanstores.github.io/. Plain HTML, CSS and JavaScript, nothing to install. Open `index.html` to see it.

## Add a new app or game

1. Put the file in `downloads/` (for example `downloads/new-app.apk`).
2. Put one or two screenshots in `img/`, as `.webp` or `.jpg`.
3. Open `apps.js`, copy one whole block in `APPS` from `{` to `},`, paste it at the end and change the words.

`on` picks the icon and who the button is for: `android`, `windows`, `web` or `file`.
If the app has releases on GitHub, add `latest: 'owner/repo'` to its Windows button and the link follows the newest `.exe` by itself.

## Update BlitzMall for Android

Copy the new APK into `downloads/`, then in `apps.js` change `href`, `note` (version and size) and `check`. To get `check`, run this in PowerShell:

    Get-FileHash downloads\blitzmall-v11.apk

## Update the games

The games live in `games/`. The phone and PC apps are made from that same folder by the `redman-games` project next to this one. Run `build.ps1` there and both files in `downloads/` are replaced.

## Where things are

| Place | What it is |
| --- | --- |
| `index.html`, `style.css`, `site.js` | The main page with its three tabs |
| `apps.js` | The list of apps and games |
| `blitzmall.html` | The BlitzMall story |
| `cv.html` | The CV. After a change, print it to PDF over `downloads/Mark-Njoroge-CV.pdf` |
| `designs/` | Sixteen website templates, one folder each. A new one also needs a line in `WALL` in `site.js` and a picture in `img/designs/` |
| `games/` | The games |

The phone number is in `index.html`, `cv.html`, `site.js` and `designs/ribbon.js`. The email is in `index.html` and `cv.html`.
