const HOLE_COUNT = 13;

function renderCuttingMatGrid() {
  const svg = document.getElementById('mat-grid-svg');
  const mat = svg.parentElement;
  const W = mat.clientWidth;
  const H = mat.clientHeight;
  if (!W || !H) return;

  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);

  const unit = 38;
  const pad = 32;
  const cols = Math.max(1, Math.floor((W - pad * 2) / unit));
  const rows = Math.max(1, Math.floor((H - pad * 2) / unit));
  const gridW = cols * unit;
  const gridH = rows * unit;
  const ox = Math.round((W - gridW) / 2);
  const oy = Math.round((H - gridH) / 2);

  const parts = ['<g stroke="#e4dbb2" fill="#e4dbb2" font-family="\'JetBrains Mono\', monospace" font-size="9" font-weight="500">'];
  const halfPaths = [];
  const cmPaths = [];
  const fivePaths = [];

  for (let i = 0; i < cols; i++) halfPaths.push(`M${ox + (i + 0.5) * unit},${oy}V${oy + gridH}`);
  for (let j = 0; j < rows; j++) halfPaths.push(`M${ox},${oy + (j + 0.5) * unit}H${ox + gridW}`);
  parts.push(`<path d="${halfPaths.join('')}" stroke-width="0.6" opacity="0.15" fill="none" shape-rendering="crispEdges"/>`);

  for (let i = 1; i < cols; i++) {
    const x = ox + i * unit;
    (i % 5 === 0 ? fivePaths : cmPaths).push(`M${x},${oy}V${oy + gridH}`);
  }
  for (let j = 1; j < rows; j++) {
    const y = oy + j * unit;
    (j % 5 === 0 ? fivePaths : cmPaths).push(`M${ox},${y}H${ox + gridW}`);
  }
  parts.push(`<path d="${cmPaths.join('')}" stroke-width="0.95" opacity="0.32" fill="none" shape-rendering="crispEdges"/>`);
  parts.push(`<path d="${fivePaths.join('')}" stroke-width="1.6" opacity="0.52" fill="none" shape-rendering="crispEdges"/>`);
  parts.push(`<rect x="${ox}" y="${oy}" width="${gridW}" height="${gridH}" fill="none" stroke-width="1.7" opacity="0.66" shape-rendering="crispEdges"/>`);
  parts.push(`<rect x="${ox - 3}" y="${oy - 3}" width="${gridW + 6}" height="${gridH + 6}" fill="none" stroke-width="0.6" opacity="0.24" shape-rendering="crispEdges"/>`);

  const tickPaths = [];
  for (let i = 0; i <= cols; i++) {
    const x = ox + i * unit;
    const isMajor = i % 5 === 0;
    const len = isMajor ? 7 : 4.5;
    tickPaths.push(`M${x},${oy}v-${len}M${x},${oy + gridH}v${len}`);
    parts.push(`<text x="${x}" y="${oy - 10}" text-anchor="middle" stroke="none" opacity="${isMajor ? 0.8 : 0.56}">${i}</text>`);
    parts.push(`<text x="${x}" y="${oy + gridH + 17}" text-anchor="middle" stroke="none" opacity="${isMajor ? 0.8 : 0.56}">${i}</text>`);
    if (i < cols) tickPaths.push(`M${x + unit * 0.5},${oy}v-2.8M${x + unit * 0.5},${oy + gridH}v2.8`);
  }

  for (let j = 0; j <= rows; j++) {
    const y = oy + j * unit;
    const isMajor = j % 5 === 0;
    const len = isMajor ? 7 : 4.5;
    tickPaths.push(`M${ox},${y}h-${len}M${ox + gridW},${y}h${len}`);
    parts.push(`<text x="${ox - 10}" y="${y + 3}" text-anchor="end" stroke="none" opacity="${isMajor ? 0.8 : 0.56}">${j}</text>`);
    parts.push(`<text x="${ox + gridW + 10}" y="${y + 3}" text-anchor="start" stroke="none" opacity="${isMajor ? 0.8 : 0.56}">${j}</text>`);
    if (j < rows) tickPaths.push(`M${ox},${y + unit * 0.5}h-2.8M${ox + gridW},${y + unit * 0.5}h2.8`);
  }

  parts.push(`<path d="${tickPaths.join('')}" stroke-width="0.95" opacity="0.66" fill="none" shape-rendering="crispEdges"/>`);
  parts.push('</g>');
  svg.innerHTML = parts.join('');
}

