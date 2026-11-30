// Cuts the drawings on the organisation's profile from the mark:
// the plate at the top (profile/circus-on-*.svg) and the sign-off at the foot
// (profile/sign-off-on-*.svg), once on ink for GitHub's dark theme and once on
// paper for its light one.
//
//   node scripts/cut-profile-art.mjs
//
// The mark is copied, not redrawn: the three paths below are the ring and its
// streets from the site's docs/brand/bath-limited-logo-glyph.svg, which
// scripts/cut-mark.mjs in BathLimited/bath.limited cuts from src/lib/mark.ts.
// The island is the circle at (1280, 1280), r 435.1. A new cut of the mark
// there means copying these four values again here, and running this.
//
// Every ring drawn around the mark is the ring's inside (704) times a power of
// the golden ratio, as every length in the mark is, and the three lines out
// are the streets' own axes, 120° apart and turned 14.65° to lie north. On
// load the mark turns from Wood's axes to north, as the site's masthead does;
// with reduced motion it starts where it ends.

import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const RING = [
  'M1327.79,1994.42L1391.81,2239.31A14.99 14.99 0 0 1 1381.1,2257.6L1249.31,2292.05A14.99 14.99 0 0 1 1231.02,2281.35L1202.47,2172.14A895.5 895.5 0 0 1 386.98,1346.63L278.13,1316.75A14.99 14.99 0 0 1 267.65,1298.33L303.71,1166.97A14.99 14.99 0 0 1 322.12,1156.48L566.21,1223.49A14.99 14.99 0 0 1 577.21,1238.81A704 704 0 0 0 1312.6,1983.24A14.99 14.99 0 0 1 1327.79,1994.42Z',
  'M637.4,964.17L393.31,897.17A14.99 14.99 0 0 1 382.82,878.75L418.88,747.39A14.99 14.99 0 0 1 437.3,736.91L546.15,766.79A895.5 895.5 0 0 1 1668.81,473.31L1749.11,393.98A14.99 14.99 0 0 1 1770.3,394.11L1866.04,491.02A14.99 14.99 0 0 1 1865.91,512.21L1685.84,690.1A14.99 14.99 0 0 1 1667.07,691.96A704 704 0 0 0 654.67,956.61A14.99 14.99 0 0 1 637.4,964.17Z',
  'M1874.81,881.4L2054.89,703.52A14.99 14.99 0 0 1 2076.08,703.65L2171.81,800.56A14.99 14.99 0 0 1 2171.68,821.75L2091.38,901.07A895.5 895.5 0 0 1 1784.21,2020.07L1812.76,2129.27A14.99 14.99 0 0 1 1802.05,2147.56L1670.26,2182.01A14.99 14.99 0 0 1 1651.97,2171.3L1587.95,1926.41A14.99 14.99 0 0 1 1595.73,1909.23A704 704 0 0 0 1872.73,900.15A14.99 14.99 0 0 1 1874.81,881.4Z',
];
const ISLAND = 435.1;
const INSIDE = 704;
const PHI = (1 + Math.sqrt(5)) / 2;
/** How far the streets reach from the centre, in the mark's units. */
const REACH = 1010;
/** The turn that lays Wood's axes on the streets, anticlockwise. */
const NORTH = 14.65;
/** The streets' bearings, y down and clockwise from east: Gay Street, Brock
    Street, Bennett Street. */
const STREETS = [90, 210, 330].map((a) => a - NORTH);

// The site's tokens (src/styles), ink-block and paper.
const THEMES = {
  ink: { bg: '#15132a', mark: '#f6f4ee', line: '#ece9f3', accent: '#ca6068', edge: 'none', lift: 1.35 },
  paper: { bg: '#f7f5f0', mark: '#15132a', line: '#1c1a34', accent: '#9d333a', edge: '#1c1a34', lift: 1 },
};

const f = (n) => +n.toFixed(2);
const at = (cx, cy, r, deg) => {
  const t = (deg * Math.PI) / 180;
  return [f(cx + r * Math.cos(t)), f(cy + r * Math.sin(t))];
};
const mark = (cx, cy, s, fill) =>
  `<g transform="translate(${f(cx - 1280 * s)} ${f(cy - 1280 * s)}) scale(${s})" fill="${fill}">` +
  RING.map((d) => `<path d="${d}"/>`).join('') +
  `<circle cx="1280" cy="1280" r="${ISLAND}"/></g>`;

