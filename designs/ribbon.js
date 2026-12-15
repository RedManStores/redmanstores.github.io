// Slim bar on every sample design: says it is a sample, links home and to WhatsApp.
{
  const name = document.currentScript.dataset.name;
  const host = document.createElement('div');
  host.id = 'sample-bar';
  const text = encodeURIComponent(`Hi Mark, I saw your "${name}" sample design. I want something like it for my business.`);
  host.attachShadow({ mode: 'open' }).innerHTML = `
  <style>
    nav{display:flex;align-items:center;gap:6px 18px;background:#2a0b3b;color:#fff;font:500 14px/1.3 system-ui,sans-serif;padding:0 max(16px,env(safe-area-inset-left))}
    a{color:#fff;display:inline-flex;align-items:center;min-height:44px;text-decoration:none;white-space:nowrap}
    a:hover{text-decoration:underline}a:focus-visible{outline:3px solid #ffe14d;outline-offset:-3px}
    span{opacity:.8;margin-right:auto;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .go{color:#ffe14d;font-weight:700}
    @media(max-width:620px){span{font-size:0}span::after{content:"Sample";font-size:13px}}
  </style>
  <nav aria-label="Sample design"><a href="../../index.html#designs">← All work</a><span>Sample design by RedMan. The business is made up.</span><a class="go" href="https://wa.me/254742540347?text=${text}" target="_blank" rel="noopener">I want one like this</a></nav>`;
  document.body.prepend(host);
}
