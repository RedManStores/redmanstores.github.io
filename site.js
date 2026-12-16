(() => {
const $ = id => document.getElementById(id);
const PHONE = '254742540347';
const ua = navigator.userAgent;
const here = /Android/i.test(ua) ? 'android' : /iPhone|iPad|iPod/i.test(ua) ? 'ios' : /Windows/i.test(ua) ? 'windows' : 'other';
const wa = text => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
const sms = text => `sms:+${PHONE}${here === 'ios' ? '&' : '?'}body=${encodeURIComponent(text)}`;

$('yr').textContent = new Date().getFullYear();

/* the three tabs. Without this script all three simply show one after another */
const panels = [...document.querySelectorAll('.panel')], tabLinks = [...$('main-tabs').children];
function openTab(id) {
  panels.forEach(p => p.hidden = p.id !== id);
  tabLinks.forEach(a => a.getAttribute('href') === '#' + id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
}
function follow() {
  const target = document.getElementById(location.hash.slice(1)), panel = target?.closest('.panel');
  if (panel) openTab(panel.id);
  if (target && ['sketch', 'describe'].includes(target.id)) way(target.id);
  if (target && target.id !== 'main') target.scrollIntoView({ block: 'start' });
}
openTab('apps');
addEventListener('hashchange', follow);
// pressing the same tab twice does not change the address, so handle the press as well
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); follow(); } });

/* the matatu hoots */
let sound;
$('van').onclick = () => {
  const v = $('van'); v.classList.remove('hoot'); void v.offsetWidth; v.classList.add('hoot');
  try {
    sound = sound || new AudioContext();
    [0, .17, .34, .6].forEach((t, i) => [392, 494].forEach(f => {
      const o = sound.createOscillator(), g = sound.createGain(), at = sound.currentTime + t, len = i === 3 ? .4 : .12;
      o.type = 'sawtooth'; o.frequency.value = f; g.gain.setValueAtTime(.06, at); g.gain.exponentialRampToValueAtTime(.001, at + len);
      o.connect(g).connect(sound.destination); o.start(at); o.stop(at + len);
    }));
  } catch { /* no sound on this browser */ }
};

/* the crossing light stops the traffic */
let green;
$('light').onclick = () => {
  const set = on => { $('light').setAttribute('aria-pressed', on); $('scene').classList.toggle('stop', on); };
  clearTimeout(green); const on = $('light').getAttribute('aria-pressed') !== 'true'; set(on);
  if (on) green = setTimeout(() => set(false), 6000);
};

/* BlitzMall, part by part */
const PARTS = [
  { tab: 'The customer', cls: 'ph', img: [['shop-home', 'Home screen of the shop app'], ['shop-list', 'List of products in the shop app'], ['shop-cart', 'Cart and delivery in the shop app']], size: [640, 1386], h: 'Shopping from the sofa', p: 'Customers search, fill a cart, pick a delivery time and pay from the phone. Points add up by themselves. The whole app also speaks Kiswahili.', link: ['Open the live shop', 'https://blitzmall-backend.onrender.com'] },
  { tab: 'The till', cls: 'pc', img: [['hq-sell', 'Till screen with products and a cart']], size: [1440, 900], h: 'Fast on a busy evening', p: 'Type two letters, press Enter, sold. Cash, M-Pesa or debt, with a receipt. I tuned it for the old computers that shops really have.', link: ['Get the Windows till', '#apps'] },
  { tab: 'The books', cls: 'pc', img: [['hq-records', 'Sales records and charts']], size: [1440, 900], h: 'Who owes me? Right there', p: 'Sales by day, profit, debts and best sellers. No exercise book, no guessing at the end of the month.', link: ['Get the Windows till', '#apps'] },
  { tab: 'The store room', cls: 'pc', img: [['hq-stock', 'Stock list with product pictures']], size: [1440, 900], h: 'Knows what is running out', p: 'Every product with its picture, price and how many are left. It warns me before the shelf is empty and finds product photos by itself.', link: ['Get the Windows till', '#apps'] }
];
const tabs = $('tabs');
PARTS.forEach((p, i) => { const b = document.createElement('button'); b.textContent = p.tab; b.onclick = () => part(i); tabs.append(b); });
function part(i) {
  const p = PARTS[i]; [...tabs.children].forEach((b, j) => b.setAttribute('aria-pressed', i === j));
  $('shot').className = 'shot ' + p.cls;
  $('shot').innerHTML = p.img.map(([f, alt]) => `<img src="img/${f}.webp" alt="${alt}" width="${p.size[0]}" height="${p.size[1]}">`).join('');
  const out = p.link[1].startsWith('http') ? ' target="_blank" rel="noopener"' : '';
  $('told').innerHTML = `<h3>${p.h}</h3><p>${p.p}</p><a class="btn white" href="${p.link[1]}"${out}>${p.link[0]}</a>`;
}
part(0);

