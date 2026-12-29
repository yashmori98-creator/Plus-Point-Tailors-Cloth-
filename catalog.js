// ============================================================================
// Plus Point Tailors & Cloth — Shared Catalog, Settings & Cloud Sync
// Single source of truth used by BOTH index.html and admin.html.
//
// To enable LIVE cross-device sync (so Admin changes show on ALL phones):
//   1. Create a free Supabase project and run supabase-setup.sql
//   2. Paste your Project URL and Publishable key into SUPABASE_CONFIG below
//   3. Run supabase-setup.sql in Supabase SQL Editor and add an auth user
//      (email used in website_admins) with a password; then sign in from admin page
// ============================================================================

const SUPABASE_CONFIG = {
  url: '',     // paste: 'https://<project>.supabase.co'
  anonKey: 'sb_publishable_-wNMb7bqVR_WlGuZ0XylGw_YLWtcMS0'
};

const DEFAULT_CATALOG = {
  settings: {
    animationsEnabled: false,
    settingsVersion: 2
  },
  fabrics: [
    {
      id: 'fabric-formal-cotton',
      occasion: 'Office & Formal',
      name: 'Pure Cotton & Poplin Shirting',
      desc: 'Breathable, crisp cotton weaves made for sharp daily office shirts and smart formals.',
      price: 450,
      unit: '/ meter',
      img: 'assets/fabric-formal-cotton.webp',
      placeholderHint: 'assets/fabric-formal-cotton.webp',
      tone: 'linear-gradient(135deg, #F7F3EB 0%, #DFD8C8 100%)'
    },
    {
      id: 'fabric-suiting',
      occasion: 'Suits & Blazers',
      name: 'Terry-Wool & Formal Suiting',
      desc: 'Smooth fall and wrinkle resistance ideal for structured trousers, blazers and two-piece suits.',
      price: 950,
      unit: '/ meter',
      img: 'assets/fabric-suiting.webp',
      placeholderHint: 'assets/fabric-suiting.webp',
      tone: 'linear-gradient(135deg, #E8EAE4 0%, #C6CDC1 100%)'
    },
    {
      id: 'fabric-wedding-silk',
      occasion: 'Wedding & Royal',
      name: 'Silk, Brocade & Jacquard',
      desc: 'Rich traditional textures crafted for groom sherwanis, Jodhpuri suits and grand celebrations.',
      price: 1800,
      unit: '/ meter',
      img: 'assets/fabric-wedding-silk.webp',
      placeholderHint: 'assets/fabric-wedding-silk.webp',
      tone: 'linear-gradient(135deg, #F5ECD9 0%, #D9BC89 100%)'
    },
    {
      id: 'fabric-festive-kurta',
      occasion: 'Festive & Ethnic',
      name: 'Cotton-Silk & Chanderi',
      desc: 'Lightweight sheen with all-day comfort for Diwali, Navratri and family kurta-pajamas.',
      price: 650,
      unit: '/ meter',
      img: 'assets/fabric-festive-kurta.webp',
      placeholderHint: 'assets/fabric-festive-kurta.webp',
      tone: 'linear-gradient(135deg, #F3ECE0 0%, #DEC9A4 100%)'
    },
    {
      id: 'fabric-linen',
      occasion: 'Summer & Casual',
      name: 'Pure Linen & Linen Blends',
      desc: 'Airy, relaxed drape perfect for Ahmedabad summers, casual shirts and breezy trousers.',
      price: 750,
      unit: '/ meter',
      img: 'assets/fabric-linen.webp',
      placeholderHint: 'assets/fabric-linen.webp',
      tone: 'linear-gradient(135deg, #EEF0EA 0%, #CFD5C9 100%)'
    },
    {
      id: 'fabric-party-velvet',
      occasion: 'Party & Reception',
      name: 'Velvet, Tweed & Textured Weaves',
      desc: 'Statement fabrics designed for evening receptions, bandhgalas and custom winter jackets.',
      price: 1400,
      unit: '/ meter',
      img: 'assets/fabric-party-velvet.webp',
      placeholderHint: 'assets/fabric-party-velvet.webp',
      tone: 'linear-gradient(135deg, #E2E4DE 0%, #B8C0B3 100%)'
    }
  ],
  services: [
    {
      id: 'tailor-sherwani',
      name: 'Sherwani',
      img: 'assets/sher.webp',
      time: '10–14 days',
      price: 3500,
      unit: '',
      badge: 'Wedding & Ethnic',
      span: 'sm:col-span-2 lg:row-span-2'
    },
    {
      id: 'tailor-shirt',
      name: 'Formal Shirt',
      img: 'assets/shirt.webp',
      time: '4–6 days | Urgent 48-hr on request',
      price: 450,
      unit: '',
      badge: 'Custom Fit',
      span: ''
    },
    {
      id: 'tailor-trouser',
      name: 'Trouser',
      img: 'assets/pant.webp',
      time: '4–6 days | Urgent 48-hr on request',
      price: 550,
      unit: '',
      badge: 'Custom Fit',
      span: ''
    },
    {
      id: 'tailor-kurta',
      name: 'Kurta-Pajama',
      img: 'assets/kurta.webp',
      time: '5–7 days',
      price: 800,
      unit: '',
      badge: 'Festive',
      span: ''
    },
    {
      id: 'tailor-alterations',
      name: 'Alterations',
      img: 'assets/alt.webp',
      time: '1–2 days',
      price: 100,
      unit: '',
      badge: 'Quick Service',
      span: ''
    }
  ]
};

