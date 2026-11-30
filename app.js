'use strict';
addEventListener('error', e => { let b = document.getElementById('err'); if (!b) { b = document.createElement('div'); b.id = 'err'; document.body.appendChild(b); } b.textContent = 'Script error: ' + e.message + ' (line ' + e.lineno + ')'; });
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const uid = () => Math.random().toString(36).slice(2, 8);
const FONTS = ['Inter', 'Poppins', 'Roboto', 'Playfair Display', 'Space Grotesk', 'Space Mono', 'Merriweather', 'Lora', 'Montserrat', 'DM Sans', 'Syne', 'Fraunces', 'IBM Plex Sans', 'JetBrains Mono', 'Open Sans', 'Lato', 'Raleway', 'Nunito', 'Work Sans', 'Manrope', 'Outfit', 'Bebas Neue', 'Archivo', 'Cormorant Garamond', 'Source Serif 4', 'Rubik', 'Oswald'];
const PH = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450"><rect width="800" height="450" fill="#8883"/><path d="M0 450l250-200 150 120 150-160 250 240z" fill="#8886"/></svg>');
const TH = {
  obsidian: ['Obsidian SaaS', { bg: '#0c0c16', fg: '#eceaff', mut: '#9a98b8', ac: '#6d5efc', on: '#ffffff', card: '#151525', bd: '#2a2a45', rad: '12px', bw: '1px', sh: 'none', bgi: 'none' }, 'Space Grotesk', 'Inter'],
  nordic: ['Nordic Minimal', { bg: '#f7f6f2', fg: '#2b2d31', mut: '#6b6f76', ac: '#2b2d31', on: '#ffffff', card: '#ffffff', bd: '#e4e2dc', rad: '6px', bw: '1px', sh: 'none', bgi: 'none' }, 'DM Sans', 'Inter'],
  brutal: ['Neo-Brutalist', { bg: '#fff7d6', fg: '#000000', mut: '#333333', ac: '#ff5c4d', on: '#000000', card: '#ffffff', bd: '#000000', rad: '0px', bw: '3px', sh: '6px 6px 0 #000', bgi: 'none' }, 'Space Grotesk', 'DM Sans'],
  cyber: ['Cyberpunk Neon', { bg: '#05050a', fg: '#d8fff9', mut: '#6fb7b0', ac: '#00f0ff', on: '#000000', card: '#0b0b16', bd: '#ff00aa', rad: '2px', bw: '1px', sh: '0 0 18px rgba(0,240,255,.35)', bgi: 'none' }, 'Space Mono', 'JetBrains Mono'],
  editorial: ['Editorial Serif', { bg: '#f3ecdc', fg: '#1f2a22', mut: '#5b6a5f', ac: '#1f4d36', on: '#ffffff', card: '#faf5e8', bd: '#cfc5ac', rad: '2px', bw: '1px', sh: 'none', bgi: 'none' }, 'Playfair Display', 'Lora'],
  sunset: ['Sunset Glass', { bg: '#2a1230', fg: '#fff4ee', mut: '#f2c9c0', ac: '#ff7a59', on: '#2a1230', card: 'rgba(255,255,255,.12)', bd: 'rgba(255,255,255,.28)', rad: '18px', bw: '1px', sh: '0 8px 32px rgba(0,0,0,.25)', bgi: 'radial-gradient(circle at 15% 10%,#ff7a5966,transparent 45%),radial-gradient(circle at 85% 30%,#7a5cff66,transparent 50%)', bf2: 'blur(14px)' }, 'Syne', 'DM Sans']
};
const D = {
  hero: ['Hero', { text: 'Build something people remember', sub: 'One clear promise, one clear next step.', label: 'Get started', href: '#', v: 'center', src: '' }],
  cols: ['Column grid', { n: 3, items: 'Fast|Pages load in under a second.\nSimple|Edit everything in place.\nPortable|Export plain HTML, CSS and JS.' }],
  feature: ['Feature cards', { n: 3, items: 'Design|Themes restyle the whole site.\nBuild|Drag blocks onto the page.\nShip|Download and deploy anywhere.' }],
  container: ['Container', { text: 'A focused section', sub: 'Use containers to group a short message.' }],
  spacer: ['Spacer', { h: 48 }], divider: ['Divider', {}],
  navbar: ['Glass navbar', { text: 'Brand' }], header: ['Minimal header', { text: 'Brand', sub: 'Studio' }],
  footer: ['Footer', { text: 'Brand', sub: 'Subscribe for product updates.' }],
  heading: ['Heading', { text: 'Section heading', lvl: 2 }], text: ['Paragraph', { text: 'Write a short paragraph that explains what you do and who it is for.' }],
  quote: ['Blockquote', { text: 'Good design is as little design as possible.' }],
  image: ['Image', { src: '', alt: 'Image', ar: '16/9', fit: 'cover' }], video: ['Video embed', { src: 'https://www.youtube.com/embed/dQw4w9WgXcQ', ar: '16/9' }],
  icon: ['Icon', {}],
  button: ['Button', { label: 'Click me', href: '#', v: 'primary' }],
  faq: ['FAQ accordion', { items: 'What is included?|Everything you need to launch.\nCan I cancel?|Yes, at any time.' }],
  pricing: ['Pricing table', { items: 'Starter|$9/mo|One site, Basic themes\nPro|$29/mo|Ten sites, All themes\nTeam|$99/mo|Unlimited sites, Priority support' }],
  form: ['Contact form', { text: 'Contact us', label: 'Send message' }],
  modal: ['Modal popup', { label: 'Open dialog', text: 'Dialog title', sub: 'Dialog content goes here.' }]
};
const LIB = { 'Layout and structure': ['hero', 'cols', 'feature', 'container', 'spacer', 'divider'], 'Navigation and footers': ['navbar', 'header', 'footer'], 'Typography and media': ['heading', 'text', 'quote', 'image', 'video', 'icon'], 'Interactive': ['button', 'faq', 'pricing', 'form', 'modal'] };
const TPL = {
  blank: [], saas: [['navbar'], ['hero', { text: 'Ship your product faster' }], ['feature'], ['pricing'], ['faq'], ['footer']],
  portfolio: [['header'], ['hero', { v: 'split', text: 'Selected work by an independent designer' }], ['cols'], ['quote'], ['form'], ['footer']],
  local: [['navbar'], ['hero', { v: 'grad', text: 'Fresh bread, baked at dawn' }], ['feature'], ['image'], ['form'], ['footer']],
  launch: [['navbar'], ['hero', { v: 'grad', text: 'Introducing version two' }], ['cols', { n: 3 }], ['button', { label: 'Join the waitlist' }], ['faq'], ['footer']]
};
const SH = { none: 'none', soft: '0 8px 24px rgba(0,0,0,.18)', hard: '6px 6px 0 #000', glow: '0 0 24px var(--ac)' };
const EASE = { 'ease-out': 'ease-out', spring: 'cubic-bezier(.34,1.56,.64,1)', 'ease-in-out': 'ease-in-out', linear: 'linear' };

