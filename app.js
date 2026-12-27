/* Cralitic website — live palette & appearance preview */
(function () {
  'use strict';

  const root = document.documentElement;

  const palettes = {
    ocean: {
      dark: { accent: '#2080ff', blobA: '#0040ff', blobB: '#0094ff', blobC: '#0055cc' },
      light: { accent: '#1a6eff', blobA: '#5599ff', blobB: '#33aaff', blobC: '#0077ee' },
      accent2: '#38bdf8',
    },
    aurora: {
      dark: { accent: '#7c6eff', blobA: '#4f46e5', blobB: '#06b6d4', blobC: '#a855f7' },
      light: { accent: '#5b4cf0', blobA: '#818cf8', blobB: '#22d3ee', blobC: '#c084fc' },
      accent2: '#22d3ee',
    },
    emerald: {
      dark: { accent: '#10b981', blobA: '#059669', blobB: '#0ea5e9', blobC: '#14b8a6' },
      light: { accent: '#059669', blobA: '#34d399', blobB: '#38bdf8', blobC: '#2dd4bf' },
      accent2: '#34d399',
    },
    sunset: {
      dark: { accent: '#f97316', blobA: '#ea580c', blobB: '#ec4899', blobC: '#f59e0b' },
      light: { accent: '#ea580c', blobA: '#fb923c', blobB: '#f472b6', blobC: '#fbbf24' },
      accent2: '#fb923c',
    },
    graphite: {
      dark: { accent: '#94a3b8', blobA: '#334155', blobB: '#475569', blobC: '#1e293b', opacity: '0.55' },
      light: { accent: '#475569', blobA: '#94a3b8', blobB: '#cbd5e1', blobC: '#64748b', opacity: '0.5' },
      accent2: '#cbd5e1',
    },
    rose: {
      dark: { accent: '#ec4899', blobA: '#be185d', blobB: '#f472b6', blobC: '#fb7185' },
      light: { accent: '#db2777', blobA: '#f9a8d4', blobB: '#fbcfe8', blobC: '#fda4af' },
      accent2: '#f472b6',
    },
    forest: {
      dark: { accent: '#22c55e', blobA: '#15803d', blobB: '#4ade80', blobC: '#0d9488' },
      light: { accent: '#16a34a', blobA: '#86efac', blobB: '#bbf7d0', blobC: '#5eead4' },
      accent2: '#4ade80',
    },
    midnight: {
      dark: { accent: '#38bdf8', blobA: '#0f172a', blobB: '#0369a1', blobC: '#1e3a8a', opacity: '0.7' },
      light: { accent: '#0284c7', blobA: '#7dd3fc', blobB: '#bae6fd', blobC: '#93c5fd', opacity: '0.65' },
      accent2: '#7dd3fc',
    },
    amber: {
      dark: { accent: '#f59e0b', blobA: '#b45309', blobB: '#fbbf24', blobC: '#f97316' },
      light: { accent: '#d97706', blobA: '#fcd34d', blobB: '#fde68a', blobC: '#fdba74' },
      accent2: '#fbbf24',
    },
    lavender: {
      dark: { accent: '#a78bfa', blobA: '#6d28d9', blobB: '#c4b5fd', blobC: '#f0abfc' },
      light: { accent: '#8b5cf6', blobA: '#c4b5fd', blobB: '#ddd6fe', blobC: '#f5d0fe' },
      accent2: '#c4b5fd',
    },
    coral: {
      dark: { accent: '#fb7185', blobA: '#e11d48', blobB: '#fb923c', blobC: '#fda4af' },
      light: { accent: '#e11d48', blobA: '#fda4af', blobB: '#fed7aa', blobC: '#fecdd3' },
      accent2: '#fb923c',
    },
    teal: {
      dark: { accent: '#2dd4bf', blobA: '#0f766e', blobB: '#22d3ee', blobC: '#5eead4' },
      light: { accent: '#0d9488', blobA: '#5eead4', blobB: '#a5f3fc', blobC: '#99f6e4' },
      accent2: '#22d3ee',
    },
    crimson: {
      dark: { accent: '#f43f5e', blobA: '#881337', blobB: '#e11d48', blobC: '#be123c', opacity: '0.65' },
      light: { accent: '#be123c', blobA: '#fda4af', blobB: '#fecdd3', blobC: '#fb7185' },
      accent2: '#fb7185',
    },
    indigo: {
      dark: { accent: '#818cf8', blobA: '#312e81', blobB: '#4f46e5', blobC: '#6366f1', opacity: '0.68' },
      light: { accent: '#4f46e5', blobA: '#a5b4fc', blobB: '#c7d2fe', blobC: '#818cf8' },
      accent2: '#a5b4fc',
    },
    mint: {
      dark: { accent: '#34d399', blobA: '#047857', blobB: '#6ee7b7', blobC: '#2dd4bf' },
      light: { accent: '#059669', blobA: '#6ee7b7', blobB: '#a7f3d0', blobC: '#99f6e4' },
      accent2: '#6ee7b7',
    },
    copper: {
      dark: { accent: '#d97706', blobA: '#78350f', blobB: '#d97706', blobC: '#b45309', opacity: '0.62' },
      light: { accent: '#b45309', blobA: '#fcd34d', blobB: '#fed7aa', blobC: '#f59e0b' },
      accent2: '#f59e0b',
    },
    cobalt: {
      dark: { accent: '#3b82f6', blobA: '#1e3a8a', blobB: '#2563eb', blobC: '#38bdf8', opacity: '0.66' },
      light: { accent: '#1d4ed8', blobA: '#93c5fd', blobB: '#bfdbfe', blobC: '#60a5fa' },
      accent2: '#60a5fa',
    },
    plum: {
      dark: { accent: '#c084fc', blobA: '#581c87', blobB: '#7e22ce', blobC: '#d946ef', opacity: '0.64' },
      light: { accent: '#7e22ce', blobA: '#d8b4fe', blobB: '#f0abfc', blobC: '#c084fc' },
      accent2: '#d8b4fe',
    },
  };

  const names = {
    ocean: 'Ocean Blue',
    aurora: 'Aurora Violet',
    emerald: 'Emerald Mist',
    sunset: 'Sunset Ember',
    graphite: 'Graphite Slate',
    rose: 'Rose Quartz',
    forest: 'Forest Canopy',
    midnight: 'Midnight Sky',
    amber: 'Amber Glow',
    lavender: 'Lavender Haze',
    coral: 'Coral Reef',
    teal: 'Nordic Teal',
    crimson: 'Crimson Noir',
    indigo: 'Deep Indigo',
    mint: 'Glacier Mint',
    copper: 'Warm Copper',
    cobalt: 'Cobalt Frost',
    plum: 'Velvet Plum',
  };

  function hexToRgb(hex) {
    const value = String(hex || '#2080ff').replace('#', '');
    const full = value.length === 3 ? value.split('').map(function (c) { return c + c; }).join('') : value;
    const num = parseInt(full, 16);
    return ((num >> 16) & 255) + ' ' + ((num >> 8) & 255) + ' ' + (num & 255);
  }

  let currentTheme = (function () {
    try { return localStorage.getItem('cralitic-site-theme') || root.dataset.theme || 'dark'; } catch (e) { return root.dataset.theme || 'dark'; }
  })();
  if (currentTheme !== 'light' && currentTheme !== 'dark') currentTheme = 'dark';

  let currentPalette = (function () {
    try { return localStorage.getItem('cralitic-site-palette') || root.dataset.palette || 'ocean'; } catch (e) { return root.dataset.palette || 'ocean'; }
  })();
  if (!palettes[currentPalette]) currentPalette = 'ocean';

  const themeButtons = Array.from(document.querySelectorAll('[data-theme-choice]'));
  const paletteButtons = Array.from(document.querySelectorAll('[data-palette-choice]'));
  const paletteCurrent = document.getElementById('paletteCurrent');

  function applyTheme(theme) {
    currentTheme = theme === 'light' ? 'light' : 'dark';
    root.dataset.theme = currentTheme;
    themeButtons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.dataset.themeChoice === currentTheme));
    });
    applyPalette(currentPalette);
    try { localStorage.setItem('cralitic-site-theme', currentTheme); } catch (e) { /* ignore */ }
  }

  function applyPalette(name) {
    if (!palettes[name]) name = 'ocean';
    currentPalette = name;
    const palette = palettes[name];
    const t = palette[currentTheme] || palette.dark;
    const accent2 = currentTheme === 'light' ? t.accent : palette.accent2;
    root.dataset.palette = name;
    root.style.setProperty('--accent', t.accent);
    root.style.setProperty('--accent-2', accent2);
    root.style.setProperty('--accent-rgb', hexToRgb(t.accent));
    root.style.setProperty('--blob-a', t.blobA);
    root.style.setProperty('--blob-b', t.blobB);
    root.style.setProperty('--blob-c', t.blobC);
    if (t.opacity) root.style.setProperty('--blob-opacity', t.opacity);
    else root.style.removeProperty('--blob-opacity');

    paletteButtons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.dataset.paletteChoice === name));
    });
    if (paletteCurrent) paletteCurrent.textContent = names[name] || name;
    try { localStorage.setItem('cralitic-site-palette', name); } catch (e) { /* ignore */ }
  }

  themeButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const next = btn.dataset.themeChoice;
      if (next && next !== currentTheme) applyTheme(next);
    });
  });

  paletteButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const next = btn.dataset.paletteChoice;
      if (next) applyPalette(next);
    });
  });

  applyTheme(currentTheme);
  applyPalette(currentPalette);

  /* Scroll reveal for cards and sections */
  if ('IntersectionObserver' in window) {
    const selectors = [
      '.section-head',
      '.feature-card',
      '.tool-rail',
      '.shot-card',
      '.mode-card',
      '.theme-controls-card',
      '.privacy-card',
      '.qa-card',
      '.contact-card',
      '.download-card',
    ];
    const items = Array.from(document.querySelectorAll(selectors.join(',')));
    items.forEach(function (el) { el.classList.add('reveal'); });
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    items.forEach(function (el) { observer.observe(el); });
  }
})();

// ---------- download platform tabs ----------
(function () {
  var tabs = document.querySelectorAll('.dl-tab');
  var panels = document.querySelectorAll('.dl-panel');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
      panels.forEach(function (p) { p.classList.remove('active'); });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      document.getElementById(tab.getAttribute('aria-controls')).classList.add('active');
    });
  });
})();

// ---------- copy command buttons ----------
document.addEventListener('click', function (e) {
  var btn = e.target.closest('.copy-btn[data-copy]');
  if (!btn) return;
  var target = document.getElementById(btn.getAttribute('data-copy'));
  if (!target) return;
  navigator.clipboard.writeText(target.textContent.trim()).then(function () {
    var orig = btn.innerHTML;
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg> Copied';
    setTimeout(function () { btn.innerHTML = orig; }, 2000);
  });
});