/* app shelf, filled from apps.js */
const order = here === 'android' ? ['android', 'web'] : here === 'windows' ? ['windows', 'web'] : ['web'];
$('shelf').innerHTML = APPS.map((a, n) => {
  const best = order.map(o => a.get.find(g => g.on === o)).find(Boolean);
  const check = a.get.find(g => g.check);
  return `<article class="app${a.look ? ' wide' : ''}">
    <div class="pic ${a.look || ''}" style="--c:${a.color}">${a.pictures.map(p => `<img src="${p}" alt="${a.name} screen" loading="lazy">`).join('')}</div>
    <div class="txt">
      <div class="words">
        <div class="ttl">${a.icon ? `<img src="${a.icon}" alt="" width="68" height="68">` : ''}<div><h3>${a.name}</h3><span>${a.tag}</span></div></div>
        <p>${a.about}</p>
        <ul>${a.has.map(h => `<li>${h}</li>`).join('')}</ul>
        ${a.guide ? `<a class="more" href="${a.guide[1]}">${a.guide[0]}</a>` : ''}
        ${a.more ? `<a class="more" href="${a.more[1]}">${a.more[0]}</a>` : ''}
      </div>
      <div class="side">
        <div class="get">${a.get.map((g, i) => `<a id="get-${n}-${i}" class="${g === best ? 'mine' : ''}" href="${g.href}" ${g.save ? `download="${g.save}"` : g.href.startsWith('http') && g.on === 'web' ? 'target="_blank" rel="noopener"' : ''}><svg aria-hidden="true"><use href="#i-${g.on}"/></svg><b>${g.label}</b><span>${g.note}</span></a>`).join('')}</div>
        ${a.qr && here !== 'android' && here !== 'ios' ? `<div class="qr"><img src="${a.qr}" alt="QR code that opens this page on your phone" width="104" height="104" loading="lazy"><span>On a computer? Point your phone’s camera here to open this page on it.</span></div>` : ''}
        ${check ? `<details class="sha"><summary>Check the file is really mine</summary><p>SHA-256 of the Android file:<br><code>${check.check}</code></p></details>` : ''}
      </div>
    </div></article>`;
}).join('') + `<article class="app yours"><h3>This space is yours</h3><p>Your shop, your school, your game. Tell me the idea and I will build the app that goes here.</p><a class="btn dark big" href="#contact">Put my app here</a></article>`;

/* every game with its description */
$('play').innerHTML = GAMES.map(([f, n, d, to]) => `<a href="${to}"><img src="img/games/${f}.webp" width="800" height="560" loading="lazy" alt="${n} game"><b>${n}</b><span>${d}</span></a>`).join('');

const tip = { android: 'You are on Android, so I have marked the right buttons for you.', windows: 'You are on Windows, so I have marked the right buttons for you.', ios: 'You are on an iPhone or iPad. Use the browser buttons, they work there.' }[here];
if (tip) $('device').textContent = `${tip} Every new app I finish goes on this shelf.`;

// keep the Windows button on the newest release
APPS.forEach((a, n) => a.get.forEach(async (g, i) => {
  if (!g.latest) return;
  try {
    const r = await fetch(`https://api.github.com/repos/${g.latest}/releases/latest`); if (!r.ok) return;
    const rel = await r.json(), f = rel.assets.find(x => /\.exe$/i.test(x.name)); if (!f) return;
    const link = $(`get-${n}-${i}`); link.href = f.browser_download_url;
    link.querySelector('span').textContent = `Version ${rel.tag_name.replace(/^v/, '')}, ${(f.size / 1e6).toFixed(1)} MB. For shop staff, needs a staff login`;
  } catch { /* offline: the fixed link still works */ }
}));

