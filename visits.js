// Tells my server about each page opened and each button pressed: time, device and address.
// I read the list in BlitzMall HQ, under Website. What is kept is explained in privacy.html.
(() => {
const SERVER = 'https://blitzmall-backend.onrender.com/api/site/visit';
if (!/(^|\.)redmanstores\.(github\.io|com)$/.test(location.hostname) || self !== top) return;

// Chrome hides the phone model unless the page asks for it
const device = (async () => {
  let more = {};
  try { more = await navigator.userAgentData.getHighEntropyValues(['model', 'platformVersion']); } catch { /* Safari and Firefox */ }
  return { model: more.model, os: more.platformVersion, touch: navigator.maxTouchPoints, screen: `${screen.width}x${screen.height}`, lang: navigator.language };
})();
const send = async what => {
  const body = JSON.stringify({ ...await device, ...what });
  if (!navigator.sendBeacon?.(SERVER, body)) fetch(SERVER, { method: 'POST', body, mode: 'no-cors', keepalive: true }).catch(() => {});
};
const press = what => send({ what });

// ?from=receipt, ?from=status and so on show where people came from
const asked = new URLSearchParams(location.search), safe = v => /^[a-z0-9-]{1,30}$/.test(v || '') && v;
send({ page: location.pathname.replace(/index\.html$/, ''), ref: document.referrer, from: safe(asked.get('from')) || undefined });
if (safe(asked.get('pick'))) press('pick-' + asked.get('pick')); // from the bar on a template

addEventListener('click', e => {
  const a = e.composedPath().find(n => n.matches?.('a[href]'));
  if (!a) return;
  const to = a.href;
  if (a.dataset.pick) press('pick-' + a.dataset.pick);
  else if (to.includes('wa.me/254742540347')) press('whatsapp');
  else if (to.startsWith('tel:')) press('call');
  else if (to.startsWith('sms:')) press('text');
  else if (to.startsWith('mailto:')) press('email');
  else if (/\.(apk|exe|pdf)$/i.test(to) || a.hasAttribute('download')) press('download-' + to.split('/').pop());
}, true);
addEventListener('submit', e => press('form-' + (e.target.dataset.count || e.target.id)), true);
})();
