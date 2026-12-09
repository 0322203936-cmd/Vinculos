const LOCAL_STORAGE_KEY = 'vinculos_masters_store_v1';

// Catálogo de íconos vectoriales profesionales integrados
const BUILTIN_ICONS = {
  rocket: `<svg class="app-logo-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>`,
  code: `<svg class="app-logo-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
  globe: `<svg class="app-logo-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  database: `<svg class="app-logo-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>`,
  cpu: `<svg class="app-logo-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/></svg>`,
  bot: `<svg class="app-logo-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="10" x="3" y="11" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/><line x1="8" x2="8" y1="16" y2="16"/><line x1="16" x2="16" y1="16" y2="16"/></svg>`,
  chart: `<svg class="app-logo-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
  shopping: `<svg class="app-logo-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
  wallet: `<svg class="app-logo-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/></svg>`,
  terminal: `<svg class="app-logo-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
  layers: `<svg class="app-logo-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
  shield: `<svg class="app-logo-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  cloud: `<svg class="app-logo-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>`,
  message: `<svg class="app-logo-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  zap: `<svg class="app-logo-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  folder: `<svg class="app-logo-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/></svg>`
};

const LAUNCHPAD_ICONS = {
  calendar: `<svg class="app-logo-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18M8 15h.01M12 15h.01M16 15h.01M8 18h.01M12 18h.01"/></svg>`,
  clipboard: `<svg class="app-logo-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="4" width="14" height="18" rx="2"/><path d="M9 4.5h6a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2ZM8 12l2 2 5-5M8 18h8"/></svg>`,
  list: `<svg class="app-logo-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6h12M9 12h12M9 18h12"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/></svg>`,
  package: `<svg class="app-logo-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="M3 8v9l9 5 9-5V8M12 13v9M7.5 5.5l9 5"/></svg>`,
  tag: `<svg class="app-logo-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z"/><circle cx="7.5" cy="7.5" r="1.5"/></svg>`,
  cart: `<svg class="app-logo-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3h2l2.5 12.5a2 2 0 0 0 2 1.5h8.8a2 2 0 0 0 2-1.6L22 8H6"/><circle cx="10" cy="21" r="1"/><circle cx="19" cy="21" r="1"/></svg>`,
  grid: `<svg class="app-logo-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
  file: `<svg class="app-logo-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h8M8 9h1"/></svg>`
};

function getLaunchpadIcon(name = '') {
  const normalized = name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  if (normalized.includes('weekly') || normalized.includes('weeckly') || normalized.includes('reunion')) return 'calendar';
  if (normalized.includes('programad')) return 'list';
  if (normalized.includes('mya')) return 'clipboard';
  if (normalized.includes('maureen')) return 'package';
  if (normalized.includes('wholesale')) return 'tag';
  if (normalized.includes('atajo')) return 'cart';
  if (normalized.includes('chofer')) return 'grid';
  if (normalized.includes('factur')) return 'file';
  if (normalized.includes('valle')) return 'chart';
  if (normalized.includes('walmex')) return 'grid';
  return '';
}

const PRESET_COLORS = [
  '#6366F1', // Indigo
  '#10B981', // Emerald
  '#06B6D4', // Cyan
  '#F59E0B', // Amber
  '#EC4899', // Pink
  '#EF4444', // Red
  '#8B5CF6', // Violet
  '#3B82F6'  // Blue
];

// Estado global de la aplicación
const state = {
  hubConfig: {
    title: 'Vínculos Masters',
    subtitle: 'Centro de comando y lanzador directo para todas mis aplicaciones',
    openInNewTab: true
  },
  apps: [],
  activeCategory: 'Todas',
  searchQuery: '',
  isEditMode: false,
  formState: {
    id: '',
    logoType: 'favicon',
    logoValue: '',
    uploadedDataUrl: '',
    selectedIconKey: 'rocket',
    accentColor: '#6366F1'
  }
};

// Referencias del DOM
const els = {
  hubTitleDisplay: document.getElementById('hubTitleDisplay'),
  hubSubtitleDisplay: document.getElementById('hubSubtitleDisplay'),
  editHubTitleBtn: document.getElementById('editHubTitleBtn'),
  openNewTabCheckbox: document.getElementById('openNewTabCheckbox'),
  exportBtn: document.getElementById('exportBtn'),
  importBtn: document.getElementById('importBtn'),
  importFileInput: document.getElementById('importFileInput'),
  toggleEditModeBtn: document.getElementById('toggleEditModeBtn'),
  editModeLabel: document.getElementById('editModeLabel'),
  editModeBanner: document.getElementById('editModeBanner'),
  exitEditModeBtn: document.getElementById('exitEditModeBtn'),
  newAppBtn: document.getElementById('newAppBtn'),
  searchInput: document.getElementById('searchInput'),
  categoryFilterBar: document.getElementById('categoryFilterBar'),
  appsCounter: document.getElementById('appsCounter'),
  appsGrid: document.getElementById('appsGrid'),
  // Modal de App
  appModalBackdrop: document.getElementById('appModalBackdrop'),
  modalTitle: document.getElementById('modalTitle'),
  closeModalBtn: document.getElementById('closeModalBtn'),
  cancelModalBtn: document.getElementById('cancelModalBtn'),
  appForm: document.getElementById('appForm'),
  appIdInput: document.getElementById('appIdInput'),
  appNameInput: document.getElementById('appNameInput'),
  appCategoryInput: document.getElementById('appCategoryInput'),
  existingCategoriesList: document.getElementById('existingCategoriesList'),
  appUrlInput: document.getElementById('appUrlInput'),
  appDescInput: document.getElementById('appDescInput'),
  appPinnedInput: document.getElementById('appPinnedInput'),
  logoFileInput: document.getElementById('logoFileInput'),
  logoCustomUrlInput: document.getElementById('logoCustomUrlInput'),
  logoMonogramInput: document.getElementById('logoMonogramInput'),
  iconGalleryGrid: document.getElementById('iconGalleryGrid'),
  colorSwatches: document.getElementById('colorSwatches'),
  customColorPicker: document.getElementById('customColorPicker'),
  // Vista Previa
  previewLogoBox: document.getElementById('previewLogoBox'),
  previewAppName: document.getElementById('previewAppName'),
  previewCategoryTag: document.getElementById('previewCategoryTag'),
  previewAppDesc: document.getElementById('previewAppDesc'),
  previewAppUrl: document.getElementById('previewAppUrl'),
  // Modal Hub Config
  hubConfigModal: document.getElementById('hubConfigModal'),
  closeHubConfigBtn: document.getElementById('closeHubConfigBtn'),
  cancelHubConfigBtn: document.getElementById('cancelHubConfigBtn'),
  hubConfigForm: document.getElementById('hubConfigForm'),
  hubTitleInput: document.getElementById('hubTitleInput'),
  hubSubtitleInput: document.getElementById('hubSubtitleInput'),
  toastContainer: document.getElementById('toastContainer')
};

// Utilidades de formato y seguridad
function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function normalizeUrl(rawUrl = '') {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  if (/^[a-zA-Z][a-zA-Z\d+\-.]*:\/\//.test(trimmed)) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

function extractHostname(urlStr = '') {
  try {
    const normalized = normalizeUrl(urlStr);
    const parsed = new URL(normalized);
    return parsed.hostname.replace(/^www\./, '');
  } catch {
    return urlStr || 'vínculo-directo';
  }
}

function getGoogleFaviconUrl(targetUrl = '') {
  const normalized = normalizeUrl(targetUrl);
  if (!normalized) return '';
  return `https://www.google.com/s2/favicons?sz=128&domain_url=${encodeURIComponent(normalized)}`;
}