let S, sel = null, hist = [], hi = -1, VP = 'desktop', PREV = false, LT = 'blocks', RT = 'content', MT = 'index.html', FILES = {};
const blankState = () => ({ pages: [{ id: uid(), name: 'index', blocks: [] }], cur: 0, theme: 'obsidian', hf: 'Space Grotesk', bf: 'Inter', sc: { smooth: 1, sticky: 1, parallax: 0, prog: 0 } });
const mk = (type, o = {}) => ({ id: uid(), type, p: { ...JSON.parse(JSON.stringify(D[type][1])), ...o }, s: {}, a: {} });
const slug = n => (n || 'page').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'page';
const file = (p, i) => i ? slug(p.name) + '.html' : 'index.html';
const cur = () => S.pages[S.cur];
const findB = id => cur().blocks.find(b => b.id === id);

/* ---------- block rendering ---------- */
const hc = b => b.p.hv ? ' hv-' + b.p.hv : '';
function at(b, c, m, noHv) {
  const p = b.p, a = b.a;
  return `${p.id ? `id="${esc(p.id)}" ` : ''}class="${c} b-${b.id}${p.cls ? ' ' + esc(p.cls) : ''}${noHv ? '' : hc(b)}${m !== 'x' && a.an ? ' in' : ''}"${a.an ? ` data-anim="${a.an}" data-once="${a.once === 0 ? 0 : 1}" data-thr="${a.thr || .15}"` : ''}${p.act ? ` data-act="${p.act}" data-val="${esc(p.val)}"` : ''}${m === true ? ` data-bid="${b.id}"` : ''}`;
}
const lines = b => b.p.items.split('\n').map((l, i) => [l, i]).filter(x => x[0].trim());
const ie = (m, li, fi, k) => m === true ? ` data-li="${li}" data-fi="${fi}"${k != null ? ` data-k="${k}"` : ''} contenteditable="true" spellcheck="false"` : '';
const cards = (b, ic, m) => lines(b).map(([l, i]) => { const [t, d] = l.split('|'); return `<div class="card${hc(b)}">${ic ? '<span class="ico"></span>' : ''}<h3${ie(m, i, 0)}>${esc(t)}</h3><p${ie(m, i, 1)}>${esc(d)}</p></div>`; }).join('');
const links = m => S.pages.map((p, i) => `<a href="${file(p, i)}"${m === true ? ` data-pn="${i}" contenteditable="true" spellcheck="false"` : ''}>${esc(p.name)}</a>`).join('');
const T = {
  hero: (b, a, f) => { const p = b.p; return `<section ${a('hero ' + p.v)}>${p.v === 'video' && p.src ? `<video src="${esc(p.src)}" autoplay muted loop playsinline></video>` : ''}<div><h1${f('text')}>${esc(p.text)}</h1><p${f('sub')}>${esc(p.sub)}</p><a class="btn btn-primary" href="${esc(p.href)}"${f('label')}>${esc(p.label)}</a></div>${p.v === 'split' ? `<img src="${esc(p.src || PH)}" alt="">` : ''}</section>`; },
  cols: (b, a, f, m) => `<section ${a('cols c' + b.p.n, 1)}>${cards(b, 0, m)}</section>`,
  feature: (b, a, f, m) => `<section ${a('cols c' + b.p.n, 1)}>${cards(b, 1, m)}</section>`,
  container: (b, a, f) => `<section ${a('box')}><div class="card"><h2${f('text')}>${esc(b.p.text)}</h2><p${f('sub')}>${esc(b.p.sub)}</p></div></section>`,
  spacer: (b, a) => `<div ${a('spacer')}></div>`, divider: (b, a) => `<hr ${a('')}>`,
  navbar: (b, a, f, m) => `<nav ${a('nav')}><a class="brand" href="index.html"${f('text')}>${esc(b.p.text)}</a><button class="burger" type="button" aria-label="Toggle menu">Menu</button><div class="nav-links">${links(m)}</div></nav>`,
  header: (b, a, f) => `<header ${a('mini')}><a class="brand" href="index.html"${f('text')}>${esc(b.p.text)}</a><span${f('sub')}>${esc(b.p.sub)}</span></header>`,
  footer: (b, a, f, m) => `<footer ${a('foot')}><div><h3${f('text')}>${esc(b.p.text)}</h3><p${f('sub')}>${esc(b.p.sub)}</p></div><div class="flinks">${links(m)}</div><form class="news" data-form novalidate><input type="email" name="email" placeholder="you@example.com" aria-label="Email" required><button class="btn btn-primary" type="submit">Subscribe</button></form></footer>`,
  heading: (b, a, f) => `<h${b.p.lvl} ${a('hd')}${f('text')}>${esc(b.p.text)}</h${b.p.lvl}>`,
  text: (b, a, f) => `<p ${a('txt')}${f('text')}>${esc(b.p.text)}</p>`,
  quote: (b, a, f) => `<blockquote ${a('')}${f('text')}>${esc(b.p.text)}</blockquote>`,
  image: (b, a) => `<figure ${a('media')}><img src="${esc(b.p.src || PH)}" alt="${esc(b.p.alt)}" loading="lazy"></figure>`,
  video: (b, a) => `<div ${a('media')}><iframe src="${esc(b.p.src)}" title="Video" loading="lazy" allowfullscreen></iframe></div>`,
  icon: (b, a) => `<div ${a('icon')}><svg viewBox="0 0 24 24" width="48" height="48" fill="currentColor" aria-hidden="true"><path d="M12 2l2.9 6.9L22 10l-5.5 4.8L18 22l-6-3.6L6 22l1.5-7.2L2 10l7.1-1.1z"/></svg></div>`,
  button: (b, a, f) => `<div ${a('btnrow', 1)}><a class="btn btn-${b.p.v}${hc(b)}" href="${esc(b.p.href)}"${f('label')}>${esc(b.p.label)}</a></div>`,
  faq: (b, a, f, m) => `<section ${a('faq')}>${lines(b).map(([l, i]) => { const [q, r] = l.split('|'); return m === true ? `<div class="faqi"><strong${ie(m, i, 0)}>${esc(q)}</strong><p${ie(m, i, 1)}>${esc(r)}</p></div>` : `<details><summary>${esc(q)}</summary><p>${esc(r)}</p></details>`; }).join('')}</section>`,
  pricing: (b, a, f, m) => `<section ${a('cols c3', 1)}>${lines(b).map(([l, i]) => { const [n, pr, ft] = l.split('|'); return `<div class="card${hc(b)}"><h3${ie(m, i, 0)}>${esc(n)}</h3><p class="price"${ie(m, i, 1)}>${esc(pr)}</p><ul>${(ft || '').split(',').map((x, k) => `<li${ie(m, i, 2, k)}>${esc(x.trim())}</li>`).join('')}</ul><a class="btn btn-primary" href="#">Choose plan</a></div>`; }).join('')}</section>`,
  form: (b, a, f, m) => `<section ${a('contact')}><form data-form novalidate><h2${f('text')}>${esc(b.p.text)}</h2><input name="name" placeholder="Name" aria-label="Name" required><input type="email" name="email" placeholder="Email" aria-label="Email" required><textarea name="message" rows="4" placeholder="Message" aria-label="Message" required></textarea>${m === true ? `<a class="btn btn-primary"${f('label')}>${esc(b.p.label)}</a>` : `<button class="btn btn-primary" type="submit">${esc(b.p.label)}</button>`}</form></section>`,
  modal: (b, a, f) => `<div ${a('btnrow', 1)}><a class="btn btn-primary${hc(b)}" href="#" data-act="modal" data-val="m-${b.id}"${f('label')}>${esc(b.p.label)}</a><div class="modal" id="m-${b.id}"><div class="modal-box"><h3${f('text')}>${esc(b.p.text)}</h3><p${f('sub')}>${esc(b.p.sub)}</p><a class="btn btn-ghost" href="#" data-act="close">Close</a></div></div></div>`
};
const RB = (b, m) => T[b.type](b, (c, n) => at(b, c, m, n), k => m === true ? ` data-f="${k}" contenteditable="true" spellcheck="false"` : '', m);