/* sample wall */
const WALL = [
  ['homes', 'Mtaa Wetu Homes', 'Property', 'One house stands alone in 1989. Drag the years and a whole estate grows around it, up to the empty plot that could be yours. Tap any house for its price, and the loan calculator tells you what it costs each month.', 'Estate agents, landlords, builders'],
  ['wedding', 'Nafula and Deng', 'Invitation', 'Break the wax seal and the card slides out. Below it are the letters two neighbours wrote to each other because of a post office mistake, a countdown to the day, and a reply form that asks which bread you want.', 'Weddings, launches, parties'],
  ['keki', 'Keki Tatu Bakery', 'Bakery', 'Stack the tiers, pick the icing, put a sugar goat on top and write your message on the cake. The price follows you. The story is a recipe for three sisters who were not speaking.', 'Bakers, florists, gift shops'],
  ['kanisa', 'Bottle Window Chapel', 'Church', 'A stained glass window you can play like an instrument. Every petal is a day of the week and shows what is on. The window was made from bar bottles after a storm, and that story is there too.', 'Churches, choirs, charities'],
  ['chama', 'Sita Sita', 'Phone app', 'A savings group app you can tap through. Put money in the pot, see whose turn it is, vote on a loan and argue about a button in the group chat.', 'Chamas, saccos, clubs'],
  ['grill', 'Moto Moto Grill', 'Restaurant', 'Tap a dish and it lands on the plate while the bill adds itself up. The history of the place is told as an old newspaper, and you can book a table at the bottom.', 'Hotels, cafes, caterers'],
  ['garage', 'Spana Kumi Garage', 'Garage', 'Point at the part of the car that is making noise and a job card fills in the work, the hours and the cost. Then roll the odometer and read the life of one very tired Probox.', 'Mechanics, electricians, repair shops'],
  ['gym', 'Chuma Yard Gym', 'Gym', 'Load plates on the bar and find out what you are lifting: a bag of cement, a goat, a boda boda. Then press lift. The week’s classes are one tap away.', 'Gyms, trainers, sports clubs'],
  ['shamba', 'Shamba Crate', 'Farm delivery', 'Slide through the year and watch twelve plots go from bare to ripe. Pick what is ready and fill your crate. The farm’s story is told by a goat with complaints.', 'Farmers, grocers, butcheries'],
  ['safari', 'Kesho Camp', 'Travel', 'Slide the sun across the sky and the whole scene changes, from morning coffee to lions at night. You can even hear the camp. Then choose a tent, count your nights and see the price.', 'Camps, hotels, tour companies'],
  ['matatu', 'Last Matatu to Kitale', 'Game', 'Fourteen passengers, three tyres and rain coming over the hills. A proper little game that runs in the browser and remembers your best trip.', 'Brands that want people to stay and play'],
  ['kicks', 'Iten Standard', 'Online shop', 'Colour every part of a running shoe, pick your size and drop it in the bag. The story of the brand is told by the kilometre, all the way to forty-two.', 'Clothes, shoes, anything made to order'],
  ['shule', 'Mwanzo Hill School', 'School', 'A chalkboard that takes parents through a whole school day, from the gate to home time. Three report cards tell the story of one very talkative pupil, and the fees add up with no surprises.', 'Schools, colleges, day cares'],
  ['barber', 'Fade Republic', 'Barber shop', 'Try the haircut, the colour and the beard on a face before you sit in the chair. A comic strip explains how the barber got started, and then you book.', 'Salons, barbers, spas'],
  ['beats', 'Kanga Radio', 'Music', 'A printed cloth that is also a drum machine. Tap the dots to make your own beat, play the band’s story on four cassettes, and save a place at the next show.', 'Artists, bands, DJs, events'],
  ['dashboard', 'Hesabu', 'Business tool', 'On one side a messy notebook, on the other the same day as clean numbers. Drag between them, then check sales, debts and what is running out.', 'Shops, wholesalers, small companies']
];
$('wall').innerHTML = WALL.map(([f, n, kind, d, who]) => `<article><a class="see" href="designs/${f}/index.html"><span class="im"><img src="img/designs/${f}.webp" width="1000" height="650" loading="lazy" alt=""></span><b>${n}</b></a><i>${kind}</i><p>${d}</p><p class="who"><strong>Good for</strong> ${who}</p><div class="row"><a class="btn lem" href="#describe" data-pick="${f}" aria-label="Pick ${n}">Pick this one</a><a class="btn line" href="designs/${f}/index.html" aria-label="Open ${n}">Open it</a></div></article>`).join('');

