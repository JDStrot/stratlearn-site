// Draws the Lottie hero art for Insights posts -> public/insights/<slug>.jpg (1600x700).
// Lottie is drawn with the course's own vector art (axo() and POSE in public/preview.html),
// so she always matches the courses. Run: node scripts/insights-art.cjs [slug ...]
// Needs Playwright (preinstalled in Claude cloud sessions; otherwise `npx playwright install chromium`).
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'public', 'insights');
const img = (rel) => 'data:image/' + (rel.endsWith('.png') ? 'png' : 'jpeg') + ';base64,' + fs.readFileSync(path.join(ROOT, 'public', rel)).toString('base64');

const P = { plum: '#400265', violet: '#6B39B1', lilac: '#C5A8F5', mist: '#E9E0FF', paper: '#FDFCFF', gold: '#FFC83D', blue: '#5EC8FF', pink: '#F27FA0' };
const serif = "'Instrument Serif', Georgia, serif";
const caps = "'League Spartan', 'DM Sans', sans-serif";

// Shared scene helpers (scene coordinates, 1600 x 700)
const card = (x, y, w, h, r = 28, fill = '#fff', extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;
const shadow = `filter="url(#sh)"`;
const check = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="22" fill="${P.violet}"/><path d="M-10,1 L-3,8 L11,-7" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const box = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle r="22" fill="none" stroke="${P.lilac}" stroke-width="4"/></g>`;
const bar = (x, y, w, c = P.mist) => `<rect x="${x}" y="${y}" width="${w}" height="16" rx="8" fill="${c}"/>`;
const text = (x, y, s, t, o = {}) => `<text x="${x}" y="${y}" font-family="${o.font || serif}" font-size="${s}" fill="${o.fill || P.plum}" text-anchor="${o.anchor || 'middle'}" ${o.ls ? `letter-spacing="${o.ls}"` : ''} font-weight="${o.weight || 400}">${t}</text>`;

const scenes = {
  // Jan pair 1 (teams): library vs custom vs in-house
  'course-library-vs-custom-vs-in-house': {
    pose: 'think',
    left: () => {
      const arts = ['course-art-slips-trips-falls.jpg', 'course-art-customer-service-basics.jpg', 'course-art-active-listening.jpg'];
      const pos = [[150, 250, -9], [330, 200, -2], [520, 240, 7]];
      return arts.map((a, i) => { const [x, y, r] = pos[i];
        return `<g transform="rotate(${r} ${x + 190} ${y + 119})" ${shadow}>${card(x - 10, y - 10, 400, 258, 26)}<image href="${img('lottie/' + a)}" x="${x}" y="${y}" width="380" height="238" preserveAspectRatio="xMidYMid slice" clip-path="inset(0 round 18px)"/></g>`; }).join('') + check(880, 230, 1.6);
    },
  },
  // students: SAT vs ACT
  'sat-vs-act-2027': {
    pose: 'think',
    front: `<text x="178" y="40" font-family="${serif}" font-size="54" fill="${P.violet}">?</text>`,
    left: () => `<g ${shadow}>${card(130, 190, 330, 360, 34)}${card(560, 190, 330, 360, 34)}</g>
      ${text(295, 330, 120, 'SAT', { fill: P.violet })}${text(725, 330, 120, 'ACT', { fill: P.violet })}
      ${bar(190, 390, 210)}${bar(190, 425, 160)}${bar(190, 460, 190)}${bar(620, 390, 210)}${bar(620, 425, 190)}${bar(620, 460, 150)}
      <circle cx="510" cy="370" r="46" fill="${P.violet}"/>${text(510, 388, 46, 'vs', { fill: '#fff' })}`,
  },
  // teams: training gap
  'frontline-training-gap': {
    pose: 'talk',
    left: () => `<g ${shadow}>${card(250, 140, 470, 470, 30)}</g>
      <rect x="395" y="112" width="180" height="58" rx="18" fill="${P.plum}"/><circle cx="485" cy="141" r="10" fill="${P.lilac}"/>
      ${text(485, 240, 46, 'Week one', { fill: P.plum })}
      ${check(320, 310)}${bar(365, 302, 280)}${check(320, 390)}${bar(365, 382, 240)}${box(320, 470)}${bar(365, 462, 300, '#F3EEFF')}
      <circle cx="320" cy="550" r="22" fill="${P.gold}"/>${text(320, 563, 36, '!', { fill: P.plum, font: caps, weight: 700 })}${bar(365, 542, 220, '#F3EEFF')}`,
  },
  // students: spring dates
  'spring-2027-sat-act-dates': {
    pose: 'hello',
    left: () => {
      let cells = '';
      const marked = { 3: 'ACT', 9: 'SAT', 16: 'ACT', 22: 'SAT' };
      for (let i = 0; i < 28; i++) { const c = i % 7, r = Math.floor(i / 7); const x = 200 + c * 86, y = 300 + r * 70;
        cells += marked[i] ? `<circle cx="${x + 30}" cy="${y + 22}" r="30" fill="${marked[i] === 'SAT' ? P.violet : P.pink}"/>${text(x + 30, y + 31, 22, marked[i], { fill: '#fff', font: caps, weight: 700 })}` : `<rect x="${x + 12}" y="${y + 8}" width="36" height="28" rx="8" fill="${P.mist}"/>`; }
      return `<g ${shadow}>${card(160, 150, 640, 470, 30)}</g><path d="M160,178 a28,28 0 0 1 28,-28 h584 a28,28 0 0 1 28,28 v82 h-640 z" fill="${P.plum}"/>
        ${text(480, 222, 34, 'SPRING 2027', { fill: '#fff', font: caps, weight: 700, ls: 6 })}<rect x="250" y="126" width="16" height="50" rx="8" fill="${P.lilac}"/><rect x="694" y="126" width="16" height="50" rx="8" fill="${P.lilac}"/>${cells}`;
    },
  },
  // teams: turnover cost
  'frontline-turnover-cost': {
    pose: 'happy',
    left: () => {
      const f = ['friend-cruz.png', 'friend-remy.png', 'friend-shelby.png', 'friend-moss.png'];
      return `<ellipse cx="520" cy="560" rx="420" ry="34" fill="${P.lilac}" opacity=".45"/>` + f.map((n, i) => `<image href="${img('lottie/' + n)}" x="${150 + i * 190}" y="${300 - (i % 2) * 30}" width="230" height="260" preserveAspectRatio="xMidYMax meet"/>`).join('')
        + `<path d="M520,170 C470,120 400,160 430,215 L520,290 L610,215 C640,160 570,120 520,170Z" fill="${P.pink}"/>`;
    },
  },
  // students: test-optional
  'test-optional-is-not-test-blind': {
    pose: 'badge',
    front: `<g transform="translate(100 -4) scale(.85)"><path d="M-62,0 L0,-26 L62,0 L0,26 Z" fill="${P.plum}"/><path d="M-34,12 v22 c0,14 68,14 68,0 v-22 l-34,14 z" fill="${P.plum}"/><path d="M56,3 v34" stroke="${P.gold}" stroke-width="4"/><circle cx="56" cy="40" r="6" fill="${P.gold}"/></g>`,
    left: () => { let cols = ''; for (let i = 0; i < 5; i++) cols += `<rect x="${250 + i * 100}" y="330" width="44" height="200" rx="8" fill="#fff"/>`;
      return `<g ${shadow}><path d="M200,320 L482,180 L764,320 Z" fill="#fff"/>${card(210, 320, 544, 30, 8)}${cols}${card(190, 530, 584, 44, 10)}</g>
        <circle cx="482" cy="270" r="30" fill="${P.lilac}"/>${text(482, 282, 30, '72', { fill: P.plum, font: caps, weight: 700 })}
        <path d="M820,200 L820,420" stroke="${P.plum}" stroke-width="8" stroke-linecap="round"/><path d="M824,206 L960,250 L824,294 Z" fill="${P.violet}"/>`; },
  },
  // teams: phone-first microlearning
  'phone-first-microlearning': {
    pose: 'celebrate',
    left: () => `<g transform="rotate(-6 480 380)" ${shadow}><rect x="355" y="80" width="270" height="560" rx="42" fill="#1b0a2b"/>
      <image href="${img('lottie/phone-3-instant-feedback.jpg')}" x="369" y="94" width="242" height="532" preserveAspectRatio="xMidYMin slice" clip-path="inset(0 round 32px)"/></g>
      <g ${shadow}>${card(140, 420, 200, 110, 26)}</g>${text(240, 485, 50, '5–8', { fill: P.violet })}${text(240, 512, 18, 'MINUTES', { fill: P.plum, font: caps, weight: 700, ls: 3 })}
      <g ${shadow}>${card(660, 200, 200, 110, 26)}</g>${text(760, 265, 46, 'EN | ES', { fill: P.violet })}`,
  },
  // students: digital SAT adapts
  'how-the-digital-sat-adapts': {
    pose: 'talk',
    left: () => `<g ${shadow}><rect x="140" y="140" width="740" height="470" rx="38" fill="#2a1a4a"/>${card(162, 162, 696, 426, 24)}</g>
      ${text(510, 230, 30, 'DIGITAL SAT', { fill: P.violet, font: caps, weight: 700, ls: 6 })}
      <rect x="220" y="430" width="230" height="110" rx="20" fill="${P.lilac}"/>${text(335, 495, 34, 'Module 1')}
      <rect x="570" y="300" width="230" height="240" rx="20" fill="${P.violet}"/>${text(685, 430, 34, 'Module 2', { fill: '#fff' })}
      <path d="M470,470 C520,470 520,380 550,380" stroke="${P.plum}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M540,364 L560,380 L540,396" stroke="${P.plum}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  },
};

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const only = process.argv.slice(2);
  const b = await chromium.launch();
  const page = await b.newPage({ viewport: { width: 1600, height: 700 } });
  await page.goto('file://' + path.join(ROOT, 'public', 'preview.html'));
  for (const [slug, s] of Object.entries(scenes)) {
    if (only.length && !only.includes(slug)) continue;
    const lottieSvg = await page.evaluate(([pose, front]) => lottie(pose, { still: true, shadow: 'rgba(64,2,101,.18)', ...(front ? { front: (POSE[pose].front || '') + front } : {}) }), [s.pose, s.front || '']);
    const nested = lottieSvg.replace('<svg ', '<svg x="960" y="130" width="560" height="500" ');
    const scene = `<!doctype html><html><head><link href="https://fonts.googleapis.com/css2?family=Instrument+Serif&family=League+Spartan:wght@700&display=swap" rel="stylesheet"><style>html,body{margin:0}</style></head><body>
      <svg xmlns="http://www.w3.org/2000/svg" width="1600" height="700" viewBox="0 0 1600 700">
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${P.mist}"/><stop offset="1" stop-color="#F6F1FF"/></linearGradient>
        <filter id="sh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="${P.plum}" flood-opacity=".16"/></filter></defs>
        <rect width="1600" height="700" fill="url(#bg)"/>
        <circle cx="1240" cy="380" r="300" fill="#fff" opacity=".55"/><circle cx="90" cy="640" r="140" fill="${P.lilac}" opacity=".25"/><circle cx="1540" cy="60" r="90" fill="${P.lilac}" opacity=".3"/>
        ${s.left()}
        ${nested}
      </svg></body></html>`;
    const sp = await b.newPage({ viewport: { width: 1600, height: 700 } });
    await sp.setContent(scene, { waitUntil: 'networkidle' });
    await sp.evaluate(() => document.fonts.ready);
    await sp.screenshot({ path: path.join(OUT, slug + '.jpg'), type: 'jpeg', quality: 86 });
    await sp.close();
    console.log('drew', slug);
  }
  await b.close();
})();