function getInitials(name = '') {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return 'VM';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  els.toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 3200);
}

// Renderizado del Logo para tarjetas y vista previa
function buildLogoMarkup(appItem) {
  const accent = appItem.accentColor || '#6366F1';
  const initials = escapeHtml(getInitials(appItem.name || 'App'));

  if (appItem.logoType === 'icon') {
    const svg = BUILTIN_ICONS[appItem.logoValue] || BUILTIN_ICONS.rocket;
    return {
      containerStyle: `background: ${accent}15; border-color: ${accent}40; color: ${accent};`,
      fullBleed: false,
      html: svg
    };
  }

  if (appItem.logoType === 'monogram') {
    const launchpadIcon = !appItem.logoValue ? LAUNCHPAD_ICONS[getLaunchpadIcon(appItem.name)] : '';
    if (launchpadIcon) {
      return {
        containerStyle: `background: ${accent}; border-color: ${accent}; color: #ffffff;`,
        fullBleed: false,
        html: launchpadIcon
      };
    }
    const text = escapeHtml((appItem.logoValue || initials).slice(0, 3));
    return {
      containerStyle: `background: ${accent}; border-color: ${accent};`,
      fullBleed: false,
      html: `<span class="app-logo-monogram">${text}</span>`
    };
  }

  if (appItem.logoType === 'upload' || appItem.logoType === 'url') {
    const imgSrc = escapeHtml(appItem.logoValue || '');
    if (imgSrc) {
      return {
        containerStyle: `background: #FFFFFF; border-color: #E2E8F0;`,
        fullBleed: true,
        html: `<img src="${imgSrc}" alt="${escapeHtml(appItem.name)}" loading="lazy" data-fallback="${initials}" />`
      };
    }
  }

  // Por defecto: Auto Favicon de la URL
  const faviconUrl = escapeHtml(getGoogleFaviconUrl(appItem.url));
  if (faviconUrl) {
    return {
      containerStyle: `background: #F8FAFC; border-color: #E2E8F0;`,
      fullBleed: false,
      html: `<img src="${faviconUrl}" alt="${escapeHtml(appItem.name)}" loading="lazy" data-fallback="${initials}" />`
    };
  }

  return {
    containerStyle: `background: ${accent}; border-color: ${accent};`,
    fullBleed: false,
    html: `<span class="app-logo-monogram">${initials}</span>`
  };
}