/* ---------- css generation ---------- */
const BASE = `*{box-sizing:border-box}
.site{margin:0;background:var(--bgi),var(--bg);color:var(--fg);font-family:var(--bf),system-ui,sans-serif;line-height:1.6}
.site h1,.site h2,.site h3,.site h4,.site h5,.site h6,.brand{font-family:var(--hf),system-ui,sans-serif;line-height:1.1;margin:0 0 .5em}
.site h1{font-size:clamp(2.2rem,5vw,4rem)}
.site p{margin:0 0 1em;color:var(--mut)}
.site img,.site iframe,.site video{max-width:100%;display:block}
.site section,.site footer,.site header,.site nav,.site blockquote,.site hr,.site .btnrow,.site .icon,.site .txt{padding-left:8%;padding-right:8%}
.site section,.site footer{padding-top:64px;padding-bottom:64px}
.hd{margin-left:8%;margin-right:8%}
.btn{display:inline-block;padding:12px 26px;border:var(--bw) solid var(--bd);border-radius:var(--rad);font:600 1rem var(--bf),sans-serif;cursor:pointer;text-decoration:none;position:relative;overflow:hidden;color:var(--fg);transition:transform .2s,box-shadow .2s,background .2s}
.btn-primary{background:var(--ac);color:var(--on);border-color:var(--ac);box-shadow:var(--sh)}
.btn-secondary{background:var(--card)}.btn-ghost{background:transparent}
.btn-gradient{background:linear-gradient(135deg,var(--ac),#ff7ab6);color:#fff;border:0}
.btn-pill{border-radius:999px;background:var(--ac);color:var(--on);border-color:var(--ac)}
.btnrow{padding-top:16px;padding-bottom:16px}
.card{background:var(--card);border:var(--bw) solid var(--bd);border-radius:var(--rad);padding:24px;box-shadow:var(--sh);backdrop-filter:var(--bf2,none)}
.ico{display:block;width:40px;height:40px;border-radius:50%;background:var(--ac);margin-bottom:14px}
.cols{display:grid;gap:24px}.c2{grid-template-columns:repeat(2,1fr)}.c3{grid-template-columns:repeat(3,1fr)}.c4{grid-template-columns:repeat(4,1fr)}
.price{font:700 2rem var(--hf),sans-serif;color:var(--fg)}.card ul{padding-left:18px;color:var(--mut)}
.hero{text-align:center;padding-top:110px;padding-bottom:110px;position:relative;isolation:isolate;overflow:hidden}
.hero.split{display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:center;text-align:left}
.hero.grad{background:linear-gradient(135deg,var(--ac),#ff7ab6)}.hero.grad h1,.hero.grad p{color:#fff}
.hero video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-1}
.nav,.mini{display:flex;align-items:center;justify-content:space-between;padding-top:16px;padding-bottom:16px;position:relative;background:color-mix(in srgb,var(--bg) 70%,transparent);backdrop-filter:blur(14px);border-bottom:var(--bw) solid var(--bd)}
.brand{font-weight:700;font-size:1.3rem;margin:0;color:var(--fg);text-decoration:none}
.nav-links{display:flex;gap:22px}.nav-links a,.flinks a{color:var(--fg);text-decoration:none}
.burger{display:none}.flinks{display:flex;flex-direction:column;gap:6px}
.foot{display:grid;grid-template-columns:2fr 1fr 1fr;gap:32px;border-top:var(--bw) solid var(--bd)}
.site input,.site textarea{width:100%;padding:12px;border:var(--bw) solid var(--bd);border-radius:var(--rad);background:var(--card);color:var(--fg);font:inherit;margin-bottom:12px}
.err{border-color:#ff4d4d!important}
.contact form{max-width:560px;margin:0 auto}
.faq details{border:var(--bw) solid var(--bd);border-radius:var(--rad);padding:16px;margin-bottom:12px;background:var(--card)}
.faq summary{cursor:pointer;font-weight:600}
.site blockquote{border-left:4px solid var(--ac);margin:24px 8%;padding:8px 24px;font-size:1.4rem}
.media{margin:0;padding:24px 8%;aspect-ratio:var(--ar,16/9)}.media img,.media iframe{width:100%;height:100%;object-fit:var(--fit,cover);border:0;border-radius:var(--rad)}
.icon{color:var(--ac);padding-top:16px;padding-bottom:16px}
.site hr{border:0;border-top:var(--bw) solid var(--bd);margin:24px 8%;padding:0}
.modal{position:fixed;inset:0;display:none;place-items:center;background:rgba(0,0,0,.6);z-index:100}.modal.open{display:grid}
.modal-box{background:var(--card);padding:32px;border-radius:var(--rad);max-width:420px;border:var(--bw) solid var(--bd)}
.toast{position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:var(--ac);color:var(--on);padding:12px 20px;border-radius:var(--rad);z-index:200}
.progress{position:fixed;top:0;left:0;height:3px;width:0;background:var(--ac);z-index:300}
[data-anim]{opacity:0;transition:opacity var(--dur,600ms) var(--ease,ease-out) var(--dl,0ms),transform var(--dur,600ms) var(--ease,ease-out) var(--dl,0ms),filter var(--dur,600ms) var(--ease,ease-out) var(--dl,0ms)}
[data-anim=fade]{}[data-anim=slideup]{transform:translateY(40px)}[data-anim=slideleft]{transform:translateX(-50px)}[data-anim=slideright]{transform:translateX(50px)}
[data-anim=zoom]{transform:scale(.85)}[data-anim=flip]{transform:perspective(600px) rotateX(70deg)}[data-anim=blur]{filter:blur(12px)}
[data-anim].in{opacity:1;transform:none;filter:none}
.hv-lift:hover{transform:translateY(-6px)}
.hv-glow:hover{box-shadow:0 0 28px var(--ac);background-image:radial-gradient(circle at var(--mx,50%) var(--my,50%),rgba(255,255,255,.25),transparent 60%)}
.hv-pulse:hover{animation:pulse 1s infinite}@keyframes pulse{50%{transform:scale(1.06)}}
.hv-fill{background-image:linear-gradient(var(--ac),var(--ac));background-repeat:no-repeat;background-size:0 100%;transition:background-size .35s,color .35s}.hv-fill:hover{background-size:100% 100%;color:var(--on)}
.hv-bounce:hover{transform:scale(1.08);transition-timing-function:cubic-bezier(.34,1.56,.64,1)}
.hv-ripple .rip,.hv-ripple.rip{position:absolute;border-radius:50%;background:rgba(255,255,255,.5);transform:scale(0);animation:rip .6s linear;pointer-events:none}@keyframes rip{to{transform:scale(4);opacity:0}}
.hv-tilt{transition:transform .1s}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}[data-anim]{opacity:1;transform:none;filter:none}}
`;
const RESP = p => `${p}.cols,${p}.c2,${p}.c3,${p}.c4,${p}.foot,${p}.hero.split{grid-template-columns:1fr}${p}.burger{display:block}${p}.nav-links{display:none;position:absolute;top:100%;left:0;right:0;flex-direction:column;background:var(--card);padding:16px 8%}${p}.nav.open .nav-links{display:flex}`;
function bcss(b) {
  const s = b.s, a = b.a, p = b.p, d = [];
  if (s.pad != null) d.push(`padding:${s.pad}px`);
  if (s.mar != null) d.push(`margin-top:${s.mar}px;margin-bottom:${s.mar}px`);
  if (s.w) d.push(`width:${s.w}%;margin-left:auto;margin-right:auto`);
  if (s.rad != null) d.push(`border-radius:${s.rad}px`);
  if (s.bw != null) d.push(`border:${s.bw}px solid ${s.bc || 'var(--bd)'}`);
  if (s.op != null) d.push(`opacity:${s.op}`);
  if (s.bg2) d.push(`background:linear-gradient(${s.ang || 135}deg,${s.bg || '#000000'},${s.bg2})`); else if (s.bg) d.push(`background:${s.bg}`);
  if (s.sh) d.push(`box-shadow:${SH[s.sh]}`);
  if (s.fs) d.push(`font-size:${s.fs}px`);
  if (s.fw) d.push(`font-weight:${s.fw}`);
  if (s.lh) d.push(`line-height:${s.lh}`);
  if (s.ls != null) d.push(`letter-spacing:${s.ls}px`);
  if (s.ta) d.push(`text-align:${s.ta}`);
  if (b.type === 'spacer') d.push(`height:${p.h}px`);
  if (b.type === 'image' || b.type === 'video') d.push(`--ar:${p.ar || '16/9'}`, `--fit:${p.fit || 'cover'}`);
  if (a.an) d.push(`--dur:${a.dur || 600}ms`, `--dl:${a.dl || 0}ms`, `--ease:${EASE[a.ease] || 'ease-out'}`);
  const k = `.site .b-${b.id}`;
  let c = d.length ? `${k}{${d.join(';')}}\n` : '';
  if (s.hbg) c += `${k}:hover{background:${s.hbg}}\n`;
  if (s.asc) c += `${k}:active{transform:scale(${s.asc})}\n`;
  if (s.fcol) c += `${k}:focus-visible{outline:2px solid ${s.fcol};outline-offset:2px}\n`;
  return c;
}
function genCSS(ed) {
  const t = TH[S.theme][1];
  let c = `:root,.site{${Object.entries(t).map(([k, v]) => `--${k}:${v}`).join(';')};--hf:'${S.hf}';--bf:'${S.bf}'}\n` + BASE;
  if (S.sc.smooth) c += 'html{scroll-behavior:smooth}\n';
  if (S.sc.sticky) c += '.nav,.mini{position:sticky;top:0;z-index:50}\n';
  if (S.sc.parallax) c += '.hero{background-attachment:fixed;background-size:cover}\n';
  S.pages.forEach(pg => pg.blocks.forEach(b => c += bcss(b)));
  c += ed ? RESP('.site[data-vp=mobile] ') + '\n' + RESP('.site[data-vp=tablet] ') + '\n' : `@media(max-width:768px){${RESP('')}}\n`;
  return c;
}
const fontHref = () => 'https://fonts.googleapis.com/css2?' + [...new Set([S.hf, S.bf])].map(f => 'family=' + f.replace(/ /g, '+') + ':wght@400;600;700').join('&') + '&display=swap';

