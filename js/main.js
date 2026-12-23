{
/* ---------- Content (from Hamza's CV) ---------- */
const STACK = [
  ['AI Agents & MCP', 'Agentic AI, MCP tool servers, chatbots in production'],
  ['LangChain', 'Prompt chains, resume tailoring, job-fit scoring'],
  ['OpenAI · Claude · Gemini', 'LLM and generative AI APIs, Replicate'],
  ['Node.js & Express', 'REST APIs, webhooks, Socket.io, JWT / Passport'],
  ['React & Next.js', 'TypeScript, Redux, Tailwind, Material UI, Vite'],
  ['Python & FastAPI', 'SQLAlchemy, Celery, Redis queues, Selenium'],
  ['.NET 8 / C#', 'Minimal APIs, EF Core, xUnit'],
  ['Azure & AWS', 'Container Apps, Vercel, Linux VPS, Nginx'],
  ['Docker & Terraform', 'Infrastructure as code, GitHub Actions CI/CD'],
  ['SQL & Redis', 'PostgreSQL, MySQL, SQL Server, MongoDB'],
  ['Zoho & Microsoft 365', 'CRM, Books, Desk, identity and access'],
  ['PMP® · Scrum · Jira', 'Hybrid delivery, risk, budgets, stakeholders'],
];

const YEARS = [
  { y: '2015', t: 'B.Sc. Information Technology', w: 'University of Engineering & Technology, Pakistan · 2015 – 2019',
    p: ['Foundations in software engineering, networks and databases.'] },
  { y: '2019', t: 'Web Developer & Team Lead', w: 'Solutions Player, Pakistan · Feb 2019 – Nov 2022',
    p: ['Led web teams and client implementations for international platforms (PHP, CodeIgniter, WordPress, JavaScript).', 'Accelerated delivery by 25%; trained and mentored developers.'] },
  { y: '2020', t: 'Project Manager (IT Operations)', w: 'Army Burn Hall College, Pakistan · Jan – May 2020',
    p: ['Ran servers, networks, vendors and the IT roadmap.', 'Delivered .NET and PHP internal systems.'] },
  { y: '2022', t: 'Software Design Engineer', w: 'Teresol, Pakistan · Nov 2022 – Sep 2023',
    p: ['Built front ends for data-heavy enterprise systems on Node.js / Express REST APIs.', 'Refactored legacy code: 40% better speed and maintainability.'] },
  { y: '2024', t: 'Software Project Manager', w: 'Zainlee Technologies, Dubai · Feb 2024 – present',
    p: ['Delivered 6+ enterprise projects ahead of schedule and 20% under budget.', 'Cut rollout timelines by 30%; lifted platform adoption by 40%.', 'Shipped AI agent, LLM and automation products into production.'] },
  { y: '2026', t: 'PMP® certified · building in public', w: 'Project Management Institute · Oct 2026 – Oct 2029',
    p: ['Earned the Project Management Professional (PMP)® certification, verifiable on Credly.', 'Shipped GuestFlow: .NET 8, React, Redis and Terraform on Azure.', 'Building Job Hunter AI with LangChain and FastAPI.'] },
];

const ICON = {
  home: '<path d="M8 30 32 10l24 20M14 26v26h36V26M26 52V38h12v14"/>',
  chat: '<path d="M10 14h32v22H24l-9 8v-8h-5zM46 24h8v20h-5v7l-8-7H28"/>',
  hunt: '<circle cx="27" cy="27" r="14"/><path d="m37 37 15 15M21 27h12M27 21v12"/>',
  server: '<rect x="12" y="10" width="40" height="14" rx="3"/><rect x="12" y="30" width="40" height="14" rx="3"/><path d="M18 17h6M18 37h6M32 50v6M20 56h24"/>',
  web: '<rect x="8" y="12" width="48" height="36" rx="4"/><path d="M8 22h48M14 17h2M20 17h2M18 32l-6 6 6 6M46 32l6 6-6 6M36 30l-8 16"/>',
};
const svg = k => `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;

const WORK = [
  { n: 'Like Home', s: 'Property-management SaaS · live in Dubai', tag: 'Led delivery', icon: 'home', photo: 'assets/work/likehome.webp',
    a: 'radial-gradient(circle at 30% 20%,#ff5a3c,#7a1210 55%,#240605)',
    who: 'Software Project Manager · Zainlee Technologies',
    p: ['Four modules on one Parse Server (Node.js Cloud Code) backend: Property Management and Finance web apps, plus Agents and Owners mobile apps on Google Play and the App Store.',
        'Web apps in React 18, Vite, Material UI and Tailwind: tenants, contracts, rent schedules, payments, collections, wallets, payouts.',
        'Bilingual (English / Arabic) financial reports with PDF / Excel export; Python OCR document scanning and automated contract PDFs.',
        'Role-based access for admin, agent, operations and landlord users; deployed on Vercel.'],
    k: ['Parse Server', 'Node.js', 'React 18', 'Vite', 'Tailwind', 'Python OCR', 'Vercel'],
    note: 'Client product: the source code is private.' },
  { n: 'NLP Chatbot Platform', s: 'Multi-channel AI chat + social autopilot', tag: 'AI · MCP', icon: 'chat', photo: 'assets/work/chatbot.webp',
    a: 'radial-gradient(circle at 70% 25%,#ff7a59,#8c1a12 50%,#1d0605)',
    who: 'Delivered at Zainlee Technologies',
    p: ['AI chatbot SaaS for WhatsApp, Telegram, Instagram and Messenger on Node.js and Express.',
        'MCP-based AI chat module on OpenAI and Anthropic Claude, with session tracking.',
        'Social-media autopilot: node-cron scheduling and generated content via Gemini and Replicate.',
        'Stripe subscriptions, Socket.io notifications, JWT / Passport auth on PostgreSQL / MySQL; React, TypeScript and Redux front end.'],
    k: ['MCP', 'OpenAI', 'Claude', 'Gemini', 'Node.js', 'Stripe', 'PostgreSQL', 'React'],
    note: 'Client product: the source code is private.' },
  { n: 'Job Hunter AI', s: 'AI job-application SaaS · in progress', tag: 'Personal', icon: 'hunt', photo: 'assets/work/jobhunter.webp',
    a: 'linear-gradient(135deg,#3b0b09,#b0271c 60%,#ff8a5c)',
    who: 'Personal project · in progress',
    p: ['Tailors resumes per job with LLMs and scores job-to-profile fit.',
        'Automates applications and tracks interviews, extending the open-source AIHawk engine.',
        'LangChain + OpenAI prompt chains, FastAPI (SQLAlchemy, JWT, Pydantic), Celery and Redis, Selenium, MySQL.',
        'React, Vite and Tailwind front end; Docker and Nginx.'],
    k: ['LangChain', 'OpenAI', 'FastAPI', 'Celery', 'Redis', 'React', 'Docker'],
    note: 'Private while in development.' },
  { n: 'GuestFlow', s: 'Hotel guest requests & room availability', tag: 'Open source', img: 'assets/guestflow.webp', photo: 'assets/work/guestflow.webp',
    a: '#f3f1ec',
    who: 'Personal project · 2026',
    p: ['Front-desk teams log guest requests and move them through a controlled workflow, with live room availability.',
        '.NET 8 / C# minimal API, React + TypeScript, SQL Server, and Redis cache-aside with SQL fallback.',
        'Terraform on Azure Container Apps with Azure Monitor alerts.',
        'xUnit unit and integration tests, Playwright end-to-end, k6 load tests and GitHub Actions CI/CD.'],
    k: ['.NET 8', 'C#', 'React', 'TypeScript', 'SQL Server', 'Redis', 'Terraform', 'Azure'],
    link: 'https://github.com/HamzaMuhammad867/guestflow' },
  { n: 'Enterprise IT', s: 'Strategy, infrastructure & security', tag: 'IT leadership', icon: 'server', photo: 'assets/work/it.webp',
    a: 'radial-gradient(circle at 50% 110%,#ff5a3c,#5e0e0b 50%,#160504)',
    who: 'Zainlee Technologies · Feb 2024 – present',
    p: ['IT roadmap with business cases and ROI; Zoho CRM, Books, Campaigns and Desk across sales, finance and service.',
        'Servers, networks, firewalls and VPN across branches; Microsoft 365 identity and access; PBX / VoIP with IVR.',
        'Security policies, Sophos, patching, incident response, UAE data protection, backup, DR and BCP.',
        'Helpdesk and SLAs, IT budget (CapEx / OpEx), vendors, ISP contracts and the asset register.'],
    k: ['Zoho', 'Microsoft 365', 'Networks', 'Sophos', 'DR / BCP', 'ITSM'],
    note: 'Internal company work.' },
  { n: '40+ client platforms', s: 'Web delivery for UAE & international clients', tag: '2019 – 2023', icon: 'web', photo: 'assets/work/clients.webp',
    a: 'linear-gradient(160deg,#ff6a4a,#9c1c15 45%,#200605)',
    who: 'Solutions Player & Teresol',
    p: ['Led web teams and client implementations for international platforms, delivering 25% faster.',
        'Front ends for data-heavy enterprise systems on Node.js / Express REST APIs.',
        'Refactored legacy code for 40% better speed and maintainability.',
        'Owned client communication, timelines and post-launch support.'],
    k: ['PHP', 'CodeIgniter', 'WordPress', 'JavaScript', 'Node.js'],
    note: 'Client work: the source code is private.' },
];

const STATS = [[7, '+', 'years delivering software'], [40, '+', 'projects delivered'], [40, '%', 'client productivity gain'], [30, '%', 'faster rollouts']];

/* ---------- Helpers ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const ease = t => 1 - (1 - t) ** 3;
const back = t => { const c = 1.6; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; };
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const body = document.body;
const seen = (el, cb, th = 0.3) => { const io = new IntersectionObserver(es => es.forEach(e => cb(e.isIntersecting, e)), { threshold: th }); io.observe(el); return io; };
const fitCanvas = c => { const r = Math.min(devicePixelRatio || 1, 1.5); c.width = c.clientWidth * r; c.height = c.clientHeight * r; const x = c.getContext('2d'); x.setTransform(r, 0, 0, r, 0, 0); return x; };

/* ---------- Scene 1: the opening ---------- */
const hero = $('#top');
const wires = $('#wires');
const chips = [...document.querySelectorAll('.chips li')];
function drawWires() {
  const W = hero.clientWidth, H = hero.clientHeight;
  wires.setAttribute('viewBox', `0 0 ${W} ${H}`);
  wires.innerHTML = chips.map(li => {
    if (getComputedStyle(li).display === 'none') return '';
    const hw = li.offsetWidth / 2 + 10;
    const x = clamp(li.dataset.x / 100 * W, hw, W - hw), y = li.dataset.y / 100 * H;
    const tx = li.dataset.tx / 100 * W, ty = li.dataset.ty / 100 * H;
    li.style.left = x + 'px'; li.style.top = y + 'px';
    const sx = x + (tx > x ? 1 : -1) * li.offsetWidth / 2;
    const mx = (sx + tx) / 2;
    return `<path d="M${sx},${y} C${mx},${y} ${mx},${ty} ${tx},${ty}"/><circle cx="${tx}" cy="${ty}" r="3"/>`;
  }).join('');
  wires.querySelectorAll('path').forEach(p => p.style.setProperty('--l', p.getTotalLength()));
}
drawWires();
addEventListener('resize', drawWires);

const layers = [...hero.querySelectorAll('[data-depth]')];
let px = 0, py = 0, tpx = 0, tpy = 0;
hero.addEventListener('pointermove', e => { tpx = e.clientX / innerWidth - 0.5; tpy = e.clientY / innerHeight - 0.5; });
hero.addEventListener('pointerleave', () => { tpx = tpy = 0; });

const ec = $('#embers');
let ex = fitCanvas(ec);
const EN = innerWidth < 700 ? 45 : 90;
const embers = Array.from({ length: EN }, () => ({ x: Math.random(), y: Math.random(), v: 0.02 + Math.random() * 0.05, r: 0.6 + Math.random() * 1.8, f: Math.random() * 6 }));
function drawEmbers(t) {
  const W = ec.clientWidth, H = ec.clientHeight;
  ex.clearRect(0, 0, W, H);
  ex.globalCompositeOperation = 'lighter';
  for (const p of embers) {
    p.y -= p.v * 0.016; if (p.y < -0.05) { p.y = 1.05; p.x = Math.random(); }
    const x = (p.x + Math.sin(t * 0.0004 + p.f) * 0.02) * W, y = p.y * H;
    const a = (0.35 + 0.35 * Math.sin(t * 0.003 + p.f)) * (1 - Math.abs(p.x - 0.5));
    ex.fillStyle = `rgba(255,${80 + (p.f * 20 | 0)},50,${a})`;
    ex.beginPath(); ex.arc(x, y, p.r, 0, 7); ex.fill();
  }
}
let heroOn = true;
seen(hero, v => { heroOn = v; }, 0);

function open() {
  body.classList.add('go');
  setTimeout(() => body.classList.add('go2'), still ? 0 : 2300);
}
if (still) open(); else setTimeout(open, 250);
addEventListener('scroll', () => $('#bar').classList.toggle('solid', scrollY > 40), { passive: true });

/* ---------- Scene 2: the stack universe ---------- */
const uni = $('#stack'), stage = uni.querySelector('.stage'), cardsEl = $('#cards');
cardsEl.innerHTML = STACK.map(([b, s]) => `<li class="card"><i></i><b>${esc(b)}</b><span>${esc(s)}</span></li>`).join('');
const cards = [...cardsEl.children];
let mat = still ? 1 : 0, matT0 = 0, uniOn = false;
seen(stage, v => { uniOn = v; if (v && !matT0) matT0 = performance.now(); }, 0.35);

const rc = $('#ribbon');
let rx = fitCanvas(rc);
const trail = [];
const sparks = [];
function geo() {
  const W = stage.clientWidth, H = stage.clientHeight, m = W < 700;
  return { W, H, cx: W / 2, cy: H * (m ? 0.64 : 0.66), Rx: m ? W * 0.33 : Math.min(W * 0.4, 620), Ry: m ? H * 0.22 : Math.min(H * 0.2, 190) };
}
function drawUni(t) {
  const g = geo();
  const r = uni.getBoundingClientRect();
  const prog = clamp(-r.top / Math.max(1, r.height - innerHeight), 0, 1);
  if (matT0) mat = still ? 1 : ease(clamp((t - matT0) / 1700, 0, 1));
  const phi = prog * Math.PI * 1.1 + (still ? 0 : t * 0.00005);
  cards.forEach((c, i) => {
    const a = i / cards.length * Math.PI * 2 + phi;
    const d = (Math.sin(a) + 1) / 2;
    const x = g.cx + Math.cos(a) * g.Rx, y = g.cy + Math.sin(a) * g.Ry + (1 - mat) * 160;
    const s = 0.72 + d * 0.38;
    c.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%) scale(${s * (0.85 + 0.15 * mat)})`;
    c.style.opacity = mat * (0.4 + 0.6 * d);
    c.style.zIndex = 10 + Math.round(d * 10);
  });
  if (still) return;
  const W = g.W, H = g.H;
  rx.clearRect(0, 0, W, H);
  const k = t * 0.001;
  const hx = g.cx + g.Rx * 1.05 * Math.sin(k * 0.53) * Math.cos(k * 0.19);
  const hy = g.cy + g.Ry * 1.2 * Math.sin(k * 0.71 + 1) - 20;
  trail.push([hx, hy]); if (trail.length > 300) trail.shift();
  rx.globalCompositeOperation = 'lighter';
  rx.lineCap = 'round';
  for (let i = 1; i < trail.length; i++) {
    const age = 1 - i / trail.length;
    const [x0, y0] = trail[i - 1], [x1, y1] = trail[i];
    const R = 255, G = Math.round(235 - age * 200), B = Math.round(225 - age * 205);
    rx.strokeStyle = `rgba(${R},${G},${B},${(1 - age) * 0.12})`; rx.lineWidth = 16 * (1 - age) + 2;
    rx.beginPath(); rx.moveTo(x0, y0); rx.lineTo(x1, y1); rx.stroke();
    rx.strokeStyle = `rgba(${R},${G},${B},${(1 - age) ** 1.4 * 0.9})`; rx.lineWidth = 2.6 * (1 - age) + 0.4;
    rx.beginPath(); rx.moveTo(x0, y0); rx.lineTo(x1, y1); rx.stroke();
  }
  const grd = rx.createRadialGradient(hx, hy, 0, hx, hy, 60);
  grd.addColorStop(0, 'rgba(255,230,210,.9)'); grd.addColorStop(0.2, 'rgba(255,90,60,.35)'); grd.addColorStop(1, 'rgba(255,90,60,0)');
  rx.fillStyle = grd; rx.beginPath(); rx.arc(hx, hy, 60, 0, 7); rx.fill();
  if (Math.random() < 0.6) sparks.push({ x: hx, y: hy, vx: (Math.random() - 0.5) * 1.2, vy: -Math.random() * 1.2, l: 1 });
  for (let i = sparks.length - 1; i >= 0; i--) {
    const p = sparks[i]; p.x += p.vx; p.y += p.vy; p.l -= 0.012;
    if (p.l <= 0) { sparks.splice(i, 1); continue; }
    rx.fillStyle = `rgba(255,120,70,${p.l * 0.8})`; rx.beginPath(); rx.arc(p.x, p.y, 1.4, 0, 7); rx.fill();
  }
}