/* prices and reviews, filled from prices.js */
const kes = n => `KES\u00a0${Number(n).toLocaleString('en-KE')}`;
document.querySelectorAll('[data-cost]').forEach(box => {
  const k = box.dataset.cost, n = k === 'care' ? CARE : PRICES[k];
  if (!(n > 0)) return;
  box.hidden = false; box.textContent = k === 'care' ? `From ${kes(n)} a month` : `From ${kes(n)}`;
  const link = document.querySelector(`[data-step="${k}"]`); if (!link) return;
  link.textContent = 'I want this'; link.href = wa(`Hi RedMan, I saw "${box.parentNode.querySelector('b').textContent}" on your site, from ${kes(n)}. I want to ask about it.`);
});
REVIEWS.forEach(r => {
  const card = document.createElement('figure'), said = document.createElement('blockquote'), who = document.createElement('figcaption'), b = document.createElement('b');
  said.textContent = r.words; b.textContent = r.name; who.append(b, r.business || '');
  if (/^https?:/.test(r.link || '')) { const a = document.createElement('a'); a.href = r.link; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'See what I built'; who.append(a); }
  card.append(said, who); $('quotes').append(card);
});
$('reviews').hidden = !REVIEWS.length;

/* sketch tool. In the drawings F is the text colour and M the main colour */
const KINDS = {
  Shop: ['Fresh stock. Fair prices.', 'See what is on the shelf today.', 'Shop now', '<path d="M40 70h120l12 100H28z" fill="F"/><path d="M70 80V56a30 30 0 0 1 60 0v24" fill="none" stroke="F" stroke-width="11"/><path d="M62 112h76v12H62z" fill="M"/>'],
  Restaurant: ['Hungry? Good.', 'Today’s menu, still hot.', 'See the menu', '<circle cx="100" cy="110" r="66" fill="F"/><circle cx="100" cy="110" r="42" fill="M" opacity=".3"/><path d="M12 50v44q0 12 10 12v68M12 50v34M32 50v34M188 50q-22 20-14 66h14v58" fill="none" stroke="F" stroke-width="8"/>'],
  School: ['They will run to class.', 'Term dates, fees and news in one place.', 'Visit the school', '<path d="M20 92l80-44 80 44v86H20z" fill="F"/><path d="M84 130h32v48H84zM42 112h26v24H42zM132 112h26v24h-26z" fill="M"/><path d="M100 50V16l34 12-34 12" fill="F"/>'],
  Salon: ['Walk out different.', 'Pick a style and a time.', 'Book a chair', '<circle cx="54" cy="152" r="22" fill="none" stroke="F" stroke-width="12"/><circle cx="146" cy="152" r="22" fill="none" stroke="F" stroke-width="12"/><path d="M66 134L138 30M134 134L62 30" stroke="F" stroke-width="13" stroke-linecap="round"/>'],
  Rentals: ['Your next door.', 'See rooms, prices and the road outside.', 'See the houses', '<path d="M30 100l70-62 70 62v78H30z" fill="F"/><path d="M82 126h36v52H82z" fill="M"/><path d="M134 40h20v36l-20-16z" fill="F"/>'],
  Church: ['There is a seat for you.', 'Services, songs and giving.', 'Join on Sunday', '<path d="M92 14h16v18h16v15h-16v22l52 38v71H40v-71l52-38V47H76V32h16z" fill="F"/><path d="M84 178v-34a16 16 0 0 1 32 0v34z" fill="M"/>'],
  'Something else': ['Nobody else has this.', 'Your idea, on a screen.', 'Show me', '<path d="M100 18l22 50 54 6-40 36 11 54-47-27-47 27 11-54-40-36 54-6z" fill="F"/>']
};
const CHOICES = {
  kind: Object.keys(KINDS),
  type: ['Website', 'Phone app', 'Computer program', 'All of them'],
  feel: ['Bold', 'Calm', 'Classy', 'Playful'],
  color: [['#e5263c', 'red'], ['#ff7a3c', 'orange'], ['#0b7a4b', 'green'], ['#0a6c8f', 'teal'], ['#1b4dff', 'blue'], ['#6b2fd0', 'purple'], ['#ff8fc0', 'pink'], ['#17131c', 'black']],
  when: ['No rush', 'This month', 'As soon as possible'],
  extra: ['M-Pesa', 'WhatsApp button', 'Bookings', 'Delivery', 'Customer accounts', 'Reports', 'Kiswahili']
};
const pick = { when: 'No rush', kind: 'Shop', type: 'Website', feel: 'Bold', color: '#1b4dff', extra: new Set(['M-Pesa', 'WhatsApp button']) };
const FEEL = { Bold: ['"Dela Gothic One",Impact,sans-serif', '6px'], Calm: ['Onest,sans-serif', '14px'], Classy: ['Georgia,"Times New Roman",serif', '0px'], Playful: ['"Trebuchet MS",Onest,sans-serif', '999px'] };
const light = hex => { const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)); return (r * 299 + g * 587 + b * 114) / 1000 > 140; };
const name = () => $('p-name').value.trim() || 'Your business';

