(function () {
  'use strict';

  const STORAGE_KEY = 'comonin_gate_ar_state_v1';
  const DATA = window.GATE_APP_DATA || { syllabus: [], pyqs: [], mocks: [] };

  const DEFAULT_STATE = {
    theme: 'light',
    activeTab: 'syllabus',
    activeTopicId: DATA.syllabus[0] ? DATA.syllabus[0].id : '',
    mindMapView: 'both', // 'svg' | 'tree' | 'both'
    syllabusGroup: 'ALL',
    syllabusSearch: '',
    mastery: {},       // { topicId: 'unstarted' | 'revising' | 'mastered' }
    topicNotes: {},    // { topicId: string }
    bookmarks: { topics: [], pyqs: [] },
    pyqAttempts: {},   // { qId: { answer, isCorrect } }
    pyqFilters: {
      yearFrom: 2016,
      yearTo: 2026,
      topic: 'ALL',
      type: 'ALL',
      marks: 'ALL',
      status: 'ALL',
      search: '',
      mode: 'list',    // 'list' | 'focus'
      shuffled: false,
      focusIndex: 0
    },
    mockHistory: []    // [{ id, title, date, mode, score, totalMarks, correct, incorrect, unattempted, durationUsedSec }]
  };

  let state = loadState();
  let pyqOrder = DATA.pyqs.map((q) => q.id);
  let pyqDrafts = {}; // unsaved selections before clicking Check Answer
  let activeKeypadTarget = null;

  // Ephemeral SVG Pan/Zoom state
  let mapTransform = { scale: 1, tx: 0, ty: 0, dragging: false, startX: 0, startY: 0 };
  let selectedMapNode = null;

  // Ephemeral Mock Test Runner state
  let mockSession = null;
  let mockTimerInterval = null;

  // ==================== INITIALIZATION ====================
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredCloneSafe(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        ...structuredCloneSafe(DEFAULT_STATE),
        ...parsed,
        bookmarks: { ...DEFAULT_STATE.bookmarks, ...(parsed.bookmarks || {}) },
        pyqFilters: { ...DEFAULT_STATE.pyqFilters, ...(parsed.pyqFilters || {}) }
      };
    } catch {
      return structuredCloneSafe(DEFAULT_STATE);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors in restricted file:// browsers
    }
    updateGlobalIndicators();
  }

  function structuredCloneSafe(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function registerServiceWorker() {
    if ('serviceWorker' in navigator && (location.protocol === 'http:' || location.protocol === 'https:')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getTopicById(id) {
    return DATA.syllabus.find((t) => t.id === id) || DATA.syllabus[0];
  }

  function getWeakTopicIds() {
    const weakSet = new Set();
    DATA.pyqs.forEach((q) => {
      const att = state.pyqAttempts[q.id];
      if (att && !att.isCorrect) {
        weakSet.add(q.topicId);
      }
    });
    return weakSet;
  }

  // ==================== THEME & TABS ====================
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const icon = document.getElementById('theme-icon');
    if (icon) icon.textContent = theme === 'dark' ? '☀️' : '🌙';
  }

  function switchTab(tabName) {
    state.activeTab = tabName;
    saveState();

    document.querySelectorAll('.tab-btn, .bottom-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    document.querySelectorAll('.tab-panel').forEach((panel) => {
      panel.classList.toggle('active', panel.id === 'tab-' + tabName);
    });

    if (tabName === 'syllabus') {
      renderSyllabusSidebar();
      renderTopicDetail();
    } else if (tabName === 'pyqs') {
      renderPyqSection();
    } else if (tabName === 'mock') {
      renderMockSection();
    }
  }

  function jumpToTopicInSyllabus(topicId) {
    state.activeTopicId = topicId;
    state.syllabusGroup = 'ALL';
    state.syllabusSearch = '';
    const searchInput = document.getElementById('syllabus-search');
    if (searchInput) searchInput.value = '';
    document.querySelectorAll('#syllabus-group-chips .chip').forEach((c) => {
      c.classList.toggle('active', c.dataset.group === 'ALL');
    });
    switchTab('syllabus');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function jumpToPyqsForTopic(topicId) {
    state.pyqFilters.topic = topicId;
    state.pyqFilters.yearFrom = 2016;
    state.pyqFilters.yearTo = 2026;
    state.pyqFilters.status = 'ALL';
    state.pyqFilters.focusIndex = 0;
    syncPyqFilterInputs();
    switchTab('pyqs');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateGlobalIndicators() {
    const badgePyq = document.getElementById('badge-pyq-count');
    if (badgePyq) badgePyq.textContent = DATA.pyqs.length;

    const weakIds = getWeakTopicIds();
    const weakEl = document.getElementById('weak-indicator');
    if (weakEl) {
      weakEl.textContent = weakIds.size;
      weakEl.classList.toggle('hidden', weakIds.size === 0);
    }
  }

  // ==================== TAB 1: SYLLABUS & MIND MAPS ====================
  function getFilteredSyllabusTopics() {
    const weakSet = getWeakTopicIds();
    const q = state.syllabusSearch.trim().toLowerCase();
    return DATA.syllabus.filter((t) => {
      if (state.syllabusGroup === 'WEAK' && !weakSet.has(t.id)) return false;
      if (state.syllabusGroup === 'BOOKMARK' && !state.bookmarks.topics.includes(t.id)) return false;
      if (['GA', 'Part A', 'Part B1'].includes(state.syllabusGroup) && t.group !== state.syllabusGroup) return false;
      if (!q) return true;
      const hay = [
        t.title,
        t.code,
        t.summary,
        ...(t.formulas || []),
        ...(t.sections || []).map((s) => s.heading + ' ' + s.bullets.join(' ')),
        JSON.stringify(t.mindMap || {})
      ].join(' ').toLowerCase();
      return hay.includes(q);
    });
  }

  function renderSyllabusSidebar() {
    const listEl = document.getElementById('topic-list');
    if (!listEl) return;

    const topics = getFilteredSyllabusTopics();
    const weakSet = getWeakTopicIds();

    if (!topics.length) {
      listEl.innerHTML = '<div class="muted small" style="padding:14px;">No syllabus modules match your filter.</div>';
      return;
    }

    if (!topics.some((t) => t.id === state.activeTopicId)) {
      state.activeTopicId = topics[0].id;
    }

    listEl.innerHTML = topics.map((t) => {
      const status = state.mastery[t.id] || 'unstarted';
      const pyqCount = DATA.pyqs.filter((p) => p.topicId === t.id).length;
      const isWeak = weakSet.has(t.id);
      const isBookmarked = state.bookmarks.topics.includes(t.id);
      return `
        <button class="topic-item ${t.id === state.activeTopicId ? 'active' : ''}" data-topic-id="${esc(t.id)}">
          <div class="topic-item-top">
            <span>
              <span class="topic-code-tag">${esc(t.code)}</span>
              <span class="muted">${esc(t.group)}</span>
            </span>
            <span style="display:inline-flex;align-items:center;gap:5px;">
              ${isWeak ? '<span title="Missed PYQ in this topic">⚠️</span>' : ''}
              ${isBookmarked ? '<span title="Bookmarked">🔖</span>' : ''}
              <span class="muted">${pyqCount} PYQs</span>
              <span class="status-dot ${esc(status)}" title="Status: ${esc(status)}"></span>
            </span>
          </div>
          <div class="topic-item-title">${esc(t.title)}</div>
        </button>
      `;
    }).join('');

    listEl.querySelectorAll('.topic-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeTopicId = btn.dataset.topicId;
        selectedMapNode = null;
        mapTransform = { scale: 1, tx: 0, ty: 0, dragging: false, startX: 0, startY: 0 };
        saveState();
        renderSyllabusSidebar();
        renderTopicDetail();
        document.getElementById('topic-sidebar').classList.remove('mobile-open');
      });
    });

    const active = getTopicById(state.activeTopicId);
    const mobLbl = document.getElementById('mobile-active-topic-label');
    if (mobLbl && active) mobLbl.textContent = active.code;
  }

  function renderTopicDetail() {
    const container = document.getElementById('topic-detail-container');
    if (!container) return;
    const topic = getTopicById(state.activeTopicId);
    if (!topic) return;

    const status = state.mastery[topic.id] || 'unstarted';
    const isBookmarked = state.bookmarks.topics.includes(topic.id);
    const topicPyqs = DATA.pyqs.filter((q) => q.topicId === topic.id);
    const weakSet = getWeakTopicIds();
    const noteVal = state.topicNotes[topic.id] || '';

    const showSvg = state.mindMapView === 'svg' || state.mindMapView === 'both';
    const showTree = state.mindMapView === 'tree' || state.mindMapView === 'both';

    container.innerHTML = `
      <div class="topic-card">
        <div class="topic-hero-head">
          <div>
            <div class="topic-hero-badges">
              <span class="pill pill-accent">${esc(topic.group)} • ${esc(topic.code)}</span>
              <span class="pill">${esc(topic.weightageHint)}</span>
              ${weakSet.has(topic.id) ? '<span class="pill pill-danger">⚠️ Weak Topic Flagged</span>' : ''}
            </div>
            <h1 class="topic-hero-title">${esc(topic.title)}</h1>
            <p class="muted" style="margin:0;line-height:1.5;">${esc(topic.summary)}</p>
          </div>
        </div>

        <div class="topic-controls-bar">
          <div class="mastery-pills" role="group" aria-label="Mastery status">
            <button class="mastery-btn ${status === 'unstarted' ? 'active' : ''}" data-status="unstarted">To Study</button>
            <button class="mastery-btn ${status === 'revising' ? 'active' : ''}" data-status="revising">Revising</button>
            <button class="mastery-btn ${status === 'mastered' ? 'active' : ''}" data-status="mastered">Mastered ✓</button>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <button class="btn-secondary btn-sm" id="btn-bookmark-topic">
              ${isBookmarked ? '🔖 Saved' : '📑 Save Topic'}
            </button>
            <button class="btn-primary btn-sm" id="btn-practice-topic-pyqs">
              Practice ${topicPyqs.length} Topic PYQs →
            </button>
          </div>
        </div>
      </div>

      <!-- MIND MAP CARD -->
      <div class="topic-card">
        <div class="mindmap-header">
          <div>
            <h2 style="margin:0;font-size:1.12rem;">🧠 Memory Mind Map</h2>
            <span class="muted small">Click any node for memory hooks, drag to pan, zoom or switch to collapsible tree.</span>
          </div>
          <div class="mindmap-toolbar">
            <button class="chip ${state.mindMapView === 'svg' ? 'active' : ''}" data-mmview="svg">Visual SVG</button>
            <button class="chip ${state.mindMapView === 'tree' ? 'active' : ''}" data-mmview="tree">Study Tree</button>
            <button class="chip ${state.mindMapView === 'both' ? 'active' : ''}" data-mmview="both">Both</button>
            ${showSvg ? '<button class="btn-secondary btn-sm" id="btn-expand-mindmap">⛶ Fullscreen</button>' : ''}
          </div>
        </div>

        ${showSvg ? `
          <div style="display:flex;gap:6px;margin-bottom:8px;flex-wrap:wrap;">
            <button class="btn-secondary btn-sm" id="mm-zoom-in">+ Zoom In</button>
            <button class="btn-secondary btn-sm" id="mm-zoom-out">− Zoom Out</button>
            <button class="btn-secondary btn-sm" id="mm-reset">⟲ Reset View</button>
          </div>
          <div class="svg-map-viewport" id="svg-map-viewport"></div>
          <div class="map-inspector" id="map-inspector">
            <div>
              <strong>💡 Node Inspector:</strong>
              <span class="muted small">Tap any branch or memory node on the mind map above to inspect formulas &amp; cues.</span>
            </div>
          </div>
        ` : ''}

        ${showTree ? renderCollapsibleTreeHtml(topic.mindMap) : ''}
      </div>

      <!-- HIGH-YIELD CONCEPTS & FORMULAS -->
      <div class="topic-card">
        <h2 style="margin:0 0 6px;font-size:1.12rem;">📘 High-Yield Exam Notes &amp; Standards</h2>
        ${(topic.sections || []).map((sec) => `
          <div class="notes-section">
            <h3>${esc(sec.heading)}</h3>
            <ul>
              ${sec.bullets.map((b) => `<li>${b}</li>`).join('')}
            </ul>
          </div>
        `).join('')}

        <div class="callout-grid">
          <div class="callout callout-formula">
            <h4>📐 Key Formulas &amp; Rules</h4>
            <ul>
              ${(topic.formulas || []).map((f) => `<li><code>${esc(f)}</code></li>`).join('')}
            </ul>
          </div>
          <div class="callout callout-trap">
            <h4>⚠️ Common GATE Traps</h4>
            <ul>
              ${(topic.examTraps || []).map((tr) => `<li>${esc(tr)}</li>`).join('')}
            </ul>
          </div>
        </div>

        <div class="personal-note-box">
          <label for="topic-personal-note" style="font-weight:700;font-size:0.88rem;">📝 My Personal Revision Notes (auto-saved locally)</label>
          <textarea id="topic-personal-note" placeholder="Write mnemonics, IS code numbers, or personal reminders for this topic...">${esc(noteVal)}</textarea>
        </div>
      </div>
    `;

    // Wire topic actions
    container.querySelectorAll('.mastery-btn').forEach((b) => {
      b.addEventListener('click', () => {
        state.mastery[topic.id] = b.dataset.status;
        saveState();
        renderSyllabusSidebar();
        renderTopicDetail();
      });
    });

    document.getElementById('btn-bookmark-topic').addEventListener('click', () => {
      const idx = state.bookmarks.topics.indexOf(topic.id);
      if (idx >= 0) state.bookmarks.topics.splice(idx, 1);
      else state.bookmarks.topics.push(topic.id);
      saveState();
      renderSyllabusSidebar();
      renderTopicDetail();
    });

    document.getElementById('btn-practice-topic-pyqs').addEventListener('click', () => {
      jumpToPyqsForTopic(topic.id);
    });

    container.querySelectorAll('[data-mmview]').forEach((b) => {
      b.addEventListener('click', () => {
        state.mindMapView = b.dataset.mmview;
        saveState();
        renderTopicDetail();
      });
    });

    if (showSvg) {
      const viewport = document.getElementById('svg-map-viewport');
      mountInteractiveSvgMindMap(viewport, topic.mindMap, document.getElementById('map-inspector'));

      document.getElementById('mm-zoom-in').addEventListener('click', () => {
        mapTransform.scale = Math.min(2.4, +(mapTransform.scale + 0.18).toFixed(2));
        applySvgTransform(viewport);
      });
      document.getElementById('mm-zoom-out').addEventListener('click', () => {
        mapTransform.scale = Math.max(0.55, +(mapTransform.scale - 0.18).toFixed(2));
        applySvgTransform(viewport);
      });
      document.getElementById('mm-reset').addEventListener('click', () => {
        mapTransform = { scale: 1, tx: 0, ty: 0, dragging: false, startX: 0, startY: 0 };
        applySvgTransform(viewport);
      });
      document.getElementById('btn-expand-mindmap').addEventListener('click', () => {
        openMindMapFullscreenModal(topic);
      });
    }

    if (showTree) {
      wireTreeEvents(container);
    }

    const noteArea = document.getElementById('topic-personal-note');
    noteArea.addEventListener('input', () => {
      state.topicNotes[topic.id] = noteArea.value;
      saveState();
    });
  }

  function renderCollapsibleTreeHtml(mindMap) {
    if (!mindMap || !mindMap.branches) return '';
    return `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:14px;gap:8px;flex-wrap:wrap;">
        <span class="pill pill-accent">🌳 Interactive Study Tree</span>
        <div style="display:flex;gap:6px;">
          <button class="btn-secondary btn-sm" id="tree-expand-all">Expand All</button>
          <button class="btn-secondary btn-sm" id="tree-collapse-all">Collapse All</button>
        </div>
      </div>
      <div class="tree-grid">
        ${mindMap.branches.map((br) => `
          <div class="tree-branch" data-branch-id="${esc(br.id)}">
            <button class="tree-branch-head" type="button">
              <div>
                <div class="tree-branch-title">${esc(br.title)}</div>
                <div class="tree-branch-hook">Hook: ${esc(br.hook)}</div>
              </div>
              <span class="tree-chevron">▾</span>
            </button>
            <div class="tree-nodes">
              ${br.nodes.map((nd) => `
                <div class="tree-leaf">
                  <div class="tree-leaf-title">${esc(nd.label)}</div>
                  <div class="muted">${esc(nd.detail)}</div>
                  ${nd.formula ? `<span class="tree-leaf-formula">${esc(nd.formula)}</span>` : ''}
                </div>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function wireTreeEvents(scopeEl) {
    scopeEl.querySelectorAll('.tree-branch-head').forEach((btn) => {
      btn.addEventListener('click', () => {
        const body = btn.nextElementSibling;
        const chev = btn.querySelector('.tree-chevron');
        const hidden = body.classList.toggle('hidden');
        if (chev) chev.textContent = hidden ? '▸' : '▾';
      });
    });
    const exp = scopeEl.querySelector('#tree-expand-all');
    const col = scopeEl.querySelector('#tree-collapse-all');
    if (exp) {
      exp.addEventListener('click', () => {
        scopeEl.querySelectorAll('.tree-nodes').forEach((el) => el.classList.remove('hidden'));
        scopeEl.querySelectorAll('.tree-chevron').forEach((c) => (c.textContent = '▾'));
      });
    }
    if (col) {
      col.addEventListener('click', () => {
        scopeEl.querySelectorAll('.tree-nodes').forEach((el) => el.classList.add('hidden'));
        scopeEl.querySelectorAll('.tree-chevron').forEach((c) => (c.textContent = '▸'));
      });
    }
  }

  function buildMindMapSvgMarkup(mindMap) {
    const branches = mindMap.branches || [];
    const palette = ['#1d4ed8', '#c2410c', '#0f766e', '#7c3aed', '#b45309'];

    let totalLeaves = 0;
    branches.forEach((b) => {
      totalLeaves += Math.max(1, (b.nodes || []).length);
    });

    const rowGap = 62;
    const topPad = 36;
    const svgHeight = Math.max(360, topPad * 2 + totalLeaves * rowGap);
    const svgWidth = 960;
    const rootX = 28;
    const rootW = 186;
    const rootH = 62;
    const rootY = svgHeight / 2 - rootH / 2;

    const branchX = 290;
    const branchW = 240;
    const branchH = 56;

    const leafX = 615;
    const leafW = 315;
    const leafH = 48;

    let paths = '';
    let nodes = '';
    let leafRowCursor = 0;

    branches.forEach((br, bIdx) => {
      const color = palette[bIdx % palette.length];
      const leafCount = Math.max(1, (br.nodes || []).length);
      const startRow = leafRowCursor;
      const endRow = leafRowCursor + leafCount - 1;
      const brCenterY = topPad + ((startRow + endRow) / 2) * rowGap + leafH / 2;
      const brY = brCenterY - branchH / 2;

      // Root to branch bezier
      const rStartX = rootX + rootW;
      const rStartY = rootY + rootH / 2;
      const bEndX = branchX;
      const bEndY = brCenterY;
      const ctrl1 = (rStartX + bEndX) / 2;
      paths += `<path d="M ${rStartX} ${rStartY} C ${ctrl1} ${rStartY}, ${ctrl1} ${bEndY}, ${bEndX} ${bEndY}" fill="none" stroke="${color}" stroke-width="2.6" stroke-opacity="0.68"/>`;

      // Branch rect
      nodes += `
        <g class="map-node-group" data-node-type="branch" data-branch-idx="${bIdx}">
          <rect x="${branchX}" y="${brY}" width="${branchW}" height="${branchH}" rx="11" fill="var(--surface)" stroke="${color}" stroke-width="2"/>
          <rect x="${branchX}" y="${brY}" width="8" height="${branchH}" rx="4" fill="${color}"/>
          <text x="${branchX + 18}" y="${brY + 23}" fill="var(--text)" font-size="13" font-weight="700">${esc(truncate(br.title, 28))}</text>
          <text x="${branchX + 18}" y="${brY + 41}" fill="${color}" font-size="10.5" font-weight="600">${esc(truncate(br.hook, 34))}</text>
        </g>
      `;

      (br.nodes || []).forEach((nd, lIdx) => {
        const lY = topPad + leafRowCursor * rowGap;
        const lCenterY = lY + leafH / 2;
        const bOutX = branchX + branchW;
        const ctrl2 = (bOutX + leafX) / 2;
        paths += `<path d="M ${bOutX} ${brCenterY} C ${ctrl2} ${brCenterY}, ${ctrl2} ${lCenterY}, ${leafX} ${lCenterY}" fill="none" stroke="${color}" stroke-width="1.8" stroke-dasharray="4 2" stroke-opacity="0.6"/>`;

        nodes += `
          <g class="map-node-group" data-node-type="leaf" data-branch-idx="${bIdx}" data-leaf-idx="${lIdx}">
            <rect x="${leafX}" y="${lY}" width="${leafW}" height="${leafH}" rx="9" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>
            <circle cx="${leafX + 14}" cy="${lCenterY}" r="4.5" fill="${color}"/>
            <text x="${leafX + 26}" y="${lY + 21}" fill="var(--text)" font-size="12" font-weight="700">${esc(truncate(nd.label, 38))}</text>
            <text x="${leafX + 26}" y="${lY + 37}" fill="var(--text-muted)" font-size="10.5">${esc(truncate(nd.formula || nd.detail, 44))}</text>
          </g>
        `;
        leafRowCursor += 1;
      });
    });

    // Root Node
    nodes += `
      <g class="map-node-group" data-node-type="root">
        <rect x="${rootX}" y="${rootY}" width="${rootW}" height="${rootH}" rx="13" fill="${mindMap.color || '#1d4ed8'}" stroke="#ffffff" stroke-width="2"/>
        <text x="${rootX + rootW / 2}" y="${rootY + 27}" text-anchor="middle" fill="#ffffff" font-size="13.5" font-weight="800">${esc(truncate(mindMap.root, 22))}</text>
        <text x="${rootX + rootW / 2}" y="${rootY + 46}" text-anchor="middle" fill="rgba(255,255,255,0.85)" font-size="10.5">Tap any node to inspect</text>
      </g>
    `;

    return `
      <svg class="svg-map-canvas" viewBox="0 0 ${svgWidth} ${svgHeight}" xmlns="http://www.w3.org/2000/svg">
        <g class="svg-pan-zoom-layer" transform="translate(${mapTransform.tx}, ${mapTransform.ty}) scale(${mapTransform.scale})">
          ${paths}
          ${nodes}
        </g>
      </svg>
    `;
  }

  function truncate(str, max) {
    const s = String(str || '');
    return s.length > max ? s.slice(0, max - 1) + '…' : s;
  }

  function applySvgTransform(viewport) {
    const layer = viewport.querySelector('.svg-pan-zoom-layer');
    if (layer) {
      layer.setAttribute('transform', `translate(${mapTransform.tx}, ${mapTransform.ty}) scale(${mapTransform.scale})`);
    }
  }

  function mountInteractiveSvgMindMap(viewport, mindMap, inspectorEl) {
    viewport.innerHTML = buildMindMapSvgMarkup(mindMap);

    // Drag to pan
    viewport.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.map-node-group')) return;
      mapTransform.dragging = true;
      mapTransform.startX = e.clientX - mapTransform.tx;
      mapTransform.startY = e.clientY - mapTransform.ty;
      viewport.setPointerCapture(e.pointerId);
    });

    viewport.addEventListener('pointermove', (e) => {
      if (!mapTransform.dragging) return;
      mapTransform.tx = e.clientX - mapTransform.startX;
      mapTransform.ty = e.clientY - mapTransform.startY;
      applySvgTransform(viewport);
    });

    viewport.addEventListener('pointerup', () => {
      mapTransform.dragging = false;
    });

    viewport.addEventListener('wheel', (e) => {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.12 : -0.12;
      mapTransform.scale = Math.min(2.5, Math.max(0.5, +(mapTransform.scale + delta).toFixed(2)));
      applySvgTransform(viewport);
    }, { passive: false });

    // Node clicks
    viewport.querySelectorAll('.map-node-group').forEach((g) => {
      g.addEventListener('click', (e) => {
        e.stopPropagation();
        const type = g.dataset.nodeType;
        if (type === 'root') {
          inspectorEl.innerHTML = `<div><strong>🧭 ${esc(mindMap.root)}</strong> — <span class="muted">${mindMap.branches.length} core memory branches. Click any branch or sub-node to view its recall cue!</span></div>`;
          return;
        }
        const bIdx = Number(g.dataset.branchIdx);
        const br = mindMap.branches[bIdx];
        if (!br) return;
        if (type === 'branch') {
          inspectorEl.innerHTML = `
            <div>
              <strong>🌿 ${esc(br.title)}</strong>
              <div class="small" style="margin-top:3px;"><strong>Memory Hook:</strong> ${esc(br.hook)}</div>
            </div>
            <span class="pill pill-accent">${br.nodes.length} concepts</span>
          `;
        } else {
          const lIdx = Number(g.dataset.leafIdx);
          const nd = br.nodes[lIdx];
          if (!nd) return;
          inspectorEl.innerHTML = `
            <div>
              <strong>📌 ${esc(nd.label)}</strong> <span class="muted small">(${esc(br.title)})</span>
              <div class="small" style="margin-top:4px;">${esc(nd.detail)}</div>
            </div>
            ${nd.formula ? `<code>${esc(nd.formula)}</code>` : ''}
          `;
        }
      });
    });
  }

  function openMindMapFullscreenModal(topic) {
    const modal = document.getElementById('mindmap-modal');
    const title = document.getElementById('mindmap-modal-title');
    const body = document.getElementById('mindmap-modal-body');
    title.textContent = `${topic.code} — ${topic.title} (Mind Map)`;
    body.innerHTML = `
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn-secondary btn-sm" id="modal-mm-in">+ Zoom In</button>
        <button class="btn-secondary btn-sm" id="modal-mm-out">− Zoom Out</button>
        <button class="btn-secondary btn-sm" id="modal-mm-reset">⟲ Reset View</button>
      </div>
      <div class="svg-map-viewport fullscreen-map" id="modal-svg-viewport"></div>
      <div class="map-inspector" id="modal-map-inspector">
        <span class="muted small">Click any branch or concept node to inspect memory cues.</span>
      </div>
    `;
    modal.classList.remove('hidden');
    const vp = document.getElementById('modal-svg-viewport');
    mountInteractiveSvgMindMap(vp, topic.mindMap, document.getElementById('modal-map-inspector'));
    document.getElementById('modal-mm-in').onclick = () => {
      mapTransform.scale = Math.min(2.5, +(mapTransform.scale + 0.18).toFixed(2));
      applySvgTransform(vp);
    };
    document.getElementById('modal-mm-out').onclick = () => {
      mapTransform.scale = Math.max(0.5, +(mapTransform.scale - 0.18).toFixed(2));
      applySvgTransform(vp);
    };
    document.getElementById('modal-mm-reset').onclick = () => {
      mapTransform = { scale: 1, tx: 0, ty: 0, dragging: false, startX: 0, startY: 0 };
      applySvgTransform(vp);
    };
  }

  // ==================== TAB 2: 10-YEAR PYQs (2016–2026) ====================
  function initPyqControls() {
    const years = [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];
    const fromSel = document.getElementById('pyq-year-from');
    const toSel = document.getElementById('pyq-year-to');
    if (fromSel && toSel) {
      fromSel.innerHTML = years.map((y) => `<option value="${y}">${y}</option>`).join('');
      toSel.innerHTML = years.map((y) => `<option value="${y}">${y}</option>`).join('');
    }

    const topicSel = document.getElementById('pyq-topic-filter');
    if (topicSel) {
      const grouped = ['GA', 'Part A', 'Part B1'];
      let opts = '<option value="ALL">All Sections &amp; Topics</option>';
      opts += '<option value="GROUP:GA">Section: General Aptitude (All GA)</option>';
      opts += '<option value="GROUP:Part A">Section: Part A Common Core (All Part A)</option>';
      opts += '<option value="GROUP:Part B1">Section: Part B1 Architecture (All Part B1)</option>';
      grouped.forEach((grp) => {
        opts += `<optgroup label="${esc(grp)}">`;
        DATA.syllabus.filter((t) => t.group === grp).forEach((t) => {
          opts += `<option value="${esc(t.id)}">${esc(t.code)} — ${esc(t.title)}</option>`;
        });
        opts += '</optgroup>';
      });
      topicSel.innerHTML = opts;
    }

    syncPyqFilterInputs();
  }

  function syncPyqFilterInputs() {
    const f = state.pyqFilters;
    const setVal = (id, v) => {
      const el = document.getElementById(id);
      if (el) el.value = v;
    };
    setVal('pyq-year-from', f.yearFrom);
    setVal('pyq-year-to', f.yearTo);
    setVal('pyq-topic-filter', f.topic);
    setVal('pyq-type-filter', f.type);
    setVal('pyq-marks-filter', f.marks);
    setVal('pyq-status-filter', f.status);
    setVal('pyq-search', f.search);

    const lbl = document.getElementById('year-range-label');
    if (lbl) lbl.textContent = `${f.yearFrom} – ${f.yearTo}`;

    document.querySelectorAll('.preset-chip').forEach((btn) => {
      const match = Number(btn.dataset.from) === Number(f.yearFrom) && Number(btn.dataset.to) === Number(f.yearTo);
      btn.classList.toggle('active', match);
    });

    const listBtn = document.getElementById('pyq-mode-list');
    const focusBtn = document.getElementById('pyq-mode-focus');
    if (listBtn) listBtn.classList.toggle('active', f.mode === 'list');
    if (focusBtn) focusBtn.classList.toggle('active', f.mode === 'focus');
  }

  function getFilteredPyqs() {
    const f = state.pyqFilters;
    const kw = (f.search || '').trim().toLowerCase();
    const mapById = new Map(DATA.pyqs.map((q) => [q.id, q]));

    return pyqOrder
      .map((id) => mapById.get(id))
      .filter(Boolean)
      .filter((q) => {
        if (q.year < Number(f.yearFrom) || q.year > Number(f.yearTo)) return false;
        if (f.topic !== 'ALL') {
          if (f.topic.startsWith('GROUP:')) {
            const grp = f.topic.slice(6);
            if (q.section !== grp) return false;
          } else if (q.topicId !== f.topic) {
            return false;
          }
        }
        if (f.type !== 'ALL' && q.type !== f.type) return false;
        if (f.marks !== 'ALL' && String(q.marks) !== String(f.marks)) return false;

        const att = state.pyqAttempts[q.id];
        if (f.status === 'UNATTEMPTED' && att) return false;
        if (f.status === 'INCORRECT' && (!att || att.isCorrect)) return false;
        if (f.status === 'BOOKMARKED' && !state.bookmarks.pyqs.includes(q.id)) return false;

        if (kw) {
          const hay = [q.question, q.explanation, q.revisitLabel, String(q.year), ...(q.options || [])].join(' ').toLowerCase();
          if (!hay.includes(kw)) return false;
        }
        return true;
      });
  }

  function evaluateAnswer(q, userResponse) {
    if (q.type === 'MCQ') {
      return Number(userResponse) === Number(q.answer);
    }
    if (q.type === 'MSQ') {
      if (!Array.isArray(userResponse) || !userResponse.length) return false;
      const a = [...userResponse].map(Number).sort((x, y) => x - y);
      const b = [...q.answer].map(Number).sort((x, y) => x - y);
      return a.length === b.length && a.every((val, i) => val === b[i]);
    }
    if (q.type === 'NAT') {
      const num = Number(userResponse);
      if (userResponse === '' || userResponse === null || userResponse === undefined || Number.isNaN(num)) return false;
      const [minVal, maxVal] = q.answerRange;
      return num >= minVal && num <= maxVal;
    }
    return false;
  }

  function formatOfficialAnswer(q) {
    const letters = ['A', 'B', 'C', 'D', 'E'];
    if (q.type === 'MCQ') {
      return `(${letters[q.answer]}) ${q.options[q.answer]}`;
    }
    if (q.type === 'MSQ') {
      return q.answer.map((idx) => `(${letters[idx]}) ${q.options[idx]}`).join(' ; ');
    }
    const [minVal, maxVal] = q.answerRange;
    const unitStr = q.unit ? ` ${q.unit}` : '';
    if (minVal === maxVal) return `${q.exactAnswer ?? minVal}${unitStr}`;
    return `${q.exactAnswer ?? minVal}${unitStr} (Official range: ${minVal} to ${maxVal})`;
  }

  function renderPyqStatsStrip() {
    const strip = document.getElementById('pyq-stats-strip');
    if (!strip) return;
    const total = DATA.pyqs.length;
    const attempts = Object.values(state.pyqAttempts);
    const solved = attempts.length;
    const correct = attempts.filter((a) => a.isCorrect).length;
    const acc = solved ? Math.round((correct / solved) * 100) : 0;

    strip.innerHTML = `
      <div class="stat-box"><div class="stat-val">${total}</div><div class="stat-lbl">Total PYQs</div></div>
      <div class="stat-box"><div class="stat-val">${solved}</div><div class="stat-lbl">Attempted</div></div>
      <div class="stat-box"><div class="stat-val">${correct}</div><div class="stat-lbl">Correct</div></div>
      <div class="stat-box"><div class="stat-val">${acc}%</div><div class="stat-lbl">Accuracy</div></div>
    `;
  }

  function renderPyqSection() {
    renderPyqStatsStrip();
    syncPyqFilterInputs();

    const filtered = getFilteredPyqs();
    const countEl = document.getElementById('pyq-match-count');
    if (countEl) {
      countEl.textContent = `Showing ${filtered.length} of ${DATA.pyqs.length} questions (${state.pyqFilters.yearFrom}–${state.pyqFilters.yearTo})`;
    }

    const container = document.getElementById('pyq-list-container');
    if (!container) return;

    if (!filtered.length) {
      container.innerHTML = `
        <div class="q-card" style="text-align:center;padding:34px 18px;">
          <h3>No questions match your current filters</h3>
          <p class="muted">Try widening the year range or clearing the keyword/status filter.</p>
          <button class="btn-primary" id="empty-reset-pyqs">Reset All PYQ Filters</button>
        </div>
      `;
      document.getElementById('empty-reset-pyqs').onclick = resetPyqFilters;
      return;
    }

    if (state.pyqFilters.mode === 'focus') {
      if (state.pyqFilters.focusIndex >= filtered.length) state.pyqFilters.focusIndex = 0;
      const idx = state.pyqFilters.focusIndex;
      const q = filtered[idx];
      container.innerHTML = `
        <div class="question-feed">
          ${renderInteractiveQuestionCard(q, idx + 1, filtered.length, 'pyq')}
        </div>
        <div class="focus-nav-bar">
          <button class="btn-secondary" id="focus-prev" ${idx === 0 ? 'disabled' : ''}>← Previous Question</button>
          <span class="muted small">Question ${idx + 1} of ${filtered.length}</span>
          <button class="btn-primary" id="focus-next" ${idx >= filtered.length - 1 ? 'disabled' : ''}>Next Question →</button>
        </div>
      `;
      wireQuestionCardEvents(container, 'pyq');
      const prevBtn = document.getElementById('focus-prev');
      const nextBtn = document.getElementById('focus-next');
      if (prevBtn) prevBtn.onclick = () => { state.pyqFilters.focusIndex = Math.max(0, idx - 1); saveState(); renderPyqSection(); };
      if (nextBtn) nextBtn.onclick = () => { state.pyqFilters.focusIndex = Math.min(filtered.length - 1, idx + 1); saveState(); renderPyqSection(); };
    } else {
      container.innerHTML = `<div class="question-feed">${filtered.map((q, i) => renderInteractiveQuestionCard(q, i + 1, filtered.length, 'pyq')).join('')}</div>`;
      wireQuestionCardEvents(container, 'pyq');
    }
  }

  function renderInteractiveQuestionCard(q, displayIndex, totalCount, contextMode, customState) {
    const attempt = customState || state.pyqAttempts[q.id];
    const isChecked = Boolean(attempt);
    const draft = isChecked ? attempt.answer : pyqDrafts[q.id];
    const isBookmarked = state.bookmarks.pyqs.includes(q.id);
    const letters = ['A', 'B', 'C', 'D', 'E'];

    const typeHint = q.type === 'MSQ'
      ? 'MSQ • Select ALL correct options'
      : q.type === 'NAT'
      ? `NAT • Enter numeric value${q.unit ? ' (' + q.unit + ')' : ''}`
      : 'MCQ • Single choice';

    let inputHtml = '';
    if (q.type === 'MCQ' || q.type === 'MSQ') {
      inputHtml = `<div class="options-list">
        ${q.options.map((opt, idx) => {
          const isSelected = q.type === 'MCQ'
            ? Number(draft) === idx
            : Array.isArray(draft) && draft.includes(idx);
          let stateClass = isSelected ? 'selected' : '';
          if (isChecked) {
            const isAns = q.type === 'MCQ' ? Number(q.answer) === idx : q.answer.includes(idx);
            if (isAns) stateClass = 'correct';
            else if (isSelected && !isAns) stateClass = 'wrong';
          }
          return `
            <button type="button" class="option-item ${stateClass}" data-qid="${esc(q.id)}" data-opt="${idx}" ${isChecked ? 'disabled' : ''}>
              <span class="opt-key">${letters[idx]}</span>
              <span>${esc(opt)}</span>
            </button>
          `;
        }).join('')}
      </div>`;
    } else {
      const val = draft !== undefined && draft !== null ? draft : '';
      inputHtml = `
        <div class="nat-box">
          <input type="text" inputmode="decimal" class="nat-input" id="nat-${esc(q.id)}" data-qid="${esc(q.id)}" value="${esc(val)}" placeholder="Type numeric answer..." ${isChecked ? 'disabled' : ''} />
          ${q.unit ? `<span class="muted small">Unit: <strong>${esc(q.unit)}</strong></span>` : ''}
          ${!isChecked ? `<button type="button" class="btn-secondary btn-sm toggle-keypad" data-qid="${esc(q.id)}">⌨ Keypad</button>` : ''}
        </div>
        <div class="nat-keypad ${activeKeypadTarget === q.id && !isChecked ? '' : 'hidden'}" id="keypad-${esc(q.id)}">
          ${['7','8','9','⌫','4','5','6','C','1','2','3','-','0','.'].map((k) => `<button type="button" class="keypad-btn" data-qid="${esc(q.id)}" data-key="${k}">${k}</button>`).join('')}
        </div>
      `;
    }

    let feedbackHtml = '';
    if (isChecked) {
      feedbackHtml = `
        <div class="feedback-panel ${attempt.isCorrect ? 'is-correct' : 'is-wrong'}">
          <div class="feedback-verdict">
            <span>${attempt.isCorrect ? '✅ Correct!' : '❌ Incorrect'}</span>
            <span class="small">Official Answer: <strong>${esc(formatOfficialAnswer(q))}</strong></span>
          </div>
          <div class="feedback-explanation">${esc(q.explanation)}</div>
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;">
            <button type="button" class="revisit-btn" data-revisit="${esc(q.topicId)}">
              🧭 Revisit Topic: ${esc(q.revisitLabel || q.topicId)} →
            </button>
            ${contextMode === 'pyq' ? `<button type="button" class="btn-ghost btn-sm retry-q-btn" data-qid="${esc(q.id)}">↺ Retry Question</button>` : ''}
          </div>
        </div>
      `;
    }

    return `
      <article class="q-card" data-qcard="${esc(q.id)}">
        <div class="q-card-head">
          <div class="q-meta-pills">
            ${q.year ? `<span class="year-badge">GATE ${esc(q.year)}</span>` : ''}
            <span class="pill pill-accent">${esc(q.section)}</span>
            <span class="pill">${esc(q.type)} • ${esc(q.marks)}M</span>
            <span class="muted small">#${displayIndex}${totalCount ? '/' + totalCount : ''}</span>
          </div>
          <div style="display:flex;align-items:center;gap:6px;">
            <span class="muted small hide-xs">${esc(typeHint)}</span>
            ${contextMode === 'pyq' ? `
              <button type="button" class="icon-pill btn-sm bookmark-q-btn" data-qid="${esc(q.id)}" title="Bookmark Question">
                ${isBookmarked ? '🔖' : '📑'}
              </button>
            ` : ''}
          </div>
        </div>

        <div class="q-body">${esc(q.question)}</div>
        ${q.svgDiagram ? q.svgDiagram : ''}
        ${inputHtml}

        ${!isChecked ? `
          <div class="q-actions-row">
            <span class="muted small">${esc(typeHint)}</span>
            <div style="display:flex;gap:8px;">
              <button type="button" class="btn-ghost btn-sm clear-q-btn" data-qid="${esc(q.id)}">Clear</button>
              <button type="button" class="btn-primary btn-sm check-q-btn" data-qid="${esc(q.id)}">Check Answer</button>
            </div>
          </div>
        ` : ''}

        ${feedbackHtml}
      </article>
    `;
  }

  function wireQuestionCardEvents(container, mode) {
    const questionList = mode === 'pyq'
      ? DATA.pyqs
      : (mockSession ? mockSession.exam.questions : []);

    container.querySelectorAll('.option-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = btn.dataset.qid;
        const opt = Number(btn.dataset.opt);
        const q = questionList.find((item) => item.id === qid);
        if (!q) return;

        if (q.type === 'MCQ') {
          pyqDrafts[qid] = opt;
        } else if (q.type === 'MSQ') {
          const cur = Array.isArray(pyqDrafts[qid]) ? [...pyqDrafts[qid]] : [];
          const i = cur.indexOf(opt);
          if (i >= 0) cur.splice(i, 1);
          else cur.push(opt);
          pyqDrafts[qid] = cur;
        }
        refreshSingleQuestionCard(container, q, mode);
      });
    });

    container.querySelectorAll('.nat-input').forEach((inp) => {
      inp.addEventListener('input', () => {
        pyqDrafts[inp.dataset.qid] = inp.value;
      });
    });

    container.querySelectorAll('.toggle-keypad').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = btn.dataset.qid;
        activeKeypadTarget = activeKeypadTarget === qid ? null : qid;
        const kp = container.querySelector(`#keypad-${CSS.escape(qid)}`);
        if (kp) kp.classList.toggle('hidden', activeKeypadTarget !== qid);
      });
    });

    container.querySelectorAll('.keypad-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = btn.dataset.qid;
        const key = btn.dataset.key;
        let cur = String(pyqDrafts[qid] ?? '');
        if (key === 'C') cur = '';
        else if (key === '⌫') cur = cur.slice(0, -1);
        else if (key === '-') cur = cur.startsWith('-') ? cur.slice(1) : '-' + cur;
        else if (key === '.' && cur.includes('.')) return;
        else cur += key;
        pyqDrafts[qid] = cur;
        const inp = container.querySelector(`#nat-${CSS.escape(qid)}`);
        if (inp) inp.value = cur;
      });
    });

    container.querySelectorAll('.clear-q-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = btn.dataset.qid;
        delete pyqDrafts[qid];
        const q = questionList.find((item) => item.id === qid);
        if (q) refreshSingleQuestionCard(container, q, mode);
      });
    });

    container.querySelectorAll('.check-q-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = btn.dataset.qid;
        const q = questionList.find((item) => item.id === qid);
        if (!q) return;
        const draft = pyqDrafts[qid];
        const hasResp = q.type === 'MSQ'
          ? Array.isArray(draft) && draft.length > 0
          : draft !== undefined && draft !== null && String(draft).trim() !== '';
        if (!hasResp) {
          alert('Please select an option or enter a numeric value before checking.');
          return;
        }
        const isCorrect = evaluateAnswer(q, draft);
        if (mode === 'pyq') {
          state.pyqAttempts[qid] = { answer: draft, isCorrect };
          saveState();
          renderPyqStatsStrip();
        } else if (mode === 'mock-practice' && mockSession) {
          mockSession.practiceAttempts[qid] = { answer: draft, isCorrect };
        }
        refreshSingleQuestionCard(container, q, mode);
      });
    });

    container.querySelectorAll('.retry-q-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = btn.dataset.qid;
        delete state.pyqAttempts[qid];
        delete pyqDrafts[qid];
        saveState();
        renderPyqStatsStrip();
        const q = questionList.find((item) => item.id === qid);
        if (q) refreshSingleQuestionCard(container, q, mode);
      });
    });

    container.querySelectorAll('.bookmark-q-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = btn.dataset.qid;
        const idx = state.bookmarks.pyqs.indexOf(qid);
        if (idx >= 0) state.bookmarks.pyqs.splice(idx, 1);
        else state.bookmarks.pyqs.push(qid);
        saveState();
        btn.textContent = state.bookmarks.pyqs.includes(qid) ? '🔖' : '📑';
      });
    });

    container.querySelectorAll('.revisit-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        jumpToTopicInSyllabus(btn.dataset.revisit);
      });
    });
  }

  function refreshSingleQuestionCard(container, q, mode) {
    const existing = container.querySelector(`[data-qcard="${CSS.escape(q.id)}"]`);
    if (!existing) return;
    const customState = mode === 'mock-practice' && mockSession ? mockSession.practiceAttempts[q.id] : null;
    const tmp = document.createElement('div');
    const headerIndexText = existing.querySelector('.q-meta-pills .muted')?.textContent || '#1';
    const [idxPart, totalPart] = headerIndexText.replace('#', '').split('/');
    tmp.innerHTML = renderInteractiveQuestionCard(q, Number(idxPart) || 1, Number(totalPart) || 0, mode, customState);
    const newEl = tmp.firstElementChild;
    existing.replaceWith(newEl);
    wireQuestionCardEvents(newEl.parentElement, mode);
  }

  function resetPyqFilters() {
    state.pyqFilters = structuredCloneSafe(DEFAULT_STATE.pyqFilters);
    pyqOrder = DATA.pyqs.map((q) => q.id);
    saveState();
    renderPyqSection();
  }

  // ==================== TAB 3: MOCK TESTS (PRACTICE + REAL GATE CBT) ====================
  function renderMockSection() {
    const root = document.getElementById('mock-root');
    if (!root) return;

    if (!mockSession) {
      renderMockHub(root);
    } else if (mockSession.phase === 'practice') {
      renderMockPracticeRunner(root);
    } else if (mockSession.phase === 'cbt') {
      renderMockCbtRunner(root);
    } else if (mockSession.phase === 'results') {
      renderMockResults(root);
    }
  }

  function renderMockHub(root) {
    const fullMocks = DATA.mocks.filter((m) => m.category === 'Full Mock');
    const drills = DATA.mocks.filter((m) => m.category !== 'Full Mock');

    root.innerHTML = `
      <div class="panel-header-card">
        <div>
          <h1>Mock Test Studio — Practice &amp; Real GATE CBT Mode</h1>
          <p class="muted">Run tests in <strong>Commute Practice Mode</strong> (instant explanation + Revisit Topic) or <strong>GATE CBT Exam Mode</strong> (timer, question palette, negative marking: −1/3 &amp; −2/3 on MCQs, 0 on MSQ/NAT).</p>
        </div>
        <div class="stats-mini-grid">
          <div class="stat-box"><div class="stat-val">${DATA.mocks.reduce((s, m) => s + m.questions.length, 0)}</div><div class="stat-lbl">Original Qs</div></div>
          <div class="stat-box"><div class="stat-val">${state.mockHistory.length}</div><div class="stat-lbl">Completed</div></div>
        </div>
      </div>

      ${fullMocks.map((m) => `
        <div class="mock-card featured" style="margin-bottom:16px;">
          <div>
            <span class="pill pill-accent">⭐ Official Blueprint Simulation</span>
            <h3>${esc(m.title)}</h3>
            <p class="muted small" style="margin:4px 0 0;">${esc(m.subtitle)} • ${m.questions.length} Questions • ${m.totalMarks} Marks • ${m.durationMinutes} Mins</p>
          </div>
          <div class="mock-mode-row">
            <button class="btn-primary start-mock-btn" data-mock-id="${esc(m.id)}" data-mode="cbt">⏱️ Launch Real GATE CBT Mode (3h)</button>
            <button class="btn-secondary start-mock-btn" data-mock-id="${esc(m.id)}" data-mode="practice">📱 Launch Commute Practice Mode</button>
          </div>
        </div>
      `).join('')}

      <h2 style="margin:8px 0 10px;font-size:1.08rem;">🚆 Commute Sectional Mini-Mocks (18 Mins Each)</h2>
      <div class="mock-hub-grid">
        ${drills.map((m) => `
          <div class="mock-card">
            <div>
              <span class="pill">${esc(m.category)}</span>
              <h3>${esc(m.title)}</h3>
              <p class="muted small" style="margin:4px 0 0;">${esc(m.subtitle)}</p>
            </div>
            <div class="mock-mode-row">
              <button class="btn-primary btn-sm start-mock-btn" data-mock-id="${esc(m.id)}" data-mode="practice">📱 Practice Mode</button>
              <button class="btn-secondary btn-sm start-mock-btn" data-mock-id="${esc(m.id)}" data-mode="cbt">⏱️ Timed CBT</button>
            </div>
          </div>
        `).join('')}

        <!-- Custom Mock Builder -->
        <div class="mock-card">
          <div>
            <span class="pill pill-purple">🎛️ Custom Generator</span>
            <h3>Build Your Own Commute Quiz</h3>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px;">
              <div>
                <label class="muted small">Section</label>
                <select id="custom-mock-sec" style="width:100%;padding:7px;border-radius:7px;border:1px solid var(--border);background:var(--surface-alt);color:var(--text);">
                  <option value="ALL">Mixed (GA + A + B1)</option>
                  <option value="GA">General Aptitude</option>
                  <option value="Part A">Part A Common</option>
                  <option value="Part B1">Part B1 Architecture</option>
                </select>
              </div>
              <div>
                <label class="muted small">Questions</label>
                <select id="custom-mock-count" style="width:100%;padding:7px;border-radius:7px;border:1px solid var(--border);background:var(--surface-alt);color:var(--text);">
                  <option value="10">10 Questions (18m)</option>
                  <option value="20">20 Questions (35m)</option>
                  <option value="30">30 Questions (55m)</option>
                  <option value="50">50 Questions (90m)</option>
                </select>
              </div>
            </div>
          </div>
          <div class="mock-mode-row">
            <button class="btn-primary btn-sm" id="btn-custom-practice">📱 Start Practice</button>
            <button class="btn-secondary btn-sm" id="btn-custom-cbt">⏱️ Start Timed CBT</button>
          </div>
        </div>
      </div>

      ${state.mockHistory.length ? `
        <div class="topic-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <h3 style="margin:0;">📈 Recent Mock Attempts</h3>
            <button class="btn-ghost btn-sm" id="btn-clear-mock-history">Clear History</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${state.mockHistory.slice().reverse().slice(0, 8).map((h) => `
              <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;padding:10px 12px;border-radius:8px;background:var(--surface-alt);border:1px solid var(--border);gap:8px;">
                <div>
                  <strong>${esc(h.title)}</strong>
                  <div class="muted small">${esc(h.date)} • ${esc(h.mode)}</div>
                </div>
                <div style="display:flex;gap:8px;align-items:center;">
                  <span class="pill pill-accent">Score: ${h.score.toFixed(2)} / ${h.totalMarks}</span>
                  <span class="pill pill-success">✓ ${h.correct}</span>
                  <span class="pill pill-danger">✕ ${h.incorrect}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}
    `;

    root.querySelectorAll('.start-mock-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const exam = DATA.mocks.find((m) => m.id === btn.dataset.mockId);
        if (exam) startMockExam(exam, btn.dataset.mode);
      });
    });

    const launchCustom = (mode) => {
      const sec = document.getElementById('custom-mock-sec').value;
      const count = Number(document.getElementById('custom-mock-count').value);
      const pool = DATA.mocks.flatMap((m) => m.questions).filter((q) => sec === 'ALL' || q.section === sec);
      const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, count);
      const totalMarks = shuffled.reduce((s, q) => s + q.marks, 0);
      const customExam = {
        id: 'custom-' + Date.now(),
        title: `Custom Mock (${sec === 'ALL' ? 'Mixed AR' : sec} • ${shuffled.length} Qs)`,
        subtitle: 'Randomized custom drill from verified original mock bank',
        category: 'Custom',
        durationMinutes: Math.max(15, Math.round(shuffled.length * 1.8)),
        totalMarks,
        questions: shuffled
      };
      startMockExam(customExam, mode);
    };

    document.getElementById('btn-custom-practice').onclick = () => launchCustom('practice');
    document.getElementById('btn-custom-cbt').onclick = () => launchCustom('cbt');

    const clr = document.getElementById('btn-clear-mock-history');
    if (clr) {
      clr.onclick = () => {
        state.mockHistory = [];
        saveState();
        renderMockSection();
      };
    }
  }

  function startMockExam(exam, mode) {
    stopMockTimer();
    Object.keys(pyqDrafts).forEach((k) => {
      if (!k.startsWith('pyq-')) delete pyqDrafts[k];
    });
    mockSession = {
      exam,
      phase: mode, // 'practice' | 'cbt'
      currentIndex: 0,
      remainingSec: exam.durationMinutes * 60,
      startTimeMs: Date.now(),
      responses: {},        // { qId: value }
      visited: { [exam.questions[0].id]: true },
      marked: {},           // { qId: true }
      practiceAttempts: {}, // { qId: { answer, isCorrect } }
      reviewFilter: 'ALL'
    };

    if (mode === 'cbt') {
      mockTimerInterval = setInterval(() => {
        if (!mockSession || mockSession.phase !== 'cbt') return;
        mockSession.remainingSec -= 1;
        const tEl = document.getElementById('cbt-timer-display');
        if (tEl) {
          tEl.textContent = formatDuration(Math.max(0, mockSession.remainingSec));
          tEl.classList.toggle('low-time', mockSession.remainingSec <= 900);
        }
        if (mockSession.remainingSec <= 0) {
          submitCbtExam(true);
        }
      }, 1000);
    }

    renderMockSection();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function stopMockTimer() {
    if (mockTimerInterval) {
      clearInterval(mockTimerInterval);
      mockTimerInterval = null;
    }
  }

  function formatDuration(sec) {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return [h, m, s].map((n) => String(n).padStart(2, '0')).join(':');
  }

  function renderMockPracticeRunner(root) {
    const { exam, practiceAttempts } = mockSession;
    const solved = Object.values(practiceAttempts);
    const correct = solved.filter((a) => a.isCorrect).length;

    root.innerHTML = `
      <div class="panel-header-card">
        <div>
          <span class="pill pill-accent">Commute Practice Mode</span>
          <h1 style="margin-top:6px;">${esc(exam.title)}</h1>
          <p class="muted">Instant verification per question with explanation &amp; Revisit Topic link.</p>
        </div>
        <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
          <span class="pill pill-success">Solved: ${solved.length}/${exam.questions.length} (${correct} ✓)</span>
          <button class="btn-secondary btn-sm" id="btn-exit-mock">← Back to Mock Hub</button>
        </div>
      </div>
      <div class="question-feed" id="mock-practice-feed">
        ${exam.questions.map((q, idx) => renderInteractiveQuestionCard(q, idx + 1, exam.questions.length, 'mock-practice', practiceAttempts[q.id])).join('')}
      </div>
    `;

    wireQuestionCardEvents(document.getElementById('mock-practice-feed'), 'mock-practice');
    document.getElementById('btn-exit-mock').onclick = () => {
      mockSession = null;
      renderMockSection();
    };
  }

  function getPaletteStatusClass(qId) {
    const hasResp = hasValidResponse(qId);
    const isMarked = Boolean(mockSession.marked[qId]);
    const isVisited = Boolean(mockSession.visited[qId]);
    if (hasResp && isMarked) return 'pal-answered-marked';
    if (hasResp) return 'pal-answered';
    if (isMarked) return 'pal-marked';
    if (isVisited) return 'pal-not-answered';
    return 'pal-not-visited';
  }

  function hasValidResponse(qId) {
    const resp = mockSession.responses[qId];
    const q = mockSession.exam.questions.find((item) => item.id === qId);
    if (!q) return false;
    if (q.type === 'MCQ') return resp !== undefined && resp !== null;
    if (q.type === 'MSQ') return Array.isArray(resp) && resp.length > 0;
    return resp !== undefined && resp !== null && String(resp).trim() !== '';
  }

  function renderMockCbtRunner(root) {
    const { exam, currentIndex, remainingSec } = mockSession;
    const q = exam.questions[currentIndex];
    mockSession.visited[q.id] = true;

    const sections = ['GA', 'Part A', 'Part B1'].filter((s) => exam.questions.some((item) => item.section === s));
    const letters = ['A', 'B', 'C', 'D', 'E'];
    const resp = mockSession.responses[q.id];

    const negRule = q.type === 'MCQ'
      ? `MCQ • +${q.marks} / −${q.marks === 1 ? '0.33' : '0.67'}`
      : `${q.type} • +${q.marks} / 0 Negative`;

    let inputHtml = '';
    if (q.type === 'MCQ' || q.type === 'MSQ') {
      inputHtml = `<div class="options-list">
        ${q.options.map((opt, idx) => {
          const selected = q.type === 'MCQ'
            ? Number(resp) === idx
            : Array.isArray(resp) && resp.includes(idx);
          return `
            <button type="button" class="option-item ${selected ? 'selected' : ''}" data-cbt-opt="${idx}">
              <span class="opt-key">${letters[idx]}</span>
              <span>${esc(opt)}</span>
            </button>
          `;
        }).join('')}
      </div>`;
    } else {
      const val = resp !== undefined && resp !== null ? resp : '';
      inputHtml = `
        <div class="nat-box">
          <input type="text" inputmode="decimal" class="nat-input" id="cbt-nat-input" value="${esc(val)}" placeholder="Enter numeric value..." />
          ${q.unit ? `<span class="muted small">Unit: <strong>${esc(q.unit)}</strong></span>` : ''}
        </div>
        <div class="nat-keypad">
          ${['7','8','9','⌫','4','5','6','C','1','2','3','-','0','.'].map((k) => `<button type="button" class="keypad-btn" data-cbt-key="${k}">${k}</button>`).join('')}
        </div>
      `;
    }

    root.innerHTML = `
      <div class="cbt-topbar">
        <div>
          <strong>${esc(exam.title)}</strong>
          <div class="chip-row" style="margin-top:6px;">
            ${sections.map((sec) => `<button class="chip ${q.section === sec ? 'active' : ''}" data-cbt-sec="${esc(sec)}">${esc(sec)}</button>`).join('')}
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <div class="cbt-timer ${remainingSec <= 900 ? 'low-time' : ''}" id="cbt-timer-display">${formatDuration(remainingSec)}</div>
          <button class="btn-danger btn-sm" id="btn-cbt-exit">Quit</button>
          <button class="btn-primary btn-sm" id="btn-cbt-submit">Submit Exam</button>
        </div>
      </div>

      <div class="cbt-layout">
        <div class="q-card">
          <div class="q-card-head">
            <div class="q-meta-pills">
              <span class="year-badge">Question ${currentIndex + 1} / ${exam.questions.length}</span>
              <span class="pill pill-accent">${esc(q.section)}</span>
              <span class="pill">${esc(negRule)}</span>
            </div>
            ${mockSession.marked[q.id] ? '<span class="pill pill-purple">★ Marked for Review</span>' : ''}
          </div>

          <div class="q-body">${esc(q.question)}</div>
          ${q.svgDiagram ? q.svgDiagram : ''}
          ${inputHtml}

          <div class="q-actions-row" style="padding-top:10px;border-top:1px solid var(--border);">
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn-secondary btn-sm" id="cbt-prev" ${currentIndex === 0 ? 'disabled' : ''}>← Prev</button>
              <button type="button" class="btn-ghost btn-sm" id="cbt-clear">Clear Response</button>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn-secondary btn-sm" id="cbt-mark-next">★ Mark &amp; Next</button>
              <button type="button" class="btn-primary btn-sm" id="cbt-save-next">Save &amp; Next →</button>
            </div>
          </div>
        </div>

        <aside class="cbt-palette-card">
          <h3 style="margin:0 0 8px;font-size:0.96rem;">Question Palette</h3>
          <div class="palette-legend">
            <div class="legend-item"><span class="pal-dot pal-answered"></span> Answered</div>
            <div class="legend-item"><span class="pal-dot pal-not-answered"></span> Not Answered</div>
            <div class="legend-item"><span class="pal-dot pal-marked"></span> Marked</div>
            <div class="legend-item"><span class="pal-dot pal-not-visited"></span> Not Visited</div>
          </div>
          <div class="pal-grid">
            ${exam.questions.map((item, i) => `
              <button type="button" class="pal-btn ${getPaletteStatusClass(item.id)} ${i === currentIndex ? 'current' : ''}" data-pal-idx="${i}">${i + 1}</button>
            `).join('')}
          </div>
        </aside>
      </div>
    `;

    // Wire CBT Events
    root.querySelectorAll('[data-cbt-sec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const firstIdx = exam.questions.findIndex((item) => item.section === btn.dataset.cbtSec);
        if (firstIdx >= 0) {
          mockSession.currentIndex = firstIdx;
          renderMockCbtRunner(root);
        }
      });
    });

    root.querySelectorAll('[data-cbt-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const opt = Number(btn.dataset.cbtOpt);
        if (q.type === 'MCQ') {
          mockSession.responses[q.id] = opt;
        } else {
          const cur = Array.isArray(mockSession.responses[q.id]) ? [...mockSession.responses[q.id]] : [];
          const i = cur.indexOf(opt);
          if (i >= 0) cur.splice(i, 1);
          else cur.push(opt);
          mockSession.responses[q.id] = cur;
        }
        renderMockCbtRunner(root);
      });
    });

    const natInp = document.getElementById('cbt-nat-input');
    if (natInp) {
      natInp.addEventListener('input', () => {
        mockSession.responses[q.id] = natInp.value;
      });
    }

    root.querySelectorAll('[data-cbt-key]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.cbtKey;
        let cur = String(mockSession.responses[q.id] ?? '');
        if (key === 'C') cur = '';
        else if (key === '⌫') cur = cur.slice(0, -1);
        else if (key === '-') cur = cur.startsWith('-') ? cur.slice(1) : '-' + cur;
        else if (key === '.' && cur.includes('.')) return;
        else cur += key;
        mockSession.responses[q.id] = cur;
        if (natInp) natInp.value = cur;
      });
    });

    document.getElementById('cbt-prev').onclick = () => {
      if (currentIndex > 0) {
        mockSession.currentIndex -= 1;
        renderMockCbtRunner(root);
      }
    };

    document.getElementById('cbt-clear').onclick = () => {
      delete mockSession.responses[q.id];
      delete mockSession.marked[q.id];
      renderMockCbtRunner(root);
    };

    document.getElementById('cbt-mark-next').onclick = () => {
      mockSession.marked[q.id] = true;
      mockSession.currentIndex = (currentIndex + 1) % exam.questions.length;
      renderMockCbtRunner(root);
    };

    document.getElementById('cbt-save-next').onclick = () => {
      mockSession.currentIndex = (currentIndex + 1) % exam.questions.length;
      renderMockCbtRunner(root);
    };

    root.querySelectorAll('[data-pal-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        mockSession.currentIndex = Number(btn.dataset.palIdx);
        renderMockCbtRunner(root);
      });
    });

    document.getElementById('btn-cbt-exit').onclick = () => {
      if (confirm('Exit current CBT exam? Unsubmitted progress will be lost.')) {
        stopMockTimer();
        mockSession = null;
        renderMockSection();
      }
    };

    document.getElementById('btn-cbt-submit').onclick = () => {
      const answeredCount = exam.questions.filter((item) => hasValidResponse(item.id)).length;
      if (confirm(`Submit exam now?\nAnswered: ${answeredCount} / ${exam.questions.length} questions.`)) {
        submitCbtExam(false);
      }
    };
  }

  function submitCbtExam(autoSubmitted) {
    stopMockTimer();
    const { exam, responses, marked, startTimeMs } = mockSession;
    let totalScore = 0;
    let positiveMarks = 0;
    let negativeMarks = 0;
    let correct = 0;
    let incorrect = 0;
    let unattempted = 0;

    const sectionStats = {};
    const weakTopics = new Map();
    const itemResults = exam.questions.map((q) => {
      if (!sectionStats[q.section]) {
        sectionStats[q.section] = { marks: 0, maxMarks: 0, correct: 0, total: 0 };
      }
      sectionStats[q.section].total += 1;
      sectionStats[q.section].maxMarks += q.marks;

      const resp = responses[q.id];
      const attempted = q.type === 'MSQ'
        ? Array.isArray(resp) && resp.length > 0
        : resp !== undefined && resp !== null && String(resp).trim() !== '';

      let status = 'unattempted';
      let delta = 0;

      if (!attempted) {
        unattempted += 1;
      } else if (evaluateAnswer(q, resp)) {
        status = 'correct';
        correct += 1;
        delta = q.marks;
        positiveMarks += delta;
        sectionStats[q.section].correct += 1;
      } else {
        status = 'incorrect';
        incorrect += 1;
        if (q.type === 'MCQ') {
          delta = -(q.marks / 3);
          negativeMarks += Math.abs(delta);
        }
        weakTopics.set(q.topicId, q.revisitLabel || q.topicId);
      }

      totalScore += delta;
      sectionStats[q.section].marks += delta;
      return { q, resp, status, delta, isMarked: Boolean(marked[q.id]) };
    });

    const elapsedSec = Math.round((Date.now() - startTimeMs) / 1000);
    state.mockHistory.push({
      id: exam.id,
      title: exam.title,
      date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      mode: autoSubmitted ? 'CBT (Auto-submitted)' : 'GATE CBT Mode',
      score: totalScore,
      totalMarks: exam.totalMarks,
      correct,
      incorrect,
      unattempted,
      durationUsedSec: elapsedSec
    });
    saveState();

    mockSession.phase = 'results';
    mockSession.results = {
      totalScore,
      positiveMarks,
      negativeMarks,
      correct,
      incorrect,
      unattempted,
      sectionStats,
      weakTopics: Array.from(weakTopics.entries()),
      itemResults,
      elapsedSec
    };
    renderMockSection();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function formatUserResponse(q, resp) {
    const letters = ['A', 'B', 'C', 'D', 'E'];
    if (resp === undefined || resp === null || resp === '' || (Array.isArray(resp) && !resp.length)) {
      return 'Unattempted';
    }
    if (q.type === 'MCQ') return `(${letters[resp]}) ${q.options[resp]}`;
    if (q.type === 'MSQ') return resp.map((i) => `(${letters[i]}) ${q.options[i]}`).join(' ; ');
    return String(resp) + (q.unit ? ' ' + q.unit : '');
  }

  function renderMockResults(root) {
    const { exam, results, reviewFilter } = mockSession;
    const acc = results.correct + results.incorrect > 0
      ? Math.round((results.correct / (results.correct + results.incorrect)) * 100)
      : 0;

    const filteredItems = results.itemResults.filter((it) => {
      if (reviewFilter === 'INCORRECT') return it.status === 'incorrect';
      if (reviewFilter === 'UNATTEMPTED') return it.status === 'unattempted';
      if (reviewFilter === 'MARKED') return it.isMarked;
      return true;
    });

    root.innerHTML = `
      <div class="topic-card">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
          <div>
            <span class="pill pill-accent">Exam Scorecard</span>
            <h1 style="margin:6px 0 4px;">${esc(exam.title)}</h1>
            <p class="muted small">Time spent: ${formatDuration(results.elapsedSec)} • Official GATE Marking Applied</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn-secondary btn-sm" id="btn-retake-cbt">↺ Retake Mock</button>
            <button class="btn-primary btn-sm" id="btn-back-hub">← Mock Hub</button>
          </div>
        </div>

        <div class="scorecard-grid">
          <div class="score-tile"><div class="big" style="color:var(--accent);">${results.totalScore.toFixed(2)}</div><div class="muted small">Net Score / ${exam.totalMarks}</div></div>
          <div class="score-tile"><div class="big" style="color:var(--success);">+${results.positiveMarks.toFixed(2)}</div><div class="muted small">Positive Marks (${results.correct} ✓)</div></div>
          <div class="score-tile"><div class="big" style="color:var(--danger);">−${results.negativeMarks.toFixed(2)}</div><div class="muted small">Negative Marks (${results.incorrect} ✕)</div></div>
          <div class="score-tile"><div class="big">${acc}%</div><div class="muted small">Attempt Accuracy (${results.unattempted} skipped)</div></div>
        </div>

        <h3 style="margin:12px 0 8px;">Section-wise Performance</h3>
        <div class="scorecard-grid">
          ${Object.entries(results.sectionStats).map(([sec, st]) => `
            <div class="score-tile">
              <strong>${esc(sec)}</strong>
              <div style="font-size:1.15rem;font-weight:800;margin:4px 0;">${st.marks.toFixed(2)} / ${st.maxMarks}</div>
              <div class="muted small">${st.correct} / ${st.total} correct</div>
            </div>
          `).join('')}
        </div>

        ${results.weakTopics.length ? `
          <div style="margin-top:12px;">
            <strong class="small">⚠️ Topics to Revisit (click to open Mind Map &amp; Notes):</strong>
            <div class="chip-row" style="margin-top:6px;">
              ${results.weakTopics.map(([tid, lbl]) => `<button class="revisit-btn" data-revisit="${esc(tid)}">🧭 ${esc(lbl)} →</button>`).join('')}
            </div>
          </div>
        ` : '<div class="pill pill-success" style="margin-top:10px;">Zero errors detected — outstanding mastery!</div>'}
      </div>

      <div class="filter-deck">
        <div class="filter-footer" style="margin-top:0;padding-top:0;border-top:none;">
          <div class="view-toggle-group">
            <button class="chip ${reviewFilter === 'ALL' ? 'active' : ''}" data-rfilter="ALL">All (${results.itemResults.length})</button>
            <button class="chip ${reviewFilter === 'INCORRECT' ? 'active' : ''}" data-rfilter="INCORRECT">Incorrect (${results.incorrect})</button>
            <button class="chip ${reviewFilter === 'UNATTEMPTED' ? 'active' : ''}" data-rfilter="UNATTEMPTED">Skipped (${results.unattempted})</button>
            <button class="chip ${reviewFilter === 'MARKED' ? 'active' : ''}" data-rfilter="MARKED">Marked</button>
          </div>
        </div>
      </div>

      <div class="question-feed">
        ${filteredItems.map((it, i) => `
          <article class="q-card">
            <div class="q-card-head">
              <div class="q-meta-pills">
                <span class="pill pill-accent">${esc(it.q.section)}</span>
                <span class="pill">${esc(it.q.type)} • ${esc(it.q.marks)}M</span>
                <span class="pill ${it.status === 'correct' ? 'pill-success' : it.status === 'incorrect' ? 'pill-danger' : ''}">
                  ${it.status === 'correct' ? `✓ +${it.delta}` : it.status === 'incorrect' ? `✕ ${it.delta.toFixed(2)}` : 'Skipped (0)'}
                </span>
              </div>
              <span class="muted small">#${i + 1}</span>
            </div>
            <div class="q-body">${esc(it.q.question)}</div>
            ${it.q.svgDiagram ? it.q.svgDiagram : ''}
            <div class="feedback-panel ${it.status === 'correct' ? 'is-correct' : 'is-wrong'}">
              <div class="feedback-verdict">
                <span>Your Answer: <strong>${esc(formatUserResponse(it.q, it.resp))}</strong></span>
                <span>Official Answer: <strong>${esc(formatOfficialAnswer(it.q))}</strong></span>
              </div>
              <div class="feedback-explanation">${esc(it.q.explanation)}</div>
              <button type="button" class="revisit-btn" data-revisit="${esc(it.q.topicId)}">
                🧭 Revisit Topic: ${esc(it.q.revisitLabel || it.q.topicId)} →
              </button>
            </div>
          </article>
        `).join('')}
      </div>
    `;

    root.querySelectorAll('[data-rfilter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        mockSession.reviewFilter = btn.dataset.rfilter;
        renderMockResults(root);
      });
    });

    root.querySelectorAll('.revisit-btn').forEach((btn) => {
      btn.addEventListener('click', () => jumpToTopicInSyllabus(btn.dataset.revisit));
    });

    document.getElementById('btn-back-hub').onclick = () => {
      mockSession = null;
      renderMockSection();
    };
    document.getElementById('btn-retake-cbt').onclick = () => startMockExam(exam, 'cbt');
  }

  // ==================== PERSONAL VAULT & PORTABILITY MODAL ====================
  function openVaultModal() {
    const modal = document.getElementById('vault-modal');
    const body = document.getElementById('vault-modal-body');

    const masteredCount = DATA.syllabus.filter((t) => state.mastery[t.id] === 'mastered').length;
    const revisingCount = DATA.syllabus.filter((t) => state.mastery[t.id] === 'revising').length;
    const pyqAttempts = Object.values(state.pyqAttempts);
    const pyqCorrect = pyqAttempts.filter((a) => a.isCorrect).length;
    const weakTopics = Array.from(getWeakTopicIds()).map((id) => getTopicById(id)).filter(Boolean);

    body.innerHTML = `
      <div class="scorecard-grid" style="margin-top:0;">
        <div class="score-tile"><div class="big">${masteredCount}/${DATA.syllabus.length}</div><div class="muted small">Topics Mastered</div></div>
        <div class="score-tile"><div class="big">${revisingCount}</div><div class="muted small">Revising</div></div>
        <div class="score-tile"><div class="big">${pyqAttempts.length}/${DATA.pyqs.length}</div><div class="muted small">PYQs Solved</div></div>
        <div class="score-tile"><div class="big">${pyqAttempts.length ? Math.round((pyqCorrect / pyqAttempts.length) * 100) : 0}%</div><div class="muted small">PYQ Accuracy</div></div>
      </div>

      <div>
        <h3 style="margin:0 0 8px;font-size:0.96rem;">⚠️ Weak Topics (Auto-detected from incorrect PYQs)</h3>
        ${weakTopics.length ? `
          <div class="chip-row">
            ${weakTopics.map((t) => `<button class="revisit-btn" data-vault-topic="${esc(t.id)}">${esc(t.code)} • ${esc(t.title)} →</button>`).join('')}
          </div>
        ` : '<p class="muted small" style="margin:0;">No weak topics flagged yet — solve PYQs in Tab 2 to track weak areas automatically.</p>'}
      </div>

      <div>
        <h3 style="margin:0 0 8px;font-size:0.96rem;">🔖 Saved Bookmarks</h3>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <span class="pill">${state.bookmarks.topics.length} Syllabus Topics</span>
          <span class="pill">${state.bookmarks.pyqs.length} PYQ Questions</span>
          ${state.bookmarks.pyqs.length ? `<button class="btn-secondary btn-sm" id="vault-open-bookmarked-pyqs">Review Bookmarked PYQs →</button>` : ''}
        </div>
      </div>

      <div style="padding-top:12px;border-top:1px solid var(--border);display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;align-items:center;">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn-primary btn-sm" id="btn-export-json">⬇ Export Backup (.json)</button>
          <label class="btn-secondary btn-sm" style="cursor:pointer;">
            ⬆ Import Backup (.json)
            <input type="file" id="input-import-json" accept=".json,application/json" class="hidden" />
          </label>
        </div>
        <button class="btn-danger btn-sm" id="btn-reset-all">🗑 Reset All Progress</button>
      </div>
    `;

    modal.classList.remove('hidden');

    body.querySelectorAll('[data-vault-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        modal.classList.add('hidden');
        jumpToTopicInSyllabus(btn.dataset.vaultTopic);
      });
    });

    const bmkBtn = document.getElementById('vault-open-bookmarked-pyqs');
    if (bmkBtn) {
      bmkBtn.onclick = () => {
        modal.classList.add('hidden');
        state.pyqFilters.status = 'BOOKMARKED';
        switchTab('pyqs');
      };
    }

    document.getElementById('btn-export-json').onclick = () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `comonin-gate-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    };

    document.getElementById('input-import-json').onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const imported = JSON.parse(reader.result);
          if (!imported || typeof imported !== 'object') throw new Error('Invalid JSON');
          state = {
            ...structuredCloneSafe(DEFAULT_STATE),
            ...imported,
            bookmarks: { ...DEFAULT_STATE.bookmarks, ...(imported.bookmarks || {}) },
            pyqFilters: { ...DEFAULT_STATE.pyqFilters, ...(imported.pyqFilters || {}) }
          };
          saveState();
          applyTheme(state.theme);
          modal.classList.add('hidden');
          switchTab(state.activeTab || 'syllabus');
          alert('Backup restored successfully!');
        } catch {
          alert('Could not import backup: invalid JSON file.');
        }
      };
      reader.readAsText(file);
    };

    document.getElementById('btn-reset-all').onclick = () => {
      if (confirm('Erase all saved mastery, notes, bookmarks, PYQ attempts, and mock history?')) {
        state = structuredCloneSafe(DEFAULT_STATE);
        pyqDrafts = {};
        saveState();
        applyTheme(state.theme);
        modal.classList.add('hidden');
        switchTab('syllabus');
      }
    };
  }

  // ==================== EVENT WIRING ====================
  function bindGlobalEvents() {
    document.querySelectorAll('.tab-btn, .bottom-tab').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    document.getElementById('btn-theme-toggle').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      applyTheme(state.theme);
      saveState();
    });

    document.getElementById('btn-open-vault').addEventListener('click', openVaultModal);
    document.getElementById('btn-close-vault').addEventListener('click', () => {
      document.getElementById('vault-modal').classList.add('hidden');
    });
    document.getElementById('btn-close-mindmap-modal').addEventListener('click', () => {
      document.getElementById('mindmap-modal').classList.add('hidden');
    });

    document.querySelectorAll('.modal-backdrop').forEach((bd) => {
      bd.addEventListener('click', (e) => {
        if (e.target === bd) bd.classList.add('hidden');
      });
    });

    // Syllabus controls
    document.getElementById('syllabus-search').addEventListener('input', (e) => {
      state.syllabusSearch = e.target.value;
      renderSyllabusSidebar();
    });

    document.querySelectorAll('#syllabus-group-chips .chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.syllabusGroup = btn.dataset.group;
        document.querySelectorAll('#syllabus-group-chips .chip').forEach((c) => c.classList.remove('active'));
        btn.classList.add('active');
        renderSyllabusSidebar();
        renderTopicDetail();
      });
    });

    const mobToggle = document.getElementById('btn-toggle-topics');
    if (mobToggle) {
      mobToggle.addEventListener('click', () => {
        document.getElementById('topic-sidebar').classList.toggle('mobile-open');
      });
    }

    // PYQ controls
    const updatePyqFilter = (key, val, clampYear = false) => {
      state.pyqFilters[key] = val;
      if (clampYear) {
        const yFrom = Number(state.pyqFilters.yearFrom);
        const yTo = Number(state.pyqFilters.yearTo);
        if (yFrom > yTo) {
          if (key === 'yearFrom') state.pyqFilters.yearTo = yFrom;
          else state.pyqFilters.yearFrom = yTo;
        }
      }
      state.pyqFilters.focusIndex = 0;
      saveState();
      renderPyqSection();
    };

    document.getElementById('pyq-year-from').addEventListener('change', (e) => updatePyqFilter('yearFrom', Number(e.target.value), true));
    document.getElementById('pyq-year-to').addEventListener('change', (e) => updatePyqFilter('yearTo', Number(e.target.value), true));
    document.getElementById('pyq-topic-filter').addEventListener('change', (e) => updatePyqFilter('topic', e.target.value));
    document.getElementById('pyq-type-filter').addEventListener('change', (e) => updatePyqFilter('type', e.target.value));
    document.getElementById('pyq-marks-filter').addEventListener('change', (e) => updatePyqFilter('marks', e.target.value));
    document.getElementById('pyq-status-filter').addEventListener('change', (e) => updatePyqFilter('status', e.target.value));
    document.getElementById('pyq-search').addEventListener('input', (e) => updatePyqFilter('search', e.target.value));

    document.querySelectorAll('.preset-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.pyqFilters.yearFrom = Number(btn.dataset.from);
        state.pyqFilters.yearTo = Number(btn.dataset.to);
        state.pyqFilters.focusIndex = 0;
        saveState();
        renderPyqSection();
      });
    });

    document.getElementById('pyq-mode-list').addEventListener('click', () => {
      state.pyqFilters.mode = 'list';
      saveState();
      renderPyqSection();
    });

    document.getElementById('pyq-mode-focus').addEventListener('click', () => {
      state.pyqFilters.mode = 'focus';
      state.pyqFilters.focusIndex = 0;
      saveState();
      renderPyqSection();
    });

    document.getElementById('pyq-btn-shuffle').addEventListener('click', () => {
      pyqOrder = [...pyqOrder].sort(() => Math.random() - 0.5);
      state.pyqFilters.focusIndex = 0;
      renderPyqSection();
    });

    document.getElementById('pyq-btn-reset-filters').addEventListener('click', resetPyqFilters);
  }

  // Boot
  applyTheme(state.theme);
  initPyqControls();
  bindGlobalEvents();
  updateGlobalIndicators();
  switchTab(state.activeTab || 'syllabus');
  registerServiceWorker();
})();