/* ---------- exported runtime (serialised into index.js) ---------- */
function siteRuntime() {
  var d = document;
  function toast(m) { var t = d.createElement('div'); t.className = 'toast'; t.textContent = m; d.body.appendChild(t); setTimeout(function () { t.remove(); }, 2400); }
  d.querySelectorAll('[data-anim]').forEach(function (el) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { el.classList.add('in'); if (el.dataset.once !== '0') io.disconnect(); }
        else if (el.dataset.once === '0') el.classList.remove('in');
      });
    }, { threshold: parseFloat(el.dataset.thr) || 0.15 });
    io.observe(el);
  });
  d.querySelectorAll('.burger').forEach(function (b) { b.addEventListener('click', function () { b.closest('.nav').classList.toggle('open'); }); });
  d.addEventListener('click', function (e) {
    var r = e.target.closest('.hv-ripple');
    if (r) { var s = d.createElement('span'), q = r.getBoundingClientRect(), z = Math.max(q.width, q.height); s.className = 'rip'; s.style.cssText = 'width:' + z + 'px;height:' + z + 'px;left:' + (e.clientX - q.left - z / 2) + 'px;top:' + (e.clientY - q.top - z / 2) + 'px'; r.appendChild(s); setTimeout(function () { s.remove(); }, 600); }
    var a = e.target.closest('[data-act]'); if (!a) return;
    var v = a.dataset.val, k = a.dataset.act;
    if (k === 'scroll') { e.preventDefault(); var t = d.querySelector(v.charAt(0) === '#' ? v : '#' + v); if (t) t.scrollIntoView({ behavior: 'smooth' }); }
    else if (k === 'url') { e.preventDefault(); window.open(v, '_blank', 'noopener'); }
    else if (k === 'page') { e.preventDefault(); location.href = v; }
    else if (k === 'modal') { e.preventDefault(); var m = d.getElementById(v); if (m) m.classList.add('open'); }
    else if (k === 'close') { e.preventDefault(); a.closest('.modal').classList.remove('open'); }
    else if (k === 'toast') { e.preventDefault(); toast(v || 'Done'); }
  });
  d.addEventListener('mousemove', function (e) {
    var g = e.target.closest('.hv-glow'); if (g) { var q = g.getBoundingClientRect(); g.style.setProperty('--mx', (e.clientX - q.left) + 'px'); g.style.setProperty('--my', (e.clientY - q.top) + 'px'); }
    var t = e.target.closest('.hv-tilt'); if (t) { var r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; t.style.transform = 'perspective(700px) rotateY(' + x * 14 + 'deg) rotateX(' + -y * 14 + 'deg)'; }
  });
  d.addEventListener('mouseout', function (e) { var t = e.target.closest('.hv-tilt'); if (t) t.style.transform = ''; });
  d.querySelectorAll('form[data-form]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var ok = true;
      f.querySelectorAll('[required]').forEach(function (i) { var bad = !i.value.trim() || (i.type === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(i.value)); i.classList.toggle('err', bad); if (bad) ok = false; });
      if (ok) { f.reset(); toast('Thank you. Your message was sent.'); } else toast('Please fix the highlighted fields.');
    });
  });
  var pb = d.querySelector('.progress');
  if (pb) addEventListener('scroll', function () { var h = d.documentElement; pb.style.width = (h.scrollTop / ((h.scrollHeight - h.clientHeight) || 1) * 100) + '%'; });
}