document.querySelectorAll('.opt').forEach(box => {
  const k = box.dataset.k;
  CHOICES[k].forEach(c => {
    const [v, label] = Array.isArray(c) ? c : [c, c], b = document.createElement('button'); b.type = 'button';
    if (k === 'color') { b.style.setProperty('--d', v); b.setAttribute('aria-label', label); } else b.textContent = label;
    b.onclick = () => { if (k !== 'type' && k !== 'when') sketched(); if (k === 'extra') { if (!pick.extra.delete(v)) pick.extra.add(v); } else pick[k] = v; draw(); };
    b.dataset.v = v; box.append(b);
  });
});
$('p-name').oninput = () => { sketched(); draw(); }; $('maker').onsubmit = e => e.preventDefault();

let sketch = '';
function draw() {
  document.querySelectorAll('.opt button').forEach(b => { const k = b.parentNode.dataset.k, v = b.dataset.v; b.setAttribute('aria-pressed', k === 'extra' ? pick.extra.has(v) : pick[k] === v); });
  const [title, sub, cta, art] = KINDS[pick.kind], on = light(pick.color) ? '#17131c' : '#ffffff', mini = $('mini'), extras = [...pick.extra];
  $('frame').className = 'frame' + (pick.type === 'Phone app' ? ' hand' : '');
  for (const [k, v] of Object.entries({ m: pick.color, mt: on, ml: pick.color + '26', mf: FEEL[pick.feel][0], mr: FEEL[pick.feel][1] })) mini.style.setProperty('--' + k, v);
  mini.innerHTML = `<div class="mh"><b></b><span>About</span><span>Find us</span></div><div class="ms"><div><div class="mt">${title}</div><p>${sub}</p><span class="mb">${cta}</span></div><svg viewBox="0 0 200 200" aria-hidden="true">${art.replaceAll('"F"', `"${on}"`).replaceAll('"M"', `"${pick.color}"`)}</svg></div><div class="mx">${extras.map(x => `<span>${x}</span>`).join('') || '<span>Simple and clean</span>'}</div>`;
  mini.querySelector('b').textContent = name(); // typed by the visitor, so text only
  const level = pick.type === 'All of them' || pick.type === 'Computer program' ? 5 : pick.type === 'Phone app' ? 4 : ['M-Pesa', 'Bookings', 'Delivery', 'Customer accounts'].some(x => pick.extra.has(x)) ? 3 : extras.length ? 2 : 1;
  const from = Object.values(PRICES)[level - 1];
  $('brief').textContent = `That is a step ${level} job out of 5${from > 0 ? `, from ${kes(from)}` : ''}. See what that means below.`;
  const color = CHOICES.color.find(c => c[0] === pick.color)[1];
  const text = `Hi RedMan, I sketched this on your site.\nBusiness: ${name()} (${pick.kind.toLowerCase()})\nI want: ${pick.type.toLowerCase()}\nFeel: ${pick.feel.toLowerCase()}, mostly ${color}\nMust have: ${extras.join(', ') || 'keep it simple'}\nCan we talk?`;
  sketch = text.split('\n').slice(1, -1).join('\n');
  $('p-wa').href = wa(text); $('p-sms').href = sms(text);
}
draw();