// Persistencia Híbrida (Servidor + LocalStorage de respaldo para Render Free Tier)
async function loadInitialStore() {
  let localData = null;
  try {
    const rawLocal = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (rawLocal) {
      localData = JSON.parse(rawLocal);
    }
  } catch {
    localData = null;
  }

  try {
    const res = await fetch('/api/store');
    if (res.ok) {
      const serverData = await res.json();
      if (localData && Array.isArray(localData.apps) && localData.apps.length > 0 && localData.updatedAt) {
        const serverHasOnlyDefaults =
          serverData.apps.length === 2 &&
          serverData.apps.some((a) => a.id === 'app-render-dashboard');

        if (serverHasOnlyDefaults && (!serverData.updatedAt || localData.updatedAt > serverData.updatedAt)) {
          state.hubConfig = { ...state.hubConfig, ...(localData.hubConfig || {}) };
          state.apps = localData.apps;
          await syncStoreToServer(false);
          renderAll();
          return;
        }
      }

      state.hubConfig = { ...state.hubConfig, ...(serverData.hubConfig || {}) };
      state.apps = Array.isArray(serverData.apps) ? serverData.apps : [];
      saveToLocalCache();
      renderAll();
      return;
    }
  } catch {
    // Si está en modo offline o Static Site puro, usa LocalStorage
  }

  if (localData && Array.isArray(localData.apps)) {
    state.hubConfig = { ...state.hubConfig, ...(localData.hubConfig || {}) };
    state.apps = localData.apps;
  }
  renderAll();
}

function saveToLocalCache() {
  const payload = {
    hubConfig: state.hubConfig,
    apps: state.apps,
    updatedAt: Date.now()
  };
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(payload));
}

async function syncStoreToServer(notify = false) {
  saveToLocalCache();
  try {
    await fetch('/api/store', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        hubConfig: state.hubConfig,
        apps: state.apps
      })
    });
    if (notify) showToast('Cambios guardados y sincronizados');
  } catch {
    if (notify) showToast('Guardado en el navegador local');
  }
}

// Renderizado de toda la interfaz
function renderAll() {
  els.openNewTabCheckbox.checked = state.hubConfig.openInNewTab !== false;
  renderCategories();
  renderAppsGrid();
}

function renderCategories() {
  const datalistCategories = new Set(['Infraestructura', 'Desarrollo', 'IA', 'Finanzas', 'Utilidades']);

  for (const item of state.apps) {
    const cat = (item.category || 'General').trim();
    if (cat) {
      datalistCategories.add(cat);
    }
  }

  if (els.existingCategoriesList) {
    els.existingCategoriesList.innerHTML = Array.from(datalistCategories)
      .map((cat) => `<option value="${escapeHtml(cat)}"></option>`)
      .join('');
  }
}

function getFilteredApps() {
  const query = state.searchQuery.trim().toLowerCase();

  return state.apps
    .filter((item) => {
      if (!query) return true;

      return (
        (item.name || '').toLowerCase().includes(query) ||
        (item.description || '').toLowerCase().includes(query) ||
        (item.url || '').toLowerCase().includes(query) ||
        (item.category || '').toLowerCase().includes(query)
      );
    })
    .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)));
}

