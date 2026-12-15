// Slim bar on every template: says it is a sample, links home and to the describe page.
{
  const name = document.currentScript.dataset.name;
  const host = document.createElement('div');
  host.id = 'sample-bar';
  const folder = location.pathname.replace(/\/(index\.html)?$/, '').split('/').pop();
  host.attachShadow({ mode: 'open' }).innerHTML = `
  <style>
    nav{display:flex;align-items:center;gap:6px 18px;background:#2a0b3b;color:#fff;font:500 14px/1.3 system-ui,sans-serif;padding:0 max(16px,env(safe-area-inset-left))}
    a{color:#fff;display:inline-flex;align-items:center;min-height:44px;text-decoration:none;white-space:nowrap}
    a:hover{text-decoration:underline}a:focus-visible{outline:3px solid #ffe14d;outline-offset:-3px}
    span{opacity:.8;margin-right:auto;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .go{color:#ffe14d;font-weight:700}
    @media(max-width:620px){span{font-size:0}span::after{content:"Template";font-size:13px}}
  </style>
  <nav aria-label="Website template: ${name}"><a href="../../index.html#designs">← All templates</a><span>Website template by RedMan. The business is made up.</span><a class="go" href="../../index.html?pick=${folder}#describe">I want this one</a></nav>`;
  document.body.prepend(host);
}