function renderRulerScale() {
  const svg = document.getElementById('ruler-scale-svg');
  const startX = 32;
  const stepMm = 1.55;
  const lines = [];
  const labels = [];

  for (let mm = 0; mm <= 150; mm++) {
    const x = startX + mm * stepMm;
    const isCm = mm % 10 === 0;
    const isHalf = mm % 5 === 0 && !isCm;
    const h = isCm ? 11 : isHalf ? 7.5 : 4.5;
    const sw = isCm ? 0.95 : 0.55;
    lines.push(`<line x1="${x}" y1="0" x2="${x}" y2="${h}" stroke="#232931" stroke-width="${sw}" opacity="${isCm ? 0.88 : 0.65}" />`);
    lines.push(`<line x1="${x + 0.5}" y1="0" x2="${x + 0.5}" y2="${h}" stroke="#ffffff" stroke-width="0.4" opacity="0.45" />`);
    if (isCm) {
      labels.push(`<text x="${x}" y="20" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="6.4" font-weight="700" fill="#232931" opacity="0.82">${mm / 10}</text>`);
    }
  }
  labels.push(`<text x="268" y="34" text-anchor="end" font-family="'JetBrains Mono', monospace" font-size="5.5" font-weight="600" letter-spacing="0.9" fill="#2c333d" opacity="0.72">INOX · 15 CM</text>`);
  svg.innerHTML = lines.join('') + labels.join('');
}

function renderWireOBinding() {
  document.querySelectorAll('.holes-col').forEach(column => {
    column.innerHTML = '<span class="punch-hole"></span>'.repeat(HOLE_COUNT);
  });

  document.getElementById('wire-loops-closed').innerHTML = Array.from({ length: HOLE_COUNT }, (_, idx) => `
    <svg class="wire-ring-svg" viewBox="0 0 28 15" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="wc-${idx}" x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stop-color="#22272f"/><stop offset="28%" stop-color="#e3eaf2"/><stop offset="52%" stop-color="#ffffff"/><stop offset="76%" stop-color="#697382"/><stop offset="100%" stop-color="#171b22"/>
        </linearGradient>
      </defs>
      <path d="M5,4.2 C0.5,4.2 0.5,7.4 6,7.4 L23.5,7.4" fill="none" stroke="rgba(4,12,8,0.52)" stroke-width="2.4" stroke-linecap="round" transform="translate(1.8, 2.2)"/>
      <path d="M5,8.4 C0.5,8.4 0.5,11.6 6,11.6 L23.5,11.6" fill="none" stroke="rgba(4,12,8,0.52)" stroke-width="2.4" stroke-linecap="round" transform="translate(1.8, 2.2)"/>
      <path d="M6,3.6 C0.8,3.6 0.8,6.8 6.5,6.8 L23,6.8" fill="none" stroke="url(#wc-${idx})" stroke-width="2.3" stroke-linecap="round"/>
      <path d="M6,7.8 C0.8,7.8 0.8,11.0 6.5,11.0 L23,11.0" fill="none" stroke="url(#wc-${idx})" stroke-width="2.3" stroke-linecap="round"/>
      <path d="M4,4.2 L22,6.4" fill="none" stroke="rgba(255,255,255,0.75)" stroke-width="0.55"/>
      <path d="M4,8.4 L22,10.6" fill="none" stroke="rgba(255,255,255,0.75)" stroke-width="0.55"/>
    </svg>
  `).join('');

  document.getElementById('wire-loops-open').innerHTML = Array.from({ length: HOLE_COUNT }, (_, idx) => `
    <svg class="wire-ring-svg" viewBox="0 0 48 15" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="wo-${idx}" x1="0" y1="0" x2="1" y2="0.2">
          <stop offset="0%" stop-color="#1c2028"/><stop offset="22%" stop-color="#9aa5b5"/><stop offset="38%" stop-color="#ffffff"/><stop offset="58%" stop-color="#848f9f"/><stop offset="85%" stop-color="#2c323b"/><stop offset="100%" stop-color="#14171d"/>
        </linearGradient>
      </defs>
      <path d="M6,5.6 Q24,-0.8 42,5.6" fill="none" stroke="rgba(36,24,14,0.34)" stroke-width="2.5" stroke-linecap="round" transform="translate(1.8, 2.3)"/>
      <path d="M6,10.2 Q24,3.8 42,10.2" fill="none" stroke="rgba(36,24,14,0.34)" stroke-width="2.5" stroke-linecap="round" transform="translate(1.8, 2.3)"/>
      <path d="M6,5.4 Q24,-1.0 42,5.4" fill="none" stroke="url(#wo-${idx})" stroke-width="2.25" stroke-linecap="round"/>
      <path d="M6,10.0 Q24,3.6 42,10.0" fill="none" stroke="url(#wo-${idx})" stroke-width="2.25" stroke-linecap="round"/>
      <path d="M11,3.5 Q19,1.3 26,2.2" fill="none" stroke="rgba(255,255,255,0.8)" stroke-width="0.55" stroke-linecap="round"/>
      <path d="M11,8.1 Q19,5.9 26,6.8" fill="none" stroke="rgba(255,255,255,0.8)" stroke-width="0.55" stroke-linecap="round"/>
    </svg>
  `).join('');
}