function renderAppsGrid() {
  const filtered = getFilteredApps();

  const targetAttr = state.hubConfig.openInNewTab !== false ? 'target="_blank" rel="noopener noreferrer"' : '';

  const cardsHtml = filtered
    .map((item) => {
      const safeUrl = escapeHtml(normalizeUrl(item.url));
      const logo = buildLogoMarkup(item);

      return `
        <a
          href="${safeUrl}"
          ${targetAttr}
          class="app-card"
          data-id="${escapeHtml(item.id)}"
        >
          <div class="app-icon-wrapper">
            <div class="app-logo-container ${logo.fullBleed ? 'full-bleed' : ''}" style="${logo.containerStyle}">
              ${logo.html}
            </div>
            <div class="card-quick-actions">
              <button
                type="button"
                class="card-action-btn"
                data-action="edit"
                data-id="${escapeHtml(item.id)}"
                title="Editar"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                  <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
                </svg>
              </button>
              <button
                type="button"
                class="card-action-btn delete-btn"
                data-action="delete"
                data-id="${escapeHtml(item.id)}"
                title="Eliminar"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                  <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                </svg>
              </button>
            </div>
          </div>
          <span class="card-title">${escapeHtml(item.name)}</span>
        </a>
      `;
    })
    .join('');

  const addTileHtml = `
    <button type="button" class="add-card-tile" id="gridAddAppTile" title="Agregar nueva aplicación">
      <div class="add-card-icon">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
          <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
        </svg>
      </div>
      <span class="card-title">Agregar</span>
    </button>
  `;

  els.appsGrid.innerHTML = cardsHtml + addTileHtml;

  // Fallback elegante si alguna imagen externa falla en cargar
  els.appsGrid.querySelectorAll('img[data-fallback]').forEach((imgEl) => {
    imgEl.addEventListener('error', () => {
      const fallbackText = imgEl.getAttribute('data-fallback') || 'APP';
      const parent = imgEl.parentElement;
      if (parent) {
        parent.classList.remove('full-bleed');
        parent.innerHTML = `<span class="app-logo-monogram">${escapeHtml(fallbackText)}</span>`;
      }
    });
  });
}

// Inicialización de Galería de Íconos y Paleta de Colores en el Modal
function initModalPickers() {
  els.iconGalleryGrid.innerHTML = Object.entries(BUILTIN_ICONS)
    .map(
      ([key, svg]) => `
      <button
        type="button"
        class="icon-choice-btn ${state.formState.selectedIconKey === key ? 'selected' : ''}"
        data-icon-key="${key}"
        title="Ícono ${key}"
      >
        ${svg}
      </button>
    `
    )
    .join('');

  const swatchesMarkup = PRESET_COLORS.map(
    (hex) => `
    <button
      type="button"
      class="color-swatch ${state.formState.accentColor.toLowerCase() === hex.toLowerCase() ? 'active' : ''}"
      style="background-color: ${hex};"
      data-color="${hex}"
      aria-label="Color ${hex}"
    ></button>
  `
  ).join('');

  els.colorSwatches.insertAdjacentHTML('afterbegin', swatchesMarkup);
}

function setLogoModeTab(mode) {
  state.formState.logoType = mode;
  document.querySelectorAll('.logo-tab').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.mode === mode);
  });

  ['favicon', 'upload', 'url', 'icon', 'monogram'].forEach((panelKey) => {
    const panel = document.getElementById(`panel-${panelKey}`);
    if (panel) {
      panel.hidden = panelKey !== mode;
    }
  });

  updateLivePreview();
}

function getResolvedLogoValueFromForm() {
  const mode = state.formState.logoType;
  if (mode === 'upload') return state.formState.uploadedDataUrl || '';
  if (mode === 'url') return els.logoCustomUrlInput.value.trim();
  if (mode === 'icon') return state.formState.selectedIconKey || 'rocket';
  if (mode === 'monogram') return els.logoMonogramInput.value.trim().toUpperCase();
  return getGoogleFaviconUrl(els.appUrlInput.value.trim());
}