/* ---------- Scene 3: the journey ---------- */
const clock = $('#clock'), rail = $('#rail'), yr = $('#yr'), time = $('#journey');
const A0 = -115, A1 = 115, n = YEARS.length;
const angOf = i => A0 + (A1 - A0) * i / (n - 1);
const pol = (r, a) => [r * Math.sin(a * Math.PI / 180), -r * Math.cos(a * Math.PI / 180)];
let ticks = '';
for (let i = 0; i < 72; i++) { const a = i * 5, [x0, y0] = pol(168, a), [x1, y1] = pol(i % 6 ? 176 : 184, a); ticks += `<line class="tick" x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}"/>`; }
const labels = YEARS.map((d, i) => { const [x, y] = pol(140, angOf(i)); return `<text x="${x}" y="${y}" data-i="${i}">${d.y}</text>`; }).join('');
const bigs = YEARS.map((d, i) => { const [x0, y0] = pol(160, angOf(i)), [x1, y1] = pol(192, angOf(i)); return `<line class="tick big" x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}"/>`; }).join('');
let orn = '';
for (let i = 0; i < 12; i++) { const a = i * 30; orn += `<path class="orn" transform="rotate(${a})" d="M0,-58 C12,-70 12,-84 0,-96 C-12,-84 -12,-70 0,-58Z"/>`; }
clock.innerHTML = `<defs>
  <radialGradient id="cg"><stop offset="0" stop-color="#3b1609"/><stop offset=".7" stop-color="#1c0a06"/><stop offset="1" stop-color="#0e0604"/></radialGradient>
  <linearGradient id="bg" x1="0" y1="0" x2="0" y2="-1"><stop offset="0" stop-color="rgba(255,150,90,.0)"/><stop offset="1" stop-color="rgba(255,150,90,.55)"/></linearGradient>
  <filter id="soft"><feGaussianBlur stdDeviation="6"/></filter></defs>
  <circle class="face" r="200"/><circle r="194" fill="none" stroke="rgba(227,38,44,.35)"/><circle r="104" fill="none" stroke="rgba(255,140,80,.2)" stroke-dasharray="2 6"/>
  ${ticks}${bigs}<g class="ornament">${orn}</g>
  <g id="beam"><path class="beam" filter="url(#soft)" d="M0,0 L-34,-150 L34,-150Z"/></g>
  ${labels}
  <g id="hand"><path class="hand" d="M-5,20 L-2,-150 L0,-162 L2,-150 L5,20Z"/><path class="hand" d="M-3,0 L-1,40 L1,40 L3,0Z" opacity=".6"/></g>
  <circle r="15" fill="#e3262c" style="filter:drop-shadow(0 0 10px #ff5a3c)"/><circle r="6" fill="#ffd2bd"/>`;