renderRulerScale();
renderWireOBinding();
new ResizeObserver(renderCuttingMatGrid).observe(document.querySelector('.cutting-mat'));

const book = document.getElementById('notebook-assembly');
const cover = book.querySelector('.cover-leaf');
const movingPage = book.querySelector('.turning-page');
const openButton = book.querySelector('.open-notebook');
const closeButton = book.querySelector('.close-notebook');
const navigation = book.querySelector('.page-navigation');
const previous = navigation.querySelector('.previous-page');
const next = navigation.querySelector('.next-page');
const status = navigation.querySelector('.page-status');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const lightMode = navigator.hardwareConcurrency <= 4 || navigator.deviceMemory <= 4;
document.documentElement.classList.toggle('light-mode', lightMode);

const portfolioPages = document.querySelectorAll('#portfolio-content template');
const spreadCount = Math.ceil(portfolioPages.length / 2);
const pageBodies = [book.querySelector('#page-left-body'), book.querySelector('#page-right-body')];
const dots = Array.from({ length: spreadCount }, () => {
  const dot = document.createElement('span');
  dot.className = 'page-dot';
  dot.setAttribute('aria-hidden', 'true');
  status.parentElement.append(dot);
  return dot;
});

let spread = 0; // 0 = couverture fermée
let busy = false;
let closeRequested = false;

function showSpread(number) {
  spread = number;
  pageBodies.forEach((body, side) => {
    const page = portfolioPages[(number - 1) * 2 + side];
    body.replaceChildren();
    if (page) body.append(page.content.cloneNode(true));
    body.scrollTop = 0;
  });
  dots.forEach((dot, i) => dot.classList.toggle('active', i + 1 === spread));
  status.textContent = spread ? 'Double page ' + spread + ' sur ' + spreadCount : '';
  previous.setAttribute('aria-label', spread === 1 ? 'Revenir à la couverture' : 'Page précédente');
  if (spread === spreadCount && document.activeElement === next) {
    previous.focus({ preventScroll: true });
  }
  next.disabled = spread === spreadCount;
}

// Les classes CSS conservent l'état final. Aucune animation en attente au repos.
async function playMotion(tracks, duration, reverse = false) {
  if (reducedMotion.matches || !book.animate) return;
  const animations = tracks.map(([node, frames]) => node.animate(frames, {
    duration, direction: reverse ? 'reverse' : 'normal'
  }));
  try {
    await Promise.allSettled(animations.map(animation => animation.finished));
  } finally {
    animations.forEach(animation => animation.cancel());
  }
}