function updateLivePreview() {
  const name = els.appNameInput.value.trim() || 'Nombre de tu App';
  const url = els.appUrlInput.value.trim() || 'https://tu-app.onrender.com';

  els.previewAppName.textContent = name;
  els.previewAppUrl.textContent = normalizeUrl(url);

  const previewItem = {
    name,
    url,
    logoType: state.formState.logoType,
    logoValue: getResolvedLogoValueFromForm(),
    accentColor: state.formState.accentColor
  };

  const logo = buildLogoMarkup(previewItem);
  els.previewLogoBox.className = `app-logo-container ${logo.fullBleed ? 'full-bleed' : ''}`;
  els.previewLogoBox.setAttribute('style', logo.containerStyle);
  els.previewLogoBox.innerHTML = logo.html;
}

// Abrir Modal para Crear o Editar App
function openAppModal(existingApp = null) {
  els.appForm.reset();

  if (existingApp) {
    els.appIdInput.value = existingApp.id;
    els.appNameInput.value = existingApp.name || '';
    els.appUrlInput.value = existingApp.url || '';
    els.appPinnedInput.checked = Boolean(existingApp.pinned);

    state.formState.id = existingApp.id;
    state.formState.accentColor = existingApp.accentColor || '#6366F1';
    state.formState.logoType = existingApp.logoType || 'favicon';

    if (existingApp.logoType === 'upload') {
      state.formState.uploadedDataUrl = existingApp.logoValue || '';
    } else if (existingApp.logoType === 'url') {
      els.logoCustomUrlInput.value = existingApp.logoValue || '';
    } else if (existingApp.logoType === 'icon') {
      state.formState.selectedIconKey = existingApp.logoValue || 'rocket';
    } else if (existingApp.logoType === 'monogram') {
      els.logoMonogramInput.value = existingApp.logoValue || '';
    }
  } else {
    els.appIdInput.value = '';
    state.formState = {
      id: '',
      logoType: 'favicon',
      logoValue: '',
      uploadedDataUrl: '',
      selectedIconKey: 'rocket',
      accentColor: '#6366F1'
    };
  }

  els.customColorPicker.value = state.formState.accentColor;
  refreshColorSwatchUI();
  refreshIconGalleryUI();
  setLogoModeTab(state.formState.logoType);
  els.appModalBackdrop.hidden = false;
  els.appNameInput.focus();
}

function closeAppModal() {
  els.appModalBackdrop.hidden = true;
}

function refreshColorSwatchUI() {
  els.colorSwatches.querySelectorAll('.color-swatch').forEach((btn) => {
    btn.classList.toggle(
      'active',
      btn.dataset.color.toLowerCase() === state.formState.accentColor.toLowerCase()
    );
  });
}

function refreshIconGalleryUI() {
  els.iconGalleryGrid.querySelectorAll('.icon-choice-btn').forEach((btn) => {
    btn.classList.toggle('selected', btn.dataset.iconKey === state.formState.selectedIconKey);
  });
}

// Conversión de imagen subida a DataURL optimizado en Canvas (para que pese muy poco y sea instantáneo)
function handleLogoFileUpload(file) {
  if (!file || !file.type.startsWith('image/')) {
    showToast('Por favor selecciona un archivo de imagen válido.');
    return;
  }

  const reader = new FileReader();
  reader.onload = (event) => {
    const img = new Image();
    img.onload = () => {
      const MAX_SIZE = 256;
      let width = img.width;
      let height = img.height;

      if (width > MAX_SIZE || height > MAX_SIZE) {
        if (width > height) {
          height = Math.round((height * MAX_SIZE) / width);
          width = MAX_SIZE;
        } else {
          width = Math.round((width * MAX_SIZE) / height);
          height = MAX_SIZE;
        }
      }

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);

      state.formState.uploadedDataUrl = canvas.toDataURL('image/webp', 0.9);
      setLogoModeTab('upload');
      showToast('Logo cargado correctamente');
    };
    img.src = event.target.result;
  };
  reader.readAsDataURL(file);
}

