// Everything in the "Apps and games" tab comes from these two lists.
// New app: put its file in downloads/, its picture in img/, copy one block in APPS and change the words.
// "on" can be: android, windows, web, file

const APPS = [
  {
    name: 'BlitzMall',
    tag: 'The shop app and the till',
    about: 'A whole shop in one system. On the phone, customers order, pay with M-Pesa, follow their delivery and collect points. On the computer it is a till (POS) and an office: fast selling, stock, debts, suppliers, staff, returns and daily reports.',
    has: ['Phone app and PC till share the same stock', 'Keeps selling when the internet goes, then catches up', 'Debts, lay-by, returns, shelf labels and a daily closing report', 'Locked with a fingerprint or PIN'],
    icon: 'img/blitzmall-icon.webp',
    pictures: ['img/shop-home.webp', 'img/hq-stock.webp'],
    look: 'duo',
    color: '#ffe14d',
    get: [
      {
        on: 'android',
        label: 'Android app (APK)',
        href: 'downloads/blitzmall-v11.apk',
        save: 'BlitzMall.apk',
        note: 'Version 0.1.72, 11.3 MB. For customers',
        check: 'c3e1d24b4f6b5cec19e317a5c765a329b38352d7e0ca8b47610cd14552f03880'
      },
      {
        on: 'windows',
        label: 'Windows till (POS)',
        href: 'https://github.com/yrngaffer/blitzmall-backend/releases/download/v0.1.72/BlitzMall-Setup-0.1.72.exe',
        note: 'Version 0.1.72, 105.6 MB. For shop staff, needs a staff login',
        latest: 'yrngaffer/blitzmall-backend' // always swaps in the newest release
      },
      { on: 'web', label: 'Open in the browser', href: 'https://blitzmall-backend.onrender.com', note: 'Works on iPhone too. Give it a minute to wake up' }
    ],
    qr: 'img/qr-blitzmall.svg',
    guide: ['How to make an account and earn points', '#start'],
    more: ['Read how I built it', 'blitzmall.html']
  },
  {
    name: 'RedMan Games',
    tag: 'Brain games, a race and an aim trainer',
    about: 'Six brain games, a matatu race and an aim trainer. No adverts, no sign up, no internet needed after you install it. The Android app asks for no permissions at all, and it is smaller than one photo.',
    has: ['Memory, sums, words, colours and a lamp puzzle', 'Idea Storm: a ninety second timer for brainstorming', 'Last Matatu: race the rain to Kitale', 'Best scores stay on your device'],
    icon: 'img/games-icon.webp',
    pictures: ['img/games-phone.webp', 'img/games-home.webp'],
    look: 'duo',
    color: '#13b8a6',
    get: [
      { on: 'android', label: 'Android app (APK)', href: 'downloads/RedMan-Games.apk', save: 'RedMan-Games.apk', note: 'Version 1.1, 0.3 MB. Seven games, for Android 7 and newer', check: 'b7822a3ee8fdf5ebf36497168ac854661826fde22944bff1f6101ae58ed37843' },
      { on: 'windows', label: 'Windows app', href: 'downloads/RedMan-Games.exe', save: 'RedMan-Games.exe', note: 'Version 1.1, 1.4 MB. All eight games. Nothing to install, just open it' },
      { on: 'web', label: 'Play in the browser', href: 'games/index.html', note: 'Phone, tablet or computer' }
    ]
  },
  {
    name: 'Controller Aim Tuner',
    tag: 'For gamers with a controller',
    about: 'Connect an Xbox, PlayStation or Nintendo style controller by cable or Bluetooth. It tests your sticks, gives you targets to shoot, then works out the sensitivity and dead zone that suit your hands. It also comes inside RedMan Games for Windows.',
    has: ['Finds stick drift', 'Settings you can copy into your game'],
    pictures: ['img/tuner.webp'],
    color: '#8b7bff',
    get: [
      { on: 'web', label: 'Open the tuner', href: 'games/tuner.html', note: 'Best on a computer' },
      { on: 'file', label: 'Save for offline', href: 'downloads/Controller-Aim-Tuner.html', save: 'Controller-Aim-Tuner.html', note: 'One small file. Double click it to play' }
    ]
  }
];

// Every game on its own, with a description under it
const GAMES = [
  ['path', 'Flash Grid', 'Squares light up for a moment, then go dark. Tap the ones you saw. Every level adds one more, and you get three mistakes.', 'games/index.html#path'],
  ['sums', 'Quick Sums', 'Forty-five seconds of plus, minus, times and divide. It gets harder when you do well, and a wrong answer costs you time.', 'games/index.html#sums'],
  ['words', 'Word Mix', 'A jumbled word and a cheeky clue. Put the letters back in order before the clock runs out.', 'games/index.html#words'],
  ['ink', 'Colour Trick', 'The word says RED but the ink is blue. Do they match? It sounds easy. It is not.', 'games/index.html#ink'],
  ['lights', 'Lights Off', 'Tap a lamp and its neighbours flip too. Find the way to make the whole board dark. There is always one.', 'games/index.html#lights'],
  ['storm', 'Idea Storm', 'One question, ninety seconds, as many ideas as you can write. Keep the good ones and send them to your group on WhatsApp.', 'games/index.html#storm'],
  ['matatu', 'Last Matatu', 'Fourteen passengers, three tyres and rain over Moi’s Bridge. Drive from Eldoret to Kitale and mind the cow.', 'games/matatu.html'],
  ['tuner', 'Aim Tuner', 'Plug in a controller, follow the targets and find the settings that make your aim steady.', 'games/tuner.html']
];