async function moveCover(open) {
  book.classList.toggle('is-open', open);
  book.querySelector('#spread-pages').setAttribute('aria-hidden', String(!open));
  cover.querySelector('.cover-back').setAttribute('aria-hidden', String(!open));
  openButton.disabled = open;
  closeButton.disabled = !open;
  navigation.inert = !open;
  showSpread(open ? 1 : 0);
  (open ? next : openButton).focus({ preventScroll: true });

  const centered = 'translate(0%, -1%) rotate(0deg) scale(1)';
  await playMotion([
    [book, [
      { transform: 'var(--closed-position)', easing: 'cubic-bezier(.4,0,.32,1)' },
      { offset: .74, transform: centered },
      { transform: centered }
    ]],
    [cover, [
      { transform: 'rotateY(0deg)' },
      { offset: .18, transform: 'rotateY(0deg)', easing: 'cubic-bezier(.42,0,.38,1)' },
      { transform: 'rotateY(-180deg)' }
    ]]
  ], 700, !open);
}

async function turnPage(direction) {
  const destination = spread + direction;
  const fromSide = direction > 0 ? 1 : 0;
  const toSide = 1 - fromSide;
  const faces = ['turn-front', 'turn-back'].map(className => {
    const face = document.createElement('div');
    face.className = 'page-body ' + className;
    return face;
  });
  const originFace = faces[direction > 0 ? 0 : 1];
  const destinationFace = faces[direction > 0 ? 1 : 0];
  originFace.append(portfolioPages[(spread - 1) * 2 + fromSide].content.cloneNode(true));
  destinationFace.append(portfolioPages[(destination - 1) * 2 + toSide].content.cloneNode(true));
  movingPage.prepend(...faces);
  movingPage.inert = true;
  originFace.scrollTop = pageBodies[fromSide].scrollTop;
  pageBodies[fromSide].replaceChildren(portfolioPages[(destination - 1) * 2 + fromSide].content.cloneNode(true));
  pageBodies[fromSide].scrollTop = 0;
  const tracks = [[movingPage, [
    { transform: 'rotateY(0deg)', easing: 'cubic-bezier(.38,.04,.32,1)' },
    { transform: 'rotateY(-180deg)' }
  ]]];
  if (!lightMode) {
    tracks.push([movingPage.querySelector('.turn-shadow'), [
      { opacity: 0 }, { opacity: .8 }, { opacity: 0 }
    ]]);
  }
  movingPage.hidden = false;
  try {
    await playMotion(tracks, lightMode ? 400 : 510, direction < 0);
    showSpread(destination);
  } finally {
    movingPage.hidden = true;
    faces.forEach(face => face.remove());
  }
}

// Ne jamais empiler des gestes rapides. Échap et la croix restent prioritaires.
async function goTo(target) {
  if (busy) {
    if (target === 0) closeRequested = true;
    return;
  }
  if (target === spread || target < 0 || target > spreadCount) return;
  busy = true;
  try {
    if (spread === 0 || target === 0) await moveCover(target !== 0);
    else await turnPage(Math.sign(target - spread));
  } finally {
    busy = false;
    if (closeRequested) {
      closeRequested = false;
      goTo(0);
    }
  }
}

openButton.addEventListener('click', () => goTo(1));
closeButton.addEventListener('click', () => goTo(0));

let touchStart = null;
let swiped = false;
book.addEventListener('pointerdown', event => {
  if (!event.isPrimary) return;
  swiped = false;
  touchStart = event.pointerType === 'touch' ? event : null;
});
book.addEventListener('pointercancel', () => { touchStart = null; });
book.addEventListener('pointerup', event => {
  if (!spread) return;
  if (event.pointerId !== touchStart?.pointerId) return;
  const dx = event.clientX - touchStart.clientX;
  const dy = event.clientY - touchStart.clientY;
  touchStart = null;
  if (Math.abs(dx) < 36 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
  swiped = true;
  goTo(spread + (dx < 0 ? 1 : -1));
});
book.addEventListener('click', event => {
  if (swiped && event.detail) return;
  if (!spread || event.target.closest('a')) return;
  const button = event.target.closest('button');
  if (button === previous) goTo(spread - 1);
  if (button === next) goTo(spread + 1);
  if (!button && event.target.closest('.page-left')) goTo(spread - 1);
  if (!button && event.target.closest('.page-right')) goTo(spread + 1);
});
document.addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
  if (event.key === 'Escape') goTo(0);
  if (event.key === 'ArrowLeft') goTo(spread - 1);
  if (event.key === 'ArrowRight') goTo(spread + 1);
});