// Eventos e Interacciones
function attachEventListeners() {
  els.closeModalBtn.addEventListener('click', closeAppModal);
  els.cancelModalBtn.addEventListener('click', closeAppModal);

  // Cerrar modales al hacer clic fuera
  els.appModalBackdrop.addEventListener('click', (e) => {
    if (e.target === els.appModalBackdrop) closeAppModal();
  });

  // Delegación de eventos en la grilla de tarjetas
  els.appsGrid.addEventListener('click', async (e) => {
    const addTile = e.target.closest('#gridAddAppTile');
    if (addTile) {
      openAppModal(null);
      return;
    }

    const actionBtn = e.target.closest('.card-action-btn');
    if (actionBtn) {
      e.preventDefault();
      e.stopPropagation();

      const appId = actionBtn.dataset.id;
      const action = actionBtn.dataset.action;
      const targetApp = state.apps.find((a) => a.id === appId);
      if (!targetApp) return;

      if (action === 'edit') {
        openAppModal(targetApp);
      } else if (action === 'pin') {
        targetApp.pinned = !targetApp.pinned;
        await syncStoreToServer(true);
        renderAppsGrid();
      } else if (action === 'delete') {
        const confirmed = window.confirm(`¿Seguro que deseas eliminar "${targetApp.name}" de tus vínculos?`);
        if (confirmed) {
          state.apps = state.apps.filter((a) => a.id !== appId);
          await syncStoreToServer(true);
          renderAll();
        }
      }
    }
  });

  // Atajo de teclado 'Escape' para cerrar modal
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAppModal();
      els.hubConfigModal.hidden = true;
    }
  });

  // Tabs de selección de Logo
  document.querySelectorAll('.logo-tab').forEach((tabBtn) => {
    tabBtn.addEventListener('click', () => {
      setLogoModeTab(tabBtn.dataset.mode);
    });
  });

  // Subir archivo de logo
  els.logoFileInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file) handleLogoFileUpload(file);
  });

  // Permitir pegar imagen directamente desde el portapapeles (Ctrl+V) dentro del modal
  window.addEventListener('paste', (e) => {
    if (els.appModalBackdrop.hidden) return;
    const items = e.clipboardData?.items || [];
    for (const item of items) {
      if (item.type.startsWith('image/')) {
        const file = item.getAsFile();
        if (file) {
          handleLogoFileUpload(file);
          break;
        }
      }
    }
  });

  // Selección de ícono integrado
  els.iconGalleryGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.icon-choice-btn');
    if (!btn) return;
    state.formState.selectedIconKey = btn.dataset.iconKey;
    refreshIconGalleryUI();
    updateLivePreview();
  });

  // Selección de color de acento
  els.colorSwatches.addEventListener('click', (e) => {
    const swatch = e.target.closest('.color-swatch');
    if (!swatch) return;
    state.formState.accentColor = swatch.dataset.color;
    els.customColorPicker.value = state.formState.accentColor;
    refreshColorSwatchUI();
    updateLivePreview();
  });

  els.customColorPicker.addEventListener('input', (e) => {
    state.formState.accentColor = e.target.value;
    refreshColorSwatchUI();
    updateLivePreview();
  });

  // Actualizar vista previa al escribir
  [els.appNameInput, els.appUrlInput, els.logoCustomUrlInput, els.logoMonogramInput].filter(Boolean).forEach(
    (inputEl) => {
      inputEl.addEventListener('input', updateLivePreview);
    }
  );

  // Guardar formulario de Aplicación
  els.appForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = els.appNameInput.value.trim();
    const rawUrl = els.appUrlInput.value.trim();
    if (!name || !rawUrl) {
      showToast('Completa el nombre y el vínculo de la aplicación.');
      return;
    }

    const appPayload = {
      id: els.appIdInput.value || `app-${Date.now()}`,
      name,
      url: normalizeUrl(rawUrl),
      description: '',
      category: 'General',
      logoType: state.formState.logoType,
      logoValue: getResolvedLogoValueFromForm(),
      accentColor: state.formState.accentColor,
      pinned: els.appPinnedInput.checked,
      createdAt: new Date().toISOString()
    };

    const existingIdx = state.apps.findIndex((item) => item.id === appPayload.id);
    if (existingIdx >= 0) {
      state.apps[existingIdx] = { ...state.apps[existingIdx], ...appPayload };
    } else {
      state.apps.unshift(appPayload);
    }

    closeAppModal();
    await syncStoreToServer(true);
    renderAll();
  });

  // Toggle abrir en nueva pestaña
  els.openNewTabCheckbox.addEventListener('change', async (e) => {
    state.hubConfig.openInNewTab = e.target.checked;
    await syncStoreToServer(false);
    renderAppsGrid();
  });
}

// Arranque
initModalPickers();
attachEventListeners();
loadInitialStore();