/* ---------- export ---------- */
function buildFiles() {
  const f = {};
  S.pages.forEach((pg, i) => {
    const body = pg.blocks.map(b => '    ' + RB(b, 'x')).join('\n');
    f[file(pg, i)] = `<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>${esc(pg.name)}</title>\n  <link rel="preconnect" href="https://fonts.googleapis.com">\n  <link rel="stylesheet" href="${fontHref()}">\n  <link rel="stylesheet" href="index.css">\n</head>\n<body class="site">\n${S.sc.prog ? '  <div class="progress"></div>\n' : ''}  <main>\n${body}\n  </main>\n  <script src="index.js"></script>\n</body>\n</html>\n`;
  });
  f['index.css'] = genCSS(false);
  f['index.js'] = '(' + siteRuntime.toString() + ')();\n';
  return f;
}
function showCode() {
  FILES = buildFiles(); if (!FILES[MT]) MT = 'index.html';
  $('#mtabs').innerHTML = Object.keys(FILES).map(n => `<button data-f="${n}" class="${n === MT ? 'on' : ''}">${esc(n)}</button>`).join('');
  $('#code').textContent = FILES[MT]; $('#modal').hidden = false;
}
async function dlZip() {
  if (typeof JSZip === 'undefined') { alert('JSZip failed to load. Check your connection and try again.'); return; }
  const z = new JSZip(); Object.entries(buildFiles()).forEach(([n, c]) => z.file(n, c));
  const url = URL.createObjectURL(await z.generateAsync({ type: 'blob' })), a = document.createElement('a');
  a.href = url; a.download = 'forge-website.zip'; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* ---------- state, history, render ---------- */
function save() { try { localStorage.setItem('forge2', JSON.stringify(S)); } catch (e) { } }
function commit() { hist = hist.slice(0, hi + 1); hist.push(JSON.stringify(S)); if (hist.length > 80) hist.shift(); hi = hist.length - 1; save(); }
function jump(n) { if (n < 0 || n >= hist.length) return; hi = n; S = JSON.parse(hist[hi]); if (S.cur >= S.pages.length) S.cur = 0; if (!findB(sel)) sel = null; save(); renderAll(); }
function loadFonts() {
  let l = $('#gf'); if (!l) { l = document.createElement('link'); l.id = 'gf'; l.rel = 'stylesheet'; document.head.appendChild(l); }
  l.href = fontHref();
}
function render() {
  let st = $('#dyn'); if (!st) { st = document.createElement('style'); st.id = 'dyn'; document.head.appendChild(st); }
  st.textContent = genCSS(true);
  const site = $('#site'); site.dataset.vp = VP; site.classList.toggle('pv', PREV);
  site.innerHTML = cur().blocks.map(b => RB(b, !PREV)).join('') || '<p class="empty">Drag a block here, or click one in the library.</p>';
  $$('[data-bid]', site).forEach(e => e.classList.toggle('sel', e.dataset.bid === sel && !PREV));
  loadFonts(); save(); tb();
}
function renderAll() { render(); leftUI(); insp(); }

/* ---------- left panel ---------- */
function leftUI() {
  $$('#ltabs button').forEach(b => b.classList.toggle('on', b.dataset.t === LT));
  const el = $('#lbody');
  if (LT === 'blocks') el.innerHTML = Object.entries(LIB).map(([c, l]) => `<h4>${c}</h4><div class="lib">${l.map(t => `<button draggable="true" data-add="${t}">${D[t][0]}</button>`).join('')}</div>`).join('');
  else if (LT === 'pages') el.innerHTML = S.pages.map((p, i) => `<div class="row"><button class="nm ${i === S.cur ? 'on' : ''}" data-pg="${i}">${esc(p.name)}</button><button data-pa="ren" data-i="${i}">Rename</button><button data-pa="dup" data-i="${i}">Copy</button><button data-pa="up" data-i="${i}">Up</button><button data-pa="del" data-i="${i}">Delete</button></div>`).join('') + '<button class="pri" data-pa="new">Add page</button>';
  else el.innerHTML = '<h4>Theme presets</h4>' + Object.entries(TH).map(([k, v]) => `<div class="row"><button class="nm ${S.theme === k ? 'on' : ''}" data-th="${k}">${v[0]}</button></div>`).join('') +
    '<h4>Typography</h4>' + fld('S.hf', 'Heading font', 'select', S.hf, FONTS) + fld('S.bf', 'Body font', 'select', S.bf, FONTS);
}
function addBlock(type, idx) {
  const b = mk(type), bl = cur().blocks; bl.splice(idx == null ? bl.length : idx, 0, b); sel = b.id; commit(); renderAll();
}
function pageAction(a, i) {
  i = +i; const ps = S.pages;
  if (a === 'new') { ps.push({ id: uid(), name: 'page' + (ps.length + 1), blocks: [] }); S.cur = ps.length - 1; }
  else if (a === 'ren') { const n = prompt('Page name', ps[i].name); if (n && n.trim()) ps[i].name = n.trim(); }
  else if (a === 'dup') { const c = JSON.parse(JSON.stringify(ps[i])); c.id = uid(); c.name += '-copy'; c.blocks.forEach(b => b.id = uid()); ps.splice(i + 1, 0, c); }
  else if (a === 'up' && i > 0) { [ps[i - 1], ps[i]] = [ps[i], ps[i - 1]]; S.cur = i - 1; }
  else if (a === 'del') { if (ps.length < 2) return alert('A project needs at least one page.'); if (!confirm('Delete this page?')) return; ps.splice(i, 1); S.cur = 0; }
  sel = null; commit(); renderAll();
}

/* ---------- inspector ---------- */
function fld(n, l, t, v, o = []) {
  const a = `data-n="${n}" data-t="${t}"`;
  if (t === 'select') return `<label>${l}<select ${a}>${o.map(x => { const [k, lab] = Array.isArray(x) ? x : [x, x]; return `<option value="${esc(k)}"${String(k) === String(v) ? ' selected' : ''}>${esc(lab)}</option>`; }).join('')}</select></label>`;
  if (t === 'area') return `<label>${l}<textarea rows="5" ${a}>${esc(v)}</textarea></label>`;
  if (t === 'check') return `<label class="chk"><input type="checkbox" ${a}${v ? ' checked' : ''}>${l}</label>`;
  if (t === 'range') return `<label>${l}<input type="range" ${a} min="${o[0]}" max="${o[1]}" step="${o[2] || 1}" value="${v ?? o[0]}"></label>`;
  return `<label>${l}<input type="${t}" ${a} value="${esc(v ?? (t === 'color' ? '#000000' : ''))}"></label>`;
}
const IL = { faq: ['Question', 'Answer'], pricing: ['Plan', 'Price', 'Features (comma separated)'] };
function itemsUI(b) {
  const lab = IL[b.type] || ['Title', 'Description'];
  return '<h4>Items</h4>' + lines(b).map(([l, i]) => '<div class="item">' + lab.map((n, fi) => fld(`it.${i}.${fi}`, n, 'text', l.split('|')[fi] || '')).join('') + '</div>').join('') + '<div class="row"><button data-bm="ai">Add item</button><button data-bm="ri">Remove last item</button></div>';
}
function insp() {
  $$('#rtabs button').forEach(b => b.classList.toggle('on', b.dataset.t === RT));
  const el = $('#rbody'), b = findB(sel);
  const gl = fld('sc.smooth', 'Smooth scrolling', 'check', S.sc.smooth) + fld('sc.sticky', 'Sticky header', 'check', S.sc.sticky) + fld('sc.parallax', 'Parallax hero background', 'check', S.sc.parallax) + fld('sc.prog', 'Reading progress bar', 'check', S.sc.prog);
  if (!b) { el.innerHTML = RT === 'anim' ? '<h4>Page scroll settings</h4>' + gl + '<p>Select a block for per-element settings.</p>' : '<p>Select a block on the canvas to edit it.</p>'; return; }
  const s = b.s, a = b.a, p = b.p; let h = '';
  const mv = `<div class="row"><button data-bm="-1">Move up</button><button data-bm="1">Move down</button><button data-bm="d">Duplicate</button><button data-bm="x">Delete</button></div>`;
  if (RT === 'style') h = mv + '<h4>Box model</h4>' + fld('s.pad', 'Padding (px)', 'range', s.pad, [0, 200]) + fld('s.mar', 'Vertical margin (px)', 'range', s.mar, [0, 200]) + fld('s.w', 'Width (%)', 'range', s.w, [10, 100]) +
    '<h4>Appearance</h4>' + fld('s.bg', 'Background', 'color', s.bg) + fld('s.bg2', 'Gradient end color', 'color', s.bg2) + fld('s.ang', 'Gradient angle', 'range', s.ang, [0, 360]) + fld('s.rad', 'Border radius', 'range', s.rad, [0, 60]) + fld('s.bw', 'Border width', 'range', s.bw, [0, 12]) + fld('s.bc', 'Border color', 'color', s.bc) + fld('s.sh', 'Shadow', 'select', s.sh || 'none', Object.keys(SH)) + fld('s.op', 'Opacity', 'range', s.op, [0, 1, .05]) +
    '<h4>Text</h4>' + fld('s.fs', 'Font size (px)', 'range', s.fs, [10, 96]) + fld('s.fw', 'Weight', 'select', s.fw || '', ['', 300, 400, 500, 600, 700, 800]) + fld('s.lh', 'Line height', 'range', s.lh, [1, 2.4, .05]) + fld('s.ls', 'Letter spacing (px)', 'range', s.ls, [-2, 12, .5]) + fld('s.ta', 'Alignment', 'select', s.ta || '', ['', 'left', 'center', 'right']) + '<button data-bm="clr">Clear block styles</button>';
  else if (RT === 'inter') h = fld('p.hv', 'Hover reaction', 'select', p.hv || '', [['', 'None'], ['lift', 'Lift on hover'], ['glow', 'Magnetic glow'], ['pulse', 'Pulse'], ['ripple', 'Ripple click'], ['fill', 'Slide fill'], ['bounce', 'Scale bounce'], ['tilt', '3D tilt']]) +
    fld('s.hbg', 'Hover background', 'color', s.hbg) + fld('s.asc', 'Active scale', 'range', s.asc, [.8, 1.2, .01]) + fld('s.fcol', 'Focus ring color', 'color', s.fcol) +
    '<h4>Click action</h4>' + fld('p.act', 'Action', 'select', p.act || '', [['', 'None'], ['scroll', 'Scroll to section'], ['url', 'Open URL'], ['page', 'Go to page'], ['modal', 'Toggle modal'], ['toast', 'Show toast']]) +
    (p.act === 'page' ? fld('p.val', 'Page', 'select', p.val, S.pages.map((x, i) => [file(x, i), x.name])) : p.act ? fld('p.val', p.act === 'scroll' ? 'Target id (e.g. #pricing)' : p.act === 'toast' ? 'Message' : 'Value', 'text', p.val) : '');
  else if (RT === 'anim') h = fld('a.an', 'Entrance', 'select', a.an || '', [['', 'None'], ['fade', 'Fade in'], ['slideup', 'Slide up'], ['slideleft', 'Slide from left'], ['slideright', 'Slide from right'], ['zoom', 'Zoom in'], ['flip', 'Flip'], ['blur', 'Blur reveal']]) +
    fld('a.dur', 'Duration (ms)', 'range', a.dur, [100, 2000, 50]) + fld('a.dl', 'Delay (ms)', 'range', a.dl, [0, 2000, 50]) + fld('a.thr', 'Trigger threshold', 'range', a.thr, [0, 1, .05]) + fld('a.ease', 'Easing', 'select', a.ease || 'ease-out', Object.keys(EASE)) + fld('a.once', 'Animate once', 'check', a.once !== 0) + '<h4>Page scroll settings</h4>' + gl;
  else {
    h = '';
    if ('text' in p) h += fld('p.text', 'Text', ['text', 'quote'].includes(b.type) ? 'area' : 'text', p.text); if ('sub' in p) h += fld('p.sub', 'Subtext', 'area', p.sub); if ('label' in p) h += fld('p.label', 'Label', 'text', p.label); if ('href' in p) h += fld('p.href', 'Link', 'text', p.href);
    if ('items' in p) h += itemsUI(b);
    if ('src' in p) h += fld('p.src', b.type === 'image' ? 'Image URL' : 'Source URL', 'text', p.src.startsWith('data:') ? '' : p.src) + (b.type === 'image' || b.type === 'hero' ? '<label>Upload image<input type="file" accept="image/*" id="up"></label>' : '');
    if (b.type === 'hero') h += fld('p.v', 'Variant', 'select', p.v, ['center', 'split', 'grad', 'video']);
    if (b.type === 'button') h += fld('p.v', 'Style', 'select', p.v, ['primary', 'secondary', 'ghost', 'gradient', 'pill']);
    if ('n' in p) h += fld('p.n', 'Columns', 'select', p.n, [2, 3, 4]);
    if ('lvl' in p) h += fld('p.lvl', 'Level', 'select', p.lvl, [1, 2, 3, 4, 5, 6]);
    if ('h' in p) h += fld('p.h', 'Height (px)', 'range', p.h, [8, 300]);
    if ('ar' in p) h += fld('p.ar', 'Aspect ratio', 'select', p.ar, ['16/9', '4/3', '1/1', '3/4', '21/9']);
    if (b.type === 'image') h += fld('p.fit', 'Object fit', 'select', p.fit, ['cover', 'contain', 'fill']) + fld('p.alt', 'Alt text', 'text', p.alt);
    h += '<h4>Attributes</h4>' + fld('p.id', 'HTML id', 'text', p.id) + fld('p.cls', 'Custom class', 'text', p.cls);
  }
  el.innerHTML = h;
}
function setPath(path, v) {
  const [r, k] = path.split('.'), b = findB(sel);
  if (r === 'sc') S.sc[k] = v; else if (r === 'S') S[k] = v; else if (b) { const o = b[r]; if (r !== 'p' && (v === '' || v == null)) delete o[k]; else o[k] = v; }
}

/* ---------- events ---------- */
document.addEventListener('input', e => {
  const t = e.target, n = t.dataset.n; if (!n) return;
  if (n.startsWith('it.')) { const [, li, fi] = n.split('.'), b = findB(sel), L = b.p.items.split('\n'), parts = (L[+li] || '').split('|'); parts[+fi] = t.value.replace(/[|\n]/g, ' '); L[+li] = parts.join('|'); b.p.items = L.join('\n'); render(); return; }
  let v = t.dataset.t === 'check' ? (t.checked ? 1 : 0) : t.dataset.t === 'range' ? +t.value : t.value;
  if (n === 'a.once') v = t.checked ? 1 : 0;
  if (n === 'p.n' || n === 'p.lvl') v = +v;
  setPath(n, v); render();
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'up' && t.files[0]) { const r = new FileReader(); r.onload = () => { findB(sel).p.src = r.result; commit(); renderAll(); }; r.readAsDataURL(t.files[0]); return; }
  if (!t.dataset.n) return;
  commit(); if (t.tagName === 'SELECT' || t.dataset.n.startsWith('S.')) { if (t.dataset.n.startsWith('S.')) leftUI(); insp(); }
});
const isEd = t => t.dataset && (t.dataset.f !== undefined || t.dataset.li !== undefined || t.dataset.pn !== undefined);
document.addEventListener('focusout', e => {
  const t = e.target; if (!isEd(t)) return; const bk = t.closest('[data-bid]'), b = bk && findB(bk.dataset.bid), v = t.textContent.replace(/\s+/g, ' ').trim();
  if (t.dataset.pn !== undefined) { const p = S.pages[+t.dataset.pn]; if (!p || !v || v === p.name) { if (p) t.textContent = p.name; return; } p.name = v; $$('#site [data-pn="' + t.dataset.pn + '"]').forEach(el => { if (el !== t) el.textContent = v; }); commit(); if (LT === 'pages') leftUI(); return; }
  if (!b) return;
  if (t.dataset.li !== undefined) {
    const L = b.p.items.split('\n'), n = +t.dataset.li, parts = (L[n] || '').split('|'), fi = +t.dataset.fi, c = v.replace(/\|/g, ' ');
    if (t.dataset.k !== undefined) { const f = (parts[fi] || '').split(','); f[+t.dataset.k] = c.replace(/,/g, ' '); parts[fi] = f.join(','); } else parts[fi] = c;
    const nv = parts.join('|'); if (nv === L[n]) return; L[n] = nv; b.p.items = L.join('\n'); commit(); const inp = $('#rbody [data-n="it.' + n + '.' + fi + '"]'); if (inp) inp.value = parts[fi]; return;
  }
  const f = t.dataset.f; if (b.p[f] !== v) { b.p[f] = v; commit(); const i = $('#rbody [data-n="p.' + f + '"]'); if (i) i.value = v; }
});
document.addEventListener('keydown', e => { if (isEd(e.target) && e.key === 'Enter') { e.preventDefault(); e.target.blur(); } }, true);
document.addEventListener('paste', e => { if (isEd(e.target)) { e.preventDefault(); document.execCommand('insertText', false, (e.clipboardData || window.clipboardData).getData('text/plain').replace(/\s+/g, ' ')); } });
document.addEventListener('click', e => {
  const q = (s) => e.target.closest(s);
  let x;
  if (!q('#ctx')) $('#ctx').hidden = true;
  if ((x = q('[data-ui]'))) return $('#' + x.dataset.ui).classList.toggle('hide');
  if ((x = q('[data-vp]'))) { VP = x.dataset.vp; $$('#vps button').forEach(b => b.classList.toggle('on', b === x)); return render(); }
  if ((x = q('#ltabs button'))) { LT = x.dataset.t; return leftUI(); }
  if ((x = q('#rtabs button'))) { RT = x.dataset.t; return insp(); }
  if ((x = q('[data-add]'))) return addBlock(x.dataset.add);
  if ((x = q('[data-pg]'))) { S.cur = +x.dataset.pg; sel = null; return renderAll(); }
  if ((x = q('[data-pa]'))) return pageAction(x.dataset.pa, x.dataset.i);
  if ((x = q('[data-th]'))) { const t = TH[x.dataset.th]; S.theme = x.dataset.th; S.hf = t[2]; S.bf = t[3]; commit(); return renderAll(); }
  if ((x = q('[data-bm]'))) {
    $('#ctx').hidden = true;
    const bl = cur().blocks, i = bl.findIndex(b => b.id === sel), m = x.dataset.bm; if (i < 0) return;
    if (m === 'edit') { const el = $(`#site [data-bid="${sel}"]`), t = el && (el.matches('[data-f],[data-li],[data-pn]') ? el : el.querySelector('[data-f],[data-li],[data-pn]')); if (t) { t.focus(); const r = document.createRange(); r.selectNodeContents(t); const g = getSelection(); g.removeAllRanges(); g.addRange(r); } else { RT = 'content'; insp(); } return; }
    if (m === 'ren') { const n = prompt('Block name (used as HTML id)', bl[i].p.id || ''); if (n !== null) { bl[i].p.id = n.trim() ? slug(n) : ''; commit(); renderAll(); } return; }
    if (m === 'ai' || m === 'ri') { const b = bl[i], L = b.p.items.split('\n').filter(l => l.trim()); if (m === 'ai') L.push(b.type === 'faq' ? 'New question|Answer' : b.type === 'pricing' ? 'Plan|$0|Feature' : 'New item|Description'); else L.pop(); b.p.items = L.join('\n'); commit(); return renderAll(); }
    if (m === 'x') { bl.splice(i, 1); sel = null; } else if (m === 'd') { const c = JSON.parse(JSON.stringify(bl[i])); c.id = uid(); bl.splice(i + 1, 0, c); sel = c.id; }
    else if (m === 'clr') bl[i].s = {};
    else if (m === 'top' || m === 'bot') { const [b] = bl.splice(i, 1); m === 'top' ? bl.unshift(b) : bl.push(b); }
    else { const j = i + +m; if (j < 0 || j >= bl.length) return; [bl[i], bl[j]] = [bl[j], bl[i]]; }
    commit(); return renderAll();
  }
  if (q('#undo')) return jump(hi - 1); if (q('#redo')) return jump(hi + 1);
  if (q('#prev')) { PREV = !PREV; sel = PREV ? null : sel; $('#prev').classList.toggle('on', PREV); $('#left').classList.toggle('hide', PREV); $('#right').classList.toggle('hide', PREV); return renderAll(); }
  if (q('#export')) return showCode(); if (q('#close')) return $('#modal').hidden = true; if (q('#zip')) return dlZip();
  if (q('#copy')) return navigator.clipboard.writeText(FILES[MT]).then(() => { $('#copy').textContent = 'Copied'; setTimeout(() => $('#copy').textContent = 'Copy code', 1200); });
  if ((x = q('#mtabs button'))) { MT = x.dataset.f; return showCode(); }
  if (q('#reset')) { if (confirm('Start a new project? Unsaved work will be lost.')) { S = blankState(); sel = null; hist = []; hi = -1; commit(); renderAll(); } return; }
  if ((x = q('#site'))) {
    const a = q('a'), bk = q('[data-bid]');
    if (PREV) { if (a) { const h = a.getAttribute('href') || ''; const i = S.pages.findIndex((p, k) => file(p, k) === h); if (i >= 0) { e.preventDefault(); S.cur = i; renderAll(); } else if (!q('[data-act]')) e.preventDefault(); } if (q('.burger')) q('.nav').classList.toggle('open'); return; }
    if (a) e.preventDefault();
  }
});
$('#tpl').addEventListener('change', e => {
  const k = e.target.value; e.target.value = ''; if (!k) return;
  if (cur().blocks.length && !confirm('Replace the current page with this template?')) return;
  cur().blocks = TPL[k].map(([t, o]) => mk(t, o)); sel = null; commit(); renderAll();
});
document.addEventListener('dragstart', e => { const t = e.target.closest && e.target.closest('[data-add]'); if (t) e.dataTransfer.setData('text/plain', t.dataset.add); });
const site = $('#site');
site.addEventListener('dragover', e => { e.preventDefault(); site.classList.add('dragover'); });
site.addEventListener('dragleave', () => site.classList.remove('dragover'));
site.addEventListener('drop', e => {
  e.preventDefault(); site.classList.remove('dragover'); const t = e.dataTransfer.getData('text/plain'); if (!D[t]) return;
  const els = $$('#site > [data-bid]'); let i = els.findIndex(el => { const r = el.getBoundingClientRect(); return e.clientY < r.top + r.height / 2; }); addBlock(t, i < 0 ? undefined : i);
});
document.addEventListener('keydown', e => {
  const ed = e.target.closest('[contenteditable],input,textarea,select'), m = e.ctrlKey || e.metaKey, k = e.key.toLowerCase();
  if (m && k === 'z' && !ed) { e.preventDefault(); jump(hi - 1); }
  else if (m && k === 'y' && !ed) { e.preventDefault(); jump(hi + 1); }
  else if (m && k === 'd' && !ed && sel) { e.preventDefault(); $('[data-bm=d]') ? $('[data-bm=d]').click() : (RT = 'style', insp(), $('[data-bm=d]').click()); }
  else if ((e.key === 'Delete') && !ed && sel) { const bl = cur().blocks; bl.splice(bl.findIndex(b => b.id === sel), 1); sel = null; commit(); renderAll(); }
  else if (e.key === 'Escape') { $('#modal').hidden = true; $('#ctx').hidden = true; }
});