/* describe page: opened from a template, from the bar on a template, or by itself */
function way(v) { for (const x of ['sketch', 'describe']) $(x).hidden = x !== v; [...$('ways').children].forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v)); }
function sketched() { if ($('d-add').hidden) { $('d-add').hidden = false; $('d-sketch').checked = true; } }
function choose(f) {
  const t = WALL.find(w => w[0] === f), fig = $('d-pic');
  $('d-pick').value = t ? f : ''; fig.hidden = !t;
  if (t) { fig.querySelector('img').src = `img/designs/${f}.webp`; fig.querySelector('img').alt = t[1]; fig.querySelector('figcaption').textContent = `You picked ${t[1]}`; }
  document.querySelectorAll('[data-pick]').forEach(a => a.textContent = a.dataset.pick === f ? 'Picked' : 'Pick this one');
}
$('ways').onclick = e => { const v = e.target.dataset.v; if (v) way(v); };
$('d-pick').insertAdjacentHTML('beforeend', WALL.map(([f, n, kind]) => `<option value="${f}">${n} (${kind.toLowerCase()})</option>`).join(''));
$('d-pick').onchange = e => choose(e.target.value);
$('wall').addEventListener('click', e => { const f = e.target.dataset.pick; if (f) choose(f); });
way('sketch'); choose(new URLSearchParams(location.search).get('pick'));
$('d-form').onsubmit = e => {
  e.preventDefault();
  const v = id => $(id).value.trim(), t = WALL.find(w => w[0] === v('d-pick'));
  const text = [`Hi RedMan, I am ${v('d-name')}.`, `I want: ${pick.type.toLowerCase()}`, t && `Template I picked: ${t[1]}`, `What it should do: ${v('d-what')}`, v('d-who') && `Who will use it: ${v('d-who')}`, v('d-like') && `I like: ${v('d-like')}`, `When: ${pick.when.toLowerCase()}`, v('d-cash') && `I can spend: ${v('d-cash')}`, !$('d-add').hidden && $('d-sketch').checked && `\nMy sketch\n${sketch}`].filter(Boolean).join('\n');
  if (e.submitter?.dataset.by === 'sms') location.href = sms(text);
  else open(wa(text), '_blank', 'noopener');
};

/* BlitzMall: the guide opens when the download starts, and the points sum */
document.querySelector('#shelf a[download="BlitzMall.apk"]').addEventListener('click', () => {
  $('dl').hidden = false; $('dl').textContent = 'BlitzMall is downloading. Here is what to do next.';
  setTimeout(() => $('start').scrollIntoView({ block: 'start' }), 600);
});
const sum = () => { const k = +$('c-in').value, p = Math.floor(k / 200); $('c-k').textContent = `KES ${k.toLocaleString()}`; $('c-p').textContent = p.toLocaleString(); $('c-v').textContent = `KES ${(p / 5).toLocaleString()}`; };
$('c-in').oninput = sum; sum();

/* message form */
$('msg').onsubmit = e => {
  e.preventDefault();
  const text = `Hi RedMan, I am ${$('m-name').value.trim()}. ${$('m-text').value.trim()}`;
  if (e.submitter?.dataset.by === 'sms') location.href = sms(text);
  else open(wa(text), '_blank', 'noopener');
};

if (location.hash) follow();
addEventListener('load', () => { if (location.hash) follow(); });
})();
