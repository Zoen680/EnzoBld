    (() => {
      'use strict';

      const STORAGE_KEY = 'zoen68_studio_v3';
      const HOLE_COUNT = 13;

      const MONTHS = [
        'JANVIER', 'FÉVRIER', 'MARS',
        'AVRIL', 'MAI', 'JUIN',
        'JUILLET', 'AOÛT', 'SEPTEMBRE',
        'OCTOBRE', 'NOVEMBRE', 'DÉCEMBRE'
      ];

      const SPREAD_NAMES = {
        1: 'Profil & Savoir-faire',
        2: 'Projets & Réalisations',
        3: 'Ton année, tamponnée',
        4: 'Contact & Colophon'
      };

      const MOTIFS = [
        { id: 'prism', label: 'Prisme' },
        { id: 'wave', label: 'Onde' },
        { id: 'grid', label: 'Grille' },
        { id: 'rings', label: 'Anneaux' },
        { id: 'horizon', label: 'Horizon' },
        { id: 'duotone', label: 'Duotone' }
      ];

      const DEFAULT_STATE = {
        isOpen: false,
        spread: 1,
        profile: {
          handle: 'Zoen68',
          role: 'Creative Technologist & UI Craftsman',
          availability: 'Disponible · Projets 2026',
          counters: [
            { value: '24', label: 'Projets livrés' },
            { value: '5 ans', label: "D'atelier web" },
            { value: '99%', label: 'Pixel & Motion' },
            { value: '14', label: 'Studios & Clients' }
          ],
          bio: "Je conçois des interfaces web tangibles, rapides et mémorables — entre design d'atelier, typographie soignée et micro-interactions physiques en CSS & JS pur.\n\nChaque détail compte : lumière, rythme, texture et clarté d'usage.",
          skills: [
            { cat: 'Interface & Direction', items: 'Design Systems · Typographie · Prototypage Figma' },
            { cat: 'Front-end & Rendu', items: 'HTML5 · CSS 3D & Shaders · Vanilla JS · SVG' },
            { cat: 'Outils & Craft', items: 'Motion UI · Micro-animations · Accessibilité' }
          ]
        },
        projects: [
          {
            id: 'proj-1',
            title: 'Atelier Chromatique',
            category: 'Design System',
            year: '2026',
            summary: 'Éditeur de palettes perceptuelles inspiré des nuanciers Pantone imprimés.',
            description: "Conception et développement complet d'un outil colorimétrique pour designers produit : calcul en espace OKLCH, export tokens CSS/JSON et prévisualisation contraste temps réel.",
            stack: ['OKLCH', 'CSS Houdini', 'Vanilla JS', 'SVG'],
            link: 'https://zoen68.studio/chromatique',
            motif: 'prism',
            tilt: '-1.8deg'
          },
          {
            id: 'proj-2',
            title: 'Métronome Tactile',
            category: 'Audio Web',
            year: '2025',
            summary: 'Boîte à rythmes minimaliste inspirée des synthés analogiques de bureau.',
            description: "Synthèse sonore Web Audio API sans latence avec potentiomètres rotatifs réalistes, feedback haptique visuel et séquenceur 16 pas embarqué.",
            stack: ['Web Audio API', 'Canvas', 'Micro-UI'],
            link: 'https://zoen68.studio/metronome',
            motif: 'wave',
            tilt: '1.6deg'
          },
          {
            id: 'proj-3',
            title: 'Archive Typo 68',
            category: 'Éditorial',
            year: '2025',
            summary: 'Spécimen typographique interactif en grille suisse et papier grainé.',
            description: "Exploration éditoriale célébrant les grilles modulaires et la mise en page suisse, incluant un banc d'essai variable font et impression PDF vectorielle.",
            stack: ['Grid CSS', 'Variable Fonts', 'Print CSS'],
            link: 'https://zoen68.studio/typo68',
            motif: 'grid',
            tilt: '1.2deg'
          },
          {
            id: 'proj-4',
            title: 'Kinetik Desk',
            category: '3D CSS',
            year: '2026',
            summary: 'Scène flat-lay physique et carnet Wire-O entièrement sculpté en CSS.',
            description: "Étude poussée de rendu macro-photographique sans images externes : ombres multicouches calibrées à 35°, textures procédurales SVG et reliure métallique interactive.",
            stack: ['CSS 3D', 'SVG Filters', 'LocalStorage'],
            link: 'https://zoen68.studio/kinetik',
            motif: 'rings',
            tilt: '-1.5deg'
          }
        ],
        stamps: {
          0: { stamped: true, rot: -4.2 },
          1: { stamped: true, rot: 3.1 },
          2: { stamped: true, rot: -1.8 },
          3: { stamped: false, rot: 5.4 },
          4: { stamped: false, rot: -6.1 },
          5: { stamped: false, rot: 2.3 },
          6: { stamped: false, rot: -3.7 },
          7: { stamped: false, rot: 4.8 },
          8: { stamped: false, rot: -5.2 },
          9: { stamped: false, rot: 1.9 },
          10: { stamped: false, rot: -2.6 },
          11: { stamped: false, rot: 6.0 }
        },
        yearNote: "2026 : moins de bruit, plus de matière.\nExplorer le CSS comme un matériau d'atelier — lumière rasante, papier grainé et objets qui donnent envie de cliquer.",
        contact: {
          email: 'contact@zoen68.studio',
          location: 'Mulhouse · France (UTC+1)',
          detached: false,
          socials: [
            { label: 'GitHub', value: 'github.com/zoen68', url: 'https://github.com' },
            { label: 'X / Twitter', value: '@zoen68_lab', url: 'https://x.com' },
            { label: 'Read.cv', value: 'read.cv/zoen68', url: 'https://read.cv' },
            { label: 'Behance', value: 'behance.net/zoen68', url: 'https://behance.net' }
          ],
          sentMessages: []
        }
      };

      const clone = (obj) => JSON.parse(JSON.stringify(obj));

      function loadState() {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          if (!raw) return clone(DEFAULT_STATE);
          const parsed = JSON.parse(raw);
          return {
            ...clone(DEFAULT_STATE),
            ...parsed,
            profile: { ...clone(DEFAULT_STATE.profile), ...(parsed.profile || {}) },
            contact: { ...clone(DEFAULT_STATE.contact), ...(parsed.contact || {}) }
          };
        } catch {
          return clone(DEFAULT_STATE);
        }
      }

      let state = loadState();
      let isAnimatingFlip = false;
      let activeModalProjectId = null;
      let activeModalMotif = 'prism';
      let toastTimer = null;
      let resetArmTimer = null;
      let resetArmed = false;

      function saveState() {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch {
          /* Ignore storage quota errors */
        }
      }

      function showToast(msg) {
        const toast = document.getElementById('studio-toast');
        toast.textContent = msg;
        toast.classList.add('is-visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2200);
      }

      function escapeHtml(str) {
        return String(str ?? '')
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;');
      }

      function renderCuttingMatGrid() {
        const svg = document.getElementById('mat-grid-svg');
        const mat = svg.parentElement;
        const W = mat.clientWidth;
        const H = mat.clientHeight;
        if (!W || !H) return;

        svg.setAttribute('viewBox', `0 0 ${W} ${H}`);

        const unit = 38;
        const pad = 32;
        const cols = Math.max(8, Math.floor((W - pad * 2) / unit));
        const rows = Math.max(6, Math.floor((H - pad * 2) / unit));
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
        ['cover-holes', 'page-holes-left', 'page-holes-right'].forEach((id) => {
          document.getElementById(id).innerHTML = Array.from({ length: HOLE_COUNT }, () => '<span class="punch-hole"></span>').join('');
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

      let motifUidCounter = 0;
      function buildMotifSvg(motif) {
        const uid = ++motifUidCounter;
        switch (motif) {
          case 'wave':
            return `<svg viewBox="0 0 160 100" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="mw-${uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#172436"/><stop offset="100%" stop-color="#0f1722"/></linearGradient></defs><rect width="160" height="100" fill="url(#mw-${uid})"/><path d="M0,58 Q28,30 56,56 T112,54 T160,48" fill="none" stroke="#f59e0b" stroke-width="2.6"/><path d="M0,66 Q32,42 64,64 T128,60 T160,56" fill="none" stroke="#fbbf24" stroke-width="1.4" opacity="0.65"/><circle cx="124" cy="24" r="10" fill="#f59e0b" opacity="0.88"/></svg>`;
          case 'grid':
            return `<svg viewBox="0 0 160 100" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="100" fill="#efe7d6"/><path d="M0,25H160M0,50H160M0,75H160M40,0V100M80,0V100M120,0V100" stroke="#c8bc9f" stroke-width="0.8"/><rect x="16" y="16" width="56" height="56" fill="#d93829"/><circle cx="114" cy="56" r="24" fill="#1e242b"/><rect x="82" y="16" width="48" height="10" fill="#1e242b"/></svg>`;
          case 'rings':
            return `<svg viewBox="0 0 160 100" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="100" fill="#1b3a2e"/><circle cx="80" cy="50" r="36" fill="none" stroke="#e9dfb9" stroke-width="1.5" opacity="0.4"/><circle cx="80" cy="50" r="26" fill="none" stroke="#e9dfb9" stroke-width="2.2" opacity="0.75"/><circle cx="80" cy="50" r="15" fill="none" stroke="#f59e0b" stroke-width="3"/><circle cx="80" cy="50" r="5" fill="#e9dfb9"/></svg>`;
          case 'horizon':
            return `<svg viewBox="0 0 160 100" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="mh-${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f97316"/><stop offset="65%" stop-color="#fb923c"/><stop offset="100%" stop-color="#7c2d12"/></linearGradient></defs><rect width="160" height="100" fill="url(#mh-${uid})"/><circle cx="80" cy="54" r="22" fill="#fef3c7" opacity="0.92"/><rect y="58" width="160" height="42" fill="#1e1b2e"/><line x1="20" y1="67" x2="140" y2="67" stroke="#fbbf24" stroke-width="1.2" opacity="0.5"/></svg>`;
          case 'duotone':
            return `<svg viewBox="0 0 160 100" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="100" fill="#2a1d36"/><rect x="14" y="14" width="60" height="72" rx="4" fill="#8b5cf6" opacity="0.85"/><rect x="64" y="24" width="80" height="52" rx="26" fill="#ec4899" opacity="0.78"/><circle cx="88" cy="50" r="14" fill="#fef08a"/></svg>`;
          case 'prism':
          default:
            return `<svg viewBox="0 0 160 100" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="mp-${uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#2b1e38"/><stop offset="100%" stop-color="#191322"/></linearGradient></defs><rect width="160" height="100" fill="url(#mp-${uid})"/><polygon points="80,14 128,84 32,84" fill="#a855f7" opacity="0.28" stroke="#e9d5ff" stroke-width="1.4"/><line x1="12" y1="54" x2="62" y2="54" stroke="#ffffff" stroke-width="2.2"/><polygon points="96,46 152,32 152,44" fill="#ef4444" opacity="0.85"/><polygon points="96,50 152,48 152,58" fill="#eab308" opacity="0.85"/><polygon points="96,54 152,64 152,76" fill="#38bdf8" opacity="0.85"/></svg>`;
        }
      }

      function buildSpreadHtml(spreadNum) {
        if (spreadNum === 1) {
          const p = state.profile;
          const countersHtml = p.counters.map((c, idx) => `
            <div class="counter-card">
              <div class="counter-val" contenteditable="true" role="textbox" aria-label="Valeur du compteur ${escapeHtml(c.label)}" data-bind="counter-val" data-idx="${idx}">${escapeHtml(c.value)}</div>
              <div class="counter-lbl" contenteditable="true" role="textbox" aria-label="Libellé du compteur ${idx + 1}" data-bind="counter-lbl" data-idx="${idx}">${escapeHtml(c.label)}</div>
            </div>
          `).join('');

          const skillsHtml = p.skills.map((s, idx) => `
            <div class="skill-row">
              <div class="skill-cat" contenteditable="true" role="textbox" aria-label="Catégorie de compétence ${idx + 1}" data-bind="skill-cat" data-idx="${idx}">${escapeHtml(s.cat)}</div>
              <div class="skill-items" contenteditable="true" role="textbox" aria-label="Compétences pour ${escapeHtml(s.cat)}" data-bind="skill-items" data-idx="${idx}">${escapeHtml(s.items)}</div>
            </div>
          `).join('');

          return {
            left: `
              <div class="page-header"><span>01 / 04 · Profil</span><span class="page-num-pill">Page 01</span></div>
              <h1 class="hero-name" id="profile-handle" contenteditable="true" role="textbox" aria-label="Nom ou pseudo du profil" data-bind="profile-handle">${escapeHtml(p.handle)}</h1>
              <div class="hero-role" contenteditable="true" role="textbox" aria-label="Rôle ou titre professionnel" data-bind="profile-role">${escapeHtml(p.role)}</div>
              <div class="availability-pill">
                <span class="availability-dot" aria-hidden="true"></span>
                <span contenteditable="true" role="textbox" aria-label="Statut de disponibilité" data-bind="profile-availability">${escapeHtml(p.availability)}</span>
              </div>
              <div class="counters-grid">${countersHtml}</div>
              <div class="edit-hint">✎ Cliquez sur un texte ou chiffre pour l'éditer (collage texte brut &amp; sauvegarde auto).</div>
            `,
            right: `
              <div class="page-header"><span>Bio &amp; Savoir-faire</span><span class="page-num-pill">Page 02</span></div>
              <div class="handwritten-bio" contenteditable="true" role="textbox" aria-multiline="true" aria-label="Biographie manuscrite" data-bind="profile-bio" data-multiline="true">${escapeHtml(p.bio)}</div>
              <div class="skills-section-title">Savoir-faire d'atelier</div>
              <div class="skills-list">${skillsHtml}</div>
            `
          };
        }

        if (spreadNum === 2) {
          const leftProjects = state.projects.slice(0, 2);
          const rightProjects = state.projects.slice(2);
          const cardMarkup = (proj) => `
            <button type="button" class="polaroid-card" data-project-id="${escapeHtml(proj.id)}" style="transform: rotate(${escapeHtml(proj.tilt || '0deg')});">
              <span class="polaroid-tape" aria-hidden="true"></span>
              <div class="polaroid-art">${buildMotifSvg(proj.motif)}</div>
              <div class="polaroid-meta"><span>${escapeHtml(proj.category)}</span><span>${escapeHtml(proj.year)}</span></div>
              <div class="polaroid-title">${escapeHtml(proj.title)}</div>
              <div class="polaroid-summary">${escapeHtml(proj.summary)}</div>
            </button>
          `;

          return {
            left: `
              <div class="page-header"><span>02 / 04 · Projets</span><span class="page-num-pill">Page 03</span></div>
              <div class="polaroid-grid" style="margin-top:4px;">
                ${leftProjects.length ? leftProjects.map(cardMarkup).join('') : '<div style="grid-column:1/-1;font-size:12px;color:#544b40;">Aucun projet. Ajoutez une fiche à droite.</div>'}
              </div>
              <div class="edit-hint">Cliquer sur un polaroïd ouvre la fiche d'atelier complète et éditable.</div>
            `,
            right: `
              <div class="page-header"><span>Réalisations (${state.projects.length})</span><span class="page-num-pill">Page 04</span></div>
              <div class="projects-toolbar">
                <span style="font-family:var(--font-mono);font-size:10px;color:#544b40;">Index des fiches</span>
                <button type="button" class="btn-add-project" id="btn-add-project">+ Ajouter un projet</button>
              </div>
              <div class="polaroid-grid">${rightProjects.map(cardMarkup).join('')}</div>
            `
          };
        }

        if (spreadNum === 3) {
          const stampedCount = Object.values(state.stamps).filter((s) => s && s.stamped).length;
          const monthsHtml = MONTHS.map((m, idx) => {
            const st = state.stamps[idx] || { stamped: false, rot: 0 };
            return `
              <button type="button" class="month-cell ${st.stamped ? 'is-stamped' : ''}" data-month-idx="${idx}" aria-pressed="${st.stamped ? 'true' : 'false'}" aria-label="${m}, ${st.stamped ? 'tamponné' : 'non tamponné'}">
                <span class="month-idx">${String(idx + 1).padStart(2, '0')}</span>
                <span class="month-name">${m}</span>
                <span class="ink-stamp" style="transform: rotate(${st.rot}deg);" aria-hidden="true">
                  <span class="ink-stamp-ring">VALIDÉ</span>
                </span>
              </button>
            `;
          }).join('');

          return {
            left: `
              <div class="page-header"><span>03 / 04 · Ton année</span><span class="page-num-pill" id="stamped-count-pill">${stampedCount} / 12 mois</span></div>
              <div class="stamps-grid">${monthsHtml}</div>
              <div class="stamp-pad-legend">
                <span class="stamp-pad-swatch" aria-hidden="true"></span>
                <span>Cliquer un mois pour tamponner à l'encre bleue</span>
              </div>
            `,
            right: `
              <div class="page-header"><span>Bilan &amp; Badge Vinyle</span><span class="page-num-pill">Page 06</span></div>
              <div class="year-note-box" contenteditable="true" role="textbox" aria-multiline="true" aria-label="Notes de bilan annuel" data-bind="year-note" data-multiline="true">${escapeHtml(state.yearNote)}</div>
              <div class="vinyl-sticker-wrap">
                <div class="vinyl-sticker">
                  <div class="sticker-top">
                    <div class="sticker-hello">HELLO</div>
                    <div class="sticker-sub">my name is</div>
                  </div>
                  <div class="sticker-body">
                    <div class="sticker-name" id="sticker-name" contenteditable="true" role="textbox" aria-label="Nom sur le badge autocollant" data-bind="sticker-handle">${escapeHtml(state.profile.handle)}</div>
                    <div class="sticker-live-meta" id="sticker-live-meta">★ ${stampedCount}/12 MOIS TAMPONNÉS</div>
                  </div>
                  <div class="sticker-bottom"></div>
                </div>
              </div>
            `
          };
        }

        const c = state.contact;
        const socialsHtml = c.socials.map((s) => `
          <a class="social-link-row" href="${escapeHtml(s.url)}" target="_blank" rel="noopener">
            <span class="social-label">${escapeHtml(s.label)}</span>
            <span class="social-handle">${escapeHtml(s.value)} ↗</span>
          </a>
        `).join('');

        return {
          left: `
            <div class="page-header"><span>04 / 04 · Contact</span><span class="page-num-pill">Page 07</span></div>
            <div class="business-card-slot">
              <div class="business-card ${c.detached ? 'is-detached' : ''}" id="business-card">
                <div class="bcard-top">
                  <div>
                    <div class="bcard-name" id="bcard-name">${escapeHtml(state.profile.handle)}</div>
                    <div class="bcard-loc" contenteditable="true" role="textbox" aria-label="Localisation" data-bind="contact-location">${escapeHtml(c.location)}</div>
                  </div>
                  <button type="button" class="btn-detach-card" id="btn-detach-card">${c.detached ? 'Rattacher' : '✂ Détacher'}</button>
                </div>
                <div class="bcard-email-row">
                  <span class="bcard-email" id="bcard-email" contenteditable="true" role="textbox" aria-label="Adresse e-mail de contact" data-bind="contact-email">${escapeHtml(c.email)}</span>
                  <button type="button" class="btn-copy-email" id="btn-copy-email">Copier</button>
                </div>
              </div>
            </div>
            <div class="skills-section-title">Réseaux &amp; Liens</div>
            <div class="socials-list">${socialsHtml}</div>
          `,
          right: `
            <div class="page-header"><span>Message &amp; Colophon</span><span class="page-num-pill">Page 08</span></div>
            <form class="quick-msg-form" id="quick-msg-form">
              <input class="studio-input" id="msg-sender" type="text" placeholder="Votre nom / studio" aria-label="Votre nom ou studio" required />
              <input class="studio-input" id="msg-email" type="email" placeholder="Votre e-mail" aria-label="Votre e-mail" required />
              <textarea class="studio-textarea" id="msg-body" placeholder="Un mot sur votre projet..." aria-label="Votre message" required></textarea>
              <div class="form-actions-row">
                <span class="msg-receipt" id="msg-receipt">${c.sentMessages.length ? `✓ ${c.sentMessages.length} note(s) consignée(s)` : 'Prêt à tamponner'}</span>
                <button type="submit" class="btn-send-msg">Envoyer le message</button>
              </div>
            </form>
            <div class="colophon-box">
              <strong>COLOPHON · ZOEN68</strong><br/>
              Carton recyclé lilas-mauve · Papier recyclé grainé · Reliure Wire-O 13 double-anneaux · Lumière studio 35°.<br/>
              Raccourcis : <code>←</code> <code>→</code> tourner · <code>Échap</code> fermer.
            </div>
          `
        };
      }

      function updateStackThickness() {
        const leftShift = 2 + (state.spread - 1) * 0.9;
        const rightShift = 2 + (4 - state.spread) * 0.9;
        document.getElementById('paper-strata-left').style.left = `${Math.max(2, 6 - leftShift)}px`;
        document.getElementById('paper-strata-right').style.right = `${Math.max(2, 6 - rightShift)}px`;
      }

      function updateNavigationUI() {
        const assembly = document.getElementById('notebook-assembly');
        const nav = document.getElementById('notebook-nav');
        assembly.classList.toggle('is-open', state.isOpen);
        nav.classList.toggle('is-visible', state.isOpen);
        document.getElementById('nav-status').textContent = `${state.spread} / 4 · ${SPREAD_NAMES[state.spread]}`;
        document.getElementById('btn-prev-spread').disabled = state.spread <= 1;
        document.getElementById('btn-next-spread').disabled = state.spread >= 4;

        document.querySelectorAll('.bookmark-tab').forEach((tab) => {
          tab.classList.toggle('is-active', state.isOpen && Number(tab.dataset.tab) === state.spread);
        });
      }

      function syncHandleEverywhere(newHandle, sourceBind) {
        const clean = newHandle.trim() || 'Zoen68';
        state.profile.handle = clean;
        if (sourceBind !== 'profile-handle') {
          const ph = document.getElementById('profile-handle');
          if (ph) ph.textContent = clean;
        }
        if (sourceBind !== 'sticker-handle') {
          const sh = document.getElementById('sticker-name');
          if (sh) sh.textContent = clean;
        }
        const bc = document.getElementById('bcard-name');
        if (bc) bc.textContent = clean;
        saveState();
      }

      function insertPlainTextAtSelection(text) {
        const sel = window.getSelection();
        if (!sel || !sel.rangeCount) return;
        const range = sel.getRangeAt(0);
        range.deleteContents();
        const textNode = document.createTextNode(text);
        range.insertNode(textNode);
        range.setStartAfter(textNode);
        range.setEndAfter(textNode);
        sel.removeAllRanges();
        sel.addRange(range);
      }

      function bindSpreadInteractions() {
        document.querySelectorAll('[contenteditable="true"]').forEach((el) => {
          el.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !el.dataset.multiline) {
              e.preventDefault();
              el.blur();
            }
          });
          el.addEventListener('paste', (e) => {
            e.preventDefault();
            const raw = (e.clipboardData || window.clipboardData).getData('text/plain');
            const clean = el.dataset.multiline ? raw : raw.replace(/[\r\n]+/g, ' ');
            insertPlainTextAtSelection(clean);
            el.dispatchEvent(new Event('input', { bubbles: true }));
          });
          el.addEventListener('input', () => {
            const bind = el.dataset.bind;
            const idx = Number(el.dataset.idx);
            if (bind === 'profile-handle' || bind === 'sticker-handle') {
              syncHandleEverywhere(el.textContent, bind);
              return;
            }
            if (bind === 'profile-role') state.profile.role = el.textContent.trim();
            else if (bind === 'profile-availability') state.profile.availability = el.textContent.trim();
            else if (bind === 'counter-val') state.profile.counters[idx].value = el.textContent.trim();
            else if (bind === 'counter-lbl') state.profile.counters[idx].label = el.textContent.trim();
            else if (bind === 'profile-bio') state.profile.bio = el.innerText;
            else if (bind === 'skill-cat') state.profile.skills[idx].cat = el.textContent.trim();
            else if (bind === 'skill-items') state.profile.skills[idx].items = el.textContent.trim();
            else if (bind === 'year-note') state.yearNote = el.innerText;
            else if (bind === 'contact-location') state.contact.location = el.textContent.trim();
            else if (bind === 'contact-email') state.contact.email = el.textContent.trim();
            saveState();
          });
        });

        document.querySelectorAll('.polaroid-card').forEach((card) => {
          card.addEventListener('click', () => openProjectModal(card.dataset.projectId));
        });
        const addProjBtn = document.getElementById('btn-add-project');
        if (addProjBtn) addProjBtn.addEventListener('click', () => openProjectModal(null));

        document.querySelectorAll('.month-cell').forEach((cell) => {
          cell.addEventListener('click', () => {
            const idx = Number(cell.dataset.monthIdx);
            const cur = state.stamps[idx] || { stamped: false, rot: 0 };
            const nextStamped = !cur.stamped;
            const rot = nextStamped ? Number(((Math.random() - 0.5) * 14).toFixed(1)) : cur.rot;
            state.stamps[idx] = { stamped: nextStamped, rot };
            saveState();

            cell.classList.toggle('is-stamped', nextStamped);
            cell.setAttribute('aria-pressed', nextStamped ? 'true' : 'false');
            cell.setAttribute('aria-label', `${MONTHS[idx]}, ${nextStamped ? 'tamponné' : 'non tamponné'}`);
            const stampEl = cell.querySelector('.ink-stamp');
            if (stampEl) stampEl.style.transform = `rotate(${rot}deg) scale(${nextStamped ? 1 : 1.35})`;

            const total = Object.values(state.stamps).filter((s) => s && s.stamped).length;
            const pill = document.getElementById('stamped-count-pill');
            const meta = document.getElementById('sticker-live-meta');
            if (pill) pill.textContent = `${total} / 12 mois`;
            if (meta) meta.textContent = `★ ${total}/12 MOIS TAMPONNÉS`;
          });
        });

        const detachBtn = document.getElementById('btn-detach-card');
        if (detachBtn) {
          detachBtn.addEventListener('click', () => {
            state.contact.detached = !state.contact.detached;
            saveState();
            const card = document.getElementById('business-card');
            if (card) card.classList.toggle('is-detached', state.contact.detached);
            detachBtn.textContent = state.contact.detached ? 'Rattacher' : '✂ Détacher';
          });
        }

        const copyBtn = document.getElementById('btn-copy-email');
        if (copyBtn) {
          copyBtn.addEventListener('click', async () => {
            const email = state.contact.email || 'contact@zoen68.studio';
            try {
              await navigator.clipboard.writeText(email);
            } catch {
              const tmp = document.createElement('textarea');
              tmp.value = email;
              document.body.appendChild(tmp);
              tmp.select();
              document.execCommand('copy');
              tmp.remove();
            }
            copyBtn.textContent = 'Copié !';
            showToast(`E-mail copié : ${email}`);
            setTimeout(() => { copyBtn.textContent = 'Copier'; }, 1600);
          });
        }

        const msgForm = document.getElementById('quick-msg-form');
        if (msgForm) {
          msgForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const sender = document.getElementById('msg-sender').value.trim();
            const email = document.getElementById('msg-email').value.trim();
            const body = document.getElementById('msg-body').value.trim();
            if (!sender || !email || !body) return;
            state.contact.sentMessages.push({ sender, email, body, at: new Date().toISOString() });
            saveState();
            msgForm.reset();
            const rc = document.getElementById('msg-receipt');
            if (rc) rc.textContent = `✓ ${state.contact.sentMessages.length} note(s) consignée(s)`;
            showToast(`Message de ${sender} consigné dans le carnet !`);
          });
        }
      }

      function renderCurrentSpread() {
        const html = buildSpreadHtml(state.spread);
        document.getElementById('page-left-body').innerHTML = html.left;
        document.getElementById('page-right-body').innerHTML = html.right;
        bindSpreadInteractions();
        updateNavigationUI();
        updateStackThickness();
      }

      function openNotebook(targetSpread = state.spread) {
        state.isOpen = true;
        state.spread = Math.min(4, Math.max(1, targetSpread));
        saveState();
        renderCurrentSpread();
      }

      function closeNotebook() {
        if (!state.isOpen) return;
        state.isOpen = false;
        saveState();
        updateNavigationUI();
      }

      function flipToSpread(nextSpread) {
        if (!state.isOpen) {
          openNotebook(nextSpread);
          return;
        }
        if (nextSpread < 1 || nextSpread > 4 || nextSpread === state.spread || isAnimatingFlip) return;

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reducedMotion) {
          state.spread = nextSpread;
          saveState();
          renderCurrentSpread();
          return;
        }

        isAnimatingFlip = true;
        const goingForward = nextSpread > state.spread;
        const oldHtml = buildSpreadHtml(state.spread);
        const newHtml = buildSpreadHtml(nextSpread);
        const leaf = document.getElementById('turning-leaf');
        const front = document.getElementById('turning-front');
        const back = document.getElementById('turning-back');
        const holesHtml = (cls) => `<div class="holes-col ${cls}">${Array.from({ length: HOLE_COUNT }, () => '<span class="punch-hole"></span>').join('')}</div>`;

        if (goingForward) {
          front.innerHTML = `${holesHtml('page-holes-right')}<div class="turning-body">${oldHtml.right}</div>`;
          back.innerHTML = `${holesHtml('page-holes-left')}<div class="turning-body">${newHtml.left}</div>`;
          document.getElementById('page-right-body').innerHTML = newHtml.right;
        } else {
          front.innerHTML = `${holesHtml('page-holes-right')}<div class="turning-body">${newHtml.right}</div>`;
          back.innerHTML = `${holesHtml('page-holes-left')}<div class="turning-body">${oldHtml.left}</div>`;
          document.getElementById('page-left-body').innerHTML = newHtml.left;
        }

        leaf.classList.add('is-animating');
        const anim = leaf.animate(
          goingForward
            ? [{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(-180deg)' }]
            : [{ transform: 'rotateY(-180deg)' }, { transform: 'rotateY(0deg)' }],
          { duration: 520, easing: 'cubic-bezier(0.32, 0.08, 0.24, 1)', fill: 'forwards' }
        );
        anim.onfinish = () => {
          leaf.classList.remove('is-animating');
          anim.cancel();
          state.spread = nextSpread;
          saveState();
          renderCurrentSpread();
          isAnimatingFlip = false;
        };
      }

      function renderModalPreview() {
        document.getElementById('modal-preview-art').innerHTML = buildMotifSvg(activeModalMotif);
        document.getElementById('modal-motif-pills').innerHTML = MOTIFS.map((m) => `
          <button type="button" class="motif-pill ${m.id === activeModalMotif ? 'is-active' : ''}" data-motif="${m.id}">${m.label}</button>
        `).join('');
        document.querySelectorAll('#modal-motif-pills .motif-pill').forEach((btn) => {
          btn.addEventListener('click', () => {
            activeModalMotif = btn.dataset.motif;
            renderModalPreview();
          });
        });
      }

      function openProjectModal(projectId) {
        const modal = document.getElementById('project-modal');
        const deleteBtn = document.getElementById('btn-delete-project');
        const openLink = document.getElementById('proj-open-link');
        activeModalProjectId = projectId;

        if (projectId) {
          const proj = state.projects.find((p) => p.id === projectId);
          if (!proj) return;
          document.getElementById('modal-project-heading').textContent = "Fiche d'atelier · Édition";
          document.getElementById('proj-input-title').value = proj.title;
          document.getElementById('proj-input-year').value = proj.year;
          document.getElementById('proj-input-cat').value = proj.category;
          document.getElementById('proj-input-summary').value = proj.summary;
          document.getElementById('proj-input-desc').value = proj.description;
          document.getElementById('proj-input-stack').value = (proj.stack || []).join(', ');
          document.getElementById('proj-input-link').value = proj.link || '';
          activeModalMotif = proj.motif || 'prism';
          deleteBtn.style.display = 'inline-block';
          openLink.style.display = proj.link ? 'inline-block' : 'none';
          if (proj.link) openLink.href = proj.link;
        } else {
          document.getElementById('modal-project-heading').textContent = "Nouvelle fiche d'atelier";
          document.getElementById('proj-input-title').value = '';
          document.getElementById('proj-input-year').value = '2026';
          document.getElementById('proj-input-cat').value = 'Web Design';
          document.getElementById('proj-input-summary').value = '';
          document.getElementById('proj-input-desc').value = '';
          document.getElementById('proj-input-stack').value = 'HTML, CSS, JS';
          document.getElementById('proj-input-link').value = '';
          activeModalMotif = 'horizon';
          deleteBtn.style.display = 'none';
          openLink.style.display = 'none';
        }
        renderModalPreview();
        modal.classList.add('is-open');
      }

      function closeProjectModal() {
        document.getElementById('project-modal').classList.remove('is-open');
      }

      function saveProjectFromModal() {
        const title = document.getElementById('proj-input-title').value.trim() || 'Projet sans titre';
        const year = document.getElementById('proj-input-year').value.trim() || '2026';
        const category = document.getElementById('proj-input-cat').value.trim() || 'Atelier';
        const summary = document.getElementById('proj-input-summary').value.trim() || 'Nouvelle fiche ajoutée au carnet.';
        const description = document.getElementById('proj-input-desc').value.trim() || summary;
        const stack = document.getElementById('proj-input-stack').value.split(',').map((s) => s.trim()).filter(Boolean);
        const link = document.getElementById('proj-input-link').value.trim();

        if (activeModalProjectId) {
          const idx = state.projects.findIndex((p) => p.id === activeModalProjectId);
          if (idx !== -1) state.projects[idx] = { ...state.projects[idx], title, year, category, summary, description, stack, link, motif: activeModalMotif };
          showToast(`Projet « ${title} » mis à jour`);
        } else {
          const tilts = ['-1.9deg', '1.5deg', '-1.2deg', '1.8deg'];
          state.projects.push({ id: 'proj-' + Date.now(), title, year, category, summary, description, stack, link, motif: activeModalMotif, tilt: tilts[state.projects.length % tilts.length] });
          showToast(`Projet « ${title} » ajouté`);
        }

        saveState();
        closeProjectModal();
        renderCurrentSpread();
      }

      function deleteProjectFromModal() {
        if (!activeModalProjectId) return;
        state.projects = state.projects.filter((p) => p.id !== activeModalProjectId);
        saveState();
        closeProjectModal();
        renderCurrentSpread();
        showToast('Fiche projet retirée');
      }

      function init() {
        renderCuttingMatGrid();
        renderRulerScale();
        renderWireOBinding();
        renderCurrentSpread();

        new ResizeObserver(() => renderCuttingMatGrid()).observe(document.querySelector('.cutting-mat'));

        const coverLeaf = document.getElementById('cover-leaf');
        coverLeaf.addEventListener('click', () => { if (!state.isOpen) openNotebook(state.spread); });
        coverLeaf.addEventListener('keydown', (e) => {
          if (!state.isOpen && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            openNotebook(state.spread);
          }
        });

        document.getElementById('btn-close-notebook').addEventListener('click', closeNotebook);
        document.getElementById('btn-prev-spread').addEventListener('click', () => flipToSpread(state.spread - 1));
        document.getElementById('btn-next-spread').addEventListener('click', () => flipToSpread(state.spread + 1));
        document.querySelectorAll('.bookmark-tab').forEach((tab) => {
          tab.addEventListener('click', () => flipToSpread(Number(tab.dataset.tab)));
        });

        document.getElementById('btn-close-project-modal').addEventListener('click', closeProjectModal);
        document.getElementById('btn-save-project').addEventListener('click', saveProjectFromModal);
        document.getElementById('btn-delete-project').addEventListener('click', deleteProjectFromModal);
        document.getElementById('project-modal').addEventListener('click', (e) => { if (e.target.id === 'project-modal') closeProjectModal(); });

        // 2-click confirmation on discreet top-right Reset button
        const resetBtn = document.getElementById('btn-reset-studio');
        const resetLbl = document.getElementById('reset-btn-label');
        resetBtn.addEventListener('click', () => {
          if (!resetArmed) {
            resetArmed = true;
            resetBtn.classList.add('is-armed');
            resetLbl.textContent = 'Confirmer ?';
            clearTimeout(resetArmTimer);
            resetArmTimer = setTimeout(() => {
              resetArmed = false;
              resetBtn.classList.remove('is-armed');
              resetLbl.textContent = 'Réinitialiser';
            }, 3200);
          } else {
            clearTimeout(resetArmTimer);
            resetArmed = false;
            resetBtn.classList.remove('is-armed');
            resetLbl.textContent = 'Réinitialiser';
            localStorage.removeItem(STORAGE_KEY);
            state = clone(DEFAULT_STATE);
            saveState();
            renderCurrentSpread();
            showToast('Carnet réinitialisé aux valeurs d’origine');
          }
        });

        document.addEventListener('keydown', (e) => {
          const modalOpen = document.getElementById('project-modal').classList.contains('is-open');
          if (e.key === 'Escape') {
            if (modalOpen) { closeProjectModal(); return; }
            const active = document.activeElement;
            if (active && (active.isContentEditable || active.tagName === 'INPUT' || active.tagName === 'TEXTAREA')) {
              active.blur();
              return;
            }
            if (state.isOpen) closeNotebook();
            return;
          }
          const active = document.activeElement;
          if (active && (active.isContentEditable || active.tagName === 'INPUT' || active.tagName === 'TEXTAREA')) return;
          if (modalOpen) return;

          if (e.key === 'ArrowRight') {
            e.preventDefault();
            if (!state.isOpen) openNotebook(state.spread);
            else flipToSpread(state.spread + 1);
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            if (state.isOpen && state.spread > 1) flipToSpread(state.spread - 1);
          }
        });
      }

      init();
    })();