/* ---------- selection, toolbar, context menu ---------- */
function selectFrom(t) {
  const bk = t.closest && t.closest('#site [data-bid]'), id = bk ? bk.dataset.bid : null; if (id === sel) return;
  sel = id; $$('#site [data-bid]').forEach(el => el.classList.toggle('sel', el.dataset.bid === sel)); insp(); tb();
}
function tb() {
  const t = $('#tb'), b = findB(sel), el = b && !PREV && $(`#site [data-bid="${sel}"]`);
  if (!el) { t.hidden = true; return; }
  const r = el.getBoundingClientRect(), s = $('#stage').getBoundingClientRect();
  if (r.bottom < s.top || r.top > s.bottom) { t.hidden = true; return; }
  if (t.dataset.k !== b.type) { t.dataset.k = b.type; t.innerHTML = `<span>${D[b.type][0]}</span><button data-bm="-1">Up</button><button data-bm="1">Down</button><button data-bm="d">Duplicate</button><button data-bm="x">Delete</button>`; }
  t.hidden = false; t.style.left = Math.max(s.left + 4, r.left) + 'px'; t.style.top = Math.max(s.top + 2, r.top - 30) + 'px';
}
$('#site').addEventListener('mousedown', e => { if (!PREV) selectFrom(e.target); }, true);
$('#stage').addEventListener('mousedown', e => { if (e.target.id === 'stage') selectFrom(e.target); });
$('#stage').addEventListener('scroll', tb); addEventListener('resize', tb);
window.addEventListener('contextmenu', e => {
  if (e.target.closest('input,textarea,select')) return;
  const inSite = e.target.closest('#site'); if (inSite && PREV) return;
  e.preventDefault(); const c = $('#ctx');
  if (!inSite) { c.hidden = true; return; }
  selectFrom(e.target); if (!sel) { c.hidden = true; return; }
  c.innerHTML = [['edit', 'Edit text'], ['ren', 'Rename (HTML id)'], ['d', 'Duplicate'], ['-1', 'Move up'], ['1', 'Move down'], ['top', 'Bring to top'], ['bot', 'Send to bottom'], ['x', 'Delete']].map(([k, l]) => `<button data-bm="${k}">${l}</button>`).join('');
  c.hidden = false; c.style.left = Math.min(e.clientX, innerWidth - 190) + 'px'; c.style.top = Math.min(e.clientY, innerHeight - 320) + 'px';
}, true);

/* ---------- boot ---------- */
try { S = JSON.parse(localStorage.getItem('forge2')); } catch (e) { S = null; }
if (!S || !S.pages) { S = blankState(); S.pages[0].blocks = TPL.saas.map(([t, o]) => mk(t, o)); }
commit(); renderAll();