const CATALOG_STORAGE_KEY = 'plus_point_price_overrides_v1';
const SETTINGS_STORAGE_KEY = 'plus_point_settings_v1';

function getSiteSettings() {
  const defaults = (DEFAULT_CATALOG && DEFAULT_CATALOG.settings) || {};
  const defaultAnim = defaults.animationsEnabled !== false;
  const defaultVersion = Number(defaults.settingsVersion) || 1;
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return { animationsEnabled: defaultAnim, settingsVersion: defaultVersion };
    const parsed = JSON.parse(raw);
    const storedVersion = Number(parsed && parsed.settingsVersion) || 0;
    if (storedVersion < defaultVersion) {
      return { animationsEnabled: defaultAnim, settingsVersion: defaultVersion };
    }
    return {
      animationsEnabled: typeof parsed.animationsEnabled === 'boolean' ? parsed.animationsEnabled : defaultAnim,
      settingsVersion: storedVersion
    };
  } catch {
    return { animationsEnabled: defaultAnim, settingsVersion: defaultVersion };
  }
}

function saveSiteSettings(settings) {
  const defaults = (DEFAULT_CATALOG && DEFAULT_CATALOG.settings) || {};
  const baseVersion = Number(defaults.settingsVersion) || 1;
  const requestedVersion = Number(settings && settings.settingsVersion) || 0;
  localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify({
    animationsEnabled: Boolean(settings && settings.animationsEnabled),
    settingsVersion: Math.max(baseVersion, requestedVersion) + 1
  }));
}

function clearSiteSettings() {
  localStorage.removeItem(SETTINGS_STORAGE_KEY);
}

function formatINR(amount) {
  const num = Number(amount);
  if (!Number.isFinite(num) || num < 0) return '₹0';
  return '₹' + Math.round(num).toLocaleString('en-IN');
}

function formatPrice(item) {
  return formatINR(item.price) + (item.unit ? ' ' + item.unit : '');
}