const hand = $('#hand'), beam = $('#beam'), orns = clock.querySelector('.ornament');
const texts = [...clock.querySelectorAll('text')];
rail.innerHTML = YEARS.map((d, i) => `<button type="button" role="tab" id="y${i}" aria-selected="false" data-i="${i}">${d.y}</button>`).join('');
const btns = [...rail.children];
let cur = -1, ang = angOf(n - 1), tang = ang;
function setYear(i) {
  if (i === cur) return;
  cur = i;
  const d = YEARS[i];
  yr.innerHTML = `<div class="y">${esc(d.y)}</div><h3>${esc(d.t)}</h3><p class="where">${esc(d.w)}</p><ul>${d.p.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
  yr.classList.remove('swap'); void yr.offsetWidth; yr.classList.add('swap');
  btns.forEach((b, j) => b.setAttribute('aria-selected', j === i));
  texts.forEach((t, j) => t.classList.toggle('on', j === i));
}
setYear(n - 1);
btns.forEach(b => b.addEventListener('click', () => { const i = +b.dataset.i; tang = angOf(i); setYear(i); if (still) drawClock(); }));
rail.addEventListener('keydown', e => {
  if (!/Arrow(Left|Right)/.test(e.key)) return;
  const i = clamp(cur + (e.key === 'ArrowRight' ? 1 : -1), 0, n - 1);
  btns[i].focus(); btns[i].click();
});
time.addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse') return;
  const r = rail.getBoundingClientRect();
  const f = clamp((e.clientX - r.left) / r.width, 0, 1);
  tang = A0 + (A1 - A0) * f;
  setYear(Math.round(f * (n - 1)));
});
let timeOn = false;
seen(time, v => { timeOn = v; }, 0.1);
function drawClock() {
  ang += (tang - ang) * (still ? 1 : 0.08);
  hand.setAttribute('transform', `rotate(${ang})`);
  beam.setAttribute('transform', `rotate(${angOf(cur)})`);
}
drawClock();

/* ---------- Scene 4: the work ---------- */
const arena = $('#arena'), arc = $('#arc');
arc.innerHTML = WORK.map((w, i) => `<button type="button" class="proj" data-i="${i}" style="--d:${-i * 0.7}s" aria-label="Open ${esc(w.n)}">
  <span class="in"><span class="art" style="--a:${w.a}">${w.photo || w.img ? `<img src="${w.photo || w.img}" alt="" loading="lazy">` : svg(w.icon)}<span class="tag">${esc(w.tag)}</span></span>
  <span class="tx"><b>${esc(w.n)}</b><span>${esc(w.s)}</span></span></span></button>`).join('');
const projs = [...arc.children];
let wmat = still ? 1 : 0, wT0 = 0, wOn = false, wx = 0, wy = 0, twx = 0, twy = 0;
const flat = () => innerWidth <= 800;
seen(arena, v => { wOn = v; if (v && !wT0) { wT0 = performance.now(); body.classList.add('wk'); } }, 0.25);
arena.addEventListener('pointermove', e => { const r = arena.getBoundingClientRect(); twx = (e.clientX - r.left) / r.width - 0.5; twy = (e.clientY - r.top) / r.height - 0.5; });
arena.addEventListener('pointerleave', () => { twx = twy = 0; });
projs.forEach(p => {
  p.addEventListener('pointerenter', () => arena.classList.add('hov'));
  p.addEventListener('pointerleave', () => arena.classList.remove('hov'));
  p.addEventListener('click', () => openSheet(+p.dataset.i));
});
function layoutWork(t) {
  if (flat()) return;
  if (wT0) wmat = still ? 1 : clamp((t - wT0) / 1400, 0, 1);
  const e = back(wmat);
  const W = arena.clientWidth, A = 48 * Math.PI / 180, cw = projs[0].offsetWidth;
  const R = cw * 1.1 / (2 * Math.sin(A / 5));
  const fit = Math.min(1, (W / 2 - 16) / (R * Math.sin(A) + cw * 0.4));
  projs.forEach((p, i) => {
    const a = (-1 + 2 * i / (projs.length - 1)) * A;
    const x = R * Math.sin(a), z = R * (1 - Math.cos(a)) * 0.45, y = -40 + 60 * (1 - Math.cos(a)) + (1 - e) * 200;
    p.style.transform = `translate3d(${x}px,${y}px,${z - 200}px) rotateY(${-a * 180 / Math.PI}deg) scale(${0.8 + 0.2 * e})`;
  });
  wx += (twx - wx) * 0.06; wy += (twy - wy) * 0.06;
  arc.style.transform = `scale(${fit}) rotateY(${wx * 10}deg) rotateX(${-wy * 5}deg) translateZ(${-60 + wy * 40}px)`;
}
const step = d => { const w = projs[0].offsetWidth + 14; arc.scrollBy({ left: d * w, behavior: still ? 'auto' : 'smooth' }); };
$('#prev').addEventListener('click', () => step(-1));
$('#next').addEventListener('click', () => step(1));
arc.addEventListener('keydown', e => { if (flat() && /Arrow(Left|Right)/.test(e.key)) { e.preventDefault(); step(e.key === 'ArrowRight' ? 1 : -1); } });

const sheet = $('#sheet'), sbody = $('#sheet-body');
function openSheet(i) {
  const w = WORK[i];
  sbody.innerHTML = `<div class="art" style="--a:${w.a}">${w.img ? `<img src="${w.img}" alt="${esc(w.n)} screenshot">` : w.photo ? `<img src="${w.photo}" alt="">` : svg(w.icon)}</div>
    <div class="bd"><h3 id="sheet-t">${esc(w.n)}</h3><p class="who">${esc(w.who)}</p>
    <ul>${w.p.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
    <ul class="pills">${w.k.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
    ${w.link ? `<a class="btn red" href="${w.link}" target="_blank" rel="noopener">View the code on GitHub</a>` : `<p class="note">${esc(w.note)}</p>`}</div>`;
  sheet.showModal();
}
$('#sheet-x').addEventListener('click', () => sheet.close());
sheet.addEventListener('click', e => { if (e.target === sheet) sheet.close(); });

/* ---------- Scene 5: the finale ---------- */
const statsEl = $('#stats');
statsEl.innerHTML = STATS.map(([v, u, l]) => `<li><b data-v="${v}" data-u="${u}">${v}${u}</b><span>${esc(l)}</span></li>`).join('');
let counted = false;
seen(statsEl, v => {
  if (!v || counted || still) return; counted = true;
  const els = [...statsEl.querySelectorAll('b')], t0 = performance.now();
  const tick = t => { const k = ease(clamp((t - t0) / 1400, 0, 1)); els.forEach(b => { b.textContent = Math.round(b.dataset.v * k) + b.dataset.u; }); if (k < 1) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}, 0.5);

/* ---------- One loop for everything that moves ---------- */
addEventListener('resize', () => { ex = fitCanvas(ec); rx = fitCanvas(rc); trail.length = 0; });
function frame(t) {
  if (heroOn) {
    drawEmbers(t);
    px += (tpx - px) * 0.06; py += (tpy - py) * 0.06;
    layers.forEach(l => {
      const d = +l.dataset.depth, dx = px * d * 30, dy = py * d * 18;
      l.style.translate = l.classList.contains('me') ? `calc(-50% + ${dx}px) ${dy}px` : `${dx}px ${dy}px`;
    });
  }
  if (uniOn || !matT0) drawUni(t);
  if (timeOn) drawClock();
  if (wOn) layoutWork(t);
  requestAnimationFrame(frame);
}
if (still) { drawUni(0); layoutWork(0); drawEmbers(0); }
else requestAnimationFrame(frame);
}