function plate(name, t) {
  const W = 1600, H = 600, cx = W / 2, cy = H / 2, s = 0.21;
  const rings = [1, 2, 3].map((k) => f(INSIDE * PHI ** k * s));
  const dial = rings[0];

  const ticks = [];
  for (let a = 0; a < 360; a += 5) {
    if (a === 270) continue;
    const len = a % 90 === 0 ? 14 : a % 30 === 0 ? 9 : 4;
    const [x1, y1] = at(cx, cy, dial, a);
    const [x2, y2] = at(cx, cy, dial + len, a);
    ticks.push(`M${x1} ${y1}L${x2} ${y2}`);
  }
  const streets = STREETS.map((a) => {
    const [x1, y1] = at(cx, cy, REACH * s + 6, a);
    const [x2, y2] = at(cx, cy, 1200, a);
    return `M${x1} ${y1}L${x2} ${y2}`;
  });
  const [nx, ny] = at(cx, cy, dial, 270);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<title>The Bath Limited mark, the Circus, on its golden rings</title>
<style>
.turn{transform-box:view-box;transform-origin:${cx}px ${cy}px;animation:north 2.8s cubic-bezier(.16,1,.3,1) .4s both}
.ring{stroke-dasharray:1;animation:draw 2.4s cubic-bezier(.65,0,.35,1) both}
.ring:nth-of-type(2){animation-delay:.25s}.ring:nth-of-type(3){animation-delay:.5s}
.fade{animation:fade 1.6s ease-out 1.2s both}
@keyframes north{from{transform:rotate(${NORTH}deg)}to{transform:rotate(0)}}
@keyframes draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes fade{from{opacity:0}to{opacity:1}}
@media (prefers-reduced-motion:reduce){.turn,.ring,.fade{animation:none}}
</style>
<defs>
<clipPath id="card"><rect width="${W}" height="${H}" rx="20"/></clipPath>
<pattern id="plan" width="32" height="32" patternUnits="userSpaceOnUse" x="${cx % 32}" y="${cy % 32}"><circle cx="0" cy="0" r="1.1" fill="${t.line}"/><circle cx="32" cy="0" r="1.1" fill="${t.line}"/><circle cx="0" cy="32" r="1.1" fill="${t.line}"/><circle cx="32" cy="32" r="1.1" fill="${t.line}"/></pattern>
<radialGradient id="fall" cx="${cx}" cy="${cy}" r="${W * 0.55}" gradientUnits="userSpaceOnUse"><stop offset=".3" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<mask id="fade"><rect width="${W}" height="${H}" fill="url(#fall)"/></mask>
</defs>
<g clip-path="url(#card)">
<rect width="${W}" height="${H}" fill="${t.bg}"/>
<rect width="${W}" height="${H}" fill="url(#plan)" opacity=".2" mask="url(#fade)"/>
<g fill="none" stroke="${t.line}" stroke-width="1.25" stroke-opacity="${f(0.22 * t.lift)}">
${rings.map((r) => `<circle class="ring" cx="${cx}" cy="${cy}" r="${r}" pathLength="1" transform="rotate(-90 ${cx} ${cy})"/>`).join('\n')}
</g>
<path class="fade" d="${ticks.join('')}" stroke="${t.line}" stroke-width="1.25" stroke-opacity="${f(0.38 * t.lift)}" fill="none"/>
<g class="fade"><path d="M${nx} ${f(ny - 2)}L${f(nx - 6)} ${f(ny - 16)}L${f(nx + 6)} ${f(ny - 16)}Z" fill="${t.accent}"/></g>
<g class="turn">
<path d="${streets.join('')}" stroke="${t.line}" stroke-width="1.25" stroke-opacity="${f(0.3 * t.lift)}" stroke-dasharray="2 7" fill="none"/>
${mark(cx, cy, s, t.mark)}
</g>
</g>
${t.edge === 'none' ? '' : `<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="19.5" fill="none" stroke="${t.edge}" stroke-opacity=".08"/>`}
</svg>
`;
  writeFileSync(new URL(`../profile/circus-on-${name}.svg`, import.meta.url), svg);
}

function signOff(name, t) {
  const W = 1600, H = 160, cx = W / 2, cy = H / 2, s = 0.056;
  const gap = INSIDE * PHI * s + 18;
  const [ax, bx] = [120, W - 120];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<title>The Bath Limited mark</title>
<g stroke="${t.line}" stroke-width="1.25" stroke-opacity=".28" fill="none">
<path d="M${ax} ${cy}H${f(cx - gap)}M${f(cx + gap)} ${cy}H${bx}M${ax} ${cy - 6}V${cy + 6}M${bx} ${cy - 6}V${cy + 6}"/>
<circle cx="${cx}" cy="${cy}" r="${f(INSIDE * PHI * s)}"/>
</g>
${mark(cx, cy, s, t.mark)}
</svg>
`;
  writeFileSync(new URL(`../profile/sign-off-on-${name}.svg`, import.meta.url), svg);
}

for (const [name, t] of Object.entries(THEMES)) {
  plate(name, t);
  signOff(name, t);
}
console.log('Cut', fileURLToPath(new URL('../profile/', import.meta.url)));