function getPriceOverrides() {
  try {
    const raw = localStorage.getItem(CATALOG_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function savePriceOverrides(overrides) {
  localStorage.setItem(CATALOG_STORAGE_KEY, JSON.stringify(overrides));
}

function clearPriceOverrides() {
  localStorage.removeItem(CATALOG_STORAGE_KEY);
}

function isCloudEnabled() {
  return Boolean(
    typeof SUPABASE_CONFIG !== 'undefined' &&
    SUPABASE_CONFIG.url &&
    SUPABASE_CONFIG.anonKey
  );
}

function cloudBaseUrl() {
  return String(SUPABASE_CONFIG.url || '').replace(/\/+$/, '');
}

async function fetchCloudConfig() {
  if (!isCloudEnabled()) return null;
  try {
    const res = await fetch(
      `${cloudBaseUrl()}/rest/v1/website_settings?id=eq.1&select=settings`,
      {
        headers: {
          apikey: SUPABASE_CONFIG.anonKey,
          'Content-Type': 'application/json',
          Prefer: 'return=representation'
        },
        cache: 'no-store'
      }
    );
    if (!res.ok) return null;
    const rows = await res.json();
    if (!Array.isArray(rows) || !rows.length) return null;
    const settings = rows[0] && typeof rows[0].settings === 'object' ? rows[0].settings : {};
    const defaultAnim = !(DEFAULT_CATALOG.settings && DEFAULT_CATALOG.settings.animationsEnabled === false);
    const animationsEnabled = typeof settings.animationsEnabled === 'boolean' ? settings.animationsEnabled : defaultAnim;
    const prices = settings.prices && typeof settings.prices === 'object' ? settings.prices : {};
    saveSiteSettings({ animationsEnabled });
    savePriceOverrides(prices);
    return { animationsEnabled, prices };
  } catch {
    return null;
  }
}

async function saveCloudConfig({ animationsEnabled, prices }, accessToken) {
  if (!isCloudEnabled() || !accessToken) {
    throw new Error('Cloud sync is not configured or session expired.');
  }
  const res = await fetch(`${cloudBaseUrl()}/rest/v1/website_settings?id=eq.1`, {
    method: 'PATCH',
    headers: {
      apikey: SUPABASE_CONFIG.anonKey,
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
      Prefer: 'return=representation'
    },
    body: JSON.stringify({
      settings: {
        animationsEnabled: Boolean(animationsEnabled),
        prices: prices && typeof prices === 'object' ? prices : {}
      },
      updated_at: new Date().toISOString()
    })
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(errText || `Cloud save failed (${res.status})`);
  }
  saveSiteSettings({ animationsEnabled });
  savePriceOverrides(prices || {});
  return res.json();
}

async function cloudSignIn(email, password) {
  if (!isCloudEnabled()) throw new Error('Supabase is not configured.');
  const res = await fetch(`${cloudBaseUrl()}/auth/v1/token?grant_type=password`, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_CONFIG.anonKey,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ email, password })
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error_description || data.msg || 'Invalid email or password.');
  }
  return data;
}

async function cloudSignOut(accessToken) {
  if (!isCloudEnabled() || !accessToken) return;
  try {
    await fetch(`${cloudBaseUrl()}/auth/v1/logout`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_CONFIG.anonKey,
        Authorization: `Bearer ${accessToken}`
      }
    });
  } catch { /* ignore */ }
}

function getCatalog() {
  const overrides = getPriceOverrides();
  const applyOverride = item => {
    const hasOverride = Object.prototype.hasOwnProperty.call(overrides, item.id);
    const val = hasOverride ? Number(overrides[item.id]) : item.price;
    return {
      ...item,
      price: Number.isFinite(val) && val >= 0 ? val : item.price,
      defaultPrice: item.price,
      isOverridden: hasOverride && Number(val) !== Number(item.price)
    };
  };
  return {
    fabrics: DEFAULT_CATALOG.fabrics.map(applyOverride),
    services: DEFAULT_CATALOG.services.map(applyOverride)
  };
}

function buildExportedCatalogJS(mergedPricesMap, settingsOverride) {
  const currentSettings = settingsOverride || getSiteSettings();
  const nextVersion = (Number(currentSettings.settingsVersion) || 0) + 1;
  const nextCatalog = {
    settings: {
      animationsEnabled: Boolean(currentSettings.animationsEnabled),
      settingsVersion: nextVersion
    },
    fabrics: DEFAULT_CATALOG.fabrics.map(item => ({
      ...item,
      price: Object.prototype.hasOwnProperty.call(mergedPricesMap, item.id)
        ? Math.max(0, Math.round(Number(mergedPricesMap[item.id])))
        : item.price
    })),
    services: DEFAULT_CATALOG.services.map(item => ({
      ...item,
      price: Object.prototype.hasOwnProperty.call(mergedPricesMap, item.id)
        ? Math.max(0, Math.round(Number(mergedPricesMap[item.id])))
        : item.price
    }))
  };

  return `// ============================================================================
// Plus Point Tailors & Cloth — Shared Catalog & Price Configuration
// Exported from admin.html on ${new Date().toISOString().slice(0, 10)}
// ============================================================================

const DEFAULT_CATALOG = ${JSON.stringify(nextCatalog, null, 2)};

const CATALOG_STORAGE_KEY = 'plus_point_price_overrides_v1';
const SETTINGS_STORAGE_KEY = 'plus_point_settings_v1';

${getSiteSettings.toString()}

${saveSiteSettings.toString()}

${clearSiteSettings.toString()}

${formatINR.toString()}

${formatPrice.toString()}

${getPriceOverrides.toString()}

${savePriceOverrides.toString()}

${clearPriceOverrides.toString()}

${getCatalog.toString()}

${buildExportedCatalogJS.toString()}
`;
}
