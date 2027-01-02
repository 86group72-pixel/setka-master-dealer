'use strict';

/* ============ Данные категорий ============ */
const CATS = [
  {
    id: 'mosquito', name: 'Рамочная сетка', title: 'Сетка', priceMode: 'formula',
    bounds: { wMin: 100, wMax: 2500, hMin: 100, hMax: 2800 },
    fabrics: [
      { name: 'Стандарт', surcharge: 0 },
      { name: 'Антимошка', surcharge: 500 },
      { name: 'Антимошка Премиум', surcharge: 1000 },
      { name: 'Антипыль', surcharge: 2000 },
    ],
    profileColors: [
      { name: 'Белый', extra: 0, swatch: '#f1f1f1' },
      { name: 'Коричневый', extra: 100, swatch: '#5a3d2b' },
      { name: 'Антрацит', extra: 300, swatch: '#3b4147' },
    ],
    variantLabel: 'Версия',
    variants: [{ name: 'Рамочная' }],
  },
  {
    id: 'mesh', name: 'Сетка плиссе', title: 'Сетка плиссе', priceMode: 'pricebook',
    pb: 'setka',
    bounds: { wMin: 250, wMax: 6000, hMin: 250, hMax: 3500 },
    profileColors: [
      { name: 'Белый', extra: 0, swatch: '#f1f1f1' },
      { name: 'Коричневый', extra: 100, swatch: '#5a3d2b' },
      { name: 'Антрацит', extra: 300, swatch: '#3b4147' },
      { name: 'Чёрный', extra: 0, swatch: '#1d1c1c' },
    ],
    fabrics: [
      { name: 'Стандарт', slot: 0 },
      { name: 'Евро', slot: 2 },
      { name: 'Антипыль', slot: 2 },
    ],
    variantLabel: 'Количество створок',
    variants: [
      { name: 'Одностворчатая', slotOffset: 0, wMax: 2700, hMax: 3000, maxArea: 7, rangeText: 'Ширина: 250–2700 мм · Высота: 250–3000 мм · до 7 м²' },
      { name: 'Двухстворчатая', slotOffset: 1, wMax: 6000, rangeText: 'Ширина: 250–6000 мм' },
    ],
  },
  {
    id: 'curtain', name: 'Жалюзи гофре', title: 'Жалюзи гофре', priceMode: 'pricebook',
    pb: 'jaluzi',
    bounds: { wMin: 200, wMax: 1800, hMin: 200, hMax: 2500 },
    profileColors: [
      { name: 'Белый', extra: 0, swatch: '#f1f1f1' },
      { name: 'Антрацит', extra: 300, swatch: '#3b4147' },
      { name: 'Бежевый', extra: 0, swatch: '#d8c1a0' },
      { name: 'Светло-серый', extra: 0, swatch: '#cfd3d6' },
    ],
    fabricColors: ['Белый', 'Песочный', 'Светло-серый', 'Тёмно-серый', 'Синий'],
    variantLabel: 'Тип полотна',
    variants: [
      { name: 'Полупрозрачный 50%', slot: 0, wMax: 1800, hMax: 1800, rangeText: '50%: до 1800 × 1800 мм' },
      { name: 'Блэкаут', slot: 1, wMax: 1200, hMax: 2500, rangeText: 'Блэкаут: до 1200 × 2500 мм' },
    ],
  },
  {
    id: 'partition', name: 'Перегородка гофре', title: 'Перегородка гофре', priceMode: 'pricebook',
    pb: 'peregorodka',
    bounds: { wMin: 250, wMax: 2700, hMin: 250, hMax: 3000 },
    profileColors: [
      { name: 'Белый', extra: 0, swatch: '#f1f1f1' },
      { name: 'Коричневый', extra: 100, swatch: '#5a3d2b' },
      { name: 'Антрацит', extra: 300, swatch: '#3b4147' },
      { name: 'Чёрный', extra: 0, swatch: '#1d1c1c' },
    ],
    fabricColors: ['Белый', 'Песочный', 'Светло-серый', 'Тёмно-серый', 'Синий'],
    variantLabel: 'Количество створок',
    variants: [
      { name: 'Одностворчатая', slot: 0, wMax: 2700, maxArea: 7, rangeText: 'Ширина: 250–2700 мм, до 7 м²' },
      { name: 'Двухстворчатая', slot: 1, wMin: 200, hMin: 200, wMax: 6000, rangeText: 'Ширина: 200–6000 мм' },
    ],
  },
  {
    id: 'mansard', name: 'Мансарда', title: 'Мансарда', priceMode: 'pricebook',
    pb: 'mansarda',
    bounds: { wMin: 100, wMax: 1200, hMin: 100, hMax: 2600 },
    profileColors: [
      { name: 'Белый', extra: 0, swatch: '#f1f1f1' },
      { name: 'Коричневый', extra: 100, swatch: '#5a3d2b' },
      { name: 'Антрацит', extra: 300, swatch: '#3b4147' },
      { name: 'Чёрный', extra: 0, swatch: '#1d1c1c' },
    ],
    fabricColors: ['Белый', 'Песочный', 'Светло-серый', 'Тёмно-серый', 'Синий'],
    variantLabel: 'Вариант',
    variants: [
      { name: 'Жалюзи гофре', slot: 0 },
      { name: 'Москитная сетка', slot: 1 },
      { name: 'Жалюзи + сетка (2 в 1)', slot: 2 },
    ],
  },
];

const MOSQUITO_TIERS = [[0.35, 800], [0.5, 1000], [0.6, 1300], [1.0, 1500], [1.5, 1700], [1.7, 2000], [1.9, 2200], [2.1, 2400]];
const FABRIC_COLORS_BY_CAT = { curtain: ['Белый', 'Песочный', 'Светло-серый', 'Тёмно-серый', 'Синий'], partition: ['Белый', 'Песочный', 'Светло-серый', 'Тёмно-серый', 'Синий'], mansard: ['Белый', 'Песочный', 'Светло-серый', 'Тёмно-серый', 'Синий'] };
const FABRIC_SWATCH = { 'Белый': '#f1f1f1', 'Песочный': '#e8d8b8', 'Светло-серый': '#cfd3d6', 'Тёмно-серый': '#6c757d', 'Синий': '#4a6c8c' };
const PRICEBOOK_FILES = {
  setka: { w0: 250, h0: 250, step: 5, nw: 1151, nh: 651, variants: 6, url: 'setka-ba5e8a12.bin' },
  jaluzi: { w0: 200, h0: 200, step: 5, nw: 321, nh: 461, variants: 3, url: 'jaluzi-5313f30a.bin' },
  peregorodka: { w0: 200, h0: 200, step: 5, nw: 1161, nh: 561, variants: 3, url: 'peregorodka-394a005d.bin' },
  mansarda: { w0: 100, h0: 100, step: 5, nw: 221, nh: 501, variants: 3, url: 'mansarda-54e1cb3a.bin' },
};

/* ============ Направления открывания ============ */
const DIRECTION_SETS = {
  single4: [
    { value: 'left', label: '← Влево' },
    { value: 'right', label: '→ Вправо' },
    { value: 'up', label: '↑ Вверх' },
  ],
  center: [{ value: 'center', label: '↔ От центра' }],
  mansard: [
    { value: 'mansarda', label: '↥ Снизу-вверх' },
    { value: 'up', label: '↓ Сверху вниз' },
  ],
};

function getDirectionsForCurrent() {
  const c = currentCat();
  if (c.id === 'mosquito') return [];
  if (c.id === 'mesh' || c.id === 'partition') {
    return state.variantIdx === 1 ? DIRECTION_SETS.center : DIRECTION_SETS.single4;
  }
  if (c.id === 'curtain') return [];
  if (c.id === 'mansard') {
    return /2\s*в\s*1|2в1/i.test(currentVariant().name) ? DIRECTION_SETS.center : DIRECTION_SETS.mansard;
  }
  return [];
}
function currentDirectionLabel() {
  const opts = getDirectionsForCurrent();
  const o = opts.find(x => x.value === state.direction);
  return o ? o.label : '';
}
const HANDLE_OPTIONS = [
  { value: 'none', label: 'Нет' },
  { value: 'front', label: 'С лицевой стороны' },
  { value: 'back', label: 'С обратной стороны' },
  { value: 'both', label: 'С двух сторон' },
];
const SASH_OPTIONS = [
  { value: 'none', label: 'Без выемки' },
  { value: 'front', label: 'С лицевой стороны' },
  { value: 'back', label: 'С обратной стороны' },
];
function hasHandleChoice() {
  return state.cat === 'mesh' || state.cat === 'partition' || state.cat === 'mansard';
}
function currentHandleLabel() {
  const o = HANDLE_OPTIONS.find(x => x.value === state.handle);
  return o ? o.label : '';
}
function currentSashLabel() {
  const o = SASH_OPTIONS.find(x => x.value === state.sash);
  return o ? o.label : '';
}

/* ============ Состояние ============ */
const state = {
  cat: 'mosquito',
  variantIdx: 0,
  fabricIdx: 0,
  profileColorIdx: 0,
  fabricColor: 'Белый',
  direction: 'left',
  handle: 'none',
  sash: 'none',
  lowerThreshold: false,
  width: 0,
  height: 0,
  loading: false,
};

const DB_KEY = 'sm-app-v2';
const SESSION_KEY = 'sm-session';
const SUPABASE_URL = 'https://epwqmwzkqvfbjslzqlgx.supabase.co';
const SUPABASE_KEY = 'sb_publishable_HHDsoyRsrBWeQXOYF7Vj2Q_5ZPK6bmH';
const SB_SESSION_KEY = 'sm-sb-session';
let sbSession = null;
let userStateTimer = null;
let notifications = [];
let notifSocket = null;
let notifReconnectTimer = null;
let notifHeartbeatTimer = null;
let notifRef = 0;
const MAX_ORDER_URL = 'https://functions.yandexcloud.net/d4eg2g27vsisnmq99boh';
// Роль «Партнёр» временно отключена. Для включения установите true.
const PARTNER_ROLE_ENABLED = false;
const ROLE_LABELS = { superadmin: 'Суперадмин', superowner: 'Владелец', owner: 'Партнёр', dealer: 'Дилер', subdealer: 'Дилер', measurer: 'Замерщик', installer: 'Монтажник', measurer_installer: 'Замерщик/Монтажник', assembler: 'Сборщик' };
const DEALER_DISCOUNT_PCT = 30;
const SUBDEALER_MAX_MARKUP = 15;
const SUBDEALER_MAX_OWN_MARKUP = 30;
const SHOW_ORDER_STATUSES = true;
const PUSH_VAPID_PUBLIC_KEY = 'BKA-BVDvMTunsbSl0WH7MCjBKUgDJFSKIoZPsvgFCMSrKa1DYQnWmIiBGGrDK3CW_w4757BgKahCaTpyepOYS4E';
const ORDER_DELETE_WINDOW_MS = 60 * 60 * 1000;
const ORDERS_PAGE_SIZE = 50;
let ordersFetchLimit = ORDERS_PAGE_SIZE;
let ordersHasMore = false;
const DEFAULT_COMPANY = {
  name: '«СеткаМастер»',
  legal: '',
  inn: '',
  ogrn: '',
  address: '',
  phone: '',
  email: '',
  bank: '',
};

let db = null;
let currentUser = null;
let pendingUser = null;
let authPromptBusy = false;
let lockBiometricAutoTimer = null;
let logoDataUrl = 'logo.jpg';
let appBound = false;
let docCurrent = null;
let orderBusy = false;
let montageEditing = false;
let ordersTab = 'orders';
let bonusSpendRequested = false;
const MONTAGE_CATS = ['mesh', 'curtain', 'partition', 'mansard'];

/* ============ Утилиты ============ */
const $ = id => document.getElementById(id);
function esc(v) {
  return String(v == null ? '' : v).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}
function fmtMoney(n) { return n == null ? '—' : Math.round(n).toLocaleString('ru-RU') + ' ₽'; }
function fmtRub(n) { return n == null ? '—' : Math.round(n).toLocaleString('ru-RU'); }
function fmtDateTime(iso) {
  const d = iso ? new Date(iso) : new Date();
  return d.toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit' });
}
function fmtDate(iso) {
  const d = iso ? new Date(iso) : new Date();
  return d.toLocaleDateString('ru-RU');
}
function fileStamp(d) {
  const x = d ? new Date(d) : new Date();
  const p = n => String(n).padStart(2, '0');
  return `${x.getFullYear()}-${p(x.getMonth() + 1)}-${p(x.getDate())}_${p(x.getHours())}-${p(x.getMinutes())}`;
}
const NUM_ONES_M = ['', 'один', 'два', 'три', 'четыре', 'пять', 'шесть', 'семь', 'восемь', 'девять'];
const NUM_ONES_F = ['', 'одна', 'две', 'три', 'четыре', 'пять', 'шесть', 'семь', 'восемь', 'девять'];
const NUM_TEENS = ['десять', 'одиннадцать', 'двенадцать', 'тринадцать', 'четырнадцать', 'пятнадцать', 'шестнадцать', 'семнадцать', 'восемнадцать', 'девятнадцать'];
const NUM_TENS = ['', '', 'двадцать', 'тридцать', 'сорок', 'пятьдесят', 'шестьдесят', 'семьдесят', 'восемьдесят', 'девяносто'];
const NUM_HUNDREDS = ['', 'сто', 'двести', 'триста', 'четыреста', 'пятьсот', 'шестьсот', 'семьсот', 'восемьсот', 'девятьсот'];
function pluralRu(n, forms) {
  const n10 = n % 10, n100 = n % 100;
  if (n10 === 1 && n100 !== 11) return forms[0];
  if (n10 >= 2 && n10 <= 4 && (n100 < 10 || n100 >= 20)) return forms[1];
  return forms[2];
}
function triadToWordsRu(num, feminine) {
  const out = [];
  const h = Math.floor(num / 100);
  const rem = num % 100;
  if (h) out.push(NUM_HUNDREDS[h]);
  if (rem >= 10 && rem <= 19) out.push(NUM_TEENS[rem - 10]);
  else {
    const t = Math.floor(rem / 10);
    const o = rem % 10;
    if (t) out.push(NUM_TENS[t]);
    if (o) out.push((feminine ? NUM_ONES_F : NUM_ONES_M)[o]);
  }
  return out.join(' ');
}
function numberToWordsRu(num) {
  let n = Math.floor(Math.abs(Number(num) || 0));
  if (n === 0) return 'ноль';
  const groups = [
    { forms: null, feminine: false },
    { forms: ['тысяча', 'тысячи', 'тысяч'], feminine: true },
    { forms: ['миллион', 'миллиона', 'миллионов'], feminine: false },
    { forms: ['миллиард', 'миллиарда', 'миллиардов'], feminine: false },
  ];
  const parts = [];
  let gi = 0;
  while (n > 0 && gi < groups.length) {
    const group = n % 1000;
    if (group > 0) {
      let part = triadToWordsRu(group, groups[gi].feminine);
      if (groups[gi].forms) part += ' ' + pluralRu(group, groups[gi].forms);
      parts.unshift(part.trim());
    }
    n = Math.floor(n / 1000);
    gi++;
  }
  return parts.join(' ').trim();
}
function amountInWords(amount) {
  const rub = Math.round(Number(amount) || 0);
  const words = numberToWordsRu(rub);
  const capitalized = words ? words.charAt(0).toUpperCase() + words.slice(1) : 'Ноль';
  return `${capitalized} ${pluralRu(rub, ['рубль', 'рубля', 'рублей'])} 00 копеек`;
}
function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }
function defaultSizes() {
  return [0, 0];
}
function currentCat() { return CATS.find(c => c.id === state.cat); }
function currentVariant() { return currentCat().variants[state.variantIdx]; }
function getBounds() {
  const c = currentCat();
  const v = currentVariant();
  return {
    wMin: v.wMin !== undefined ? v.wMin : c.bounds.wMin,
    wMax: v.wMax !== undefined ? v.wMax : c.bounds.wMax,
    hMin: v.hMin !== undefined ? v.hMin : c.bounds.hMin,
    hMax: v.hMax !== undefined ? v.hMax : c.bounds.hMax,
  };
}
function hasFabricColor() { return !!FABRIC_COLORS_BY_CAT[state.cat]; }
function hasMaterialChips() { return state.cat === 'mosquito' || state.cat === 'mesh'; }
function hasVariantChoice() { return currentCat().variants.length > 1; }
function isMansardMeshVariant() { return state.cat === 'mansard' && state.variantIdx === 1; }
function isGlobalAdmin(user) { return !!user && (user.role === 'superadmin' || user.role === 'superowner'); }
function isAdmin(user) { return !!user && (isGlobalAdmin(user) || (PARTNER_ROLE_ENABLED && user.role === 'owner')); }
function roleLabelFor(role, viewer) {
  if (role === 'subdealer' && viewer && isAdmin(viewer)) return 'Субдилер';
  return ROLE_LABELS[role] || role || '';
}
function isDealer(user) { return !!user && user.role === 'dealer'; }
function isSubdealer(user) { return !!user && user.role === 'subdealer'; }
function isAssembler(user) { return !!user && user.role === 'assembler'; }
function canMakeKp(user) {
  if (!user) return false;
  if (user.role === 'owner') return PARTNER_ROLE_ENABLED;
  return ['superadmin', 'superowner', 'dealer', 'subdealer'].includes(user.role);
}
function canCreateSubdealer(user) { return !!user && user.role === 'dealer'; }
function canManageSubdealerRequests(user) { return isGlobalAdmin(user); }
function isRegularMeshItem(item) {
  if (!item) return false;
  const cat = String(item.catId || '').toLowerCase();
  const name = String(item.catName || '').toLowerCase();
  return cat === 'mosquito' || name.includes('рамочная') || name === 'сетка';
}
function canSeeAssembly(user) { return !!user && (isAdmin(user) || isAssembler(user)); }
function canUseCuttingMap(user) { return !!user && (isAdmin(user) || isAssembler(user)); }
function canDownloadCuttingPdf(user) { return isGlobalAdmin(user); }

function toast(msg) {
  const el = $('toast');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { el.hidden = true; }, 3200);
}

/* ============ Хранилище ============ */
function emptyDb() {
  return {
    users: [],
    orders: [],
    carts: {},
    cartClients: {},
    drafts: {},
    assemblyCursor: {},
    settings: { company: { ...DEFAULT_COMPANY } },
    orderSeq: 0,
    contractSeq: 100,
    subdealerRequests: [],
  };
}
function loadDb() {
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (raw) {
      const data = JSON.parse(raw);
      db = emptyDb();
      if (Array.isArray(data.users)) db.users = data.users;
      if (Array.isArray(data.orders)) db.orders = data.orders;
      if (data.carts && typeof data.carts === 'object') db.carts = data.carts;
      if (data.cartClients && typeof data.cartClients === 'object') db.cartClients = data.cartClients;
      if (data.drafts && typeof data.drafts === 'object') db.drafts = data.drafts;
      if (data.assemblyCursor && typeof data.assemblyCursor === 'object') db.assemblyCursor = data.assemblyCursor;
      if (data.settings && typeof data.settings === 'object') db.settings = { ...db.settings, ...data.settings };
      const savedCompany = (db.settings && db.settings.company) || {};
      const legacyDefaultCompany = savedCompany.name === 'СеткаМастер' && !savedCompany.legal;
      db.settings.company = { ...DEFAULT_COMPANY, ...savedCompany };
      if (legacyDefaultCompany) {
        db.settings.company.name = DEFAULT_COMPANY.name;
        db.settings.company.legal = DEFAULT_COMPANY.legal;
      }
      db.orderSeq = Number(data.orderSeq) || 0;
      db.contractSeq = Number(data.contractSeq) >= 100 ? Number(data.contractSeq) : 100;
      if (Array.isArray(data.subdealerRequests)) db.subdealerRequests = data.subdealerRequests;
      if (!db.users.some(u => u.role === 'superadmin')) {
        const firstOwner = db.users.filter(u => u.role === 'owner')
          .sort((a, b) => new Date(a.createdAt || 0) - new Date(b.createdAt || 0))[0];
        if (firstOwner) {
          firstOwner.role = 'superadmin';
          try { localStorage.setItem(DB_KEY, JSON.stringify(db)); } catch (e) {}
        }
      }
      let hierarchyFixed = false;
      const superOwnerUser = db.users.find(u => u.role === 'superowner');
      db.users.forEach(u => {
        if (u.role === 'superowner' && u.ownerId !== u.id) { u.ownerId = u.id; hierarchyFixed = true; }
        if (u.role === 'superadmin') {
          const targetOwnerId = superOwnerUser ? superOwnerUser.id : u.id;
          if (u.ownerId !== targetOwnerId) { u.ownerId = targetOwnerId; hierarchyFixed = true; }
        }
      });
      db.users.forEach(u => {
        if (!u.parentId) return;
        const parent = db.users.find(x => x.id === u.parentId);
        if (parent && parent.role === 'superowner' && u.ownerId !== parent.id) { u.ownerId = parent.id; hierarchyFixed = true; }
      });
      if (hierarchyFixed) { try { localStorage.setItem(DB_KEY, JSON.stringify(db)); } catch (e) {} }
      return;
    }
  } catch (e) { console.warn('loadDb:', e); }
  db = emptyDb();
}
function saveDb() {
  try { localStorage.setItem(DB_KEY, JSON.stringify(db)); }
  catch (e) { console.warn('saveDb:', e); toast('Не удалось сохранить данные'); }
}

/* ============ Supabase: сеть, сессия, загрузка данных ============ */
function sbAuthErrorText(e) {
  const m = String((e && e.message) || e || '');
  if (/invalid login credentials/i.test(m)) return 'Неверный e-mail или пароль.';
  if (/email not confirmed/i.test(m)) return 'E-mail не подтверждён. Подтвердите адрес или обратитесь к администратору.';
  if (/user is banned|user_banned/i.test(m)) return 'Аккаунт заблокирован. Обратитесь к администратору.';
  if (/failed to fetch|networkerror/i.test(m)) return 'Нет соединения с сервером. Проверьте интернет.';
  if (/password should be/i.test(m)) return 'Пароль слишком короткий — минимум 6 символов.';
  return m || 'Ошибка сервера';
}

function applySbSession(data) {
  sbSession = {
    access_token: data.access_token,
    refresh_token: data.refresh_token,
    expires_at: Date.now() + (Number(data.expires_in) || 3600) * 1000,
    user: data.user || (sbSession && sbSession.user) || null,
  };
  try { localStorage.setItem(SB_SESSION_KEY, JSON.stringify(sbSession)); } catch (e) {}
}

async function sbAuthPost(path, body) {
  const resp = await fetch(SUPABASE_URL + path, {
    method: 'POST',
    headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify(body || {}),
  });
  const txt = await resp.text();
  let data = null;
  try { data = txt ? JSON.parse(txt) : null; } catch (e) { data = txt; }
  if (!resp.ok) {
    const msg = (data && (data.error_description || data.msg || data.message || data.error)) || ('Ошибка входа: ' + resp.status);
    throw new Error(msg);
  }
  return data;
}

async function sbSignIn(email, password) {
  const data = await sbAuthPost('/auth/v1/token?grant_type=password', { email: normalizeEmail(email), password });
  applySbSession(data);
  return data.user;
}

async function sbRefreshSession() {
  if (!sbSession || !sbSession.refresh_token) return false;
  try {
    const data = await sbAuthPost('/auth/v1/token?grant_type=refresh_token', { refresh_token: sbSession.refresh_token });
    applySbSession(data);
    return true;
  } catch (e) {
    console.warn('refresh session:', e);
    sbSession = null;
    try { localStorage.removeItem(SB_SESSION_KEY); } catch (e2) {}
    return false;
  }
}

async function sbSignOut() {
  try {
    if (sbSession && sbSession.access_token) {
      await fetch(SUPABASE_URL + '/auth/v1/logout', {
        method: 'POST',
        headers: { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + sbSession.access_token },
      });
    }
  } catch (e) {}
  sbSession = null;
  try { localStorage.removeItem(SB_SESSION_KEY); } catch (e) {}
}

async function sbRequest(path, opts = {}) {
  const headers = Object.assign({ apikey: SUPABASE_KEY }, opts.headers || {});
  let body = opts.body;
  const auth = opts.auth !== false;
  if (auth && sbSession && sbSession.access_token) headers.Authorization = 'Bearer ' + sbSession.access_token;
  if (body !== undefined && typeof body !== 'string') {
    headers['Content-Type'] = 'application/json';
    body = JSON.stringify(body);
  }
  const resp = await fetch(SUPABASE_URL + path, { method: opts.method || 'GET', headers, body });
  if (resp.status === 401 && auth && sbSession && sbSession.refresh_token && !opts._retried) {
    if (await sbRefreshSession()) {
      return sbRequest(path, Object.assign({}, opts, { _retried: true }));
    }
  }
  const txt = await resp.text();
  let data = null;
  try { data = txt ? JSON.parse(txt) : null; } catch (e) { data = txt; }
  if (!resp.ok) {
    const msg = (data && (data.message || data.error_description || data.error || data.msg || data.details)) || ('Ошибка сервера: ' + resp.status);
    throw new Error(msg);
  }
  return data;
}

async function sbRpc(fn, args) {
  return sbRequest('/rest/v1/rpc/' + fn, { method: 'POST', body: args || {} });
}

async function sbInsert(table, data) {
  return sbRequest('/rest/v1/' + table, {
    method: 'POST',
    body: data,
    headers: { Prefer: 'return=representation' },
  });
}

async function sbUpsert(table, data, onConflict) {
  const q = onConflict ? ('?on_conflict=' + encodeURIComponent(onConflict)) : '';
  return sbRequest('/rest/v1/' + table + q, {
    method: 'POST',
    body: data,
    headers: { Prefer: 'resolution=merge-duplicates,return=representation' },
  });
}

function montageMapFromRow(v) {
  const src = v && typeof v === 'object' ? v : {};
  const out = {};
  MONTAGE_CATS.forEach(cat => {
    if (!Object.prototype.hasOwnProperty.call(src, cat)) return;
    const n = Number(src[cat]);
    out[cat] = Number.isFinite(n) && n >= 0 ? Math.round(n) : 0;
  });
  return out;
}
function profileFromRow(r) {
  return {
    id: r.id,
    email: r.email || '',
    name: r.name || '',
    phone: r.phone || '',
    org: r.org || '',
    role: r.role,
    markup: Number(r.markup) || 0,
    bonusRate: Number(r.bonus_rate) || 0,
    bonusBalance: Number(r.bonus_balance) || 0,
    ownerId: r.owner_id || null,
    parentId: r.parent_id || null,
    blocked: !!r.blocked,
    requisites: r.requisites || {},
    montage: Number(r.montage) || 0,
    montageConfigured: !!r.montage_configured,
    montageByCat: montageMapFromRow(r.montage_by_cat),
    appPinSalt: r.app_pin_salt || undefined,
    appPinHash: r.app_pin_hash || undefined,
    biometricCredential: r.biometric_credential || undefined,
    createdAt: r.created_at,
  };
}

function orderFromRow(r) {
  const rawClient = r.client || {};
  const contractData = rawClient && typeof rawClient.__contract === 'object' ? rawClient.__contract : null;
  const client = { ...rawClient };
  delete client.__contract;
  return {
    id: r.id,
    num: Number(r.num) || 0,
    userId: r.user_id,
    dealerId: r.dealer_id || null,
    ownerId: r.owner_id || null,
    userName: r.user_name || '',
    userEmail: r.user_email || '',
    userPhone: r.user_phone || '',
    userOrg: r.user_org || '',
    userRole: r.user_role || '',
    client,
    items: Array.isArray(r.items) ? r.items : [],
    total: Number(r.total) || 0,
    status: r.status || 'new',
    maxSent: !!r.max_sent,
    subtotal: Number(r.subtotal) || (Number(r.total) || 0) + (Number(r.bonus_used) || 0),
    bonusUsed: Number(r.bonus_used) || 0,
    bonusCredited: !!r.bonus_credited,
    bonusRate: Number(r.bonus_rate) || 0,
    bonusAmount: Number(r.bonus_amount) || 0,
    bonusDealerId: r.bonus_dealer_id || null,
    contractNumber: Number(r.contract_number) || (contractData && Number(contractData.number)) || undefined,
    contractData,
    createdAt: r.created_at,
  };
}

async function fetchOrdersPage(limit) {
  const lim = Math.max(1, Number(limit) || ORDERS_PAGE_SIZE);
  const rows = await sbRequest('/rest/v1/orders?select=*&order=created_at.desc&limit=' + (lim + 1));
  const list = Array.isArray(rows) ? rows : [];
  const hasMore = list.length > lim;
  return { orders: hasMore ? list.slice(0, lim) : list, hasMore };
}
async function cloudLoadAll() {
  ordersFetchLimit = ORDERS_PAGE_SIZE;
  const [profiles, ordersPage, settings, states, subdealerRequests, companyRows, companyPublic] = await Promise.all([
    sbRequest('/rest/v1/profiles?select=*'),
    fetchOrdersPage(ordersFetchLimit),
    sbRequest('/rest/v1/app_settings?select=*&id=eq.1').catch(() => []),
    sbRequest('/rest/v1/user_state?select=*'),
    sbRequest('/rest/v1/subdealer_requests?select=*&order=created_at.desc').catch(() => []),
    sbRequest('/rest/v1/company_requisites?select=*&id=eq.1').catch(() => []),
    sbRpc('get_company_public').catch(() => null),
  ]);
  const next = emptyDb();
  next.users = Array.isArray(profiles) ? profiles.map(profileFromRow) : [];
  next.orders = ordersPage && Array.isArray(ordersPage.orders) ? ordersPage.orders.map(orderFromRow) : [];
  ordersHasMore = !!(ordersPage && ordersPage.hasMore);
  next.subdealerRequests = Array.isArray(subdealerRequests) ? subdealerRequests : [];
  let company = {};
  if (Array.isArray(companyRows) && companyRows[0] && companyRows[0].data && typeof companyRows[0].data === 'object') {
    company = companyRows[0].data;
  } else if (companyPublic && typeof companyPublic === 'object') {
    company = companyPublic;
  }
  next.settings.company = Object.assign({}, DEFAULT_COMPANY, company);
  next.orderSeq = next.orders.reduce((m, o) => Math.max(m, Number(o.num) || 0), 0);
  const uid = sbSession && sbSession.user && sbSession.user.id;
  if (uid && Array.isArray(states)) {
    const st = states.find(x => x.user_id === uid);
    if (st) {
      next.carts[uid] = Array.isArray(st.cart) ? st.cart : [];
      next.cartClients[uid] = st.cart_client || {};
      if (st.draft) next.drafts[uid] = st.draft;
    }
  }
  db = next;
  saveDb();
  return db;
}
async function refreshMyProfileFromCloud() {
  if (!currentUser || !sbSession) return;
  try {
    const rows = await sbRequest('/rest/v1/profiles?select=*&id=eq.' + encodeURIComponent(currentUser.id));
    const row = Array.isArray(rows) ? rows[0] : null;
    if (!row) return;
    const fresh = profileFromRow(row);
    Object.assign(currentUser, fresh);
    const stored = (db.users || []).find(u => u.id === currentUser.id);
    if (stored) Object.assign(stored, fresh);
    saveDb();
    renderProfile();
    renderCart();
    renderPrice();
  } catch (e) { console.warn('refresh profile:', e); }
}

function syncUserStateImmediate() {
  if (userStateTimer) { clearTimeout(userStateTimer); userStateTimer = null; }
  if (!currentUser || !sbSession) return Promise.resolve();
  const uid = currentUser.id;
  const payload = {
    user_id: uid,
    cart: db.carts[uid] || [],
    cart_client: isDealerActor(currentUser) ? {} : (db.cartClients[uid] || {}),
    draft: db.drafts[uid] || null,
  };
  return sbUpsert('user_state', payload, 'user_id').catch(e => console.warn('user_state:', e));
}

function syncUserState() {
  if (!currentUser || !sbSession) return;
  if (userStateTimer) clearTimeout(userStateTimer);
  userStateTimer = setTimeout(() => {
    userStateTimer = null;
    if (!currentUser || !sbSession) return;
    const uid = currentUser.id;
    const payload = {
      user_id: uid,
      cart: db.carts[uid] || [],
      cart_client: isDealerActor(currentUser) ? {} : (db.cartClients[uid] || {}),
      draft: db.drafts[uid] || null,
    };
    sbUpsert('user_state', payload, 'user_id').catch(e => console.warn('user_state:', e));
  }, 700);
}

async function cloudRestoreSession() {
  try {
    const raw = localStorage.getItem(SB_SESSION_KEY);
    if (!raw) return null;
    sbSession = JSON.parse(raw);
    if (!sbSession || !sbSession.access_token) return null;
    if (!sbSession.expires_at || sbSession.expires_at < Date.now() + 30000) {
      if (!(await sbRefreshSession())) return null;
    }
    const authUser = await sbRequest('/auth/v1/user');
    if (!authUser || !authUser.id) return null;
    sbSession.user = authUser;
    try { localStorage.setItem(SB_SESSION_KEY, JSON.stringify(sbSession)); } catch (e) {}
    await cloudLoadAll();
    const profile = db.users.find(u => u.id === authUser.id);
    if (!profile) throw new Error('Профиль не найден');
    if (profile.blocked) { await sbSignOut(); return { blocked: true }; }
    if (profile.role === 'owner' && !PARTNER_ROLE_ENABLED) { await sbSignOut(); return { disabledRole: true }; }
    return profile;
  } catch (e) {
    console.warn('restore session:', e);
    const cachedUid = sbSession && sbSession.user && sbSession.user.id;
    const cachedUser = cachedUid && db && Array.isArray(db.users) ? db.users.find(u => u.id === cachedUid) : null;
    if (cachedUser && !cachedUser.blocked && (PARTNER_ROLE_ENABLED || cachedUser.role !== 'owner') && /failed to fetch|networkerror|load failed/i.test(String(e && e.message || e))) {
      return cachedUser;
    }
    await sbSignOut();
    return null;
  }
}

async function cloudSignIn(email, password) {
  await sbSignIn(normalizeEmail(email), password);
  const authUser = sbSession && sbSession.user;
  if (!authUser || !authUser.id) throw new Error('Не удалось получить данные пользователя');
  await cloudLoadAll();
  const profile = db.users.find(u => u.id === authUser.id);
  if (!profile) throw new Error('Профиль пользователя не найден в базе');
  if (profile.blocked) { await sbSignOut(); throw new Error('Аккаунт заблокирован. Обратитесь к администратору.'); }
  if (profile.role === 'owner' && !PARTNER_ROLE_ENABLED) { await sbSignOut(); throw new Error('Роль «Партнёр» временно отключена. Обратитесь к администратору.'); }
  return profile;
}

async function sbChangePassword(newPassword) {
  await sbRequest('/auth/v1/user', { method: 'PUT', body: { password: newPassword } });
}

async function sbAdminAction(action, payload) {
  return sbRequest('/functions/v1/admin-users', {
    method: 'POST',
    body: Object.assign({ action }, payload || {}),
  });
}

function makeSalt() { return Math.random().toString(36).slice(2, 10) + Date.now().toString(36); }
function fallbackHash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return (h >>> 0).toString(16);
}
async function hashPassword(pw, salt) {
  const str = salt + ':' + pw;
  if (window.crypto && crypto.subtle && crypto.subtle.digest) {
    try {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
      return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
    } catch (e) { /* fallback */ }
  }
  return fallbackHash(str);
}
function isEmail(s) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(s || '').trim()); }
function normalizeEmail(v) { return String(v || '').trim().toLowerCase(); }
function phoneDigitsRu(value) {
  let d = String(value || '').replace(/\D/g, '');
  if (d.startsWith('8')) d = '7' + d.slice(1);
  if (d && !d.startsWith('7')) d = '7' + d;
  return d.slice(0, 11);
}
function formatPhoneRu(value) {
  const d = phoneDigitsRu(value);
  if (!d) return '';
  let out = '+7';
  if (d.length > 1) out += ' (' + d.slice(1, 4);
  if (d.length >= 4) out += ')';
  if (d.length > 4) out += ' ' + d.slice(4, 7);
  if (d.length > 7) out += '-' + d.slice(7, 9);
  if (d.length > 9) out += '-' + d.slice(9, 11);
  return out;
}
function isValidPhoneRu(value) {
  return phoneDigitsRu(value).length === 11;
}
function bindPhoneMask(id) {
  const el = $(id);
  if (!el || el.dataset.phoneMaskBound) return;
  el.dataset.phoneMaskBound = '1';
  el.addEventListener('input', () => {
    const raw = el.value;
    el.value = formatPhoneRu(raw);
  });
  el.addEventListener('blur', () => {
    if (el.value.trim()) el.value = formatPhoneRu(el.value);
  });
}
function findUserByEmail(email) {
  const e = normalizeEmail(email);
  return db.users.find(u => normalizeEmail(u.email) === e) || null;
}
function findUserByPhone(phone) {
  const d = phoneDigitsRu(phone);
  if (!d || d.length !== 11) return null;
  return db.users.find(u => phoneDigitsRu(u.phone) === d) || null;
}
function requestContactConflict(email, phone, exceptId) {
  const e = normalizeEmail(email);
  const d = phoneDigitsRu(phone);
  return (Array.isArray(db.subdealerRequests) ? db.subdealerRequests : []).find(r => {
    if (!r) return false;
    if (exceptId && r.id === exceptId) return false;
    const st = r.status || 'pending';
    if (st === 'rejected') return false;
    if (e && normalizeEmail(r.email) === e) return true;
    if (d && d.length === 11 && phoneDigitsRu(r.phone) === d) return true;
    return false;
  }) || null;
}
function fioKey(value) {
  return String(value || '').toLowerCase().replace(/ё/g, 'е').replace(/[^a-zа-я0-9]+/gi, ' ').trim().replace(/\s+/g, ' ');
}
function fioDuplicatesFor(name, opts) {
  const key = fioKey(name);
  const out = { users: [], requests: [] };
  if (!key) return out;
  const excludeUserId = (opts && opts.excludeUserId) || '';
  const excludeRequestId = (opts && opts.excludeRequestId) || '';
  out.users = (db.users || []).filter(u => u.id !== excludeUserId && fioKey(u.name) === key);
  out.requests = (Array.isArray(db.subdealerRequests) ? db.subdealerRequests : []).filter(r => r && r.id !== excludeRequestId && (r.status || 'pending') !== 'rejected' && fioKey(r.name || r.fio) === key);
  return out;
}
async function createUser({ email, password, name, role, phone, org, markup, ownerId, parentId }) {
  const data = await sbAdminAction('create_user', {
    email: normalizeEmail(email),
    password: String(password || ''),
    name: String(name || '').trim(),
    role: role || 'measurer',
    phone: formatPhoneRu(phone),
    org: String(org || '').trim(),
    markup: Number(markup) || 0,
    ownerId: ownerId || (currentUser ? currentUser.id : null),
    parentId: parentId || (currentUser ? currentUser.id : null),
  });
  if (!data || !data.user) throw new Error('Сервер не вернул пользователя');
  const user = profileFromRow(data.user);
  db.users.push(user);
  saveDb();
  return user;
}
function setSession(id) { try { localStorage.setItem(SESSION_KEY, id); } catch (e) {} }
function clearSession() { try { localStorage.removeItem(SESSION_KEY); } catch (e) {} }
function restoreSession() {
  try {
    const id = localStorage.getItem(SESSION_KEY);
    if (!id) return null;
    const u = db.users.find(x => x.id === id) || null;
    if (u && u.blocked) { clearSession(); return null; }
    return u;
  } catch (e) { return null; }
}
function companyInfo() { return db.settings.company || DEFAULT_COMPANY; }
function brandCompanyName() {
  const n = String((companyInfo() && companyInfo().name) || DEFAULT_COMPANY.name || '«СеткаМастер»').trim();
  return n || '«СеткаМастер»';
}
function globalRequisites() {
  const info = companyInfo() || {};
  const out = { ...DEFAULT_COMPANY };
  Object.keys(DEFAULT_COMPANY).forEach(k => {
    if (Object.prototype.hasOwnProperty.call(info, k) && info[k] !== undefined) out[k] = info[k];
  });
  if (Object.prototype.hasOwnProperty.call(info, 'city')) out.city = info.city;
  return out;
}
function resolveBranchOwner(user) {
  if (!user) return null;
  const users = (db && Array.isArray(db.users)) ? db.users : [];
  const superOwner = users.find(u => u.role === 'superowner') || null;
  if (user.role === 'superadmin') return superOwner || user;
  if (user.role === 'superowner') return user;
  if (user.role === 'owner' || user.role === 'dealer' || user.role === 'subdealer') return user;
  let branch = user.ownerId ? users.find(u => u.id === user.ownerId) : null;
  let guard = 0;
  while (branch && !['superowner', 'owner', 'dealer'].includes(branch.role) && guard++ < 5) {
    branch = branch.ownerId ? users.find(u => u.id === branch.ownerId) : null;
  }
  return branch || superOwner || null;
}
function documentOrgInfo(user) {
  const owner = resolveBranchOwner(user);
  const company = globalRequisites();
  if (!owner) {
    return { name: company.legal || '', address: company.address || '', phone: company.phone || '', kind: 'owner' };
  }
  const r = owner.requisites || {};
  if (owner.role === 'dealer' || owner.role === 'subdealer') {
    return {
      name: String(owner.name || '').trim(),
      address: '',
      phone: formatPhoneRu(owner.phone || r.phone || ''),
      email: String(owner.email || '').trim(),
      kind: 'dealer',
    };
  }
  if (owner.role === 'owner') {
    return {
      name: String(owner.name || '').trim(),
      address: String(r.address || '').trim(),
      phone: formatPhoneRu(owner.phone || r.phone || ''),
      kind: 'partner',
    };
  }
  return {
    name: String(owner.name || '').trim(),
    address: String(company.address || '').trim(),
    phone: formatPhoneRu(company.phone || ''),
    kind: 'owner',
  };
}
function partnerRequisitesFor(user) {
  const r = (user && user.requisites) || {};
  return {
    name: brandCompanyName(),
    legal: String((user && user.name) || r.legal || '').trim(),
    inn: '',
    ogrn: '',
    address: String(r.address || '').trim(),
    city: '',
    phone: formatPhoneRu((user && user.phone) || r.phone || ''),
    email: '',
    bank: '',
    person: String((user && user.name) || '').trim(),
  };
}
function dealerRequisitesFor(user) {
  const r = (user && user.requisites) || {};
  return {
    name: String((user && user.name) || r.name || '').trim(),
    legal: String((user && user.name) || r.legal || '').trim(),
    inn: '',
    ogrn: '',
    address: '',
    city: '',
    phone: formatPhoneRu((user && user.phone) || r.phone || ''),
    email: String((user && user.email) || '').trim(),
    bank: '',
    person: String((user && user.name) || '').trim(),
  };
}
function requisitesForUser(user) {
  if (!user) {
    const c = globalRequisites();
    const owner = (db && db.users || []).find(u => u.role === 'superowner');
    return { ...c, email: '', person: owner ? (owner.name || '') : '' };
  }
  if (user.role === 'dealer' || user.role === 'subdealer') return dealerRequisitesFor(user);
  const owner = resolveBranchOwner(user);
  if (owner && owner.role === 'owner') return partnerRequisitesFor(owner);
  const c = globalRequisites();
  return { ...c, email: '', person: owner ? (owner.name || '') : '' };
}
function organizationLineForUser(user) {
  const org = documentOrgInfo(user);
  return [org.name, org.address, org.phone].filter(Boolean).join(', ');
}

/* ============ Авторизация ============ */
function showAuthError(id, msg) {
  const el = $(id);
  if (!msg) { el.classList.remove('show'); el.textContent = ''; return; }
  el.textContent = msg;
  el.classList.add('show');
}
function hasAppPin(user) {
  return !!(user && user.appPinSalt && user.appPinHash);
}
function updateAuthScreen() {
  $('auth-setup').hidden = true;
  $('auth-login').hidden = false;
  $('app-lock-card').hidden = true;
  showAuthError('login-error', '');
  showAuthError('setup-error', '');
  showAuthError('app-lock-error', '');
  setTimeout(() => {
    const f = $('login-email');
    if (f && $('lock').style.display !== 'none') f.focus();
  }, 60);
}
function showLoginScreen(prefillEmail) {
  stopNotificationsRealtime();
  pendingUser = null;
  currentUser = null;
  bonusSpendRequested = false;
  draftTrackingReady = false;
  $('lock').style.display = 'flex';
  $('appbar').hidden = true;
  $('tabs').hidden = true;
  $('main').hidden = true;
  closeDocModal();
  updateAuthScreen();
  if (prefillEmail && $('login-email')) $('login-email').value = prefillEmail;
}
function showAppLock(user) {
  pendingUser = user;
  currentUser = null;
  $('lock').style.display = 'flex';
  $('appbar').hidden = true;
  $('tabs').hidden = true;
  $('main').hidden = true;
  closeDocModal();
  $('auth-setup').hidden = true;
  $('auth-login').hidden = true;
  $('app-lock-card').hidden = false;
  $('app-lock-user').textContent = [user.name, user.email].filter(Boolean).join(' · ');
  $('app-lock-pin').value = '';
  showAuthError('app-lock-error', '');
  const hasBio = !!(user.biometricCredential && user.biometricCredential.id && user.biometricCredential.spki);
  $('app-lock-bio-btn').hidden = !hasBio;
  if (lockBiometricAutoTimer) { clearTimeout(lockBiometricAutoTimer); lockBiometricAutoTimer = null; }
  if (hasBio) {
    lockBiometricAutoTimer = setTimeout(() => {
      lockBiometricAutoTimer = null;
      if (pendingUser === user && !authPromptBusy && window.PublicKeyCredential && navigator.credentials) unlockWithBiometric(true);
    }, 250);
  }
  setTimeout(() => { const f = $('app-lock-pin'); if (f) f.focus(); }, 60);
}
async function handleSetup() {
  const email = normalizeEmail($('setup-email').value);
  const name = $('setup-name').value.trim();
  const pass = $('setup-pass').value;
  const pass2 = $('setup-pass2').value;
  if (db.users.length) return;
  if (!isEmail(email)) return showAuthError('setup-error', 'Укажите корректный e-mail.');
  if (!name) return showAuthError('setup-error', 'Укажите имя.');
  if (pass.length < 4) return showAuthError('setup-error', 'Пароль — не менее 4 символов.');
  if (pass !== pass2) return showAuthError('setup-error', 'Пароли не совпадают.');
  const user = await createUser({ email, password: pass, name, role: 'superadmin' });
  user.ownerId = user.id;
  saveDb();
  setSession(user.id);
  enterApp(user);
}
async function handleLogin() {
  const email = normalizeEmail($('login-email').value);
  const pass = $('login-pass').value;
  if (!isEmail(email)) return showAuthError('login-error', 'Укажите корректный e-mail.');
  if (!pass) return showAuthError('login-error', 'Введите пароль.');
  showAuthError('login-error', '');
  const btn = $('login-btn');
  if (btn) btn.disabled = true;
  try {
    const user = await cloudSignIn(email, pass);
    $('login-pass').value = '';
    if (hasAppPin(user)) showAppLock(user); else enterApp(user);
  } catch (e) {
    console.warn('login:', e);
    showAuthError('login-error', sbAuthErrorText(e));
  } finally {
    if (btn) btn.disabled = false;
  }
}

function appPinDigits(value) {
  return String(value || '').replace(/\D/g, '').slice(0, 4);
}
async function unlockWithPin() {
  const user = pendingUser;
  if (!user) return;
  const pin = appPinDigits($('app-lock-pin').value);
  if (pin.length !== 4) return showAuthError('app-lock-error', 'Введите 4-значный код.');
  const hash = await hashPassword(pin, user.appPinSalt);
  if (hash !== user.appPinHash) {
    $('app-lock-pin').value = '';
    return showAuthError('app-lock-error', 'Неверный код.');
  }
  showAuthError('app-lock-error', '');
  enterApp(user);
}
async function unlockWithBiometric(auto) {
  const user = pendingUser;
  if (!user || !user.biometricCredential || authPromptBusy) return;
  showAuthError('app-lock-error', '');
  authPromptBusy = true;
  try {
    await verifyBiometric(user.biometricCredential);
    enterApp(user);
  } catch (e) {
    if (!auto || (e && e.name !== 'NotAllowedError')) {
      showAuthError('app-lock-error', auto ? 'Введите код или войдите по паролю аккаунта.' : 'Не удалось войти по биометрии. Введите код.');
    }
    const f = $('app-lock-pin'); if (f) f.focus();
  } finally {
    authPromptBusy = false;
  }
}
function useAccountPasswordForLock() {
  const email = pendingUser ? pendingUser.email : '';
  showLoginScreen(email);
}
function bytesEqual(a, b) {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
  return true;
}
function bufferToB64u(buf) {
  const bytes = new Uint8Array(buf);
  let s = '';
  for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}
function b64uToBuffer(s) {
  const pad = '='.repeat((4 - String(s).length % 4) % 4);
  const bin = atob(String(s).replace(/-/g, '+').replace(/_/g, '/') + pad);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes.buffer;
}
function joinBytes(parts) {
  const total = parts.reduce((n, p) => n + p.length, 0);
  const out = new Uint8Array(total);
  let off = 0;
  for (const p of parts) { out.set(p, off); off += p.length; }
  return out;
}
async function sha256Bytes(bytes) {
  return new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
}
function derEcdsaSignatureToRaw(derBuf) {
  const der = new Uint8Array(derBuf);
  let pos = 0;
  if (der[pos++] !== 0x30) throw new Error('Некорректная подпись');
  const readLen = () => {
    let l = der[pos++];
    if (l & 0x80) {
      const n = l & 0x7f;
      l = 0;
      for (let i = 0; i < n; i++) l = (l << 8) | der[pos++];
    }
    return l;
  };
  readLen();
  if (der[pos++] !== 0x02) throw new Error('Некорректная подпись');
  const rLen = readLen();
  let r = der.slice(pos, pos + rLen);
  pos += rLen;
  if (der[pos++] !== 0x02) throw new Error('Некорректная подпись');
  const sLen = readLen();
  let s = der.slice(pos, pos + sLen);
  while (r.length > 32 && r[0] === 0) r = r.slice(1);
  while (s.length > 32 && s[0] === 0) s = s.slice(1);
  if (r.length > 32) r = r.slice(r.length - 32);
  if (s.length > 32) s = s.slice(s.length - 32);
  const raw = new Uint8Array(64);
  raw.set(r, 32 - r.length);
  raw.set(s, 64 - s.length);
  return raw;
}
async function biometricAvailable() {
  try {
    if (!window.PublicKeyCredential || !navigator.credentials) return false;
    if (typeof PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable !== 'function') return false;
    return await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
  } catch (e) {
    return false;
  }
}
async function registerBiometric(user) {
  if (!window.PublicKeyCredential || !navigator.credentials || !window.crypto || !crypto.subtle) {
    throw new Error('Биометрия недоступна в этом браузере');
  }
  if (!(await biometricAvailable())) {
    throw new Error('На устройстве не настроен отпечаток пальца или Face ID');
  }
  const challenge = crypto.getRandomValues(new Uint8Array(32));
  const userId = crypto.getRandomValues(new Uint8Array(16));
  const credential = await navigator.credentials.create({
    publicKey: {
      challenge,
      rp: { name: 'СеткаМастер' },
      user: { id: userId, name: user.email || user.id, displayName: user.name || user.email || 'Пользователь' },
      pubKeyCredParams: [{ type: 'public-key', alg: -7 }],
      authenticatorSelection: { authenticatorAttachment: 'platform', residentKey: 'preferred', userVerification: 'required' },
      timeout: 60000,
      attestation: 'none',
    },
  });
  if (!credential || !credential.response) throw new Error('Не удалось создать ключ биометрии');
  const spki = typeof credential.response.getPublicKey === 'function' ? credential.response.getPublicKey() : null;
  if (!spki) throw new Error('Браузер не поддерживает сохранение ключа биометрии');
  await crypto.subtle.importKey('spki', spki, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
  return {
    id: bufferToB64u(credential.rawId),
    spki: bufferToB64u(spki),
    alg: -7,
    createdAt: new Date().toISOString(),
  };
}
async function verifyBiometric(cred) {
  if (!window.PublicKeyCredential || !navigator.credentials || !window.crypto || !crypto.subtle) {
    throw new Error('Биометрия недоступна');
  }
  if (!cred || !cred.id || !cred.spki) throw new Error('Биометрия не настроена');
  const challenge = crypto.getRandomValues(new Uint8Array(32));
  const assertion = await navigator.credentials.get({
    publicKey: {
      challenge,
      allowCredentials: [{ type: 'public-key', id: b64uToBuffer(cred.id) }],
      timeout: 60000,
      userVerification: 'required',
    },
  });
  if (!assertion || !assertion.response) throw new Error('Нет ответа от биометрии');
  const resp = assertion.response;
  const clientDataBytes = new Uint8Array(resp.clientDataJSON);
  const clientData = JSON.parse(new TextDecoder().decode(clientDataBytes));
  if (clientData.type !== 'webauthn.get') throw new Error('Неверный тип ответа');
  if (clientData.challenge !== bufferToB64u(challenge)) throw new Error('Проверка challenge не пройдена');
  if (clientData.origin !== location.origin) throw new Error('Домен не совпадает');
  const authData = new Uint8Array(resp.authenticatorData);
  const rpHash = await sha256Bytes(new TextEncoder().encode(location.hostname));
  if (!bytesEqual(authData.slice(0, 32), rpHash)) throw new Error('Домен ключа не совпадает');
  const flags = authData[32];
  if ((flags & 0x05) !== 0x05) throw new Error('Пользователь не подтверждён');
  const signed = joinBytes([authData, await sha256Bytes(clientDataBytes)]);
  const key = await crypto.subtle.importKey('spki', new Uint8Array(b64uToBuffer(cred.spki)), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
  const rawSig = derEcdsaSignatureToRaw(resp.signature);
  const ok = await crypto.subtle.verify({ name: 'ECDSA', hash: { name: 'SHA-256' } }, key, rawSig, signed);
  if (!ok) throw new Error('Подпись не совпала');
}

/* ============ Загрузка прайс-книги ============ */
const priceBook = { cats: {}, failed: {} };
const PRICEBOOK_CACHE = 'sm-pricebook-v1';
const PRICEBOOK_CACHE_PREFIX = '/__pricebook__/';
let priceBookVersion = null;
let priceBookPreloadPromise = null;
function priceBookCacheKey(name) { return location.origin + PRICEBOOK_CACHE_PREFIX + name; }
async function priceBookCacheOpen() {
  if (typeof caches === 'undefined') return null;
  try { return await caches.open(PRICEBOOK_CACHE); } catch (e) { return null; }
}
async function priceBookCacheGetBytes(name) {
  const cache = await priceBookCacheOpen();
  if (!cache) return null;
  try {
    const resp = await cache.match(priceBookCacheKey(name));
    if (!resp) return null;
    return new Uint8Array(await resp.arrayBuffer());
  } catch (e) { return null; }
}
async function priceBookCachePutBytes(name, bytes) {
  const cache = await priceBookCacheOpen();
  if (!cache) return false;
  try {
    await cache.put(priceBookCacheKey(name), new Response(bytes, { headers: { 'Content-Type': 'application/octet-stream' } }));
    return true;
  } catch (e) { return false; }
}
async function priceBookCacheGetMeta() {
  const bytes = await priceBookCacheGetBytes('meta.json');
  if (!bytes) return null;
  try { return JSON.parse(new TextDecoder().decode(bytes)); } catch (e) { return null; }
}
function applyPriceBookMeta(cats) {
  if (!cats || typeof cats !== 'object') return;
  Object.keys(cats).forEach(key => {
    const m = cats[key];
    if (!m) return;
    PRICEBOOK_FILES[key] = Object.assign({}, PRICEBOOK_FILES[key] || {}, {
      w0: m.w0, h0: m.h0, step: m.step, nw: m.nw, nh: m.nh, variants: m.variants,
    });
  });
}
async function fetchPriceBookBinary(catKey, retried) {
  if (!sbSession || !sbSession.access_token) return null;
  const resp = await fetch(SUPABASE_URL + '/functions/v1/pricebook?cat=' + encodeURIComponent(catKey), {
    headers: { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + sbSession.access_token },
  });
  if (resp.status === 401 && sbSession.refresh_token && !retried) {
    if (await sbRefreshSession()) return fetchPriceBookBinary(catKey, true);
    return null;
  }
  if (!resp.ok) return null;
  return new Uint8Array(await resp.arrayBuffer());
}
async function fetchPriceBookList() {
  if (!sbSession || !sbSession.access_token) return null;
  try { return await sbRequest('/functions/v1/pricebook?list=1'); } catch (e) { return null; }
}
async function refreshPriceBookCache(force) {
  const list = await fetchPriceBookList();
  if (!list || !list.cats) return false;
  const version = String(list.version || '');
  applyPriceBookMeta(list.cats);
  const keys = Object.keys(list.cats);
  const cachedMeta = await priceBookCacheGetMeta();
  let allCached = false;
  if (cachedMeta && cachedMeta.version === version) {
    allCached = true;
    for (const key of keys) {
      const cached = await priceBookCacheGetBytes('file:' + key);
      if (!cached) { allCached = false; break; }
    }
  }
  if (!force && allCached) {
    priceBookVersion = version;
    return true;
  }
  for (const key of keys) {
    const bytes = await fetchPriceBookBinary(key, false);
    if (!bytes) return false;
    await priceBookCachePutBytes('file:' + key, bytes);
  }
  await priceBookCachePutBytes('meta.json', new TextEncoder().encode(JSON.stringify({ version, cats: list.cats, savedAt: new Date().toISOString() })));
  const versionChanged = priceBookVersion !== version;
  priceBookVersion = version;
  if (versionChanged) {
    priceBook.cats = {};
    priceBook.failed = {};
    const c = currentUser ? currentCat() : null;
    if (c && c.priceMode === 'pricebook') {
      loadPriceBookCategory(c.pb).then(ok => { if (ok && currentUser) renderPrice(); });
    }
  } else {
    priceBook.failed = {};
  }
  return true;
}
function preloadPriceBook(force) {
  if (!sbSession) return Promise.resolve(false);
  if (priceBookPreloadPromise && !force) return priceBookPreloadPromise;
  priceBookPreloadPromise = refreshPriceBookCache(!!force).catch(() => false).finally(() => { priceBookPreloadPromise = null; });
  return priceBookPreloadPromise;
}
function decodePriceBookCategory(catKey, meta, buf) {
  let pos = 0;
  const readVarint = () => {
    let res = 0, shift = 0;
    while (true) {
      const b = buf[pos++];
      res += (b & 0x7f) * 2 ** shift;
      if (!(b & 0x80)) break;
      shift += 7;
    }
    return res;
  };
  const { nw, nh, variants } = meta;
  const grid = new Int32Array(nw * nh * variants);
  for (let s = 0; s < variants; s++) {
    let prev = new Int32Array(nh);
    for (let wi = 0; wi < nw; wi++) {
      const cur = new Int32Array(nh);
      for (let hi = 0; hi < nh; hi++) {
        const u = readVarint();
        const d = (u % 2 === 0) ? (u / 2) : -((u + 1) / 2);
        let pred;
        if (wi > 0 && hi > 0) pred = cur[hi - 1] + prev[hi] - prev[hi - 1];
        else if (hi > 0) pred = cur[hi - 1];
        else if (wi > 0) pred = prev[hi];
        else pred = 0;
        const val = pred + d;
        cur[hi] = val;
        grid[(wi * nh + hi) * variants + s] = val;
      }
      prev = cur;
    }
  }
  return { meta, grid };
}
async function loadPriceBookCategory(catKey) {
  if (!catKey || !PRICEBOOK_FILES[catKey]) return true;
  if (priceBook.cats[catKey]) return true;
  if (priceBook.failed[catKey]) return false;
  try {
    let compressed = null;
    if (sbSession && sbSession.access_token) {
      try {
        compressed = await fetchPriceBookBinary(catKey, false);
        if (compressed) await priceBookCachePutBytes('file:' + catKey, compressed);
      } catch (e) { compressed = null; }
    }
    if (!compressed) {
      const cachedMeta = await priceBookCacheGetMeta();
      if (cachedMeta && cachedMeta.cats) applyPriceBookMeta(cachedMeta.cats);
      compressed = await priceBookCacheGetBytes('file:' + catKey);
    }
    if (!compressed) {
      const meta = PRICEBOOK_FILES[catKey];
      const resp = await fetch(meta.url);
      if (!resp.ok) throw new Error('HTTP ' + resp.status);
      compressed = new Uint8Array(await resp.arrayBuffer());
    }
    const stream = new Blob([compressed]).stream().pipeThrough(new DecompressionStream('gzip'));
    const buf = new Uint8Array(await new Response(stream).arrayBuffer());
    priceBook.cats[catKey] = decodePriceBookCategory(catKey, PRICEBOOK_FILES[catKey], buf);
    return true;
  } catch (e) {
    console.warn('Прайс-книга недоступна:', catKey, e);
    priceBook.failed[catKey] = true;
    return false;
  }
}
function getPriceBookPrice(catKey, w, h, slot) {
  const c = priceBook.cats[catKey];
  if (!c) return null;
  const { w0, h0, step, nw, nh, variants } = c.meta;
  const wMax = w0 + step * (nw - 1), hMax = h0 + step * (nh - 1);
  if (!Number.isFinite(w) || !Number.isFinite(h) || w < w0 || w > wMax || h < h0 || h > hMax) return null;
  const wi = Math.floor((w - w0) / step);
  const hi = Math.floor((h - h0) / step);
  const wA = w0 + wi * step, hA = h0 + hi * step;
  const tx = (w - wA) / step, ty = (h - hA) / step;
  const wi1 = tx === 0 ? wi : wi + 1;
  const hi1 = ty === 0 ? hi : hi + 1;
  const at = (W, H) => c.grid[(W * nh + H) * variants + slot];
  const p00 = at(wi, hi);
  if (tx === 0 && ty === 0) return p00 > 0 ? p00 : null;
  const p10 = at(wi1, hi), p01 = at(wi, hi1), p11 = at(wi1, hi1);
  if (p00 > 0 && p10 > 0 && p01 > 0 && p11 > 0) {
    const v = (1 - tx) * (1 - ty) * p00 + tx * (1 - ty) * p10 + (1 - tx) * ty * p01 + tx * ty * p11;
    return Math.round(v);
  }
  if (p00 > 0) return p00;
  return null;
}

function mosquitoBasePrice(area) {
  for (const [max, price] of MOSQUITO_TIERS) if (area < max - 1e-9) return price;
  const step = Math.floor((area - 2.1 + 1e-9) / 0.2);
  return 2600 + Math.max(0, step) * 200;
}

/* ============ Расчёт ============ */
const HANDLE_UNIT_PRICE_RUB = 80;
const HANDLE_PRICE_RULES = {
  setka_single: { markup: 3.2, waste: 0.06 },
  setka_double: { markup: 3.2, waste: 0.06 },
  partition_single: { markup: 3.3, waste: 0.06 },
  partition_double: { markup: 3.3, waste: 0.05 },
  mansarda: { markup: 3.0, waste: 0.05 },
};
function currentCutCalcItem() {
  const c = currentCat();
  const v = currentVariant();
  const fc = c && Array.isArray(c.fabrics) && c.fabrics[state.fabricIdx] ? c.fabrics[state.fabricIdx] : null;
  const profile = c && Array.isArray(c.profileColors) && c.profileColors.length
    ? (c.profileColors[Math.min(state.profileColorIdx || 0, c.profileColors.length - 1)] || { name: 'Белый' })
    : { name: 'Белый' };
  return {
    catId: state.cat,
    variantName: v ? v.name : '',
    details: '',
    fabricName: fc ? fc.name : '',
    directionName: currentDirectionLabel(),
    directionValue: state.direction,
    handleValue: hasHandleChoice() ? state.handle : '',
    sashValue: hasHandleChoice() ? state.sash : '',
    lowerThreshold: (state.cat === 'mesh' || state.cat === 'partition') && !!state.lowerThreshold,
    width: state.width,
    height: state.height,
    profileColor: profile.name,
  };
}
function handlePriceSurchargeForCurrent() {
  if (!hasHandleChoice() || !state.handle || state.handle === 'none') return 0;
  const cfg = mcConfigForItem(currentCutCalcItem());
  if (!cfg) return 0;
  const knob = mcKnobRow(cfg);
  const qty = knob ? Number(knob.qty) || 0 : 0;
  if (!qty) return 0;
  const rule = HANDLE_PRICE_RULES[cfg.type];
  if (!rule) return 0;
  const cost = qty * HANDLE_UNIT_PRICE_RUB;
  const waste = Math.ceil(cost * rule.waste);
  return Math.round((cost + waste) * rule.markup * 1.15);
}
function getRetailPrice() {
  const c = currentCat();
  const v = currentVariant();
  const w = state.width, h = state.height;
  if (!Number.isFinite(w) || !Number.isFinite(h) || w <= 0 || h <= 0) return null;
  const area = (w / 1000) * (h / 1000);
  if (c.priceMode === 'formula') {
    const fabric = c.fabrics[state.fabricIdx];
    const profile = c.profileColors[state.profileColorIdx || 0];
    return mosquitoBasePrice(area) + (fabric ? fabric.surcharge : 0) + (profile ? profile.extra : 0);
  }
  let slot = 0;
  if (c.id === 'mesh') {
    const mat = c.fabrics[state.fabricIdx];
    const std = mat.slot === 0;
    if (state.variantIdx === 1) slot = std ? 1 : 3;
    else if (state.direction === 'up') slot = std ? 4 : 5;
    else slot = std ? 0 : 2;
  } else if (c.id === 'curtain') {
    if (state.variantIdx === 0) slot = 0;
    else slot = state.fabricColor === 'Синий' ? 2 : 1;
  } else if (c.id === 'partition') {
    if (state.variantIdx === 1) slot = 1;
    else slot = state.direction === 'up' ? 2 : 0;
  } else if (c.id === 'mansard') {
    slot = v.slot;
  }
  const price = getPriceBookPrice(c.pb, w, h, slot);
  if (price == null) return null;
  let result = price;
  if (state.lowerThreshold && (c.id === 'mesh' || c.id === 'partition')) {
    const area = (w / 1000) * (h / 1000);
    const baseDelta = state.variantIdx === 1 ? 50 : 100;
    result += Math.round((area <= 1 ? 1 : area) * baseDelta);
  }
  result += handlePriceSurchargeForCurrent();
  return result;
}
async function loadCurrentPricebook() {
  const c = currentCat();
  if (c.priceMode !== 'pricebook') return true;
  if (priceBook.cats[c.pb]) return true;
  if (priceBook.failed[c.pb]) return false;
  state.loading = true;
  const ok = await loadPriceBookCategory(c.pb);
  state.loading = false;
  return ok;
}
function montageEnabledForCat(catId) {
  return MONTAGE_CATS.includes(catId);
}
function montageAmountForCat(catId) {
  if (!currentUser || !montageEnabledForCat(catId)) return 0;
  const map = currentUser.montageByCat || {};
  if (!Object.prototype.hasOwnProperty.call(map, catId)) return 0;
  const n = Number(map[catId]);
  return Number.isFinite(n) && n > 0 ? n : 0;
}
function montageConfiguredForCat(catId) {
  if (!currentUser || !montageEnabledForCat(catId)) return false;
  const map = currentUser.montageByCat || {};
  return Object.prototype.hasOwnProperty.call(map, catId);
}
function renderMontageCard() {
  const card = $('montage-card');
  const collapsed = $('montage-collapsed');
  if (!card || !collapsed) return;
  if (!currentUser || !montageEnabledForCat(state.cat)) {
    card.hidden = true;
    collapsed.hidden = true;
    return;
  }
  const configured = montageConfiguredForCat(state.cat);
  if (!configured || montageEditing) {
    card.hidden = false;
    collapsed.hidden = true;
    const input = $('montage-input');
    if (input) input.value = configured ? String(montageAmountForCat(state.cat)) : '';
  } else {
    card.hidden = true;
    collapsed.hidden = false;
    const editBtn = $('montage-edit-btn');
    if (editBtn) editBtn.textContent = 'Монтаж: ' + fmtMoney(montageAmountForCat(state.cat)) + ' · изменить';
  }
}
async function saveMontage() {
  if (!currentUser) return;
  const catId = state.cat;
  if (!montageEnabledForCat(catId)) return;
  const raw = String($('montage-input').value || '').trim().replace(/\s+/g, '').replace(',', '.');
  const num = raw === '' ? 0 : Number(raw);
  if (!Number.isFinite(num) || num < 0 || num > 10000000) {
    toast('Введите корректную сумму монтажа');
    return;
  }
  const value = Math.round(num);
  try {
    await sbRpc('update_my_montage_cat', { p_cat: catId, p_montage: value });
  } catch (e) {
    console.warn('saveMontage:', e);
    toast('Не удалось сохранить монтаж: ' + (e.message || e));
    return;
  }
  if (!currentUser.montageByCat || typeof currentUser.montageByCat !== 'object') currentUser.montageByCat = {};
  currentUser.montageByCat[catId] = value;
  const stored = db && Array.isArray(db.users) ? db.users.find(u => u.id === currentUser.id) : null;
  if (stored) {
    if (!stored.montageByCat || typeof stored.montageByCat !== 'object') stored.montageByCat = {};
    stored.montageByCat[catId] = value;
  }
  saveDb();
  montageEditing = false;
  renderMontageCard();
  renderPrice();
  toast('Монтаж для категории сохранён');
}
function markupSourceForUser(user) {
  if (!user) return null;
  if (user.role === 'dealer' || isAdmin(user)) return user;
  const owner = user.ownerId ? db.users.find(u => u.id === user.ownerId) : null;
  return owner || null;
}
function subdealerBonusRate(user) {
  return Math.min(SUBDEALER_MAX_MARKUP, Math.max(0, Number(user && user.bonusRate) || 0));
}
function subdealerOwnMarkup(user) {
  return Math.min(SUBDEALER_MAX_OWN_MARKUP, Math.max(0, Number(user && user.markup) || 0));
}
function subdealerBasePrice(retail, user) {
  const base = dealerBasePrice(retail);
  if (base == null) return null;
  return Math.round(base * (1 + subdealerBonusRate(user) / 100));
}
function effectiveMarkupForUser(user) {
  const src = markupSourceForUser(user);
  return src ? (Number(src.markup) || 0) : 0;
}
function orderItemBasePrice(it) {
  if (!it) return 0;
  if (it.ourPrice != null && it.ourPrice !== '') {
    const v = Number(it.ourPrice);
    if (Number.isFinite(v) && v > 0) return v;
  }
  return Number(it.unitPrice) || 0;
}
function orderBonusRateFor(order, sub) {
  const stored = Number(order && order.bonusRate) || 0;
  const fallback = sub ? (Number(sub.bonusRate) || 0) : 0;
  return Math.min(SUBDEALER_MAX_MARKUP, stored > 0 ? stored : fallback);
}
function bonusEligibleForDealer(user) {
  return !!user && user.role === 'dealer' && !user.blocked;
}
function bonusBalanceForUser(user) {
  if (!user || user.role !== 'dealer') return 0;
  return Math.max(0, Number(user.bonusBalance) || 0);
}
function pendingBonusForDealer(dealerId) {
  return (db.orders || []).reduce((sum, o) => {
    if (o.bonusCredited || !o.dealerId || o.dealerId !== dealerId) return sum;
    const sub = (db.users || []).find(u => u.id === o.userId);
    if (!sub || sub.role !== 'subdealer') return sum;
    const rate = orderBonusRateFor(o, sub);
    if (rate <= 0) return sum;
    const items = Array.isArray(o.items) ? o.items : [];
    if (!items.length) return sum;
    const complete = effectiveOrderStatus(o) === 'done' && items.every(it => (it.assemblyStatus || 'pending') === 'done');
    if (!complete) return sum;
    const baseTotal = items.reduce((s, it) => s + orderItemBasePrice(it) * (Number(it.qty) || 1), 0);
    return sum + Math.round(baseTotal * rate / 100);
  }, 0);
}
function bonusDealerForOrder(order) {
  if (!order) return null;
  const userId = order.userId || '';
  const orderDealerId = order.dealerId || '';
  return (db.users || []).find(u => u.role === 'dealer' && (u.id === userId || u.id === orderDealerId)) || null;
}
function orderItemsAssemblyState(order) {
  const items = order && Array.isArray(order.items) ? order.items : [];
  if (!items.length) return { allDone: false, anyStarted: false };
  const statuses = items.map(it => (it && it.assemblyStatus) || 'pending');
  return {
    allDone: statuses.every(s => s === 'done'),
    anyStarted: statuses.some(s => s === 'accepted' || s === 'done'),
  };
}
function effectiveOrderStatus(order) {
  if (!order) return 'new';
  const stored = order.status || 'new';
  if (stored === 'done') return 'done';
  const a = orderItemsAssemblyState(order);
  if (a.allDone) return 'done';
  if (stored === 'work') return 'work';
  if (a.anyStarted) return 'work';
  return stored || 'new';
}
function orderBonusInfo(order) {
  const dealer = bonusDealerForOrder(order);
  if (!dealer) return null;
  const sub = (db.users || []).find(u => u.id === order.userId) || null;
  const rate = sub && sub.role === 'subdealer' ? orderBonusRateFor(order, sub) : 0;
  const items = Array.isArray(order.items) ? order.items : [];
  const complete = effectiveOrderStatus(order) === 'done' && items.length > 0 && items.every(it => (it.assemblyStatus || 'pending') === 'done');
  if (!complete || rate <= 0) return null;
  const baseTotal = items.reduce((s, it) => s + orderItemBasePrice(it) * (Number(it.qty) || 1), 0);
  const amount = Math.round(baseTotal * rate / 100);
  return amount > 0 ? { dealer, amount, rate, total: baseTotal } : null;
}
function creditSubdealerBonus(order) {
  const info = orderBonusInfo(order);
  if (!info || order.bonusCredited) return false;
  info.dealer.bonusBalance = (Number(info.dealer.bonusBalance) || 0) + info.amount;
  order.bonusCredited = true;
  order.bonusDealerId = info.dealer.id;
  order.bonusAmount = info.amount;
  saveDb();
  renderProfile();
  return true;
}
function setOrderStatusDoneLocal(order) {
  if (!order) return;
  order.status = 'done';
  creditSubdealerBonus(order);
  saveDb();
  renderOrders();
  requestOrderPush(order.id);
}
function isDealerActor(user) {
  return !!user && (user.role === 'dealer' || user.role === 'subdealer');
}
function dealerBasePrice(retail) {
  if (retail == null) return null;
  const n = Number(retail);
  if (!Number.isFinite(n)) return null;
  return Math.round(n * (100 - DEALER_DISCOUNT_PCT) / 100);
}
function priceBaseForUser(retail, user) {
  if (retail == null) return null;
  if (isDealerActor(user)) return dealerBasePrice(retail);
  return Math.round(Number(retail));
}
function priceForUser(retail, user) {
  if (retail == null) return null;
  if (!user) return Math.round(Number(retail));
  if (user.role === 'subdealer') {
    const base = subdealerBasePrice(retail, user);
    if (base == null) return null;
    return Math.round(base * (1 + subdealerOwnMarkup(user) / 100));
  }
  const base = priceBaseForUser(retail, user);
  const m = effectiveMarkupForUser(user);
  return Math.round(base * (1 + m / 100));
}
function ourPriceForUser(retail, user) {
  if (retail == null) return null;
  if (isDealerActor(user)) return dealerBasePrice(retail);
  return priceForUser(retail, user);
}

/* ============ Рендер конфигуратора ============ */
function renderCategoryChips() {
  $('category-chips').innerHTML = CATS.map(c => `<button class="chip ${c.id === state.cat ? 'active' : ''}" data-cat="${c.id}">${c.name}</button>`).join('');
  document.querySelectorAll('#category-chips .chip').forEach(btn => btn.addEventListener('click', () => {
    state.cat = btn.dataset.cat;
    state.variantIdx = 0;
    state.fabricIdx = 0;
    state.profileColorIdx = 0;
    state.direction = 'left';
    state.handle = 'none';
    state.sash = 'none';
    state.lowerThreshold = false;
    const d = defaultSizes();
    state.width = d[0]; state.height = d[1];
    state.fabricColor = (FABRIC_COLORS_BY_CAT[state.cat] || ['Белый'])[0];
    montageEditing = false;
    initCategory();
  }));
}
async function initCategory() {
  renderCategoryChips();
  await loadCurrentPricebook();
  renderVariants();
  renderDirections();
  renderThreshold();
  renderHandles();
  renderBounds();
  renderSwatches();
  renderFabricCard();
  renderMaterialChips();
  renderMontageCard();
  renderPrice();
}
function renderVariants() {
  const c = currentCat();
  $('variant-card').hidden = (c.id === 'mosquito');
  $('variant-grid').innerHTML = c.variants.map((item, idx) => {
    const isActive = idx === state.variantIdx;
    const lines = [`<h4>${item.name}</h4>`];
    if (item.rangeText) lines.push(`<p style="margin:4px 0 0; font-size:12px; color:var(--muted)">${item.rangeText}</p>`);
    return `<button class="variant ${isActive ? 'active' : ''}" data-idx="${idx}">${lines.join('')}</button>`;
  }).join('');
  document.querySelectorAll('#variant-grid .variant').forEach(btn => btn.addEventListener('click', () => {
    state.variantIdx = Number(btn.dataset.idx);
    renderVariants(); renderDirections(); renderHandles(); renderBounds(); renderFabricCard(); renderMaterialChips(); renderSwatches(); renderPrice();
  }));
}
function renderBounds() {
  const { wMin, wMax, hMin, hMax } = getBounds();
  const wi = $('width-input'), hi = $('height-input');
  wi.min = wMin; wi.max = wMax; hi.min = hMin; hi.max = hMax;
  $('width-hint').textContent = `${wMin}–${wMax} мм`;
  $('height-hint').textContent = `${hMin}–${hMax} мм`;
  wi.value = Number.isFinite(state.width) ? String(state.width) : '0';
  hi.value = Number.isFinite(state.height) ? String(state.height) : '0';
}
function renderSwatches() {
  const c = currentCat();
  const palette = c.profileColors;
  const pi = Math.min(state.profileColorIdx || 0, palette.length - 1);
  state.profileColorIdx = pi;
  $('profile-swatches').innerHTML = palette.map((item, idx) => {
    const active = idx === pi;
    return `<button type="button" class="swatch ${active ? 'active' : ''}" style="background:${item.swatch}" data-idx="${idx}" title="${item.name}" aria-label="${item.name}"></button>`;
  }).join('');
  $('profile-color-name').textContent = `Цвет профиля: ${palette[pi].name}`;
  document.querySelectorAll('#profile-swatches .swatch').forEach(btn => btn.addEventListener('click', () => {
    state.profileColorIdx = Number(btn.dataset.idx);
    renderSwatches();
    renderPrice();
  }));
  if (hasFabricColor() && !isMansardMeshVariant()) {
    const colors = FABRIC_COLORS_BY_CAT[state.cat];
    if (!colors.includes(state.fabricColor)) state.fabricColor = colors[0];
    $('fabric-swatches').innerHTML = colors.map(name => `<button type="button" class="swatch ${state.fabricColor === name ? 'active' : ''}" style="background:${FABRIC_SWATCH[name]}" data-name="${name}" title="${name}" aria-label="${name}"></button>`).join('');
    $('fabric-name').textContent = `Цвет ткани: ${state.fabricColor}`;
    document.querySelectorAll('#fabric-swatches .swatch').forEach(btn => btn.addEventListener('click', () => {
      state.fabricColor = btn.dataset.name;
      renderSwatches();
      renderPrice();
    }));
  }
}
function renderDirections() {
  const opts = getDirectionsForCurrent();
  const card = $('direction-card');
  if (!opts.length) { card.hidden = true; return; }
  card.hidden = false;
  if (!opts.some(o => o.value === state.direction)) state.direction = opts[0].value;
  $('direction-chips').innerHTML = opts.map(o => `<button class="chip ${o.value === state.direction ? 'active' : ''}" data-dir="${o.value}">${o.label}</button>`).join('');
  document.querySelectorAll('#direction-chips .chip').forEach(btn => btn.addEventListener('click', () => {
    state.direction = btn.dataset.dir;
    renderDirections();
    renderPrice();
  }));
}
function renderThreshold() {
  const card = $('threshold-card');
  if (!card) return;
  const show = state.cat === 'mesh' || state.cat === 'partition';
  card.hidden = !show;
  if (!show) { state.lowerThreshold = false; return; }
  if (typeof state.lowerThreshold !== 'boolean') state.lowerThreshold = false;
  const cb = $('low-threshold-check');
  if (cb) {
    cb.checked = !!state.lowerThreshold;
    cb.onchange = () => {
      state.lowerThreshold = !!cb.checked;
      renderPrice();
      saveDraft();
    };
  }
}
function renderHandles() {
  const handleCard = $('handle-card');
  const sashCard = $('sash-card');
  if (!handleCard || !sashCard) return;
  if (!hasHandleChoice()) { handleCard.hidden = true; sashCard.hidden = true; return; }
  if (!HANDLE_OPTIONS.some(o => o.value === state.handle)) state.handle = 'none';
  if (!SASH_OPTIONS.some(o => o.value === state.sash)) state.sash = 'none';
  if (state.handle !== 'none' && state.handle === state.sash) state.sash = 'none';
  const handleBoth = state.handle === 'both';
  if (handleBoth) state.sash = 'none';
  handleCard.hidden = false;
  sashCard.hidden = false;
  $('handle-chips').innerHTML = HANDLE_OPTIONS.map(o => {
    const blocked = o.value !== 'none' && o.value !== 'both' && o.value === state.sash;
    return `<button class="chip ${o.value === state.handle ? 'active' : ''}" data-handle="${o.value}" ${blocked ? 'disabled' : ''}>${o.label}</button>`;
  }).join('');
  $('sash-chips').innerHTML = SASH_OPTIONS.map(o => {
    const blocked = o.value !== 'none' && (o.value === state.handle || handleBoth);
    return `<button class="chip ${o.value === state.sash ? 'active' : ''}" data-sash="${o.value}" ${blocked ? 'disabled' : ''}>${o.label}</button>`;
  }).join('');
  $('handle-hint').textContent = state.handle === 'none'
    ? 'Ручка не выбрана.'
    : (state.handle === 'both' ? 'Ручка с двух сторон.' : `Ручка с ${state.handle === 'front' ? 'лицевой' : 'обратной'} стороны.`);
  $('sash-hint').textContent = state.sash === 'none'
    ? (handleBoth ? 'Створка без выемки — при ручке с двух сторон другие варианты недоступны.' : 'Створка без выемки.')
    : `Выемка с ${state.sash === 'front' ? 'лицевой' : 'обратной'} стороны.`;
  document.querySelectorAll('#handle-chips .chip').forEach(btn => btn.addEventListener('click', () => {
    if (btn.disabled) return;
    state.handle = btn.dataset.handle;
    if (state.handle === 'both') state.sash = 'none';
    if (state.handle !== 'none' && state.handle === state.sash) state.sash = 'none';
    renderHandles();
    renderPrice();
    saveDraft();
  }));
  document.querySelectorAll('#sash-chips .chip').forEach(btn => btn.addEventListener('click', () => {
    if (btn.disabled) return;
    if (state.handle === 'both' && btn.dataset.sash !== 'none') return;
    state.sash = btn.dataset.sash;
    if (state.sash !== 'none' && state.sash === state.handle) state.handle = 'none';
    renderHandles();
    renderPrice();
    saveDraft();
  }));
}
function renderFabricCard() {
  const show = hasFabricColor() && !isMansardMeshVariant();
  $('fabric-card').style.display = show ? '' : 'none';
}
function renderMaterialChips() {
  const c = currentCat();
  const show = hasMaterialChips();
  $('material-card').hidden = !show;
  if (!show) return;
  const fabrics = c.fabrics || [];
  if (state.fabricIdx >= fabrics.length) state.fabricIdx = 0;
  $('material-chips').innerHTML = fabrics.map((item, idx) => `<button class="chip ${idx === state.fabricIdx ? 'active' : ''}" data-idx="${idx}">${item.name}</button>`).join('');
  $('material-name').textContent = `Материал: ${fabrics[state.fabricIdx].name}`;
  document.querySelectorAll('#material-chips .chip').forEach(btn => btn.addEventListener('click', () => {
    state.fabricIdx = Number(btn.dataset.idx);
    renderMaterialChips();
    renderPrice();
  }));
}
function validateDimensions() {
  const { wMin, wMax, hMin, hMax } = getBounds();
  if (!Number.isFinite(state.width) || !Number.isFinite(state.height) || state.width <= 0 || state.height <= 0) {
    return `Введите размер: ширина ${wMin}–${wMax} мм, высота ${hMin}–${hMax} мм.`;
  }
  if (state.width < wMin || state.width > wMax || state.height < hMin || state.height > hMax) {
    return `Допустимый диапазон: ширина ${wMin}–${wMax} мм, высота ${hMin}–${hMax} мм.`;
  }
  const c = currentCat();
  if ((c.id === 'partition' || c.id === 'mesh') && currentVariant().maxArea !== undefined) {
    const area = (state.width / 1000) * (state.height / 1000);
    if (area > currentVariant().maxArea) {
      return (c.id === 'mesh' ? 'Одностворчатая сетка плиссе' : 'Одностворчатая перегородка') + `: максимальная площадь — ${currentVariant().maxArea} м².`;
    }
  }
  const retail = getRetailPrice();
  if (c.priceMode === 'pricebook' && retail == null && priceBook.failed[c.pb]) return 'Прайс-книга недоступна — проверьте файлы .';
  if (c.priceMode === 'pricebook' && retail == null && !priceBook.cats[c.pb]) return ''; // loading
  if (c.priceMode === 'pricebook' && retail == null) return 'Для выбранного размера цена не указана.';
  if (c.priceMode === 'formula' && retail == null) return 'Не удалось рассчитать цену.';
  return '';
}

/* ============ Черновики ============ */
let draftSaveTimer = null;
let draftTrackingReady = false;
const DRAFT_VISITS_KEY = 'sm-draft-visits-v1';
function currentDraftSnapshot() {
  return { cat: state.cat, variantIdx: state.variantIdx, fabricIdx: state.fabricIdx, profileColorIdx: state.profileColorIdx, fabricColor: state.fabricColor, direction: state.direction, handle: state.handle, sash: state.sash, lowerThreshold: !!state.lowerThreshold, width: state.width, height: state.height };
}
function draftSignature(d) {
  if (!d) return '';
  const { updatedAt, ...rest } = d;
  return JSON.stringify(rest);
}
function readDraftVisits() {
  try {
    const raw = localStorage.getItem(DRAFT_VISITS_KEY);
    const obj = raw ? JSON.parse(raw) : {};
    return obj && typeof obj === 'object' ? obj : {};
  } catch (e) { return {}; }
}
function writeDraftVisits(map) {
  try { localStorage.setItem(DRAFT_VISITS_KEY, JSON.stringify(map || {})); } catch (e) {}
}
function resetDraftStateToDefault() {
  state.cat = 'mosquito'; state.variantIdx = 0; state.fabricIdx = 0;
  state.profileColorIdx = 0; state.fabricColor = 'Белый'; state.direction = 'left';
  state.handle = 'none'; state.sash = 'none'; state.lowerThreshold = false; state.width = 0; state.height = 0;
}
function resetDraftVisitState(uid = currentUser && currentUser.id) {
  if (!uid) return;
  const map = readDraftVisits();
  delete map[uid];
  writeDraftVisits(map);
}
function clearCurrentDraft(options = {}) {
  if (!currentUser || !db) return;
  if (!db.drafts || typeof db.drafts !== 'object') db.drafts = {};
  delete db.drafts[currentUser.id];
  resetDraftVisitState(currentUser.id);
  saveDb();
  syncUserState();
  if (options.resetState) {
    resetDraftStateToDefault();
    renderCategoryChips();
    initCategory();
  }
}
function prepareDraftVisit() {
  if (!currentUser || !db || !db.drafts) return false;
  const uid = currentUser.id;
  const d = db.drafts[uid];
  if (!d) { resetDraftVisitState(uid); return false; }
  const sig = draftSignature(d);
  const map = readDraftVisits();
  let rec = map[uid];
  let count;
  if (!rec || rec.sig !== sig || rec.touched) count = 1;
  else count = Math.max(0, Number(rec.count) || 0) + 1;
  if (count >= 4) {
    delete db.drafts[uid];
    delete map[uid];
    writeDraftVisits(map);
    saveDb();
    syncUserState();
    return false;
  }
  map[uid] = { sig, count, touched: false };
  writeDraftVisits(map);
  return true;
}
function saveDraft() {
  if (!currentUser || !db || !draftTrackingReady) return;
  if (!db.drafts || typeof db.drafts !== 'object') db.drafts = {};
  const uid = currentUser.id;
  const oldSig = draftSignature(db.drafts[uid]);
  const snap = currentDraftSnapshot();
  const newSig = JSON.stringify(snap);
  if (newSig === oldSig) return;
  db.drafts[uid] = { ...snap, updatedAt: new Date().toISOString() };
  saveDb();
  syncUserState();
  const map = readDraftVisits();
  map[uid] = { sig: newSig, count: 0, touched: true };
  writeDraftVisits(map);
}
function restoreDraft() {
  if (!currentUser || !db || !db.drafts) return false;
  const d = db.drafts[currentUser.id];
  if (!d || !CATS.some(c => c.id === d.cat)) return false;
  state.cat = d.cat;
  state.variantIdx = Math.max(0, Math.min(Number(d.variantIdx) || 0, currentCat().variants.length - 1));
  state.fabricIdx = Math.max(0, Number(d.fabricIdx) || 0);
  const pal = currentCat().profileColors || [];
  state.profileColorIdx = Math.max(0, Math.min(Number(d.profileColorIdx) || 0, Math.max(0, pal.length - 1)));
  state.fabricColor = d.fabricColor || 'Белый';
  state.direction = d.direction === 'down' ? 'up' : (d.direction || 'left');
  state.handle = HANDLE_OPTIONS.some(o => o.value === d.handle) ? d.handle : 'none';
  state.sash = SASH_OPTIONS.some(o => o.value === d.sash) ? d.sash : 'none';
  if (state.handle !== 'none' && state.handle === state.sash) state.sash = 'none';
  if (state.handle === 'both') state.sash = 'none';
  state.lowerThreshold = (state.cat === 'mesh' || state.cat === 'partition') && d.lowerThreshold === true;
  state.width = Number.isFinite(Number(d.width)) ? Number(d.width) : 0;
  state.height = Number.isFinite(Number(d.height)) ? Number(d.height) : 0;
  return true;
}

/* ============ Иерархия и видимость ============ */
function userOwnerId(user) {
  if (!user) return null;
  if (user.role === 'superadmin') {
    const owner = db && Array.isArray(db.users) ? db.users.find(u => u.role === 'superowner') : null;
    return owner ? owner.id : user.id;
  }
  if (user.role === 'superowner' || user.role === 'owner' || user.role === 'dealer') return user.id;
  return user.ownerId || null;
}
function visibleUsersFor(user) {
  if (!user) return [];
  if (isGlobalAdmin(user)) return db.users.slice();
  if (user.role === 'owner') return db.users.filter(u => u.id === user.id || u.ownerId === user.id);
  return db.users.filter(u => u.id === user.id);
}
function findOwnerName(user) {
  if (!user) return '';
  if (user.role === 'owner') return user.name || user.email || '';
  if (!user.ownerId) return '';
  const o = db.users.find(u => u.id === user.ownerId);
  return o ? (o.name || o.email || '') : '';
}
function orderBranchOwnerId(user) {
  if (!user) return null;
  if (user.role === 'dealer' || user.role === 'subdealer') {
    const owner = db && Array.isArray(db.users) ? db.users.find(u => u.role === 'superowner') : null;
    if (owner) return owner.id;
    return user.role === 'subdealer' ? (user.ownerId || user.id) : user.id;
  }
  return userOwnerId(user) || user.id;
}
function orderOwnerId(order) {
  if (!order) return null;
  if (order.ownerId) return order.ownerId;
  if (order.userId) {
    const u = db.users.find(x => x.id === order.userId);
    if (u) return orderBranchOwnerId(u);
  }
  return null;
}
function orderAuthorRole(order) {
  if (!order) return '';
  if (order.userRole) return order.userRole;
  const u = order.userId && db && Array.isArray(db.users) ? db.users.find(x => x.id === order.userId) : null;
  return u ? (u.role || '') : '';
}
function isDealerOrder(order) {
  const r = orderAuthorRole(order);
  return r === 'dealer' || r === 'subdealer';
}
function orderVisibleToUser(order, user) {
  if (!user || !order) return false;
  if (isGlobalAdmin(user)) return true;
  if (user.role === 'owner') return orderOwnerId(order) === user.id;
  if (user.role === 'assembler') return (order.items || []).some(it => it.assemblerId === user.id);
  if (user.role === 'dealer') return order.userId === user.id || (!!order.dealerId && order.dealerId === user.id);
  return order.userId === user.id;
}
function visibleOrdersForUser(user) {
  return db.orders.filter(o => orderVisibleToUser(o, user)).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

/* ============ Сборка ============ */
function assignAssemblyItems(order) {
  if (!order || !Array.isArray(order.items)) return;
  const ownerId = orderOwnerId(order);
  const assemblers = db.users.filter(u => u.role === 'assembler' && !u.blocked && (u.ownerId === ownerId || u.id === ownerId));
  if (!assemblers.length) return;
  if (!db.assemblyCursor || typeof db.assemblyCursor !== 'object') db.assemblyCursor = {};
  let cur = Number(db.assemblyCursor[ownerId]) || 0;
  order.items.forEach(it => {
    if (it.assemblyPrice == null) it.assemblyPrice = 0;
    if (it.assemblerId) return;
    const a = assemblers[cur % assemblers.length];
    it.assemblerId = a.id;
    it.assemblerName = a.name || a.email;
    it.assemblyStatus = 'pending';
    cur++;
  });
  db.assemblyCursor[ownerId] = cur;
}
function assemblyItemsForUser(user) {
  if (!user || !canSeeAssembly(user)) return [];
  const out = [];
  db.orders.forEach(order => {
    if (user.role === 'owner' && orderOwnerId(order) !== user.id) return;
    (order.items || []).forEach((item, idx) => {
      if (isAssembler(user)) {
        if (item.assemblerId !== user.id) return;
      } else if (!isAdmin(user)) return;
      out.push({ order, item, idx });
    });
  });
  return out.sort((a, b) => new Date(b.order.createdAt) - new Date(a.order.createdAt));
}
function assemblyItemHtml(entry) {
  const { order, item, idx } = entry;
  const st = item.assemblyStatus || 'pending';
  const label = st === 'done' ? 'Собрано' : (st === 'accepted' ? 'Принято в работу' : 'Ожидает принятия');
  const dealerOrder = isDealerOrder(order);
  const c = dealerOrder ? {} : (order.client || {});
  const clientMeta = dealerOrder
    ? ''
    : ` · ${esc(c.name || 'Клиент не указан')}${c.phone ? ' · ' + esc(c.phone) : ''}${c.address ? ' · ' + esc(c.address) : ''}`;
  const own = isAssembler(currentUser) && item.assemblerId === currentUser.id;
  const canAct = own || isGlobalAdmin(currentUser);
  const pay = Number(item.assemblyPrice) > 0 ? Number(item.assemblyPrice) : assemblyWageForItem(item);
  if (Number(item.assemblyPrice) !== pay) item.assemblyPrice = pay;
  const totalPay = pay * (Number(item.qty) || 1);
  return `<div class="assembly-item ${st === 'done' ? 'done' : ''}" data-assembly-order="${esc(order.id)}" data-assembly-idx="${esc(idx)}">
    <div class="order-head">
      <div>
        <div class="order-title">Заказ № ${esc(order.num)} · Изделие ${idx + 1}</div>
        <div class="meta">${esc(fmtDateTime(order.createdAt))}${clientMeta}</div>
      </div>
      <span class="status-chip ${st === 'done' ? 'done' : 'work'}">${esc(label)}</span>
    </div>
    <div class="order-client"><b>${esc(item.catName || '')}</b> — ${esc(item.variantName || '')} · ${esc(item.width)}×${esc(item.height)} мм · ${esc(item.qty)} шт${item.details ? ' · ' + esc(item.details) : ''}</div>
    <div class="meta">Сборщик: ${esc(item.assemblerName || '—')} · ${isAssembler(currentUser) ? 'Ваша оплата за сборку' : 'Цена сборки'}: ${fmtMoney(pay)}${(Number(item.qty) || 1) > 1 ? ' × ' + esc(item.qty) + ' = ' + fmtMoney(totalPay) : ''}</div>
    <div class="assembly-actions">
      ${canAct && st === 'pending' ? `<button class="btn small" data-assembly-act="accept" data-order="${esc(order.id)}" data-idx="${idx}">Принять</button>` : ''}
      ${canAct && st === 'accepted' ? `<button class="btn small" data-assembly-act="done" data-order="${esc(order.id)}" data-idx="${idx}">Собрано</button>` : ''}
      ${isGlobalAdmin(currentUser) ? `<button class="btn small secondary" style="width:auto;" data-assembly-price="${esc(order.id)}" data-idx="${idx}">Цена сборки: ${fmtMoney(pay)}</button>` : ''}
      ${canUseCuttingMap(currentUser) ? `<button class="btn small secondary" style="width:auto;" data-cut-item="${esc(order.id)}" data-idx="${idx}">Карта раскроя</button>` : ''}
    </div>
  </div>`;
}
function renderAssembly() {
  const can = canSeeAssembly(currentUser);
  const asm = isAssembler(currentUser);
  const subs = $('orders-subtabs');
  const tabBtn = $('orders-assembly-tab');
  const ordersBtn = document.querySelector('#orders-subtabs [data-orders-tab="orders"]');
  const reportBar = $('orders-report-bar');
  if (!subs || !tabBtn || !ordersBtn) return;
  subs.hidden = !can;
  tabBtn.hidden = !can;
  ordersBtn.hidden = asm;
  if (reportBar) reportBar.hidden = false;
  const statRow = document.querySelector('#tab-orders .stat-row');
  if (statRow) statRow.hidden = asm;
  if (asm || !can) ordersTab = 'assembly';
  if (!can) ordersTab = 'orders';
  if (ordersTab !== 'assembly' && ordersTab !== 'orders') ordersTab = 'orders';
  const items = assemblyItemsForUser(currentUser);
  const pending = items.filter(x => (x.item.assemblyStatus || 'pending') !== 'done').length;
  const badge = $('assembly-badge');
  if (badge) { badge.hidden = !pending; badge.textContent = pending || ''; }
  document.querySelectorAll('#orders-subtabs [data-orders-tab]').forEach(b => b.classList.toggle('active', b.dataset.ordersTab === ordersTab));
  const ordersPanel = $('orders-panel'), assemblyPanel = $('assembly-panel');
  if (ordersPanel) ordersPanel.hidden = (ordersTab !== 'orders') || asm;
  if (assemblyPanel) assemblyPanel.hidden = (ordersTab !== 'assembly') || !can;
  const el = $('assembly-list');
  if (!el) return;
  if (!can) { el.innerHTML = ''; return; }
  let listHtml = items.length ? items.map(assemblyItemHtml).join('') : '<div class="empty">Заданий на сборку пока нет.</div>';
  if (asm && items.length) {
    const doneItems = items.filter(x => (x.item.assemblyStatus || 'pending') === 'done');
    const doneQty = doneItems.reduce((sum, x) => sum + (Number(x.item.qty) || 1), 0);
    const doneSum = doneItems.reduce((sum, x) => sum + (Number(x.item.assemblyPrice) || 0) * (Number(x.item.qty) || 1), 0);
    const allSum = items.reduce((sum, x) => sum + (Number(x.item.assemblyPrice) || 0) * (Number(x.item.qty) || 1), 0);
    listHtml = `<div class="card" style="padding:12px 14px;"><b>Ваша оплата за сборку: ${fmtMoney(allSum)}</b> · Собрано: ${doneQty} шт · Начислено за сборку: ${fmtMoney(doneSum)}</div>` + listHtml;
  }
  el.innerHTML = listHtml;
  document.querySelectorAll('#assembly-list [data-assembly-act]').forEach(btn => btn.addEventListener('click', async () => {
    const order = db.orders.find(o => o.id === btn.dataset.order);
    if (!order) return;
    const idx = Number(btn.dataset.idx);
    const item = (order.items || [])[idx];
    if (!item) return;
    const newStatus = btn.dataset.assemblyAct === 'accept' ? 'accepted' : 'done';
    try {
      const items = await sbRpc('update_assembly_status', { p_order_id: order.id, p_idx: idx, p_status: newStatus });
      if (Array.isArray(items)) order.items = items; else item.assemblyStatus = newStatus;
      const desiredStatus = effectiveOrderStatus(order);
      if (order.status !== desiredStatus) {
        if (sbSession && isAdmin(currentUser)) {
          try { await sbRpc('set_order_status', { p_order_id: order.id, p_status: desiredStatus }); } catch (e) { console.warn('auto order status:', e); }
        }
        order.status = desiredStatus;
      }
      if (desiredStatus === 'done') { creditSubdealerBonus(order); requestOrderPush(order.id); }
      saveDb();
      renderOrders();
    } catch (e) {
      console.warn('assembly status:', e);
      toast('Не удалось сохранить статус: ' + (e.message || e));
    }
  }));
  document.querySelectorAll('#assembly-list [data-assembly-price]').forEach(btn => btn.addEventListener('click', async () => {
    if (!isGlobalAdmin(currentUser)) return;
    const order = db.orders.find(o => o.id === btn.dataset.assemblyPrice);
    if (!order) return;
    const idx = Number(btn.dataset.idx);
    const item = (order.items || [])[idx];
    if (!item) return;
    const cur = Number(item.assemblyPrice) || 0;
    const v = prompt('Цена сборки за 1 шт., ₽:', String(cur));
    if (v == null) return;
    const n = Number(String(v).replace(',', '.').replace(/\s+/g, ''));
    if (!Number.isFinite(n) || n < 0) { toast('Введите корректную цену'); return; }
    try {
      const items = await sbRpc('set_assembly_price', { p_order_id: order.id, p_idx: idx, p_price: Math.round(n) });
      if (Array.isArray(items)) order.items = items; else item.assemblyPrice = Math.round(n);
      saveDb();
      renderOrders();
      toast('Цена сборки сохранена');
    } catch (e) {
      console.warn('assembly price:', e);
      toast('Не удалось сохранить цену: ' + (e.message || e));
    }
  }));
  document.querySelectorAll('#assembly-list [data-cut-item]').forEach(btn => btn.addEventListener('click', () => {
    const order = db.orders.find(o => o.id === btn.dataset.cutItem);
    if (order) openCuttingMapForItem(order, Number(btn.dataset.idx));
  }));
}

/* ============ Отчёт по заказам и сборке ============ */
function localIsoDate(iso) {
  const d = iso ? new Date(iso) : new Date();
  if (isNaN(d.getTime())) return '';
  const p = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
function reportAssemblyMode() {
  return isAssembler(currentUser) || (canSeeAssembly(currentUser) && ordersTab === 'assembly');
}
function reportOrders() {
  const from = $('report-from') ? $('report-from').value : '';
  const to = $('report-to') ? $('report-to').value : '';
  return visibleOrdersForUser(currentUser).filter(o => {
    const d = localIsoDate(o.createdAt);
    return (!from || d >= from) && (!to || d <= to);
  });
}
function assemblyReportEntries() {
  const from = $('report-from') ? $('report-from').value : '';
  const to = $('report-to') ? $('report-to').value : '';
  return assemblyItemsForUser(currentUser).filter(({ order }) => {
    const d = localIsoDate(order.createdAt);
    return (!from || d >= from) && (!to || d <= to);
  });
}
function buildOrdersReportHtml(list, from, to) {
  const rows = list.map((o, i) => {
    const c = isDealerOrder(o) ? {} : (o.client || {});
    const items = (o.items || []).map(it => `${it.catName} ${it.width}×${it.height} (${it.qty} шт)`).join('; ');
    const bu = Number(o.bonusUsed) || 0;
    return `<tr><td>${i + 1}</td><td>${esc(o.num)}</td><td>${esc(fmtDateTime(o.createdAt))}</td><td>${esc(o.userName || '')}</td><td>${esc(c.name || '')}${c.phone ? '<br>' + esc(c.phone) : ''}</td><td>${esc(items)}</td>${bu > 0 ? `<td class="r">−${fmtRub(bu)}</td>` : '<td class="r">—</td>'}<td class="r">${fmtRub(o.total)}</td><td>${o.maxSent ? 'Отправлено' : 'Не отправлено'}</td></tr>`;
  }).join('');
  const sum = list.reduce((s, o) => s + (Number(o.total) || 0), 0);
  const bonusSum = list.reduce((s, o) => s + (Number(o.bonusUsed) || 0), 0);
  const period = (from || to) ? `Период: ${from ? fmtDate(from) : '—'} — ${to ? fmtDate(to) : '—'}` : 'Период: за всё время';
  return `${docHeaderHtml()}<h1>Отчёт по заказам</h1><div class="doc-sub">${esc(period)} · Заказов: ${list.length}</div><table class="doc-table"><thead><tr><th>№</th><th>Заказ</th><th>Дата</th><th>Оформил</th><th>Клиент</th><th>Состав</th><th class="r">Списаны бонусы, ₽</th><th class="r">Итого, ₽</th><th>Отправка</th></tr></thead><tbody>${rows || '<tr><td colspan="9">Заказов за период нет</td></tr>'}</tbody></table><p class="doc-note"><b>Итого по отчёту: ${fmtRub(sum)} ₽</b>${bonusSum > 0 ? ` · Списано бонусов: ${fmtRub(bonusSum)} ₽` : ''}</p>`;
}
function buildAssemblyReportHtml(entries, from, to) {
  const rows = entries.map(({ order, item, idx }, i) => {
    const st = item.assemblyStatus || 'pending';
    const status = st === 'done' ? 'Собрано' : (st === 'accepted' ? 'Принято' : 'Ожидает');
    const pay = Number(item.assemblyPrice) || 0;
    const sum = pay * (Number(item.qty) || 1);
    return `<tr><td>${i + 1}</td><td>${esc(fmtDateTime(order.createdAt))}</td><td>${esc(order.num)} · ${idx + 1}</td><td>${esc(item.catName || '')}${item.variantName ? ' — ' + esc(item.variantName) : ''}</td><td>${esc(item.width)}×${esc(item.height)}</td><td>${esc(item.qty)}</td><td>${esc(status)}</td><td class="r">${fmtRub(pay)}</td><td class="r">${fmtRub(sum)}</td></tr>`;
  }).join('');
  const done = entries.filter(({ item }) => (item.assemblyStatus || 'pending') === 'done');
  const doneQty = done.reduce((s, { item }) => s + (Number(item.qty) || 1), 0);
  const doneSum = done.reduce((s, { item }) => s + (Number(item.assemblyPrice) || 0) * (Number(item.qty) || 1), 0);
  const period = (from || to) ? `Период: ${from ? fmtDate(from) : '—'} — ${to ? fmtDate(to) : '—'}` : 'Период: за всё время';
  const who = isAssembler(currentUser) ? 'Сборщик: ' + esc(currentUser.name || '') + ' · ' : '';
  return `${docHeaderHtml()}<h1>Отчёт по сборке</h1><div class="doc-sub">${who}${esc(period)} · Заданий: ${entries.length}</div><table class="doc-table"><thead><tr><th>№</th><th>Дата</th><th>Заказ</th><th>Изделие</th><th>Размер, мм</th><th>Кол-во</th><th>Статус</th><th class="r">Цена сборки, ₽</th><th class="r">Сумма, ₽</th></tr></thead><tbody>${rows || '<tr><td colspan="9">Заданий за период нет</td></tr>'}</tbody></table><p class="doc-note"><b>Собрано изделий: ${doneQty} шт · Начислено за сборку: ${fmtRub(doneSum)} ₽</b></p>`;
}
function downloadTextFile(name, text, mime) {
  const blob = new Blob([text], { type: mime || 'text/plain;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}
function printOrdersReport() {
  const from = $('report-from') ? $('report-from').value : '';
  const to = $('report-to') ? $('report-to').value : '';
  if (reportAssemblyMode()) {
    const entries = assemblyReportEntries();
    openDocModal(buildAssemblyReportHtml(entries, from, to), 'Отчёт-по-сборке-' + fileStamp(new Date()), '', { kind: 'report', number: null, consumed: false });
    return;
  }
  const list = reportOrders();
  openDocModal(buildOrdersReportHtml(list, from, to), 'Отчёт-по-заказам-' + fileStamp(new Date()), '', { kind: 'report', number: null, consumed: false });
}
function downloadOrdersCsv() {
  const from = $('report-from') ? $('report-from').value : '';
  const to = $('report-to') ? $('report-to').value : '';
  const q = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
  if (reportAssemblyMode()) {
    const entries = assemblyReportEntries();
    const head = ['Номер заказа','Дата','Изделие','Размер','Кол-во','Статус','Цена сборки, ₽','Сумма, ₽'];
    const lines = [head.map(q).join(';')];
    let totalQty = 0, totalSum = 0;
    entries.forEach(({ order, item, idx }) => {
      const st = item.assemblyStatus || 'pending';
      const status = st === 'done' ? 'Собрано' : (st === 'accepted' ? 'Принято' : 'Ожидает');
      const pay = Number(item.assemblyPrice) || 0;
      const qty = Number(item.qty) || 1;
      const sum = pay * qty;
      totalQty += qty; totalSum += sum;
      lines.push([order.num, fmtDateTime(order.createdAt), `${item.catName || ''}${item.variantName ? ' — ' + item.variantName : ''}`, `${item.width}×${item.height}`, qty, status, Math.round(pay), Math.round(sum)].map(q).join(';'));
    });
    lines.push(['','','','','ИТОГО','','', Math.round(totalSum)].map(q).join(';'));
    downloadTextFile('Сборка-' + (from || 'начало') + '-' + (to || 'конец') + '.csv', '\uFEFF' + lines.join('\r\n'), 'text/csv;charset=utf-8');
    return;
  }
  const list = reportOrders();
  const head = ['Номер','Дата','Оформил','Телефон','Клиент','Телефон клиента','Адрес','Комментарий','Состав','Списаны бонусы, ₽','Сумма','Отправка'];
  const lines = [head.map(q).join(';')];
  list.forEach(o => {
    const c = isDealerOrder(o) ? {} : (o.client || {});
    const bu = Math.round(Number(o.bonusUsed) || 0);
    lines.push([o.num, fmtDateTime(o.createdAt), o.userName || '', o.userPhone || '', c.name || '', c.phone || '', c.address || '', c.comment || '', (o.items || []).map(it => `${it.catName} ${it.width}×${it.height} ${it.qty}шт`).join('; '), bu > 0 ? bu : '', Math.round(Number(o.total) || 0), o.maxSent ? 'Отправлено' : 'Не отправлено'].map(q).join(';'));
  });
  downloadTextFile('Заказы-' + (from || 'начало') + '-' + (to || 'конец') + '.csv', '\uFEFF' + lines.join('\r\n'), 'text/csv;charset=utf-8');
}

function renderPrice() {
  if (!currentUser) return;
  const c = currentCat();
  const retail = getRetailPrice();
  const basePrice = priceForUser(retail, currentUser);
  const finalPrice = basePrice == null ? null : basePrice + montageAmountForCat(c.id);
  $('p-simple').textContent = fmtMoney(finalPrice);
  $('price-note').hidden = true;
  const err = validateDimensions();
  if (err) {
    $('error-box').textContent = err;
    $('error-box').classList.add('show');
  } else {
    $('error-box').classList.remove('show');
  }
  $('add-cart-btn').disabled = !!err || retail == null;
  saveDraft();
}

/* ============ Корзина ============ */
function getCart() {
  if (!currentUser) return [];
  if (!Array.isArray(db.carts[currentUser.id])) db.carts[currentUser.id] = [];
  return db.carts[currentUser.id];
}
function setCart(cart) { db.carts[currentUser.id] = cart; saveDb(); syncUserState(); }
function emptyCartClient() { return { name: '', phone: '', address: '', comment: '' }; }
function getCartClient() {
  if (!currentUser || isDealerActor(currentUser)) return emptyCartClient();
  if (!db.cartClients[currentUser.id]) db.cartClients[currentUser.id] = { name: '', phone: '', address: '', comment: '' };
  const c = db.cartClients[currentUser.id];
  if (!c.name) c.name = '';
  if (!c.phone) c.phone = '';
  if (!c.address) c.address = '';
  if (!c.comment) c.comment = '';
  return c;
}
function cartTotal(cart) { return cart.reduce((s, it) => s + (Number(it.unitPrice) || 0) * (Number(it.qty) || 1), 0); }
function itemOurPrice(it) {
  if (!it) return 0;
  if (it.ourPrice != null && it.ourPrice !== '') return Number(it.ourPrice) || 0;
  const retail = Number(it.retailPrice);
  if (Number.isFinite(retail) && retail > 0 && isDealerActor(currentUser)) return dealerBasePrice(retail) || 0;
  return Number(it.unitPrice) || 0;
}
function cartNetTotal(cart) {
  return (cart || []).reduce((s, it) => s + itemOurPrice(it) * (Number(it.qty) || 1), 0);
}
function cartQty(cart) { return cart.reduce((s, it) => s + (Number(it.qty) || 1), 0); }
function updateCartBadge() {
  if (!currentUser) return;
  const n = cartQty(getCart());
  const b = $('cart-badge');
  if (n > 0) { b.hidden = false; b.textContent = n; } else { b.hidden = true; b.textContent = ''; }
}
const KP_PROFILE_HEX = { 'Белый': '#ffffff', 'Коричневый': '#5a3d2b', 'Антрацит': '#3b4147', 'Чёрный': '#1d1c1c', 'Бежевый': '#d8c1a0', 'Светло-серый': '#cfd3d6' };
const KP_FABRIC_HEX = { 'Белый': '#f8f9fa', 'Песочный': '#e8d8b8', 'Светло-серый': '#d1d5d8', 'Тёмно-серый': '#6c757d', 'Синий': '#4a6c8c' };
function visualForCurrent() {
  const c = currentCat();
  let matIndex = 0, optIndex = 0;
  if (c.id === 'mosquito' || c.id === 'mesh') matIndex = state.fabricIdx;
  else if (c.id === 'curtain') matIndex = state.variantIdx;
  else if (c.id === 'partition') matIndex = Math.max(0, (FABRIC_COLORS_BY_CAT.partition || []).indexOf(state.fabricColor));
  else if (c.id === 'mansard') matIndex = state.variantIdx;
  if (c.id === 'mesh' || c.id === 'partition') {
    const vertical = state.variantIdx === 0 && state.direction === 'up';
    optIndex = vertical ? 2 : state.variantIdx;
  }
  const profile = c.profileColors[Math.min(state.profileColorIdx || 0, c.profileColors.length - 1)] || { name: 'Белый' };
  const fc = hasFabricColor() && !isMansardMeshVariant() ? state.fabricColor : 'Белый';
  return {
    cat: c.id,
    state: c.id === 'mosquito' ? 'installed' : 'closed',
    matIndex,
    optIndex,
    direction: state.direction || 'left',
    handle: state.handle === 'none' ? 'both_recesses' : (state.handle === 'front' ? 'front_handle' : 'both_handles'),
    handleSide: hasHandleChoice() ? (state.handle || 'none') : 'none',
    sashSide: hasHandleChoice() ? (state.sash || 'none') : 'none',
    lowThreshold: (c.id === 'mesh' || c.id === 'partition') && !!state.lowerThreshold,
    noFrame: c.id === 'curtain',
    fabricColor: fc,
    profileColor: profile.name,
    width: state.width,
    height: state.height,
  };
}
function visualForItem(it) {
  const cat = it.catId || 'mosquito';
  const details = it.details || '';
  const variant = it.variantName || '';
  const fabricMatch = details.match(/полотно:\s*([^·]+)/);
  const fabricColor = fabricMatch ? fabricMatch[1].trim() : 'Белый';
  let matIndex = 0, optIndex = 0, fabricForShow = 'Белый';
  if (cat === 'mosquito') {
    if (details.includes('Антипыль')) matIndex = 3;
    else if (details.includes('Антимошка Премиум')) matIndex = 2;
    else if (details.includes('Антимошка')) matIndex = 1;
    else matIndex = 0;
  } else if (cat === 'mesh') {
    if (details.includes('Антипыль')) matIndex = 2;
    else if (details.includes('Евро')) matIndex = 1;
    else matIndex = 0;
    optIndex = variant.includes('Двухстворчатая') ? 1 : 0;
  } else if (cat === 'curtain') {
    matIndex = variant.includes('Блэкаут') ? 1 : 0;
    fabricForShow = fabricColor;
  } else if (cat === 'partition') {
    matIndex = Math.max(0, (FABRIC_COLORS_BY_CAT.partition || []).indexOf(fabricColor));
    optIndex = variant.includes('Двухстворчатая') ? 1 : 0;
    fabricForShow = fabricColor;
  } else if (cat === 'mansard') {
    if (variant.includes('Москитная')) matIndex = 1;
    else if (variant.includes('2 в 1')) matIndex = 2;
    else matIndex = 0;
    fabricForShow = fabricColor;
  }
  const base = it.visual && typeof it.visual === 'object' ? it.visual : {};
  if (base.cat === cat) {
    if (Number.isFinite(Number(base.matIndex))) matIndex = Number(base.matIndex);
    if (Number.isFinite(Number(base.optIndex))) optIndex = Number(base.optIndex);
    if (base.fabricColor) fabricForShow = base.fabricColor;
    if (cat !== 'curtain' && base.fabricColor) fabricForShow = base.fabricColor;
  }
  let dir = base.direction || 'left';
  const dirText = [it.directionName, details].filter(Boolean).join(' ');
  if (dirText) {
    if (/Сверху\s+вниз/i.test(dirText)) dir = 'up';
    else if (/Снизу-вверх/i.test(dirText)) dir = 'mansarda';
    else if (/Вверх\s+и\s+вниз/i.test(dirText)) dir = 'up';
    else if (/Вверх/i.test(dirText)) dir = 'up';
    else if (/Вниз/i.test(dirText)) dir = 'up';
    else if (/От\s+центра/i.test(dirText)) dir = 'center';
    else if (/Вправо/i.test(dirText)) dir = 'right';
    else if (/Влево/i.test(dirText)) dir = 'left';
  }
  let handle = base.handle || 'both_recesses';
  const handleMatch = String(it.handleLabel || details || '');
  if (it.handleValue) {
    handle = it.handleValue === 'none' ? 'both_recesses' : (it.handleValue === 'front' ? 'front_handle' : 'both_handles');
  } else if (handleMatch) {
    if (/Выемк[аи]\s+с\s+двух\s+сторон/i.test(handleMatch) || /ручка:\s*Нет/i.test(handleMatch)) handle = 'both_recesses';
    else if (/Ручка\s+спереди/i.test(handleMatch) || /ручка:\s*С\s+лицевой/i.test(handleMatch)) handle = 'front_handle';
    else if (/Ручки\s+с\s+двух\s+сторон/i.test(handleMatch) || /ручка:\s*С\s+обратной/i.test(handleMatch)) handle = 'both_handles';
  }
  const hasHandleSash = cat === 'mesh' || cat === 'partition' || cat === 'mansard';
  let handleSideVal = 'none';
  let sashSideVal = 'none';
  if (hasHandleSash) {
    if (it.handleValue && HANDLE_OPTIONS.some(o => o.value === it.handleValue)) handleSideVal = it.handleValue;
    else if (base.handleSide && HANDLE_OPTIONS.some(o => o.value === base.handleSide)) handleSideVal = base.handleSide;
    else handleSideVal = assemblyHandleValueFromItem(it);
    if (it.sashValue && SASH_OPTIONS.some(o => o.value === it.sashValue)) sashSideVal = it.sashValue;
    else if (base.sashSide && SASH_OPTIONS.some(o => o.value === base.sashSide)) sashSideVal = base.sashSide;
    else sashSideVal = assemblySashValueFromItem(it);
  }
  if ((cat === 'mesh' || cat === 'partition') && !variant.includes('Двухстворчатая')) {
    optIndex = dir === 'up' ? 2 : 0;
  } else if (cat === 'mesh' || cat === 'partition') {
    optIndex = 1;
  }
  return {
    ...base,
    cat,
    state: cat === 'mosquito' ? 'installed' : 'closed',
    matIndex, optIndex,
    direction: dir,
    handle,
    handleSide: handleSideVal,
    sashSide: sashSideVal,
    lowThreshold: (cat === 'mesh' || cat === 'partition') && (it.lowerThreshold === true || base.lowThreshold === true || details.includes('низкий порог')),
    noFrame: cat === 'curtain',
    fabricColor: fabricForShow,
    profileColor: it.visual && it.visual.profileColor ? it.visual.profileColor : (it.profileColor || 'Белый'),
    width: it.width,
    height: it.height,
  };
}
function assemblyDirectionFromLabel(label, fallback) {
  const s = String(label || '');
  if (s.includes('От центра')) return 'center';
  if (s.includes('Влево')) return 'left';
  if (s.includes('Вправо')) return 'right';
  if (s.includes('Снизу-вверх')) return 'mansarda';
  if (s.includes('Сверху вниз')) return 'up';
  if (s.includes('Вверх и вниз')) return 'up';
  if (s.includes('Вниз')) return 'up';
  if (s.includes('Вверх')) return 'up';
  return fallback || 'left';
}
function assemblyHandleValueFromItem(item) {
  if (item && item.handleValue && HANDLE_OPTIONS.some(o => o.value === item.handleValue)) return item.handleValue;
  const source = item.handleLabel || (String(item.details || '').match(/ручка:\s*([^·]+)/) || [])[1] || '';
  if (/С\s+двух\s+сторон/i.test(source)) return 'both';
  if (/С\s+лицевой/i.test(source)) return 'front';
  if (/С\s+обратной/i.test(source)) return 'back';
  if (/Выемк/i.test(source) || /Ручк/i.test(source)) return 'none';
  return 'none';
}
function assemblySashValueFromItem(item) {
  if (item && item.sashValue && SASH_OPTIONS.some(o => o.value === item.sashValue)) return item.sashValue;
  const source = item.sashLabel || (String(item.details || '').match(/створка:\s*([^·]+)/) || [])[1] || '';
  if (/С\s+лицевой/i.test(source)) return 'front';
  if (/С\s+обратной/i.test(source)) return 'back';
  return 'none';
}
function assemblyHandleSashConfig(item) {
  const handleVal = assemblyHandleValueFromItem(item);
  const sashVal = assemblySashValueFromItem(item);
  const cfg = { handle: 'none' };
  if (handleVal === 'front') { cfg.handle = 'metal'; cfg.handleSide = 'mount'; }
  else if (handleVal === 'back') { cfg.handle = 'metal'; cfg.handleSide = 'opposite'; }
  else if (handleVal === 'both' || handleVal === 'both_handles') { cfg.handle = 'metal'; cfg.handleSide = 'both'; }
  if (sashVal === 'front') cfg.holeType = 'fromTheSideOfTheMount';
  else if (sashVal === 'back') cfg.holeType = 'fromTheOppositeSideOfTheMount';
  return cfg;
}
function assemblyCutConfigForItem(item) {
  if (!item) return null;
  const cat = item.catId || '';
  const variantName = item.variantName || '';
  const widthMm = Math.round(Number(item.width) || 0);
  const heightMm = Math.round(Number(item.height) || 0);
  const base = { widthMm, heightMm, quantity: 1, profileColor: item.profileColor || 'Белый', packaging: 'cardboard' };
  const handleCfg = assemblyHandleSashConfig(item);
  if (cat === 'mesh') {
    const isDouble = /Двух/i.test(variantName);
    const dir = isDouble ? 'center' : assemblyDirectionFromLabel(item.directionName, 'left');
    return { ...base, type: isDouble ? 'setka_double' : 'setka_single', meshType: 'standard', openingDirection: dir, lowerThreshold: !!item.lowerThreshold, ...handleCfg };
  }
  if (cat === 'curtain') {
    return { ...base, type: /Блэкаут/i.test(variantName) ? 'shutters_uyut_blackout' : 'shutters_uyut_50', openingDirection: 'up', handle: 'none' };
  }
  if (cat === 'partition') {
    const isDouble = /Двух/i.test(variantName);
    const dir = isDouble ? 'center' : assemblyDirectionFromLabel(item.directionName, 'left');
    return { ...base, type: isDouble ? 'partition_double' : 'partition_single', openingDirection: dir, lowerThreshold: !!item.lowerThreshold, ...handleCfg };
  }
  if (cat === 'mansard') {
    const combined = /2\s*в\s*1|2в1/i.test(variantName);
    return { ...base, type: 'mansarda', openingDirection: 'mansarda', combined, ...handleCfg };
  }
  return null;
}
function assemblyAreaM2ForConfig(cfg) {
  const sq = (Number(cfg.widthMm) || 0) * (Number(cfg.heightMm) || 0);
  return Math.max(1, Math.ceil(sq / 10000) / 100);
}
function assemblyRatePerM2ForConfig(cfg) {
  const rates = (opsData().wageRates && opsData().wageRates.assembly) || DEFAULT_WAGE_RATES.assembly;
  const rateVal = (key) => {
    const n = Number(rates[key]);
    if (Number.isFinite(n) && n >= 0) return n;
    const fb = Number(DEFAULT_WAGE_RATES.assembly[key]);
    return Number.isFinite(fb) && fb >= 0 ? fb : 0;
  };
  const t = cfg.type;
  if (t === 'shutters_uyut_50' || t === 'shutters_uyut_blackout') return rateVal('curtain');
  if (t === 'mansarda' || cfg.openingDirection === 'mansarda') return rateVal(cfg.combined ? 'mansard_combo' : 'mansard_single');
  const isDouble = t === 'setka_double' || t === 'partition_double' || cfg.openingDirection === 'center';
  const isPartition = t === 'partition_single' || t === 'partition_double' || t === 'bath_screen';
  const base = isPartition ? 'partition' : 'mesh';
  return rateVal(base + (isDouble ? '_double_' : '_single_') + (cfg.lowerThreshold ? 'low' : 'normal'));
}
function assemblyWageForItem(item) {
  if (!item) return 0;
  if (item.catId === 'mosquito') {
    const area = assemblyAreaM2ForConfig({ widthMm: Math.round(Number(item.width) || 0), heightMm: Math.round(Number(item.height) || 0) });
    const rates = (opsData().wageRates && opsData().wageRates.assembly) || DEFAULT_WAGE_RATES.assembly;
    const rate = Number(rates.mosquito);
    return Math.round(area * (Number.isFinite(rate) && rate >= 0 ? rate : 0));
  }
  let cfg = item && item.cutConfig ? item.cutConfig : assemblyCutConfigForItem(item);
  if (!cfg) return 0;
  if (cfg.type === 'mansarda' && cfg.combined == null) {
    cfg = { ...cfg, combined: /2\s*в\s*1|2в1/i.test(String(item && item.variantName || '')) };
  }
  return Math.round(assemblyAreaM2ForConfig(cfg) * assemblyRatePerM2ForConfig(cfg));
}
function makeCartItem() {
  const c = currentCat();
  const v = currentVariant();
  const retail = getRetailPrice();
  if (retail == null) return null;
  const basePrice = priceForUser(retail, currentUser);
  if (basePrice == null) return null;
  const montage = montageAmountForCat(c.id);
  const price = basePrice + montage;
  const ourPrice = ourPriceForUser(retail, currentUser);
  const profile = c.profileColors[Math.min(state.profileColorIdx || 0, c.profileColors.length - 1)];
  const parts = [v.name];
  if (hasMaterialChips()) {
    const f = c.fabrics[state.fabricIdx] || c.fabrics[0];
    parts.push(f.name);
  }
  if (hasFabricColor() && !isMansardMeshVariant()) parts.push('полотно: ' + state.fabricColor);
  parts.push('профиль: ' + profile.name);
  const dir = currentDirectionLabel();
  if (dir) parts.push(dir);
  const handleLabel = hasHandleChoice() ? currentHandleLabel() : '';
  const sashLabel = hasHandleChoice() ? currentSashLabel() : '';
  if (hasHandleChoice()) {
    parts.push('ручка: ' + (handleLabel || 'Нет'));
    parts.push('створка: ' + (sashLabel || 'Без выемки'));
  }
  if ((state.cat === 'mesh' || state.cat === 'partition') && state.lowerThreshold) parts.push('низкий порог');
  const handleValue = hasHandleChoice() ? state.handle : '';
  const sashValue = hasHandleChoice() ? state.sash : '';
  const fabricForItem = (hasMaterialChips() && c.fabrics && c.fabrics[state.fabricIdx]) ? c.fabrics[state.fabricIdx] : null;
  const item = {
    id: 'it-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7),
    catId: c.id,
    ownerDealerId: currentUser && currentUser.ownerId ? currentUser.ownerId : null,
    catName: c.name,
    variantName: v.name,
    details: parts.join(' · '),
    fabricName: fabricForItem ? fabricForItem.name : '',
    fabricColor: (hasFabricColor() && !isMansardMeshVariant()) ? state.fabricColor : '',
    profileColor: profile.name,
    directionName: dir,
    directionValue: state.direction,
    handleLabel,
    sashLabel,
    handleValue,
    sashValue,
    lowerThreshold: (state.cat === 'mesh' || state.cat === 'partition') && !!state.lowerThreshold,
    visual: visualForCurrent(),
    width: state.width,
    height: state.height,
    montage,
    retailPrice: retail,
    ourPrice,
    unitPrice: price,
    qty: 1,
    createdAt: new Date().toISOString(),
  };
  const draft = { catId: c.id, variantName: v.name, width: state.width, height: state.height, profileColor: profile.name, directionName: dir, handleLabel, sashLabel, handleValue, sashValue, lowerThreshold: (state.cat === 'mesh' || state.cat === 'partition') && !!state.lowerThreshold };
  const cutCfg = assemblyCutConfigForItem(draft);
  item.assemblyPrice = assemblyWageForItem({ ...draft, cutConfig: cutCfg });
  return item;
}
function addToCart() {
  if (!currentUser) return;
  if (validateDimensions()) return;
  const item = makeCartItem();
  if (!item) return;
  const cart = getCart();
  cart.push(item);
  setCart(cart);
  clearCurrentDraft();
  updateCartBadge();
  const btn = $('add-cart-btn');
  btn.textContent = 'Добавлено ✓';
  clearTimeout(addToCart._t);
  addToCart._t = setTimeout(() => { if (currentUser) $('add-cart-btn').textContent = 'Добавить в корзину'; }, 1200);
}
function renderCart() {
  if (!currentUser) return;
  const cart = getCart();
  const empty = !cart.length;
  const kpAllowed = canMakeKp(currentUser);
  $('cart-count').textContent = cartQty(cart);
  $('cart-total').textContent = fmtMoney(cartTotal(cart));
  const list = $('cart-list');
  if (!cart.length) {
    list.innerHTML = '<div class="empty">Корзина пуста. Добавьте изделия в разделе «Расчёт».</div>';
  } else {
    list.innerHTML = cart.map(it => `<div class="cart-item">
      <div class="cart-item-head">
        <div>
          <div class="cart-item-title">${esc(it.catName)} — ${esc(it.variantName)}</div>
          <div class="cart-item-meta">${esc(it.width)} × ${esc(it.height)} мм · ${esc(it.details || '')}</div>
        </div>
        <button class="delete-btn" data-del="${esc(it.id)}">Убрать</button>
      </div>
      <div class="cart-item-foot">
        <div class="qty-control">
          <button data-qty="-" data-id="${esc(it.id)}">−</button>
          <span>${esc(it.qty)}</span>
          <button data-qty="+" data-id="${esc(it.id)}">+</button>
        </div>
        <div class="cart-item-price">${fmtMoney(it.unitPrice * it.qty)}</div>
      </div>
    </div>`).join('');
  }
  document.querySelectorAll('#cart-list [data-del]').forEach(btn => btn.addEventListener('click', () => {
    const cart = getCart().filter(x => x.id !== btn.dataset.del);
    setCart(cart);
    renderCart();
    updateCartBadge();
  }));
  document.querySelectorAll('#cart-list [data-qty]').forEach(btn => btn.addEventListener('click', () => {
    const cart = getCart();
    const it = cart.find(x => x.id === btn.dataset.id);
    if (!it) return;
    it.qty = Math.max(1, (Number(it.qty) || 1) + (btn.dataset.qty === '+' ? 1 : -1));
    setCart(cart);
    renderCart();
    updateCartBadge();
  }));
  const dealerActor = isDealerActor(currentUser);
  const clientCard = $('cart-client-card');
  if (clientCard) clientCard.hidden = dealerActor;
  if (dealerActor) {
    const storedCl = db.cartClients[currentUser.id];
    if (storedCl && Object.keys(storedCl).some(k => storedCl[k])) { db.cartClients[currentUser.id] = {}; saveDb(); }
  } else {
    const cl = getCartClient();
    if ($('client-name') && document.activeElement !== $('client-name')) $('client-name').value = cl.name;
    if ($('client-phone') && document.activeElement !== $('client-phone')) $('client-phone').value = cl.phone ? formatPhoneRu(cl.phone) : '';
    if ($('client-address') && document.activeElement !== $('client-address')) $('client-address').value = cl.address;
    if ($('client-comment') && document.activeElement !== $('client-comment')) $('client-comment').value = cl.comment;
  }
  const balance = bonusBalanceForUser(currentUser);
  const bonusAllowed = isDealer(currentUser) && balance > 0 && cart.length > 0;
  const netTotal = Math.round(cartNetTotal(cart));
  const totalLabel = $('cart-total-label');
  if (totalLabel) totalLabel.textContent = isDealerActor(currentUser) ? 'цена для клиента' : 'итого';
  if (!bonusAllowed) bonusSpendRequested = false;
  const maxBonusNow = Math.max(0, Math.min(balance, netTotal));
  const bonusNow = bonusAllowed && bonusSpendRequested ? maxBonusNow : 0;
  const bonusCard = $('bonus-use-card');
  const bonusHint = $('bonus-use-hint');
  const bonusStatus = $('bonus-use-status');
  const bonusApplyBtn = $('bonus-use-apply');
  const bonusSkipBtn = $('bonus-use-skip');
  if (bonusCard) bonusCard.hidden = !bonusAllowed;
  if (bonusHint) bonusHint.textContent = bonusAllowed
    ? `Доступно бонусов: ${fmtMoney(balance)}. Можно списать до ${fmtMoney(maxBonusNow)} или пропустить и копить дальше.`
    : '';
  if (bonusApplyBtn) bonusApplyBtn.hidden = !bonusAllowed || bonusSpendRequested;
  if (bonusSkipBtn) {
    bonusSkipBtn.hidden = !bonusAllowed;
    bonusSkipBtn.textContent = bonusSpendRequested ? 'Не списывать' : 'Пропустить';
  }
  if (bonusStatus) bonusStatus.textContent = bonusAllowed && bonusSpendRequested
    ? `Будет списано бонусов при оформлении: ${fmtMoney(bonusNow)}. Цена для клиента не изменится — бонусы уменьшат вашу сумму к оплате в заказе.`
    : '';
  const kpBtn = $('make-kp-btn');
  if (kpBtn) kpBtn.hidden = !kpAllowed;
  const cartHint = $('cart-hint');
  if (cartHint) cartHint.textContent = 'Цены указаны без монтажа и доставки, если не согласовано иное. ' + (isDealerActor(currentUser) ? 'В корзине показана цена для клиента. ' : '') + (kpAllowed ? '«Сформировать КП» и «Сформировать договор» откроют печатную форму. ' : '«Сформировать договор» откроет печатную форму. ') + '«Отправить заказ» отправит заказ владельцу.';
  ['make-kp-btn', 'make-contract-btn', 'send-order-btn', 'clear-cart-btn'].forEach(id => { $(id).disabled = empty; });
}

/* ============ Заказы ============ */
function buildOrderMessage(order) {
  const lines = [];
  lines.push('Заявка с приложения «СеткаМастер»');
  lines.push(`Заказ № ${order.num} от ${fmtDateTime(order.createdAt)}`);
  const author = [order.userName, order.userPhone, order.userOrg].filter(Boolean).join(', ');
  lines.push(`Оформил: ${author || '—'}`);
  lines.push('');
  lines.push('Состав заказа:');
  order.items.forEach((it, i) => {
    lines.push(`${i + 1}. ${it.catName} — ${it.details || ''}; ${it.width}×${it.height} мм; ${it.qty} шт`);
  });
  return lines.join('\n').slice(0, 3900);
}
async function sendOrderToMax(order) {
  try {
    const r = await fetch(MAX_ORDER_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: buildOrderMessage(order) }),
    });
    const text = await r.text();
    let data = {};
    try { data = text ? JSON.parse(text) : {}; } catch (e) { data = {}; }
    if (!r.ok || data.ok === false) console.warn('MAX send failed:', r.status, text);
    return r.ok && data.ok !== false;
  } catch (e) {
    console.warn('MAX send failed:', e);
    return false;
  }
}
async function requestOrderPush(orderId) {
  if (!sbSession || !orderId) return;
  try {
    await sbRequest('/functions/v1/send-push', { method: 'POST', body: { orderId } });
  } catch (e) {
    console.warn('order push:', e);
  }
}
async function submitOrder() {
  if (!currentUser || orderBusy) return;
  const cart = getCart();
  if (!cart.length) return;
  const dealerActor = isDealerActor(currentUser);
  const subdealerActor = isSubdealer(currentUser);
  const cl = dealerActor ? emptyCartClient() : getCartClient();
  if (!dealerActor) {
    const phone = formatPhoneRu(cl.phone || '');
    if (!isValidPhoneRu(phone)) {
      toast('Укажите телефон клиента в формате +7 (___) ___-__-__');
      switchTab('cart');
      const el = $('client-phone');
      if (el) { el.value = phone; el.focus(); }
      return;
    }
    cl.phone = phone;
    db.cartClients[currentUser.id] = cl;
    saveDb();
    syncUserState();
  }
  orderBusy = true;
  if ($('send-order-btn')) $('send-order-btn').disabled = true;
  try {
    const orderItems = cart.map(x => {
      const base = { ...x };
      const cfg = assemblyCutConfigForItem(base);
      const wage = Number(x.assemblyPrice) > 0 ? Number(x.assemblyPrice) : assemblyWageForItem(cfg ? { ...base, cutConfig: cfg } : base);
      return { ...base, assemblyPrice: wage, montage: dealerActor ? 0 : base.montage };
    });
    const baseClient = dealerActor ? {} : { name: cl.name || '', phone: cl.phone || '', address: cl.address || '', comment: cl.comment || '' };
    const useBonus = isDealer(currentUser) && bonusSpendRequested;
    const returned = await sbRequest('/functions/v1/create-order', {
      method: 'POST',
      body: { items: orderItems, client: baseClient, useBonus },
    });
    const row = returned && returned.order ? returned.order : returned;
    if (!row || !row.id) throw new Error('Заказ не сохранился');
    const order = orderFromRow(row);
    const contractData = buildContractSnapshot({ ...order, number: order.num, client: order.client || baseClient }, currentUser);
    contractData.number = order.num;
    order.contractData = contractData;
    try { await sbRpc('set_order_contract', { p_order_id: order.id, p_contract: contractData }); } catch (contractErr) { console.warn('set_order_contract:', contractErr); }
    if (Number(order.bonusUsed) > 0) {
      const used = Number(order.bonusUsed);
      db.users.forEach(u => { if (u.id === currentUser.id) u.bonusBalance = Math.max(0, (Number(u.bonusBalance) || 0) - used); });
      currentUser.bonusBalance = Math.max(0, (Number(currentUser.bonusBalance) || 0) - used);
      const storedMe = db.users.find(u => u.id === currentUser.id);
      if (storedMe) storedMe.bonusBalance = currentUser.bonusBalance;
    }
    db.orderSeq = Math.max(Number(db.orderSeq) || 0, order.num);
    try {
      const assigned = await sbRpc('assign_assembly', { p_order_id: order.id });
      if (Array.isArray(assigned)) order.items = assigned;
    } catch (assignErr) {
      console.warn('assign_assembly:', assignErr);
    }
    db.orders.push(order);
    db.carts[currentUser.id] = [];
    db.cartClients[currentUser.id] = dealerActor ? {} : { name: '', phone: '', address: '', comment: '' };
    bonusSpendRequested = false;
    clearCurrentDraft();
    saveDb();
    syncUserState();
    updateCartBadge();
    renderCart();
    renderOrders();
    switchTab('orders');
    toast('Заказ № ' + order.num + ' сформирован');
    const pushPromise = requestOrderPush(order.id);
    const ok = await sendOrderToMax(order);
    await pushPromise;
    order.maxSent = ok;
    try { await sbRpc('set_order_sent', { p_order_id: order.id, p_sent: ok }); } catch (e) { console.warn('set_order_sent:', e); }
    saveDb();
    if (currentUser) renderOrders();
    toast(ok ? 'Заказ № ' + order.num + ' отправлен' : 'Заказ № ' + order.num + ' сохранён. Отправка не удалась.');
  } catch (e) {
    console.warn('submitOrder:', e);
    toast('Не удалось сохранить заказ: ' + (e.message || e));
  } finally {
    orderBusy = false;
    if ($('send-order-btn')) $('send-order-btn').disabled = false;
  }
}
async function resendOrder(id) {
  if (!currentUser || orderBusy) return;
  const o = db.orders.find(x => x.id === id);
  if (!o) return;
  orderBusy = true;
  toast('Отправляю заказ № ' + o.num + '…');
  const ok = await sendOrderToMax(o);
  o.maxSent = ok;
  try { await sbRpc('set_order_sent', { p_order_id: o.id, p_sent: ok }); } catch (e) { console.warn('set_order_sent:', e); }
  saveDb();
  renderOrders();
  toast(ok ? 'Заказ № ' + o.num + ' отправлен' : 'Не удалось отправить заказ. Попробуйте позже.');
  orderBusy = false;
}
function canDeleteOrder(order, user) {
  if (!order || !user) return false;
  if (orderItemsAssemblyState(order).anyStarted) return false;
  if (isGlobalAdmin(user)) return true;
  if (user.role === 'owner') return orderVisibleToUser(order, user);
  if (!isDealerActor(user) || order.userId !== user.id) return false;
  const t = new Date(order.createdAt).getTime();
  return Number.isFinite(t) && (Date.now() - t) <= ORDER_DELETE_WINDOW_MS;
}
function orderCardHtml(o, isOwner) {
  const status = effectiveOrderStatus(o);
  const chip = status === 'new' ? 'new' : (status === 'work' ? 'work' : 'done');
  const label = status === 'new' ? 'Новый' : (status === 'work' ? 'В работе' : 'Готов');
  const sent = o.maxSent === true;
  const metaParts = [fmtDateTime(o.createdAt)];
  if (isOwner) {
    metaParts.push(o.userName || '');
    if (o.userEmail) metaParts.push(o.userEmail);
    if (o.userOrg) metaParts.push(o.userOrg);
    if (o.userRole) metaParts.push(roleLabelFor(o.userRole, currentUser));
    if (orderAuthorRole(o) === 'subdealer') {
      const subUser = (db.users || []).find(u => u.id === o.userId) || null;
      const parentDealer = subUser ? subdealerParentDealer(subUser) : null;
      if (parentDealer) metaParts.push('субдилер дилера: ' + (parentDealer.name || parentDealer.email || ''));
    }
  } else if (isDealer(currentUser) && o.userId !== currentUser.id) {
    metaParts.push(o.userName || 'Субдилер');
    metaParts.push('субдилер');
  }
  const dealerOrder = isDealerOrder(o);
  const c = o.client || {};
  const clientParts = [];
  if (!dealerOrder) {
    if (c.name) clientParts.push('Клиент: ' + esc(c.name));
    if (c.phone) clientParts.push(esc(c.phone));
    if (c.address) clientParts.push(esc(c.address));
    if (c.comment) clientParts.push('(' + esc(c.comment) + ')');
  }
  const itemsHtml = (o.items || []).map(it => `<li><b>${esc(it.catName)}</b>: ${esc(it.details || '')}; ${esc(it.width)}×${esc(it.height)} мм; ${esc(it.qty)} шт × ${fmtMoney(it.unitPrice)} = ${fmtMoney(it.unitPrice * it.qty)}</li>`).join('');
  const bonusUsedVal = Number(o.bonusUsed) || 0;
  const subtotalVal = Number(o.subtotal) || ((Number(o.total) || 0) + bonusUsedVal);
  const bonusLine = bonusUsedVal > 0
    ? `<div class="order-total" style="color:var(--orange,#f57c00); font-weight:600;">Списаны бонусы: −${fmtMoney(bonusUsedVal)}</div>`
    : '';
  const dealerSumLabel = orderAuthorRole(o) === 'subdealer' ? 'цена субдилера' : 'дилерская';
  const pricingHtml = dealerOrder
    ? `<div class="order-total">Сумма изделий (${dealerSumLabel}): ${fmtMoney(subtotalVal)}</div>${bonusLine}<div class="order-total"><b>Итого к оплате: ${fmtMoney(o.total)}</b></div>`
    : `${bonusUsedVal > 0 ? `<div class="order-total" style="color:var(--orange,#f57c00); font-weight:600;">Списаны бонусы: −${fmtMoney(bonusUsedVal)} · сумма изделий: ${fmtMoney(subtotalVal)}</div>` : ''}<div class="order-total">Итого: ${fmtMoney(o.total)}</div>`;
  const sendStatusLabel = status === 'done' ? 'Готов' : (status === 'work' ? 'В работе' : (sent ? 'Отправлено' : 'Не отправлено'));
  const sendStatusClass = status === 'done' ? 'done' : (status === 'work' ? 'work' : (sent ? 'sent' : 'unsent'));
  return `<div class="order-card ${SHOW_ORDER_STATUSES && status === 'done' ? 'done' : ''}" data-order-id="${esc(o.id)}">
    <div class="order-head">
      <div>
        <div class="order-title">Заказ № ${esc(o.num)}${SHOW_ORDER_STATUSES ? ` <span class="status-chip ${chip}">${label}</span>` : ''}</div>
        <div class="meta">${metaParts.filter(Boolean).map(esc).join(' · ')}</div>
      </div>
      ${canDeleteOrder(o, currentUser) ? `<button class="delete-btn" data-act="del" data-id="${esc(o.id)}">Удалить</button>` : ''}
    </div>
    ${dealerOrder ? '' : `<div class="order-client">${clientParts.length ? clientParts.join(' · ') : '<span class="muted">Клиент не указан</span>'}</div>`}
    <ul class="order-items">${itemsHtml}</ul>
    ${pricingHtml}
    <div class="order-actions">
      <span class="send-status ${sendStatusClass}">${sendStatusLabel}</span>
      ${canMakeKp(currentUser) ? `<button class="btn small secondary" data-act="doc" data-doc="kp" data-id="${esc(o.id)}">КП</button>` : ''}
      ${!isAssembler(currentUser) ? `<button class="btn small secondary" data-act="doc" data-doc="contract" data-id="${esc(o.id)}">Договор № ${esc(o.num)}</button>` : ''}
      ${canUseCuttingMap(currentUser) ? `<button class="btn small secondary" data-act="cutmap" data-id="${esc(o.id)}">Карта раскроя</button>` : ''}
      ${!sent ? `<button class="btn small secondary" data-act="resend" data-id="${esc(o.id)}">Отправить снова</button>` : ''}
      ${isOwner && SHOW_ORDER_STATUSES ? `<button class="btn small" data-act="next" data-id="${esc(o.id)}">${status === 'new' ? '→ В работу' : (status === 'work' ? '→ Готов' : 'Готово ✓')}</button>` : ''}
    </div>
  </div>`;
}
function autoSyncOrderStatuses(list) {
  if (!sbSession || !currentUser || !isAdmin(currentUser)) return;
  if (!autoSyncOrderStatuses._syncing) autoSyncOrderStatuses._syncing = new Set();
  (list || []).forEach(o => {
    const desired = effectiveOrderStatus(o);
    const stored = o.status || 'new';
    if (stored === desired) return;
    if (autoSyncOrderStatuses._syncing.has(o.id)) return;
    autoSyncOrderStatuses._syncing.add(o.id);
    sbRpc('set_order_status', { p_order_id: o.id, p_status: desired })
      .then(() => {
        o.status = desired;
        if (desired === 'done') { creditSubdealerBonus(o); requestOrderPush(o.id); }
        saveDb();
      })
      .catch(e => console.warn('auto order status sync:', e))
      .finally(() => autoSyncOrderStatuses._syncing.delete(o.id));
  });
}
function renderOrders() {
  if (!currentUser) return;
  if (isAssembler(currentUser)) {
    const statCountEl = $('stat-count');
    if (statCountEl) statCountEl.textContent = '0';
    const statSumEl = $('stat-sum');
    if (statSumEl) statSumEl.textContent = '0 ₽';
    const ordersListEl = $('orders-list');
    if (ordersListEl) ordersListEl.innerHTML = '';
    const moreEl = $('orders-more-btn');
    if (moreEl) moreEl.hidden = true;
    renderAssembly();
    return;
  }
  const isOwner = isAdmin(currentUser);
  const searchEl = $('orders-search');
  const query = searchEl ? String(searchEl.value || '').trim().toLowerCase() : '';
  const list = visibleOrdersForUser(currentUser).filter(o => {
    if (!query) return true;
    return String(o.num || '').toLowerCase().includes(query)
      || (String(o.num || '') + ' договор').toLowerCase().includes(query)
      || String(o.contractNumber || '').toLowerCase().includes(query)
      || String(o.userName || '').toLowerCase().includes(query)
      || String(o.userEmail || '').toLowerCase().includes(query)
      || String(o.userPhone || '').toLowerCase().includes(query)
      || String(o.userOrg || '').toLowerCase().includes(query)
      || String((o.client && o.client.name) || '').toLowerCase().includes(query)
      || String((o.client && o.client.phone) || '').toLowerCase().includes(query);
  });
  $('stat-count').textContent = list.length;
  $('stat-sum').textContent = fmtMoney(list.reduce((s, o) => s + (Number(o.total) || 0), 0));
  autoSyncOrderStatuses(list);
  const el = $('orders-list');
  if (!list.length) {
    el.innerHTML = '<div class="empty">Заказов пока нет. Добавьте изделия в корзину и отправьте заказ.</div>';
  } else {
    el.innerHTML = list.map(o => orderCardHtml(o, isOwner)).join('');
  }
  document.querySelectorAll('#orders-list [data-act="resend"]').forEach(btn => btn.addEventListener('click', () => resendOrder(btn.dataset.id)));
  document.querySelectorAll('#orders-list [data-act="next"]').forEach(btn => btn.addEventListener('click', async () => {
    const o = db.orders.find(x => x.id === btn.dataset.id);
    if (!o) return;
    const cur = effectiveOrderStatus(o);
    const next = cur === 'new' ? 'work' : 'done';
    try {
      if (sbSession) await sbRpc('set_order_status', { p_order_id: o.id, p_status: next });
    } catch (e) {
      console.warn('order status:', e);
      toast('Не удалось сохранить статус заказа: ' + (e.message || e));
      return;
    }
    o.status = next;
    if (next === 'done') setOrderStatusDoneLocal(o);
    else saveDb();
    renderOrders();
  }));
  document.querySelectorAll('#orders-list [data-act="del"]').forEach(btn => btn.addEventListener('click', async () => {
    const o = db.orders.find(x => x.id === btn.dataset.id);
    if (!o) return;
    if (orderItemsAssemblyState(o).anyStarted) { toast('Заказ уже принял сборщик — удалить его нельзя'); renderOrders(); return; }
    if (!canDeleteOrder(o, currentUser)) { toast('Удалить свой заказ можно только в течение 1 часа после оформления'); renderOrders(); return; }
    if (!confirm('Удалить заказ?')) return;
    try {
      await sbRequest('/rest/v1/orders?id=eq.' + encodeURIComponent(o.id), { method: 'DELETE' });
    } catch (e) {
      console.warn('delete order:', e);
      toast('Не удалось удалить заказ: ' + (e.message || e));
      return;
    }
    db.orders = db.orders.filter(x => x.id !== btn.dataset.id);
    saveDb();
    renderOrders();
  }));
  document.querySelectorAll('#orders-list [data-act="doc"]').forEach(btn => btn.addEventListener('click', () => {
    const o = db.orders.find(x => x.id === btn.dataset.id);
    if (!o) return;
    openDocForSource(btn.dataset.doc, { items: o.items, client: o.client, total: o.total, date: o.createdAt, number: o.num, userId: o.userId, orderId: o.id });
  }));
  document.querySelectorAll('#orders-list [data-act="cutmap"]').forEach(btn => btn.addEventListener('click', () => {
    const o = db.orders.find(x => x.id === btn.dataset.id);
    if (o) openCuttingMapForOrder(o);
  }));
  const moreBtn = $('orders-more-btn');
  if (moreBtn) moreBtn.hidden = !ordersHasMore;
  renderAssembly();
}

/* ============ Печатные формы ============ */
function docHeaderHtml(org, hideBrand = false, hideAddress = false) {
  const address = hideAddress ? '' : (org && org.address ? org.address : '');
  const company = org && (org.name || address || org.phone || org.email)
    ? `<div class="doc-company">
        ${org.name ? `<div class="doc-company-name">${esc(org.name)}</div>` : ''}
        ${address ? `<div>${esc(address)}</div>` : ''}
        ${org.phone ? `<div>${esc(org.phone)}</div>` : ''}
        ${org.email ? `<div>${esc(org.email)}</div>` : ''}
      </div>`
    : '';
  const logo = hideBrand ? '' : `<img class="doc-logo" src="${logoDataUrl}" alt="СеткаМастер">`;
  return `<div class="doc-head">
    ${logo}
    ${company}
  </div>`;
}
function showsExecutorLine(docUser) {
  return !!docUser && docUser.role !== 'superowner' && docUser.role !== 'owner';
}
function docUserEmail(docUser) {
  if (!docUser) return '';
  if (docUser.email) return String(docUser.email).trim();
  if (docUser.id && db && Array.isArray(db.users)) {
    const u = db.users.find(x => x.id === docUser.id);
    if (u && u.email) return String(u.email).trim();
  }
  return '';
}
function buildKpHtml(src, docUser = currentUser, visuals = []) {
  const isDealerDoc = !!(docUser && (docUser.role === 'dealer' || docUser.role === 'subdealer'));
  const c = (src && src.requisites) || requisitesForUser(docUser);
  const baseOrg = (src && src.orgHeader) || documentOrgInfo(docUser);
  const org = isDealerDoc
    ? { ...baseOrg, address: '', email: baseOrg.email || docUserEmail(docUser) }
    : baseOrg;
  const items = src.items || [];
  const total = src.total != null ? src.total : cartTotal(items);
  const client = src.client || {};
  const dateStr = fmtDate(src.date);
  const docCity = isDealerDoc ? String(c.city || '').trim() : '';
  const num = src.number ? `№ ${esc(src.number)} ` : '';
  const authorName = (docUser && docUser.name) || '________________';
  const authorPhone = formatPhoneRu((docUser && docUser.phone) || '');
  const authorEmail = isDealerDoc ? docUserEmail(docUser) : '';
  const toParts = [];
  if (client.name) toParts.push(`Кому: ${esc(client.name)}`);
  if (client.phone) toParts.push(`Телефон: ${esc(client.phone)}`);
  if (client.address && !isDealerDoc) toParts.push(`Адрес: ${esc(client.address)}`);
  const rows = items.map((it, i) => `<tr>
    <td>${i + 1}</td>
    <td><b>${esc(it.catName)}</b><br><span class="doc-small">${esc(it.details || '')}</span></td>
    <td>${esc(it.width)} × ${esc(it.height)}</td>
    <td>${esc(it.qty)}</td>
    <td class="r">${fmtRub(it.unitPrice)}</td>
    <td class="r">${fmtRub(it.unitPrice * it.qty)}</td>
  </tr>`).join('');
  const visualsHtml = (visuals || []).map((v, i) => {
    if (!v || !v.front || !v.back) return '';
    const it = items[i] || {};
    return `<div class="kp-visual-item">
      <div class="kp-visual-title">${i + 1}. ${esc(it.catName || '')} — ${esc(it.details || '')} · ${esc(it.width)} × ${esc(it.height)} мм</div>
      <div class="kp-visual-row">
        <figure><img src="${v.front}" alt="Вид спереди"><figcaption>Вид спереди</figcaption></figure>
        <figure><img src="${v.back}" alt="Вид сзади"><figcaption>Вид сзади</figcaption></figure>
      </div>
    </div>`;
  }).join('');
  const execLine = showsExecutorLine(docUser)
    ? `<div class="doc-to"><b>Исполнитель:</b> ${esc(authorName)}${authorPhone ? ' · тел.: ' + esc(authorPhone) : ''}${authorEmail ? ' · e-mail: ' + esc(authorEmail) : ''}</div>`
    : '';
  return `<div class="docdoc">
    ${docHeaderHtml(org, isDealerDoc, isDealerDoc)}
    <h1>Коммерческое предложение</h1>
    <div class="doc-sub">${num}от ${dateStr}${docCity ? ' · г. ' + esc(docCity) : ''}</div>
    ${execLine}
    ${toParts.length ? `<div class="doc-to">${toParts.join('<br>')}</div>` : ''}
    <table class="doc-table">
      <thead><tr><th>№</th><th>Наименование и характеристики</th><th>Размер, мм</th><th>Кол-во</th><th class="r">Цена, ₽</th><th class="r">Сумма, ₽</th></tr></thead>
      <tbody>${rows}</tbody>
      <tfoot><tr class="doc-total-row"><td colspan="5" class="r">Итого</td><td class="r">${fmtRub(total)}</td></tr></tfoot>
    </table>
    ${visualsHtml ? `<div class="kp-visuals"><div class="kp-visuals-title">Внешний вид изделий</div>${visualsHtml}</div>` : ''}
    <div class="doc-note">Срок действия предложения — 14 дней. Стоимость не включает монтаж и доставку, если не согласовано иное.</div>
    <div class="doc-fine">Настоящее коммерческое предложение не является публичной офертой.</div>
  </div>`;
}
function buildContractSnapshot(src, docUser) {
  const rawClient = src && src.client && typeof src.client === 'object' ? { ...src.client } : {};
  delete rawClient.__contract;
  const user = docUser || (src && src.userId ? (db && db.users.find(u => u.id === src.userId)) : null) || currentUser || {};
  const req = requisitesForUser(user);
  return {
    number: src && src.number != null ? Number(src.number) : null,
    orderId: src && (src.orderId || src.id) || null,
    date: (src && (src.date || src.createdAt)) || new Date().toISOString(),
    client: rawClient,
    items: src && Array.isArray(src.items) ? JSON.parse(JSON.stringify(src.items)) : [],
    total: Number(src && src.total) || 0,
    docUser: {
      id: user.id || '',
      name: user.name || '',
      phone: user.phone || '',
      email: user.email || '',
      role: user.role || '',
    },
    orgHeader: JSON.parse(JSON.stringify(documentOrgInfo(user) || {})),
    requisites: JSON.parse(JSON.stringify(req || {})),
    brandName: (user.role === 'dealer' || user.role === 'subdealer') ? '' : brandCompanyName(),
    savedAt: new Date().toISOString(),
  };
}
function contractHasMontage(items) {
  return (items || []).some(it => Number(it.montage) > 0);
}
function contractOnlyRegularMesh(items) {
  const list = items || [];
  const regular = list.filter(isRegularMeshItem).length;
  return regular > 0 && regular === list.length;
}
function buildContractHtml(src, docUser = currentUser, visuals = []) {
  if (src && src.docUser) docUser = src.docUser;
  const items = src.items || [];
  const total = src.total != null ? src.total : cartTotal(items);
  const regularMeshCount = items.filter(isRegularMeshItem).length;
  const hasRegularMesh = regularMeshCount > 0;
  const hasOtherItems = items.length > regularMeshCount;
  const onlyRegularMesh = hasRegularMesh && !hasOtherItems;
  const hasMontage = contractHasMontage(items);
  const montageClause = onlyRegularMesh
    ? ''
    : (hasMontage
      ? '<p>2.4. Стоимость изделий указана с монтажом и доставкой. Доставка и монтаж включены в стоимость изделий.</p>'
      : '<p>2.4. Стоимость изделий указана без монтажа и доставки. Доставка и монтаж в стоимость изделий не включены (если иное не согласовано сторонами).</p>');
  const productionTerm = hasRegularMesh
    ? (hasOtherItems ? '1–2 рабочих дня для обычной сетки и 3–5 рабочих дней для остальных изделий' : '1–2 рабочих дня')
    : '3–5 рабочих дней';
  const client = src.client || {};
  const isDealerDoc = !!(docUser && (docUser.role === 'dealer' || docUser.role === 'subdealer'));
  const c = (src && src.requisites) || requisitesForUser(docUser);
  const baseOrg = (src && src.orgHeader) || documentOrgInfo(docUser);
  const org = isDealerDoc
    ? { ...baseOrg, address: '', email: baseOrg.email || docUserEmail(docUser) }
    : baseOrg;
  const dateStr = fmtDate(src.date);
  const docCity = isDealerDoc ? String(c.city || '').trim() : '';
  const isDraft = src.number == null || src.number === '';
  const num = isDraft ? '____' : String(src.number);
  const authorName = (docUser && docUser.name) || '________________';
  const authorPhone = formatPhoneRu((docUser && docUser.phone) || '');
  const authorEmail = isDealerDoc ? docUserEmail(docUser) : '';
  let partySentence = '';
  let signContacts = '';
  if (isDealerDoc) {
    const partyDetails = `${esc(authorName)}${authorPhone ? ', тел.: ' + esc(authorPhone) : ''}${authorEmail ? ', e-mail: ' + esc(authorEmail) : ''}`;
    partySentence = `${partyDetails}, именуемый в дальнейшем «Исполнитель», с одной стороны`;
    signContacts = `${esc(authorName)}${authorPhone ? '<br>' + esc(authorPhone) : ''}${authorEmail ? '<br>' + esc(authorEmail) : ''}`;
  } else {
    const person = `${esc(authorName)}${authorPhone ? ', тел.: ' + esc(authorPhone) : ''}`;
    const hasLabel = showsExecutorLine(docUser);
    partySentence = hasLabel
      ? `Исполнитель: ${person} (далее — Исполнитель), с одной стороны`
      : `${person}, именуемый в дальнейшем «Исполнитель», с одной стороны`;
    signContacts = `${esc(authorName)}${authorPhone ? '<br>' + esc(authorPhone) : ''}`;
  }
  const clientName = client.name || '________________________________';
  const clientPhone = client.phone || '________________';
  const clientAddress = client.address || '________________________________';
  const clientSentence = isDealerDoc
    ? `, и ${esc(clientName)}, тел.: ${esc(clientPhone)}`
    : `, и ${esc(clientName)}, проживающий по адресу: ${esc(clientAddress)}, тел.: ${esc(clientPhone)}`;
  const rows = items.map((it, i) => `<tr>
    <td>${i + 1}</td>
    <td><b>${esc(it.catName)}</b><br><span class="doc-small">${esc(it.details || '')}</span></td>
    <td>${esc(it.width)} × ${esc(it.height)}</td>
    <td>${esc(it.qty)}</td>
    <td class="r">${fmtRub(it.unitPrice)}</td>
    <td class="r">${fmtRub(it.unitPrice * it.qty)}</td>
  </tr>`).join('');
  const contractVisualsHtml = (visuals || []).map((v, i) => {
    if (!v || !v.front || !v.back) return '';
    const it = items[i] || {};
    return `<div class="kp-visual-item">
      <div class="kp-visual-title">${i + 1}. ${esc(it.catName || '')} — ${esc(it.details || '')} · ${esc(it.width)} × ${esc(it.height)} мм</div>
      <div class="kp-visual-row">
        <figure><img src="${v.front}" alt="Вид спереди"><figcaption>Вид спереди</figcaption></figure>
        <figure><img src="${v.back}" alt="Вид сзади"><figcaption>Вид сзади</figcaption></figure>
      </div>
    </div>`;
  }).join('');
  return `<div class="docdoc">
    ${docHeaderHtml(org, isDealerDoc, isDealerDoc)}
    <h1>${isDraft ? 'Проект договора' : 'Договор № ' + esc(num)}</h1>
    <div class="doc-sub">на изготовление и передачу изделий<br>${docCity ? 'г. ' + esc(docCity) + ' · ' : ''}${dateStr}${isDraft ? '<br>Номер будет присвоен после отправки заказа' : ''}</div>
    <p class="doc-p">${partySentence}${clientSentence}, именуемый в дальнейшем «Заказчик», с другой стороны, заключили настоящий Договор о нижеследующем:</p>
    <div class="doc-section"><h3>1. Предмет договора</h3>
      <p>1.1. Исполнитель обязуется изготовить и передать Заказчику изделия (москитные сетки, системы гофре и комплектующие) по спецификации (Приложение № 1), а Заказчик обязуется принять и оплатить изделия.</p>
      <p>1.2. Изделия изготавливаются по размерам, цвету профиля, типу и цвету полотна, указанным Заказчиком при замере и приведённым в спецификации.</p>
    </div>
    <div class="doc-section"><h3>2. Цена и порядок расчётов</h3>
      <p>2.1. Общая стоимость изделий составляет <b>${fmtRub(total)} ₽</b>. Сумма прописью: (${esc(amountInWords(total))}).</p>
      ${onlyRegularMesh
        ? '<p>2.2. Оплата возможна наличными, переводом, по QR-коду.</p>'
        : `<p>2.2. Порядок оплаты: предоплата от 50% стоимости изделий. Оплата возможна наличными, переводом, по QR-коду.</p>
      <p>2.3. В случае изготовления изделий по индивидуальным размерам Заказчика предоплата в размере 50% возврату не подлежит.</p>`}
      ${montageClause}
    </div>
    <div class="doc-section"><h3>3. Срок изготовления</h3>
      <p>3.1. Срок изготовления изделий — ${productionTerm} с момента подтверждения заказа и поступления оплаты.</p>
    </div>
    <div class="doc-section"><h3>4. Гарантия</h3>
      <p>4.1. Гарантийный срок на изделия — 1 год с момента передачи. Гарантия не распространяется на механические повреждения после передачи, нарушение инструкции по сборке и эксплуатации, самостоятельную переделку или подрезку изделий.</p>
    </div>
    <div class="doc-section"><h3>5. Права и обязанности сторон</h3>
      <p>5.1. В случае самостоятельного замера Заказчик отвечает за правильность сообщённых размеров. При выезде замерщика Исполнителя полная ответственность за правильность снятых размеров лежит на ${isDealerDoc ? `${esc(authorName)} (Исполнитель)` : 'компании «СеткаМастер»'}. После запуска изделий в производство изменение размеров и цветов не допускается.</p>
      <p>5.2. Изделия надлежащего качества, изготовленные по индивидуально-определённым размерам Заказчика, возврату и обмену не подлежат, кроме случаев, предусмотренных законодательством РФ. В случае сообщения Заказчиком неверных размеров их изменение не допускается, предоплата возврату не подлежит.</p>
      <p>5.3. Споры разрешаются путём переговоров; при недостижении согласия — в порядке, установленном законодательством РФ.</p>
    </div>
    <div class="doc-section"><h3>6. Прочие условия</h3>
      <p>6.1. Договор вступает в силу с момента подписания и действует до исполнения сторонами обязательств.</p>
      <p>6.2. Договор составлен в двух экземплярах, имеющих равную юридическую силу, по одному для каждой стороны.</p>
    </div>
    <h3>Приложение № 1. Спецификация изделий</h3>
    <table class="doc-table">
      <thead><tr><th>№</th><th>Наименование и характеристики</th><th>Размер, мм</th><th>Кол-во</th><th class="r">Цена, ₽</th><th class="r">Сумма, ₽</th></tr></thead>
      <tbody>${rows}</tbody>
      <tfoot><tr class="doc-total-row"><td colspan="5" class="r">Итого</td><td class="r">${fmtRub(total)}</td></tr></tfoot>
    </table>
    ${contractVisualsHtml ? `<div class="kp-visuals"><div class="kp-visuals-title">Внешний вид изделий</div>${contractVisualsHtml}</div>` : ''}
    <div class="doc-signs">
      <div class="doc-sign-col"><b>Исполнитель:</b><br><br><div class="doc-sign-line"></div><span class="doc-small">подпись</span><br><br>${signContacts}</div>
      <div class="doc-sign-col"><b>Заказчик:</b><br><br><div class="doc-sign-line"></div><span class="doc-small">подпись</span><br><br>${esc(clientName)}${client.phone ? '<br>тел.: ' + esc(client.phone) : ''}</div>
    </div>
  </div>`;
}
function docShareText(kind, src) {
  const items = src.items || [];
  const total = src.total != null ? src.total : cartTotal(items);
  const client = src.client || {};
  const lines = [];
  lines.push(kind === 'kp' ? `Коммерческое предложение от ${fmtDate(src.date)}` : `${src.number != null ? 'Договор № ' + src.number : 'Проект договора'} от ${fmtDate(src.date)}`);
  if (client.name) lines.push('Клиент: ' + client.name);
  items.forEach((it, i) => lines.push(`${i + 1}. ${it.catName} — ${it.details || ''}; ${it.width}×${it.height} мм; ${it.qty} шт × ${fmtRub(it.unitPrice)} ₽ = ${fmtRub(it.unitPrice * it.qty)} ₽`));
  lines.push('Итого: ' + fmtRub(total) + ' ₽');
  return lines.join('\n');
}
function nextContractNumber() {
  return Math.max(0, ...(db && Array.isArray(db.orders) ? db.orders.map(o => Number(o.num) || 0) : [])) + 1;
}
function consumeContractNumber() {
  if (!docCurrent) return;
  docCurrent.consumed = true;
}
let kp3dFrame = null;
let kp3dReady = null;
const kpVisualCache = new Map();
let kpDocBusy = false;
function ensureKp3dFrame() {
  if (kp3dReady) return kp3dReady;
  const f = document.createElement('iframe');
  f.id = 'kp3d-frame';
  f.src = 'capture.html';
  f.setAttribute('aria-hidden', 'true');
  f.tabIndex = -1;
  f.style.cssText = 'position:fixed;left:-10000px;top:0;width:560px;height:460px;border:0;opacity:0;pointer-events:none;';
  document.body.appendChild(f);
  kp3dFrame = f;
  kp3dReady = new Promise((resolve, reject) => {
    let done = false;
    const timer = setTimeout(() => { if (!done) { done = true; reject(new Error('3D-модуль не загрузился')); } }, 20000);
    f.onload = () => {
      const check = () => {
        if (done) return;
        if (f.contentWindow && typeof f.contentWindow.captureViews === 'function') {
          done = true; clearTimeout(timer); resolve();
        } else setTimeout(check, 60);
      };
      check();
    };
    f.onerror = () => { if (!done) { done = true; clearTimeout(timer); reject(new Error('Ошибка загрузки 3D-модуля')); } };
  });
  return kp3dReady;
}
async function renderKpShots(visual) {
  await ensureKp3dFrame();
  const stateForShow = {
    cat: visual.cat,
    state: visual.state || (visual.cat === 'mosquito' ? 'installed' : 'closed'),
    width: visual.width,
    height: visual.height,
    matIndex: visual.matIndex || 0,
    optIndex: visual.optIndex || 0,
    direction: visual.direction || 'left',
    handle: visual.handle || 'both_handles',
    handleSide: visual.handleSide || '',
    sashSide: visual.sashSide || '',
    lowThreshold: !!visual.lowThreshold,
    noFrame: !!visual.noFrame,
    fabricColor: visual.fabricColor || 'Белый',
    profileColor: visual.profileColor || 'Белый',
  };
  const profileHex = KP_PROFILE_HEX[stateForShow.profileColor] || KP_PROFILE_HEX['Белый'];
  const fabricHex = KP_FABRIC_HEX[stateForShow.fabricColor] || KP_FABRIC_HEX['Белый'];
  return await kp3dFrame.contentWindow.captureViews(stateForShow, profileHex, fabricHex);
}
async function buildKpVisuals(items) {
  const result = new Array(items.length).fill(null);
  try { await ensureKp3dFrame(); } catch (e) { console.warn('3D frame:', e); return result; }
  for (let i = 0; i < items.length; i++) {
    const vis = visualForItem(items[i]);
    const key = JSON.stringify(vis);
    let shots = kpVisualCache.get(key);
    if (!shots) {
      try { shots = await renderKpShots(vis); kpVisualCache.set(key, shots); }
      catch (e) { console.warn('KP image error:', e); shots = null; }
    }
    result[i] = shots;
  }
  return result;
}
async function openDocForSource(kind, src) {
  if (isAssembler(currentUser)) return;
  if (kind === 'kp' && !canMakeKp(currentUser)) {
    toast('Формирование КП недоступно для вашей роли');
    return;
  }
  const docUser = src.userId ? (db.users.find(u => u.id === src.userId) || currentUser) : currentUser;
  if (kind === 'contract') {
    let csrc = null;
    let order = null;
    if (src.orderId) {
      order = db.orders.find(o => o.id === src.orderId) || null;
    }
    if (order) {
      if (order.contractData && typeof order.contractData === 'object') {
        csrc = JSON.parse(JSON.stringify(order.contractData));
      } else {
        csrc = buildContractSnapshot({
          id: order.id,
          orderId: order.id,
          number: Number(order.num) || null,
          date: order.createdAt,
          client: order.client,
          items: order.items,
          total: order.total,
          userId: order.userId,
        }, docUser);
        order.contractData = csrc;
        order.contractNumber = order.num;
        saveDb();
      }
      csrc.number = Number(order.num) || csrc.number || null;
      csrc.orderId = order.id;
      if (isDealerOrder(order)) csrc.client = {};
    } else if (!src.orderId) {
      csrc = buildContractSnapshot({ ...src, number: null, orderId: null }, docUser);
    } else {
      toast('Заказ не найден');
      return;
    }
    const contractNum = csrc.number != null ? csrc.number : null;
    let contractVisuals = [];
    try {
      toast(contractNum != null ? 'Формирую договор…' : 'Формирую проект договора…');
      contractVisuals = await buildKpVisuals(csrc.items || []);
    } catch (e) { console.warn('Contract visuals:', e); }
    const fileName = contractNum != null
      ? 'Договор-' + contractNum + '-' + fileStamp(csrc.date)
      : 'Проект-договора-' + fileStamp(csrc.date);
    openDocModal(
      buildContractHtml(csrc, csrc.docUser || docUser, contractVisuals),
      fileName,
      docShareText('contract', csrc),
      { kind: 'contract', number: contractNum, consumed: contractNum != null }
    );
  } else {
    let visuals = [];
    try {
      toast('Формирую КП…');
      visuals = await buildKpVisuals(src.items || []);
    } catch (e) { console.warn('KP visuals:', e); }
    let kpSrc = src;
    if (src.orderId) {
      const ord = db.orders.find(o => o.id === src.orderId);
      if (ord && isDealerOrder(ord)) kpSrc = { ...src, client: {} };
    }
    openDocModal(buildKpHtml(kpSrc, docUser, visuals), 'КП-' + fileStamp(kpSrc.date), docShareText('kp', kpSrc), { kind: 'kp', number: null, consumed: false });
  }
}
async function showCartDoc(kind) {
  if (isAssembler(currentUser)) return;
  if (kind === 'kp' && !canMakeKp(currentUser)) {
    toast('Формирование КП недоступно для вашей роли');
    return;
  }
  const items = getCart();
  if (!items.length) return;
  if (kpDocBusy) return;
  kpDocBusy = true;
  try {
    const src = { items, client: getCartClient(), total: cartTotal(items), date: new Date().toISOString() };
    await openDocForSource(kind, src);
  } finally {
    kpDocBusy = false;
  }
}
function cuttingPageItemIndexes(order, itemIdx) {
  const items = Array.isArray(order && order.items) ? order.items : [];
  let entries = items.map((item, index) => ({ item, index }));
  if (itemIdx != null) entries = entries.filter(e => e.index === Number(itemIdx));
  if (currentUser && currentUser.role === 'assembler') {
    entries = entries.filter(e => e.item && e.item.assemblerId === currentUser.id);
  }
  const out = [];
  for (const e of entries) {
    const cat = e.item && e.item.catId;
    if (!['mosquito', 'mesh', 'curtain', 'partition', 'mansard'].includes(cat)) continue;
    const qty = Math.max(1, Math.round(Number(e.item.qty) || 1));
    for (let k = 0; k < qty; k++) out.push(e.index);
  }
  return out;
}
async function buildCuttingMap3d(order, html, pageItems, itemIdx) {
  const container = document.createElement('div');
  container.innerHTML = html;
  const cards = Array.from(container.querySelectorAll('.cut-card'));
  if (!cards.length) return html;
  const items = Array.isArray(order && order.items) ? order.items : [];
  const indexes = Array.isArray(pageItems) && pageItems.length === cards.length
    ? pageItems.map(Number)
    : cuttingPageItemIndexes(order, itemIdx);
  const localCache = new Map();
  for (let i = 0; i < cards.length; i++) {
    const item = items[indexes[i]];
    const slot = cards[i].querySelector('.cut-img-slot');
    if (!item || !slot) continue;
    let visual;
    try { visual = visualForItem(item); } catch (e) { continue; }
    const key = JSON.stringify(visual);
    let shots = localCache.get(key) || kpVisualCache.get(key);
    if (!shots || !shots.card) {
      try {
        shots = await renderKpShots(visual);
        kpVisualCache.set(key, shots);
        localCache.set(key, shots);
      } catch (e) {
        console.warn('cutting map 3D:', e);
        continue;
      }
    } else {
      localCache.set(key, shots);
    }
    if (shots && (shots.card || shots.front)) {
      slot.innerHTML = `<img class="cut-3d-img" src="${shots.card || shots.front}" alt="3D-модель изделия">`;
    }
  }
  return container.innerHTML;
}
async function requestCuttingMap(order, itemIdx) {
  if (!canUseCuttingMap(currentUser)) return;
  try {
    toast('Формирую карту раскроя…');
    const body = { orderId: order.id };
    if (itemIdx != null) body.itemIdx = Number(itemIdx);
    const res = await sbRequest('/functions/v1/cutting-map', { method: 'POST', body });
    if (!res || !res.html) throw new Error((res && res.error) || 'Карта раскроя недоступна');
    let html = res.html;
    try {
      html = await buildCuttingMap3d(order, res.html, res.pageItems, itemIdx);
    } catch (e) {
      console.warn('cutting map 3D render:', e);
    }
    if (!String(logoDataUrl).startsWith('data:')) {
      try { await loadLogoDataUrl(); } catch (e) { /* fallback path */ }
    }
    const logoSrc = logoDataUrl || 'logo.jpg';
    html = html.replace(/__CUT_LOGO__/g, logoSrc);
    openDocModal(html, res.fileName || ('Карта-раскроя-' + fileStamp(new Date())), '', { kind: 'cutting', number: null, consumed: false });
  } catch (e) {
    console.warn('cutting map:', e);
    toast('Не удалось открыть карту раскроя: ' + (e.message || e));
  }
}
function openCuttingMapForOrder(order) { return requestCuttingMap(order, null); }
function openCuttingMapForItem(order, idx) { return requestCuttingMap(order, idx); }
async function refreshOrdersFromCloud() {
  if (!currentUser || !sbSession) return;
  try {
    const page = await fetchOrdersPage(ordersFetchLimit);
    db.orders = page.orders.map(orderFromRow);
    ordersHasMore = !!page.hasMore;
    saveDb();
    if (currentUser) renderOrders();
  } catch (e) { console.warn('refreshOrders:', e); }
}

function focusNotifTarget(nodes, emptyToast) {
  const list = Array.isArray(nodes) ? nodes.filter(Boolean) : (nodes ? [nodes] : []);
  if (!list.length) { if (emptyToast) toast(emptyToast); return; }
  list.forEach(el => el.classList.add('notif-target'));
  const first = list[0];
  try { first.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { first.scrollIntoView(); }
  setTimeout(() => list.forEach(el => el.classList.remove('notif-target')), 4000);
}
async function navigateFromNotification(n) {
  if (!n || !currentUser) return;
  const kind = String(n.kind || '').toLowerCase();
  const text = ((n.title || '') + ' ' + (n.message || '')).toLowerCase();
  const looksLikeAccess = /subdealer|access|request|доступ|заявк/.test(kind) || (!n.orderId && /(доступ|заявк)/.test(text));
  if (looksLikeAccess && !n.orderId) {
    if (isGlobalAdmin(currentUser)) {
      try {
        const rows = await sbRequest('/rest/v1/subdealer_requests?select=*&order=created_at.desc');
        if (Array.isArray(rows)) { db.subdealerRequests = rows; saveDb(); }
      } catch (e) { console.warn('refresh subdealer requests:', e); }
      switchTab('users');
      return;
    }
    if (currentUser.role === 'owner') {
      switchTab('users');
      return;
    }
  }
  if (!n.orderId) return;
  if (sbSession) {
    try { await refreshOrdersFromCloud(); } catch (e) { console.warn('refresh orders for notif:', e); }
  }
  const order = (db.orders || []).find(o => o.id === n.orderId);
  if (!order) { toast('Заявка не найдена'); return; }
  if (isAssembler(currentUser)) {
    ordersTab = 'assembly';
    switchTab('orders');
    renderOrders();
    setTimeout(() => {
      const nodes = Array.from(document.querySelectorAll(`#assembly-list [data-assembly-order="${order.id}"]`));
      focusNotifTarget(nodes, 'Задание на сборку не найдено');
    }, 60);
    return;
  }
  ordersTab = 'orders';
  switchTab('orders');
  renderOrders();
  setTimeout(() => {
    const el = document.querySelector(`#orders-list [data-order-id="${order.id}"]`);
    focusNotifTarget(el, 'Заявка не найдена в списке');
  }, 60);
}
async function openNotification(id) {
  const n = notifications.find(x => x.id === id);
  if (!n) return;
  markNotificationRead(id);
  const panel = $('notif-panel');
  if (panel) panel.hidden = true;
  try { await navigateFromNotification(n); } catch (e) { console.warn('navigation from notification:', e); }
}
function updateNotifUi() {
  const btn = $('notif-btn');
  const count = $('notif-count');
  if (!btn || !count) return;
  btn.hidden = !currentUser;
  const unread = notifications.filter(n => !n.read).length;
  count.hidden = !unread;
  count.textContent = unread ? String(unread) : '';
}
function renderNotifList() {
  const el = $('notif-list');
  if (!el) return;
  if (!notifications.length) {
    el.innerHTML = '<div class="notif-empty">Уведомлений пока нет.</div>';
  } else {
    el.innerHTML = notifications.map(n => `<div class="notif-item ${n.read ? '' : 'unread'}" data-notif-id="${esc(n.id)}" title="Нажмите, чтобы перейти к заявке">
      <div class="notif-title">${esc(n.title || '')}</div>
      ${n.message ? `<div class="notif-msg">${esc(n.message)}</div>` : ''}
      <div class="notif-time">${esc(fmtDateTime(n.createdAt))}</div>
    </div>`).join('');
    el.querySelectorAll('[data-notif-id]').forEach(item => item.addEventListener('click', () => openNotification(item.dataset.notifId)));
  }
  const allBtn = $('notif-read-all');
  if (allBtn) allBtn.hidden = !notifications.some(n => !n.read);
}
function notificationFromRow(r) {
  return {
    id: r.id,
    userId: r.user_id,
    orderId: r.order_id,
    kind: r.kind,
    title: r.title || '',
    message: r.message || '',
    read: !!r.read,
    createdAt: r.created_at,
  };
}
async function loadNotifications() {
  if (!currentUser || !sbSession) return;
  try {
    const rows = await sbRequest('/rest/v1/notifications?select=*&order=created_at.desc&limit=50');
    notifications = Array.isArray(rows) ? rows.map(notificationFromRow) : [];
    updateNotifUi();
    renderNotifList();
    const unread = notifications.filter(n => !n.read);
    if (unread.length) {
      const latest = unread[0];
      toast(unread.length > 1 ? ('Новых уведомлений: ' + unread.length) : (latest.title + (latest.message ? ' · ' + latest.message : '')));
    }
  } catch (e) { console.warn('loadNotifications:', e); }
}
function handleNotificationInsert(record) {
  if (!currentUser || !record || !record.id) return;
  if (String(record.user_id) !== currentUser.id) return;
  const n = notificationFromRow(record);
  if (notifications.some(x => x.id === n.id)) return;
  notifications.unshift(n);
  notifications = notifications.slice(0, 50);
  updateNotifUi();
  renderNotifList();
  toast(n.title + (n.message ? ' · ' + n.message : ''));
  const kind = String(n.kind || '').toLowerCase();
  if (kind === 'bonus' || kind === 'subdealer_order' || kind === 'new_order') {
    refreshMyProfileFromCloud();
  }
  if (['bonus', 'subdealer_order', 'new_order', 'assembly'].includes(kind)) {
    if (isAdmin(currentUser) || isDealer(currentUser)) refreshOrdersFromCloud();
  }
}
async function markNotificationRead(id) {
  const n = notifications.find(x => x.id === id);
  if (!n || n.read) return;
  n.read = true;
  updateNotifUi();
  renderNotifList();
  try {
    await sbRequest('/rest/v1/notifications?id=eq.' + encodeURIComponent(id), {
      method: 'PATCH', body: { read: true }, headers: { Prefer: 'return=minimal' },
    });
  } catch (e) { console.warn('notif read:', e); }
}
async function markAllNotificationsRead() {
  const unread = notifications.filter(n => !n.read);
  if (!unread.length) return;
  notifications.forEach(n => { n.read = true; });
  updateNotifUi();
  renderNotifList();
  try {
    await sbRequest('/rest/v1/notifications?read=eq.false', {
      method: 'PATCH', body: { read: true }, headers: { Prefer: 'return=minimal' },
    });
  } catch (e) { console.warn('notif read all:', e); }
}
function stopNotificationsRealtime() {
  if (notifHeartbeatTimer) { clearInterval(notifHeartbeatTimer); notifHeartbeatTimer = null; }
  if (notifReconnectTimer) { clearTimeout(notifReconnectTimer); notifReconnectTimer = null; }
  if (notifSocket) {
    try { notifSocket.onclose = null; notifSocket.close(); } catch (e) {}
    notifSocket = null;
  }
  notifications = [];
  updateNotifUi();
  const panel = $('notif-panel'); if (panel) panel.hidden = true;
}
function connectNotificationsRealtime() {
  if (!currentUser || !sbSession || !sbSession.access_token || notifSocket) return;
  const wsUrl = SUPABASE_URL.replace(/^https:/, 'wss:') + '/realtime/v1/websocket?apikey=' + encodeURIComponent(SUPABASE_KEY) + '&vsn=1.0.0';
  let ws;
  try { ws = new WebSocket(wsUrl); } catch (e) { console.warn('realtime:', e); return; }
  notifSocket = ws;
  const uid = currentUser.id;
  ws.onopen = () => {
    if (notifSocket !== ws) return;
    notifRef += 1;
    ws.send(JSON.stringify({
      topic: 'realtime:public:notifications',
      event: 'phx_join',
      payload: {
        config: {
          broadcast: { ack: false, self: false },
          presence: { key: '', enabled: false },
          postgres_changes: [{ event: 'INSERT', schema: 'public', table: 'notifications', filter: 'user_id=eq.' + uid }],
        },
        access_token: sbSession.access_token,
      },
      ref: String(notifRef),
    }));
    if (notifHeartbeatTimer) clearInterval(notifHeartbeatTimer);
    notifHeartbeatTimer = setInterval(() => {
      if (notifSocket === ws && ws.readyState === WebSocket.OPEN) {
        notifRef += 1;
        ws.send(JSON.stringify({ topic: 'phoenix', event: 'heartbeat', payload: {}, ref: String(notifRef) }));
      }
    }, 25000);
  };
  ws.onmessage = ev => {
    try {
      const msg = JSON.parse(ev.data);
      if (msg.event === 'postgres_changes' && msg.payload && msg.payload.data && msg.payload.data.type === 'INSERT' && msg.payload.data.record) {
        handleNotificationInsert(msg.payload.data.record);
      }
    } catch (e) {}
  };
  ws.onclose = () => {
    if (notifSocket !== ws) return;
    if (notifHeartbeatTimer) { clearInterval(notifHeartbeatTimer); notifHeartbeatTimer = null; }
    notifSocket = null;
    if (currentUser && sbSession && !notifReconnectTimer) {
      notifReconnectTimer = setTimeout(() => {
        notifReconnectTimer = null;
        if (currentUser && sbSession) connectNotificationsRealtime();
      }, 5000);
    }
  };
  ws.onerror = () => {};
}

/* ============ Web Push ============ */
function pushSupported() {
  return ('serviceWorker' in navigator) && ('PushManager' in window) && ('Notification' in window);
}
function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const raw = atob(base64);
  const arr = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) arr[i] = raw.charCodeAt(i);
  return arr;
}
async function ensurePushServiceWorker() {
  if (!('serviceWorker' in navigator)) throw new Error('Service Worker не поддерживается');
  let reg = await navigator.serviceWorker.getRegistration();
  if (!reg) reg = await navigator.serviceWorker.register('sw.js');
  await navigator.serviceWorker.ready;
  return reg || await navigator.serviceWorker.ready;
}
async function savePushSubscription(sub) {
  const data = sub && typeof sub.toJSON === 'function' ? sub.toJSON() : {};
  const p256dh = data.keys && data.keys.p256dh;
  const auth = data.keys && data.keys.auth;
  if (!sub || !sub.endpoint || !p256dh || !auth) throw new Error('Нет ключей подписки устройства');
  await sbRpc('save_push_subscription', {
    p_endpoint: sub.endpoint,
    p_p256dh: p256dh,
    p_auth: auth,
    p_user_agent: navigator.userAgent || '',
  });
}
async function renderPushCard() {
  const card = $('push-card');
  if (!card) return;
  if (!currentUser) return;
  const status = $('push-status');
  const btn = $('enable-push-btn');
  const test = $('test-push-btn');
  if (!status || !btn || !test) return;
  test.hidden = true;
  if (!pushSupported()) {
    status.textContent = 'Этот браузер не поддерживает push-уведомления. На iPhone установите приложение на экран «Домой» и откройте его оттуда.';
    btn.hidden = true;
    return;
  }
  if (Notification.permission === 'denied') {
    status.textContent = 'Уведомления запрещены в настройках браузера или телефона. Разрешите их для приложения и обновите страницу.';
    btn.hidden = true;
    return;
  }
  if (Notification.permission === 'default') {
    status.textContent = 'Нажмите «Включить уведомления» и разрешите уведомления в системном окне.';
    btn.hidden = false;
    btn.textContent = 'Включить уведомления';
    return;
  }
  status.textContent = 'Проверяю подписку…';
  btn.hidden = true;
  try {
    const reg = await ensurePushServiceWorker();
    const sub = await reg.pushManager.getSubscription();
    if (sub) {
      status.textContent = 'Push-уведомления включены на этом устройстве.';
      btn.hidden = false;
      btn.textContent = 'Обновить подписку';
      test.hidden = false;
    } else {
      status.textContent = 'Разрешение есть, но подписка не оформлена. Нажмите «Включить уведомления».';
      btn.hidden = false;
      btn.textContent = 'Включить уведомления';
    }
  } catch (e) {
    console.warn('push status:', e);
    status.textContent = 'Не удалось проверить подписку: ' + (e.message || e);
    btn.hidden = false;
    btn.textContent = 'Включить уведомления';
  }
}
async function enablePushNotifications() {
  if (!currentUser) return;
  if (!pushSupported()) { toast('Этот браузер не поддерживает push-уведомления'); return; }
  try {
    let perm = Notification.permission;
    if (perm === 'default') perm = await Notification.requestPermission();
    if (perm !== 'granted') {
      toast('Уведомления не разрешены');
      await renderPushCard();
      return;
    }
    const reg = await ensurePushServiceWorker();
    let sub = await reg.pushManager.getSubscription();
    if (!sub) {
      sub = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(PUSH_VAPID_PUBLIC_KEY),
      });
    }
    await savePushSubscription(sub);
    toast('Push-уведомления включены');
    await renderPushCard();
  } catch (e) {
    console.warn('enable push:', e);
    toast('Не удалось включить уведомления: ' + (e.message || e));
    await renderPushCard();
  }
}
async function syncPushSubscription() {
  if (!currentUser || !pushSupported() || Notification.permission !== 'granted') return;
  try {
    const reg = await ensurePushServiceWorker();
    const sub = await reg.pushManager.getSubscription();
    if (sub) await savePushSubscription(sub);
  } catch (e) { console.warn('sync push:', e); }
}
async function testPushNotification() {
  try {
    await sbRpc('send_test_notification');
    if (sbSession && currentUser) {
      await sbRequest('/functions/v1/send-push', {
        method: 'POST',
        body: { record: { user_id: currentUser.id, title: 'Проверка уведомлений', message: 'Push-уведомления работают', kind: 'test' } },
      });
    }
    toast('Тестовое уведомление отправлено');
  } catch (e) {
    console.warn('test push:', e);
    toast('Не удалось отправить тест: ' + (e.message || e));
  }
}

function enhanceCuttingMapHeightRows() {
  const area = $('doc-area');
  if (!area) return;
  area.querySelectorAll('.cut-table tr').forEach(tr => {
    const cells = tr.children;
    if (!cells || cells.length < 2) return;
    const label = String(cells[0].textContent || '').replace(/\s+/g, ' ').trim();
    if (/^(Ткань|Сетка).*высота/i.test(label)) {
      tr.classList.add('cut-height-row');
      cells[0].classList.add('cut-height-label');
      cells[1].classList.add('cut-height-value');
    }
  });
}
function openDocModal(html, fileName, shareText, meta = {}) {
  $('doc-area').innerHTML = html;
  if (meta.kind === 'cutting') enhanceCuttingMapHeightRows();
  $('doc-modal').hidden = false;
  $('doc-modal').scrollTop = 0;
  docCurrent = { fileName, shareText, ...meta };
  const isCut = meta.kind === 'cutting';
  if ($('doc-print-btn')) $('doc-print-btn').textContent = isCut ? 'Печать' : 'Печать / PDF';
  if ($('doc-download-btn')) {
    $('doc-download-btn').textContent = isCut ? 'Скачать PDF' : 'Скачать';
    $('doc-download-btn').hidden = isCut && !canDownloadCuttingPdf(currentUser);
  }
}
function closeDocModal() {
  $('doc-modal').hidden = true;
  $('doc-area').innerHTML = '';
  docCurrent = null;
}
function buildStandaloneDocHtml() {
  const css = document.getElementById('doc-style').textContent;
  return `<!DOCTYPE html><html lang="ru"><head><meta charset="utf-8"><title>${esc(docCurrent ? docCurrent.fileName : 'Документ')}</title><style>${css}</style></head><body><div class="doc-area">${$('doc-area').innerHTML}</div></body></html>`;
}
function downloadDoc() {
  if (!docCurrent) return;
  consumeContractNumber();
  const html = buildStandaloneDocHtml();
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = docCurrent.fileName + '.html';
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}
async function shareDoc() {
  if (!docCurrent) return;
  const { fileName, shareText } = docCurrent;
  try {
    const html = buildStandaloneDocHtml();
    if (navigator.canShare) {
      try {
        const file = new File([new Blob([html], { type: 'text/html' })], fileName + '.html', { type: 'text/html' });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], title: fileName, text: shareText });
          consumeContractNumber();
          return;
        }
      } catch (e) { /* fall through */ }
    }
    if (navigator.share) { await navigator.share({ title: fileName, text: shareText }); consumeContractNumber(); return; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(shareText);
      consumeContractNumber();
      toast('Текст скопирован в буфер');
      return;
    }
    alert(shareText);
    consumeContractNumber();
  } catch (e) {
    if (e && e.name === 'AbortError') return;
    console.warn('share error:', e);
    toast('Не удалось поделиться документом');
  }
}

/* ============ Пользователи (только владелец/суперадмин) ============ */
function userCardHtml(u, nested = false) {
  const viewerAdmin = isAdmin(currentUser);
  const showSubdealer = u.role === 'subdealer' && viewerAdmin;
  let branch = '';
  if (showSubdealer) {
    const parentDealer = subdealerParentDealer(u);
    const dealerName = parentDealer ? (parentDealer.name || parentDealer.email || '') : findOwnerName(u);
    branch = 'субдилер дилера: ' + (dealerName || '—');
  } else if (!(nested || u.role === 'owner' || isGlobalAdmin(u))) {
    const ownerName = findOwnerName(u);
    branch = ownerName ? 'ветка: ' + ownerName : '';
  }
  const meta = [u.email, u.phone, u.org, branch].filter(Boolean).map(esc).join(' · ');
  const canDelete = u.id !== currentUser.id && (isGlobalAdmin(currentUser) || (currentUser.role === 'owner' && u.ownerId === currentUser.id && !isAdmin(u)));
  const canBlock = isGlobalAdmin(currentUser) && u.id !== currentUser.id;
  const badgeLabel = showSubdealer ? 'Субдилер' : (ROLE_LABELS[u.role] || u.role);
  return `<div class="user-card"${u.blocked ? ' style="opacity:.65;"' : ''}>
    <div>
      <div class="user-name">${esc(u.name || u.email)} ${u.blocked ? '<span class="badge" style="background:#b3261e;">Заблокирован</span>' : ''}</div>
      <div class="meta" style="font-size:12px;color:var(--muted);margin-top:3px;">${meta}</div>
    </div>
    <div class="user-actions">
      <span class="badge">${esc(badgeLabel)}</span>
      <div style="display:flex; gap:6px; flex-wrap:wrap;">
        ${isGlobalAdmin(currentUser) ? `<button class="btn small secondary" style="width:auto;padding:6px 10px;font-size:12px;" data-act="edit" data-id="${esc(u.id)}">Изменить</button>` : ''}
        ${isGlobalAdmin(currentUser) ? `<button class="btn small secondary" style="width:auto;padding:6px 10px;font-size:12px;" data-act="reset" data-id="${esc(u.id)}">Пароль</button>` : ''}
        ${canBlock ? `<button class="btn small secondary" style="width:auto;padding:6px 10px;font-size:12px;" data-act="block" data-id="${esc(u.id)}">${u.blocked ? 'Разблокировать' : 'Заблокировать'}</button>` : ''}
        ${canDelete ? `<button class="delete-btn" data-act="del" data-id="${esc(u.id)}">Удалить</button>` : ''}
      </div>
    </div>
  </div>`;
}
function subdealerParentDealer(sub, pool) {
  if (!sub || sub.role !== 'subdealer') return null;
  const list = Array.isArray(pool) ? pool : (db.users || []);
  const ids = [sub.ownerId, sub.parentId].filter(Boolean);
  for (const id of ids) {
    const d = list.find(x => x.id === id && x.role === 'dealer');
    if (d) return d;
  }
  return null;
}
function renderUsers() {
  if (!isAdmin(currentUser)) return;
  fillUserRoleOptions();
  const el = $('users-list');
  if (!el) return;
  const roleOrder = { superadmin: 0, superowner: 1, owner: 2, dealer: 3, subdealer: 4, measurer: 5, installer: 6, measurer_installer: 7, assembler: 8 };
  const users = visibleUsersFor(currentUser).filter(u => PARTNER_ROLE_ENABLED || u.role !== 'owner').sort((a, b) => (roleOrder[a.role] ?? 9) - (roleOrder[b.role] ?? 9));
  const subdealersByDealer = new Map();
  const nestedSubIds = new Set();
  users.forEach(u => {
    if (u.role !== 'subdealer') return;
    const dealer = subdealerParentDealer(u, users);
    if (!dealer) return;
    nestedSubIds.add(u.id);
    if (!subdealersByDealer.has(dealer.id)) subdealersByDealer.set(dealer.id, []);
    subdealersByDealer.get(dealer.id).push(u);
  });
  // Ветка дилера: сам дилер и подключённые им субдилеры — одной иерархией.
  const blocks = [];
  users.forEach(u => {
    if (nestedSubIds.has(u.id)) return;
    if (u.role !== 'dealer') { blocks.push(userCardHtml(u)); return; }
    const subs = subdealersByDealer.get(u.id) || [];
    const dealerTitle = u.name || u.email || 'дилер';
    const childrenHtml = subs.length
      ? `<div class="branch-children"><div class="branch-label">Субдилеры дилера «${esc(dealerTitle)}»</div>${subs.map(s => userCardHtml(s, true)).join('')}</div>`
      : '';
    blocks.push(`<div class="branch-group">${userCardHtml(u)}${childrenHtml}</div>`);
  });
  el.innerHTML = blocks.join('');
  document.querySelectorAll('#users-list [data-act="edit"]').forEach(btn => btn.addEventListener('click', () => editUserByAdmin(btn.dataset.id)));
  document.querySelectorAll('#users-list [data-act="reset"]').forEach(btn => btn.addEventListener('click', async () => {
    const u = db.users.find(x => x.id === btn.dataset.id);
    if (!u) return;
    const p = prompt('Новый пароль для «' + (u.name || u.email) + '» (не менее 6 символов):');
    if (p == null) return;
    if (String(p).length < 6) { alert('Пароль слишком короткий — минимум 6 символов.'); return; }
    try {
      await sbAdminAction('reset_password', { userId: u.id, password: String(p) });
    } catch (e) {
      console.warn('reset password:', e);
      alert('Не удалось изменить пароль: ' + (e.message || e));
      return;
    }
    alert('Пароль изменён.');
  }));
  document.querySelectorAll('#users-list [data-act="block"]').forEach(btn => btn.addEventListener('click', async () => {
    const u = db.users.find(x => x.id === btn.dataset.id);
    if (!u || !isGlobalAdmin(currentUser) || u.id === currentUser.id) return;
    const block = !u.blocked;
    if (!confirm((block ? 'Заблокировать' : 'Разблокировать') + ' пользователя «' + (u.name || u.email) + '»?')) return;
    try {
      await sbRpc('admin_set_blocked', { p_user_id: u.id, p_blocked: block });
    } catch (e) {
      console.warn('block user:', e);
      toast('Не удалось изменить статус: ' + (e.message || e));
      return;
    }
    u.blocked = block;
    saveDb();
    renderUsers();
    toast(block ? 'Пользователь заблокирован' : 'Пользователь разблокирован');
  }));
  document.querySelectorAll('#users-list [data-act="del"]').forEach(btn => btn.addEventListener('click', async () => {
    const u = db.users.find(x => x.id === btn.dataset.id);
    if (!u || u.id === currentUser.id) return;
    if ((u.role === 'superadmin' || u.role === 'superowner') && db.users.filter(x => x.role === u.role).length <= 1) {
      alert('Нельзя удалить единственного пользователя с этой ролью.'); return;
    }
    if (!confirm('Удалить пользователя «' + (u.name || u.email) + '»?')) return;
    try {
      await sbAdminAction('delete_user', { userId: u.id });
    } catch (e) {
      console.warn('delete user:', e);
      toast('Не удалось удалить пользователя: ' + (e.message || e));
      return;
    }
    db.users = db.users.filter(x => x.id !== u.id);
    delete db.carts[u.id]; delete db.cartClients[u.id];
    saveDb(); renderUsers(); toast('Пользователь удалён');
  }));
}
function subdealerRequestCard(req) {
  const r = req || {};
  const name = r.name || r.fio || '';
  const email = r.email || '';
  const phone = r.phone || '';
  const status = r.status || 'pending';
  const dealer = db.users.find(u => u.id === r.dealer_id || u.id === r.dealerId) || null;
  const dealerName = dealer ? (dealer.name || dealer.email) : (r.dealer_name || r.dealerName || '');
  const markupVal = Number(r.markup) || 0;
  const canAct = isGlobalAdmin(currentUser) && status === 'pending';
  const dupes = fioDuplicatesFor(name, { excludeRequestId: r.id || '' });
  const dupLines = [
    ...dupes.users.map(u => `${u.name || u.email || 'без имени'} (${roleLabelFor(u.role, currentUser)}${u.email ? ', ' + u.email : ''})`),
    ...dupes.requests.map(x => `${x.name || x.fio || x.email || 'без имени'} (заявка: ${(x.status || 'pending') === 'approved' ? 'подключён' : 'на рассмотрении'})`),
  ];
  const dupHtml = dupLines.length
    ? `<div class="meta" style="font-size:12px;color:#b26a00;font-weight:600;margin-top:4px;">ФИО уже есть в базе: ${esc(dupLines.join('; '))}</div>`
    : '';
  return `<div class="user-card" data-subreq="${esc(r.id || '')}">
    <div>
      <div class="user-name">${esc(name || email || 'Без имени')}</div>
      <div class="meta" style="font-size:12px;color:var(--muted);margin-top:3px;">${esc([email, phone, markupVal > 0 ? 'наценка: ' + markupVal + '%' : '', dealerName ? 'дилер: ' + dealerName : ''].filter(Boolean).join(' · '))}</div>
      ${dupHtml}
      ${r.message ? `<div class="meta" style="font-size:12px;color:var(--muted);">${esc(r.message)}</div>` : ''}
    </div>
    <div class="user-actions">
      <span class="badge">${status === 'approved' ? 'Подключён' : (status === 'rejected' ? 'Отклонён' : 'На рассмотрении')}</span>
      ${canAct ? `<div style="display:flex; gap:6px; flex-wrap:wrap;">
        <button class="btn small" data-subreq-approve="${esc(r.id || '')}">Подключить</button>
        <button class="btn small secondary" style="width:auto;" data-subreq-reject="${esc(r.id || '')}">Отклонить</button>
      </div>` : ''}
    </div>
  </div>`;
}
function renderSubdealerRequests() {
  const listEl = $('subdealer-requests');
  const pendingEl = $('pending-subdealers');
  const card = $('pending-subdealers-card');
  const all = Array.isArray(db.subdealerRequests) ? db.subdealerRequests : [];
  if (listEl) {
    const mine = isDealer(currentUser) ? all.filter(r => r.dealer_id === currentUser.id || r.dealerId === currentUser.id) : [];
    listEl.innerHTML = mine.length ? `<div style="display:flex; flex-direction:column; gap:10px;">${mine.map(subdealerRequestCard).join('')}</div>` : '';
  }
  const myCard = $('my-subdealers-card');
  const myEl = $('my-subdealers');
  if (myCard && myEl) {
    const subs = isDealer(currentUser) ? (db.users || []).filter(u => u.role === 'subdealer' && (u.ownerId === currentUser.id || u.parentId === currentUser.id)) : [];
    myCard.hidden = !isDealer(currentUser);
    myEl.innerHTML = subs.length ? subs.map(u => `<div class="user-card">
      <div>
        <div class="user-name">${esc(u.name || u.email || 'Дилер')}</div>
        <div class="meta" style="font-size:12px;color:var(--muted);margin-top:3px;">${esc([u.email, u.phone].filter(Boolean).join(' · '))}</div>
      </div>
      <div class="user-actions" style="display:flex; align-items:center; gap:6px;">
        <input type="number" inputmode="decimal" step="0.5" min="0" max="15" data-subrate-input="${esc(u.id)}" value="${Math.min(SUBDEALER_MAX_MARKUP, Number(u.bonusRate) || 0)}" style="width:84px; padding:6px 8px; border:1px solid var(--border); border-radius:8px;">
        <span style="font-size:13px;">% наценка</span>
        <button class="btn small" data-subrate-save="${esc(u.id)}">Сохранить</button>
      </div>
    </div>`).join('') : '<div class="empty">Подключённых субдилеров пока нет.</div>';
  }
  if (pendingEl && card) {
    const can = canManageSubdealerRequests(currentUser);
    card.hidden = !can;
    const pending = all.filter(r => (r.status || 'pending') === 'pending');
    pendingEl.innerHTML = can ? (pending.length ? `<div style="display:flex;flex-direction:column; gap:10px;">${pending.map(subdealerRequestCard).join('')}</div>` : '<div class="empty">Заявок пока нет.</div>') : '';
  }
}
async function saveSubdealerRate(userId) {
  if (!isDealer(currentUser)) return;
  const input = document.querySelector(`[data-subrate-input="${userId}"]`);
  const rate = Number(input && input.value) || 0;
  if (!Number.isFinite(rate) || rate < 0 || rate > SUBDEALER_MAX_MARKUP) { toast('Укажите корректную наценку (0–' + SUBDEALER_MAX_MARKUP + ' %)'); return; }
  try {
    await sbRpc('set_subdealer_bonus_rate', { p_user_id: userId, p_rate: rate });
  } catch (e) {
    console.warn('set_subdealer_bonus_rate:', e);
    toast('Не удалось сохранить наценку: ' + (e.message || e));
    return;
  }
  const su = (db.users || []).find(u => u.id === userId);
  if (su) su.bonusRate = rate;
  saveDb();
  renderSubdealerRequests();
  toast('Наценка сохранена');
}
async function submitSubdealerRequest() {
  if (!canCreateSubdealer(currentUser)) return showAuthError('subdealer-error', 'Недостаточно прав.');
  showAuthError('subdealer-error', '');
  const name = $('subdealer-name').value.trim();
  const email = normalizeEmail($('subdealer-email').value);
  const phone = formatPhoneRu($('subdealer-phone').value);
  const org = $('subdealer-org').value.trim();
  const markupRaw = $('subdealer-markup') ? String($('subdealer-markup').value || '').replace(',', '.').trim() : '';
  const markup = markupRaw === '' ? 0 : Number(markupRaw);
  if (!name) return showAuthError('subdealer-error', 'Укажите ФИО.');
  if (!isValidPhoneRu(phone)) return showAuthError('subdealer-error', 'Укажите телефон в формате +7 (___) ___-__-__.');
  if (!isEmail(email)) return showAuthError('subdealer-error', 'Укажите корректный e-mail.');
  if (!Number.isFinite(markup) || markup < 0 || markup > SUBDEALER_MAX_MARKUP) return showAuthError('subdealer-error', 'Укажите корректную наценку (0–' + SUBDEALER_MAX_MARKUP + ' %).');
  if (findUserByEmail(email)) return showAuthError('subdealer-error', 'Пользователь с таким e-mail уже существует.');
  if (findUserByPhone(phone)) return showAuthError('subdealer-error', 'Пользователь с таким телефоном уже существует.');
  if (requestContactConflict(email, phone)) return showAuthError('subdealer-error', 'Заявка с таким e-mail или телефоном уже существует.');
  let req = null;
  try {
    const res = await sbRpc('create_subdealer_request', { p_name: name, p_email: email, p_phone: phone, p_org: org, p_markup: markup });
    req = Array.isArray(res) ? res[0] : res;
  } catch (e) {
    console.warn('create_subdealer_request:', e);
    return showAuthError('subdealer-error', sbAuthErrorText(e));
  }
  if (req) db.subdealerRequests.unshift(req);
  saveDb();
  $('subdealer-name').value = ''; $('subdealer-email').value = ''; $('subdealer-phone').value = ''; $('subdealer-org').value = '';
  if ($('subdealer-markup')) $('subdealer-markup').value = '';
  renderSubdealerRequests();
  toast('Заявка отправлена владельцу и суперадмину');
}
async function approveSubdealerRequest(id) {
  if (!canManageSubdealerRequests(currentUser)) return;
  const req = (db.subdealerRequests || []).find(r => r.id === id);
  if (!req) return;
  const dupes = fioDuplicatesFor(req.name || req.fio || '', { excludeRequestId: id });
  const dupLines = [
    ...dupes.users.map(u => `${u.name || u.email || 'без имени'} (${roleLabelFor(u.role, currentUser)})`),
    ...dupes.requests.map(x => `${x.name || x.fio || x.email || 'без имени'} (заявка)`),
  ];
  if (dupLines.length && !confirm('В базе уже есть записи с таким ФИО: ' + dupLines.join('; ') + '. Всё равно подключить?')) return;
  const pass = prompt('Пароль для дилера «' + (req.name || req.email) + '» (не менее 6 символов):', '');
  if (pass == null) return;
  if (String(pass).length < 6) { alert('Пароль должен быть не менее 6 символов.'); return; }
  try {
    const res = await sbAdminAction('approve_subdealer_request', { requestId: id, password: String(pass) });
    const created = res && res.user ? profileFromRow(res.user) : null;
    if (created && !db.users.some(u => u.id === created.id)) db.users.push(created);
    req.status = 'approved';
    saveDb();
    renderSubdealerRequests();
    renderUsers();
    if ($('tab-ops') && !$('tab-ops').hidden) renderOps();
    toast('Дилер подключён');
  } catch (e) {
    console.warn('approve_subdealer_request:', e);
    toast('Не удалось подключить дилера: ' + (e.message || e));
  }
}
async function rejectSubdealerRequest(id) {
  if (!canManageSubdealerRequests(currentUser)) return;
  const req = (db.subdealerRequests || []).find(r => r.id === id);
  if (!req) return;
  if (!confirm('Отклонить заявку на подключение дилера «' + (req.name || req.email) + '»?')) return;
  try {
    await sbRpc('reject_subdealer_request', { p_request_id: id });
    req.status = 'rejected';
    saveDb();
    renderSubdealerRequests();
    if ($('tab-ops') && !$('tab-ops').hidden) renderOps();
    toast('Заявка отклонена');
  } catch (e) {
    console.warn('reject_subdealer_request:', e);
    toast('Не удалось отклонить заявку: ' + (e.message || e));
  }
}
function fillUserRoleOptions() {
  const sel = $('new-user-role');
  if (!sel) return;
  const global = isGlobalAdmin(currentUser);
  const allowed = global ? ['superadmin', 'superowner', 'owner', 'dealer', 'measurer', 'installer', 'measurer_installer', 'assembler'] : ['measurer', 'installer', 'measurer_installer', 'assembler'];
  const prev = sel.value;
  const roles = allowed.filter(r => (PARTNER_ROLE_ENABLED || r !== 'owner') && !((r === 'superadmin' || r === 'superowner') && db.users.some(u => u.role === r)));
  sel.innerHTML = roles.map(r => `<option value="${r}">${ROLE_LABELS[r] || r}</option>`).join('');
  if (roles.includes(prev)) sel.value = prev;
  const orgField = $('new-user-org') && $('new-user-org').closest('.field');
  const syncOrgField = () => { if (orgField) orgField.hidden = ['dealer', 'subdealer', 'assembler'].includes(sel.value); };
  sel.onchange = syncOrgField;
  syncOrgField();
}
async function createUserFromForm() {
  showAuthError('new-user-error', '');
  const name = $('new-user-name').value.trim();
  const email = normalizeEmail($('new-user-email').value);
  const pass = $('new-user-pass').value;
  const role = $('new-user-role').value;
  const phone = formatPhoneRu($('new-user-phone').value);
  const org = $('new-user-org').value.trim();
  if (!isAdmin(currentUser)) return showAuthError('new-user-error', 'Недостаточно прав.');
  if (!name) return showAuthError('new-user-error', 'Укажите ФИО.');
  if (!isValidPhoneRu(phone)) return showAuthError('new-user-error', 'Укажите телефон в формате +7 (___) ___-__-__.');
  if (!isEmail(email)) return showAuthError('new-user-error', 'Укажите корректный e-mail.');
  if (findUserByEmail(email)) return showAuthError('new-user-error', 'Пользователь с таким e-mail уже существует.');
  if (findUserByPhone(phone)) return showAuthError('new-user-error', 'Пользователь с таким телефоном уже существует.');
  if (requestContactConflict(email, phone)) return showAuthError('new-user-error', 'Заявка с таким e-mail или телефоном уже существует.');
  if (pass.length < 6) return showAuthError('new-user-error', 'Пароль — не менее 6 символов.');
  const allowed = (isGlobalAdmin(currentUser) ? ['superadmin', 'superowner', 'owner', 'dealer', 'measurer', 'installer', 'measurer_installer', 'assembler'] : ['measurer', 'installer', 'measurer_installer', 'assembler']).filter(r => PARTNER_ROLE_ENABLED || r !== 'owner');
  if (!allowed.includes(role)) return showAuthError('new-user-error', 'Выберите роль.');
  if ((role === 'superadmin' || role === 'superowner') && db.users.some(u => u.role === role)) return showAuthError('new-user-error', 'Пользователь с этой ролью уже существует.');
  let created;
  try {
    const branchOwnerId = userOwnerId(currentUser) || currentUser.id;
    created = await createUser({ email, password: pass, name, role, phone, org, ownerId: branchOwnerId, parentId: currentUser.id });
  } catch (e) {
    console.warn('create user:', e);
    return showAuthError('new-user-error', sbAuthErrorText(e));
  }
  $('new-user-name').value = ''; $('new-user-email').value = ''; $('new-user-pass').value = '';
  $('new-user-phone').value = ''; $('new-user-org').value = '';
  renderUsers();
  if (isGlobalAdmin(currentUser)) renderOps();
  toast('Пользователь создан');
}

async function editUserByAdmin(userId) {
  if (!isGlobalAdmin(currentUser)) return;
  const u = db.users.find(x => x.id === userId);
  if (!u) return;
  const name = prompt('ФИО пользователя:', u.name || '');
  if (name == null) return;
  if (!name.trim()) { alert('ФИО не может быть пустым.'); return; }
  const phoneRaw = prompt('Телефон пользователя (формат +7):', u.phone || '');
  if (phoneRaw == null) return;
  const phone = formatPhoneRu(phoneRaw);
  if (!isValidPhoneRu(phone)) { alert('Укажите телефон в формате +7 (___) ___-__-__.'); return; }
  const phoneOwner = findUserByPhone(phone);
  if (phoneOwner && phoneOwner.id !== u.id) { alert('Пользователь с таким телефоном уже существует.'); return; }
  try {
    const res = await sbAdminAction('update_user', {
      userId: u.id,
      name: name.trim(),
      phone,
    });
    const updated = res && res.user ? profileFromRow(res.user) : null;
    if (updated) Object.assign(u, updated);
    else { u.name = name.trim(); u.phone = phone; }
    if (currentUser && u.id === currentUser.id) currentUser = u;
    saveDb();
    renderUsers();
    renderProfile();
    toast('Данные пользователя сохранены');
  } catch (e) {
    console.warn('update user:', e);
    toast('Не удалось сохранить данные пользователя: ' + (e.message || e));
  }
}

/* ============ Профиль и настройки ============ */
function applyHeaderBrand() {
  if (!currentUser) return;
  const isDealer = isDealerActor(currentUser);
  const logo = $('header-logo');
  const title = $('app-title');
  if (logo) logo.hidden = isDealer;
  if (title) title.hidden = isDealer;
}
function refreshHeaderUser() {
  if (!currentUser) return;
  applyHeaderBrand();
  $('header-user').textContent = ROLE_LABELS[currentUser.role] || currentUser.role || 'Рабочее приложение';
}
function renderProfile() {
  if (!currentUser) return;
  const u = currentUser;
  const isGlobal = isGlobalAdmin(u);
  const isPartner = PARTNER_ROLE_ENABLED && u.role === 'owner';
  const isDealer = u.role === 'dealer';
  const isSubdealer = u.role === 'subdealer';
  const isDealerLike = isDealer || isSubdealer;
  const isAsm = isAssembler(u);
  const branchReq = requisitesForUser(u);
  const canEditPersonal = isGlobal;
  $('profile-email-line').textContent = 'E-mail: ' + (u.email || '');
  $('profile-name').value = u.name || '';
  $('profile-phone').value = formatPhoneRu(u.phone || '');
  $('profile-name').readOnly = !canEditPersonal;
  $('profile-phone').readOnly = isAsm || !canEditPersonal;
  $('profile-card').hidden = isPartner || isDealerLike;
  $('save-profile-btn').hidden = !canEditPersonal || isPartner || isDealerLike;
  const phoneField = $('profile-phone').closest('.field');
  if (phoneField) phoneField.hidden = isDealerLike;
  const canEditCompany = isGlobal;
  const canEditMarkup = !(u.role === 'measurer' || isAsm || u.role === 'installer' || u.role === 'measurer_installer' || u.role === 'assembler');
  $('markup-card').hidden = !canEditMarkup;
  $('profile-markup').max = isSubdealer ? String(SUBDEALER_MAX_OWN_MARKUP) : '200';
  $('profile-markup').value = Number(u.markup) || 0;
  const markupHint = $('markup-hint');
  if (markupHint) markupHint.textContent = isSubdealer
    ? `Ваша цена — дилерская плюс наценка дилера (до ${SUBDEALER_MAX_MARKUP}%). Ваша наценка прибавляется к вашей цене — это цена для клиента в расчёте, корзине, КП и договоре. Максимум — ${SUBDEALER_MAX_OWN_MARKUP}%.`
    : isDealer
      ? 'База для дилера — наши цены со скидкой 30%. Наценка прибавляется к цене дилера — это цена для клиента в расчёте, корзине, КП и договоре.'
      : 'База для всех — чистая розница. Наценка прибавляется к рознице.';
  $('owner-company-card').hidden = !canEditCompany;
  $('partner-company-card').hidden = !isPartner;
  const bonusCard = $('bonus-card');
  if (bonusCard) {
    const showBonus = isDealer;
    bonusCard.hidden = !showBonus;
    if (showBonus) {
      const bal = bonusBalanceForUser(u);
      const balEl = $('bonus-balance');
      if (balEl) balEl.textContent = fmtMoney(bal);
      const hintEl = $('bonus-hint');
      if (hintEl) {
        const credited = (db.orders || []).filter(o => o.bonusCredited && (Number(o.bonusAmount) || 0) > 0 && (o.bonusDealerId === u.id || o.dealerId === u.id));
        const lines = credited.map(o => {
          const sub = (db.users || []).find(x => x.id === o.userId);
          const subName = sub ? (sub.name || sub.email) : (o.userName || '');
          return `${esc(subName || 'Дилер')} — ${fmtMoney(Number(o.bonusAmount) || 0)} (заказ № ${esc(o.num)})`;
        });
        const pending = pendingBonusForDealer(u.id);
        let html = lines.length ? '<div>Начислено:<br>' + lines.join('<br>') + '</div>' : '<div>Начислений пока нет.</div>';
        if (pending > 0) html += `<div style="margin-top:6px;">Ожидает начисления (после статуса «Готов»): ${fmtMoney(pending)}</div>`;
        html += '<div style="margin-top:6px;">В корзине при оформлении заказа появится кнопка «Списать бонусы» — можно списать часть суммы или пропустить и копить бонусы дальше.</div>';
        hintEl.innerHTML = html;
      }
    }
  }
  $('company-card-hint').textContent = 'Используются в КП и договорах всех веток.';
  if (canEditCompany) {
    const c = globalRequisites();
    $('company-name').value = c.name || '';
    $('company-legal').value = c.legal || '';
    $('company-inn').value = c.inn || '';
    $('company-ogrn').value = c.ogrn || '';
    $('company-address').value = c.address || '';
    $('company-phone').value = formatPhoneRu(c.phone || '');
    $('company-email').value = c.email || '';
    $('company-bank').value = c.bank || '';
  }
  if (isPartner) {
    $('partner-legal').value = u.name || '';
    $('partner-phone').value = formatPhoneRu(u.phone || '');
    $('partner-address').value = (u.requisites && u.requisites.address) || '';
    $('partner-legal').readOnly = true;
    $('partner-phone').readOnly = true;
    $('partner-address').readOnly = false;
  }
  $('app-pin-new').value = '';
  const pinSet = hasAppPin(u);
  $('app-lock-status').textContent = pinSet
    ? 'Код установлен — при входе в приложение будет запрашиваться 4-значный код.'
    : 'Код не установлен — вход в приложение без дополнительного кода.';
  $('remove-app-pin-btn').hidden = !pinSet;
  refreshBiometricUI();
  renderPushCard();
}
async function saveProfile() {
  if (!currentUser) return;
  if (!isGlobalAdmin(currentUser)) return;
  const isAsm = isAssembler(currentUser);
  const name = $('profile-name').value.trim();
  const branchReq = requisitesForUser(currentUser);
  const phone = isAsm ? (currentUser.phone || '') : formatPhoneRu($('profile-phone').value);
  const org = currentUser.org || '';
  if (!name) { toast('Укажите ФИО'); return; }
  if (!isAsm && !isValidPhoneRu(phone)) { toast('Укажите телефон в формате +7 (___) ___-__-__'); return; }
  if (!isAsm) {
    const phoneOwner = findUserByPhone(phone);
    if (phoneOwner && phoneOwner.id !== currentUser.id) { toast('Пользователь с таким телефоном уже существует'); return; }
  }
  try {
    await sbRpc('update_my_profile', { p_name: name, p_phone: phone, p_org: org });
  } catch (e) {
    console.warn('saveProfile:', e);
    toast('Не удалось сохранить профиль: ' + (e.message || e));
    return;
  }
  currentUser.name = name;
  currentUser.phone = phone;
  currentUser.org = org;
  saveDb();
  refreshHeaderUser();
  renderProfile();
  toast('Сохранено');
}
async function saveContactCard(kind) {
  if (!currentUser || kind !== 'partner') return;
  if (currentUser.role !== 'owner' || !PARTNER_ROLE_ENABLED) return;
  const address = $('partner-address').value.trim();
  try {
    await sbRpc('update_my_requisites', { p_requisites: { ...(currentUser.requisites || {}), address } });
  } catch (e) {
    console.warn('saveContactCard:', e);
    toast('Не удалось сохранить данные: ' + (e.message || e));
    return;
  }
  currentUser.requisites = { ...(currentUser.requisites || {}), address };
  saveDb();
  refreshHeaderUser();
  renderProfile();
  toast('Реквизиты партнёра сохранены');
}
async function saveMarkup() {
  if (!currentUser || ['measurer','installer','measurer_installer','assembler'].includes(currentUser.role)) return;
  const markup = Number($('profile-markup').value) || 0;
  if (isSubdealer(currentUser) && (markup < 0 || markup > SUBDEALER_MAX_OWN_MARKUP)) {
    toast('Укажите корректную наценку (0–' + SUBDEALER_MAX_OWN_MARKUP + ' %)');
    return;
  }
  if (!Number.isFinite(markup) || markup < 0 || markup > 10000) {
    toast('Укажите корректную наценку');
    return;
  }
  try {
    await sbRpc('update_my_markup', { p_markup: markup });
  } catch (e) {
    console.warn('saveMarkup:', e);
    toast('Не удалось сохранить наценку: ' + (e.message || e));
    return;
  }
  currentUser.markup = markup;
  if (isDealerActor(currentUser)) {
    const cart = getCart();
    let changed = false;
    cart.forEach(it => {
      const retail = Number(it.retailPrice);
      if (Number.isFinite(retail) && retail > 0) {
        const montage = Number(it.montage) || 0;
        it.unitPrice = (priceForUser(retail, currentUser) || 0) + montage;
        changed = true;
      }
    });
    if (changed) setCart(cart);
  }
  saveDb();
  renderPrice();
  renderCart();
  toast('Наценка сохранена');
}
async function saveCompany() {
  if (!currentUser || !isGlobalAdmin(currentUser)) return;
  const c = {
    ...(db.settings.company || {}),
    name: $('company-name').value.trim(),
    legal: $('company-legal').value.trim(),
    inn: $('company-inn').value.trim(),
    ogrn: $('company-ogrn').value.trim(),
    address: $('company-address').value.trim(),
    city: '',
    phone: formatPhoneRu($('company-phone').value),
    email: normalizeEmail($('company-email').value),
    bank: $('company-bank').value.trim(),
  };
  try {
    await sbRpc('update_company', { p_company: c });
  } catch (e) {
    console.warn('saveCompany:', e);
    toast('Не удалось сохранить реквизиты: ' + (e.message || e));
    return;
  }
  db.settings.company = c;
  saveDb();
  refreshHeaderUser();
  toast('Реквизиты сохранены');
}

async function syncMyAppLock() {
  if (!currentUser || !sbSession) return;
  try {
    await sbRpc('update_my_app_lock', {
      p_pin_salt: currentUser.appPinSalt || null,
      p_pin_hash: currentUser.appPinHash || null,
      p_biometric: currentUser.biometricCredential || null,
    });
  } catch (e) {
    console.warn('app_lock:', e);
  }
}
async function saveAppPin() {
  if (!currentUser) return;
  const pin = appPinDigits($('app-pin-new').value);
  if (pin.length !== 4) { alert('Код должен состоять из 4 цифр.'); return; }
  currentUser.appPinSalt = makeSalt();
  currentUser.appPinHash = await hashPassword(pin, currentUser.appPinSalt);
  saveDb();
  await syncMyAppLock();
  $('app-pin-new').value = '';
  renderProfile();
  toast('Код приложения сохранён');
}
function removeAppPin() {
  if (!currentUser) return;
  if (!hasAppPin(currentUser) && !currentUser.biometricCredential) return;
  if (!confirm('Удалить код приложения и отключить вход по биометрии?')) return;
  delete currentUser.appPinSalt;
  delete currentUser.appPinHash;
  delete currentUser.biometricCredential;
  saveDb();
  syncMyAppLock();
  renderProfile();
  toast('Код приложения удалён');
}
async function refreshBiometricUI() {
  if (!currentUser) return;
  const u = currentUser;
  const btn = $('biometric-btn');
  const status = $('biometric-status');
  if (!hasAppPin(u)) {
    btn.disabled = true;
    btn.textContent = 'Включить вход по биометрии';
    status.textContent = 'Сначала установите 4-значный код приложения.';
    return;
  }
  if (u.biometricCredential) {
    btn.disabled = false;
    btn.textContent = 'Отключить вход по биометрии';
    status.textContent = 'Включён вход по отпечатку / Face ID на этом устройстве.';
    return;
  }
  btn.disabled = true;
  btn.textContent = 'Включить вход по биометрии';
  status.textContent = 'Проверяем доступность биометрии…';
  const ok = await biometricAvailable();
  if (!currentUser || currentUser.id !== u.id) return;
  btn.disabled = !ok;
  status.textContent = ok
    ? 'Можно включить вход по отпечатку / Face ID на этом устройстве.'
    : 'Биометрия недоступна в этом браузере или не настроена на устройстве. Останется вход по коду.';
}
async function toggleBiometric() {
  if (!currentUser) return;
  if (!hasAppPin(currentUser)) { alert('Сначала установите 4-значный код приложения.'); return; }
  if (currentUser.biometricCredential) {
    if (!confirm('Отключить вход по биометрии на этом устройстве?')) return;
    delete currentUser.biometricCredential;
    saveDb();
    syncMyAppLock();
    renderProfile();
    toast('Вход по биометрии отключён');
    return;
  }
  authPromptBusy = true;
  try {
    const credential = await registerBiometric(currentUser);
    currentUser.biometricCredential = credential;
    saveDb();
    syncMyAppLock();
    renderProfile();
    toast('Вход по биометрии включён');
  } catch (e) {
    if (e && e.name === 'NotAllowedError') toast('Настройка биометрии отменена');
    else alert('Не удалось включить вход по биометрии: ' + (e && e.message ? e.message : e));
  } finally {
    authPromptBusy = false;
  }
}
async function changePassword() {
  if (!currentUser) return;
  const p = $('new-password').value;
  if (p.length < 6) { alert('Пароль должен быть не менее 6 символов.'); return; }
  try {
    await sbChangePassword(p);
  } catch (e) {
    console.warn('changePassword:', e);
    alert('Не удалось изменить пароль: ' + sbAuthErrorText(e));
    return;
  }
  $('new-password').value = '';
  toast('Пароль изменён');
}
async function logout() {
  stopNotificationsRealtime();
  await sbSignOut();
  currentUser = null;
  pendingUser = null;
  clearSession();
  showLoginScreen();
}

/* ============ Прочее: зарплата команды, материалы, заявки ============ */
let opsTab = 'team';
let wageCalcOpen = false;
let matStockOpen = false;
let matCostOpen = false;
const MATERIAL_CATEGORIES = [
  {
    id: 'frame_mesh',
    title: 'Рамочная сетка',
    keys: ['mosquito_profile', 'mosquito_mesh', 'mosquito_corners', 'mosquito_handles', 'mosquito_cord', 'accessories_frame'],
  },
  {
    id: 'plisse',
    title: 'Сетка плиссе · Перегородка · Мансарда',
    keys: ['profile_frame', 'profile_sash', 'profile_insert', 'mesh_plisse', 'mesh', 'fabric_50', 'fabric_blackout', 'thread_plisse', 'rivets', 'stoppers', 'magnets', 'handles', 'accessories_plisse'],
  },
  {
    id: 'jaluzi',
    title: 'Жалюзи гофре',
    keys: ['profile_sash_jaluzi', 'profile_insert', 'fabric_50_16', 'fabric_blackout_16', 'thread_jaluzi', 'rivets', 'accessories_jaluzi'],
  },
  { id: 'other', title: 'Прочие материалы', keys: [] },
];
const MATERIAL_DEFS = [
  { id: 'mat-mosquito-profile', key: 'mosquito_profile', group: 'frame_mesh', name: 'Рама', unit: 'м', wastePct: 5, locked: true },
  { id: 'mat-mosquito-mesh', key: 'mosquito_mesh', group: 'frame_mesh', name: 'Москитная сетка', unit: 'м²', wastePct: 5, locked: true },
  { id: 'mat-mosquito-corners', key: 'mosquito_corners', group: 'frame_mesh', name: 'Уголки', unit: 'шт', wastePct: 0, locked: true },
  { id: 'mat-mosquito-handles', key: 'mosquito_handles', group: 'frame_mesh', name: 'Силиконовые ручки', unit: 'шт', wastePct: 0, locked: true },
  { id: 'mat-mosquito-cord', key: 'mosquito_cord', group: 'frame_mesh', name: 'Жгут', unit: 'м', wastePct: 0, locked: true },
  { id: 'mat-accessories-frame', key: 'accessories_frame', group: 'frame_mesh', name: 'Аксессуары', unit: 'шт', wastePct: 0, locked: true },
  { id: 'mat-profile-frame', key: 'profile_frame', group: 'plisse', name: 'Рама', unit: 'м', wastePct: 5, locked: true },
  { id: 'mat-profile-sash', key: 'profile_sash', group: 'plisse', name: 'Створка', unit: 'м', wastePct: 5, locked: true },
  { id: 'mat-profile-insert', key: 'profile_insert', group: 'plisse', name: 'Вставка', unit: 'м', wastePct: 5, locked: true },
  { id: 'mat-mesh', key: 'mesh', group: 'plisse', name: 'Москитная сетка (полотно)', unit: 'м²', wastePct: 5, locked: true },
  { id: 'mat-mesh-plisse', key: 'mesh_plisse', group: 'plisse', name: 'Сетка плиссе (20 мм)', unit: 'м²', wastePct: 5, locked: true },
  { id: 'mat-fabric-50', key: 'fabric_50', group: 'plisse', name: 'Ткань 20 мм (50%)', unit: 'м²', wastePct: 5, locked: true },
  { id: 'mat-fabric-blackout', key: 'fabric_blackout', group: 'plisse', name: 'Ткань 20 мм (блэкаут)', unit: 'м²', wastePct: 5, locked: true },
  { id: 'mat-profile-sash-jaluzi', key: 'profile_sash_jaluzi', group: 'jaluzi', name: 'Створка жалюзи', unit: 'м', wastePct: 5, locked: true },
  { id: 'mat-fabric-50-16', key: 'fabric_50_16', group: 'jaluzi', name: 'Ткань 16 мм (50%)', unit: 'м²', wastePct: 5, locked: true },
  { id: 'mat-fabric-blackout-16', key: 'fabric_blackout_16', group: 'jaluzi', name: 'Ткань 16 мм (блэкаут)', unit: 'м²', wastePct: 5, locked: true },
  { id: 'mat-thread-plisse', key: 'thread_plisse', group: 'plisse', name: 'Нить для плиссе', unit: 'м', wastePct: 0, locked: true },
  { id: 'mat-thread-jaluzi', key: 'thread_jaluzi', group: 'jaluzi', name: 'Нить для жалюзи', unit: 'м', wastePct: 0, locked: true },
  { id: 'mat-rivets', key: 'rivets', group: 'plisse', name: 'Заклёпки', unit: 'шт', wastePct: 0, locked: true },
  { id: 'mat-stoppers', key: 'stoppers', group: 'plisse', name: 'Стопоры', unit: 'шт', wastePct: 0, locked: true },
  { id: 'mat-magnets', key: 'magnets', group: 'plisse', name: 'Магнитные вставки', unit: 'шт', wastePct: 0, locked: true },
  { id: 'mat-handles', key: 'handles', group: 'plisse', name: 'Ручки', unit: 'шт', wastePct: 0, locked: true },
  { id: 'mat-accessories-plisse', key: 'accessories_plisse', group: 'plisse', name: 'Аксессуары', unit: 'шт', wastePct: 0, locked: true },
  { id: 'mat-accessories-jaluzi', key: 'accessories_jaluzi', group: 'jaluzi', name: 'Аксессуары', unit: 'шт', wastePct: 0, locked: true },
];
const MATERIAL_KEYS = new Set(MATERIAL_DEFS.map(m => m.key));
const DEPRECATED_MATERIAL_KEYS = new Set(['accessories_setki', 'accessories_mosquito', 'mosquito_fasteners']);
const WAGE_CATS = [
  { key: 'mosquito', label: 'Рамочная сетка' },
  { key: 'mesh', label: 'Сетка плиссе' },
  { key: 'curtain', label: 'Жалюзи гофре' },
  { key: 'partition', label: 'Перегородка гофре' },
  { key: 'mansard', label: 'Мансарда' },
];
const DEFAULT_WAGE_RATES = {
  assembly: {
    mosquito: 0,
    mesh_single_normal: 300,
    mesh_single_low: 400,
    mesh_double_normal: 400,
    mesh_double_low: 500,
    curtain: 250,
    partition_single_normal: 300,
    partition_single_low: 400,
    partition_double_normal: 400,
    partition_double_low: 500,
    mansard_single: 300,
    mansard_combo: 400,
  },
  measurer: { mosquito: 0, mesh: 0, curtain: 0, partition: 0, mansard: 0 },
  installer: { mosquito: 0, mesh: 0, curtain: 0, partition: 0, mansard: 0 },
};
const ASSEMBLY_WAGE_GROUPS = [
  { title: 'Рамочная сетка', rows: [{ key: 'mosquito', label: 'Рамочная сетка' }] },
  { title: 'Сетка плиссе', rows: [
    { key: 'mesh_single_normal', label: 'Одностворчатая · обычный порог' },
    { key: 'mesh_single_low', label: 'Одностворчатая · низкий порог' },
    { key: 'mesh_double_normal', label: 'Двухстворчатая · обычный порог' },
    { key: 'mesh_double_low', label: 'Двухстворчатая · низкий порог' },
  ] },
  { title: 'Жалюзи гофре', rows: [{ key: 'curtain', label: '50% / блэкаут' }] },
  { title: 'Перегородка гофре', rows: [
    { key: 'partition_single_normal', label: 'Одностворчатая · обычный порог' },
    { key: 'partition_single_low', label: 'Одностворчатая · низкий порог' },
    { key: 'partition_double_normal', label: 'Двухстворчатая · обычный порог' },
    { key: 'partition_double_low', label: 'Двухстворчатая · низкий порог' },
  ] },
  { title: 'Мансарда', rows: [
    { key: 'mansard_single', label: 'Сетка или жалюзи' },
    { key: 'mansard_combo', label: 'Жалюзи + сетка (2 в 1)' },
  ] },
];
function defaultWageRates() {
  return {
    assembly: { ...DEFAULT_WAGE_RATES.assembly },
    measurer: { ...DEFAULT_WAGE_RATES.measurer },
    installer: { ...DEFAULT_WAGE_RATES.installer },
  };
}
function normalizeWageRates(raw) {
  const src = raw && typeof raw === 'object' ? raw : {};
  const out = defaultWageRates();
  ['assembly', 'measurer', 'installer'].forEach(role => {
    const r = src[role] && typeof src[role] === 'object' ? src[role] : {};
    Object.keys(out[role]).forEach(key => {
      if (r[key] === undefined || r[key] === null || r[key] === '') return;
      const n = Number(r[key]);
      if (Number.isFinite(n) && n >= 0) out[role][key] = n;
    });
  });
  return out;
}
function defaultMaterials() {
  return MATERIAL_DEFS.map(m => ({ ...m, price: 0, stock: 0 }));
}
function migrateMaterialsOld(list) {
  const next = defaultMaterials();
  const byKey = k => next.find(m => m.key === k);
  const old = {};
  (Array.isArray(list) ? list : []).forEach(m => { if (m && m.key) old[m.key] = m; });
  const setVals = (key, src, opts = {}) => {
    if (!src) return;
    const d = byKey(key);
    if (!d) return;
    if (opts.price !== false) d.price = Number(src.price) || 0;
    if (opts.stock !== false) d.stock = Number(src.stock) || 0;
    if (opts.waste !== false) d.wastePct = Number(src.wastePct) || 0;
  };
  if (old.profile) {
    setVals('profile_frame', old.profile);
    setVals('profile_sash', old.profile, { stock: false });
    setVals('profile_insert', old.inserts || old.profile, { stock: !!old.inserts });
  } else if (old.inserts) {
    setVals('profile_insert', old.inserts);
  }
  if (old.mesh) {
    setVals('mesh_plisse', old.mesh);
    setVals('mesh', old.mesh, { stock: false });
  }
  if (old.fabric) {
    setVals('fabric_50', old.fabric);
    setVals('fabric_blackout', old.fabric, { stock: false });
  }
  if (old.thread) {
    setVals('thread_plisse', old.thread);
    setVals('thread_jaluzi', old.thread, { stock: false });
  }
  if (old.accessories) {
    setVals('accessories_plisse', old.accessories);
    setVals('accessories_jaluzi', old.accessories, { stock: false });
  }
  ['rivets', 'stoppers', 'magnets', 'handles'].forEach(k => setVals(k, old[k]));
  const legacyKnown = new Set(['profile', 'mesh', 'fabric', 'thread', 'rivets', 'stoppers', 'magnets', 'handles', 'accessories', 'inserts']);
  (Array.isArray(list) ? list : []).forEach(m => {
    if (!m || !m.key || legacyKnown.has(m.key)) return;
    next.push({
      id: m.id || ('mat-' + Math.random().toString(36).slice(2, 9)),
      key: m.key,
      group: 'other',
      name: m.name || 'Материал',
      unit: m.unit || 'шт',
      price: Number(m.price) || 0,
      stock: Number(m.stock) || 0,
      wastePct: Number(m.wastePct) || 0,
    });
  });
  return next;
}
function migrateMaterials(list) {
  if (!Array.isArray(list) || !list.length) return { materials: defaultMaterials(), changed: true };
  const hasNewSchema = list.some(m => m && m.key === 'profile_frame');
  if (!hasNewSchema) return { materials: migrateMaterialsOld(list), changed: true };
  const byKey = {};
  list.forEach(m => { if (m && m.key) byKey[m.key] = m; });
  let legacyAccessoryStock = 0;
  let legacyAccessoryPrice = 0;
  let legacyAccessoryWaste = 0;
  let legacyFastener = null;
  DEPRECATED_MATERIAL_KEYS.forEach(k => {
    const old = byKey[k];
    if (!old) return;
    if (k === 'mosquito_fasteners') { legacyFastener = old; return; }
    legacyAccessoryStock += Number(old.stock) || 0;
    if (!legacyAccessoryPrice) legacyAccessoryPrice = Number(old.price) || 0;
    if (!legacyAccessoryWaste && old.wastePct !== undefined) legacyAccessoryWaste = Number(old.wastePct) || 0;
  });
  const next = MATERIAL_DEFS.map(def => {
    let old = byKey[def.key];
    if (!old && def.key === 'accessories_plisse' && legacyAccessoryStock > 0) {
      old = { price: legacyAccessoryPrice, stock: legacyAccessoryStock, wastePct: legacyAccessoryWaste };
    }
    if (def.key === 'accessories_frame' && legacyFastener) {
      const base = old || {};
      old = {
        ...base,
        stock: (Number(base.stock) || 0) + (Number(legacyFastener.stock) || 0),
        price: Number(base.price) || Number(legacyFastener.price) || 0,
        wastePct: base.wastePct !== undefined ? base.wastePct : legacyFastener.wastePct,
      };
    }
    if (!old) return { ...def, price: 0, stock: 0 };
    return {
      ...def,
      price: Number(old.price) || 0,
      stock: Number(old.stock) || 0,
      wastePct: old.wastePct !== undefined ? Number(old.wastePct) || 0 : def.wastePct,
      unit: old.unit || def.unit,
      name: def.name,
    };
  });
  let changed = next.length !== list.length;
  list.forEach(m => {
    if (!m || !m.key || MATERIAL_KEYS.has(m.key) || DEPRECATED_MATERIAL_KEYS.has(m.key)) return;
    if (!next.some(x => x.key === m.key)) {
      next.push({
        id: m.id || ('mat-' + Math.random().toString(36).slice(2, 9)),
        key: m.key,
        group: 'other',
        name: m.name || 'Материал',
        unit: m.unit || 'шт',
        price: Number(m.price) || 0,
        stock: Number(m.stock) || 0,
        wastePct: Number(m.wastePct) || 0,
      });
      changed = true;
    }
  });
  if (Array.from(DEPRECATED_MATERIAL_KEYS).some(k => byKey[k])) changed = true;
  return { materials: next, changed };
}
function opsData() {
  if (!db) return { teamPayouts: [], materials: defaultMaterials(), wageRates: defaultWageRates() };
  if (!db.settings) db.settings = { company: { ...DEFAULT_COMPANY } };
  if (!db.settings.company || typeof db.settings.company !== 'object') db.settings.company = { ...DEFAULT_COMPANY };
  const c = db.settings.company;
  if (!c.__ops || typeof c.__ops !== 'object') c.__ops = {};
  const ops = c.__ops;
  if (!Array.isArray(ops.teamPayouts)) ops.teamPayouts = [];
  const migrated = migrateMaterials(ops.materials);
  const schemaChanged = ops.materialsVersion !== 5 || migrated.changed;
  ops.materials = migrated.materials;
  ops.materialsVersion = 5;
  ops.materials.forEach(m => {
    if (!m.id) m.id = 'mat-' + Math.random().toString(36).slice(2, 9);
    if (!m.key) m.key = m.id;
    if (!m.group) m.group = MATERIAL_KEYS.has(m.key) ? (MATERIAL_DEFS.find(d => d.key === m.key) || {}).group || 'other' : 'other';
    if (!m.name) m.name = m.key;
    m.price = Number(m.price) || 0;
    m.stock = Number(m.stock) || 0;
    m.wastePct = Number(m.wastePct) || 0;
    if (!m.unit) m.unit = 'шт';
  });
  const wageRates = normalizeWageRates(ops.wageRates);
  const wageChanged = ops.wageRatesVersion !== 1 || JSON.stringify(ops.wageRates || null) !== JSON.stringify(wageRates);
  ops.wageRates = wageRates;
  ops.wageRatesVersion = 1;
  if (schemaChanged || wageChanged) {
    try { saveDb(); } catch (e) {}
    if (sbSession && currentUser && isGlobalAdmin(currentUser)) {
      setTimeout(() => { saveOpsData(true); }, 0);
    }
  }
  return ops;
}
async function saveOpsData(silent) {
  saveDb();
  if (!sbSession || !currentUser || !isGlobalAdmin(currentUser)) return true;
  try {
    await sbRpc('update_company', { p_company: db.settings.company });
    return true;
  } catch (e) {
    console.warn('saveOpsData:', e);
    if (!silent) toast('Не удалось сохранить: ' + (e.message || e));
    return false;
  }
}
async function refreshOpsFromCloud() {
  if (!currentUser || !isGlobalAdmin(currentUser) || !sbSession) return;
  try {
    const rows = await sbRequest('/rest/v1/company_requisites?select=*&id=eq.1');
    const data = Array.isArray(rows) && rows[0] && rows[0].data;
    if (data && typeof data === 'object' && data.__ops && typeof data.__ops === 'object') {
      if (!db.settings) db.settings = { company: { ...DEFAULT_COMPANY } };
      if (!db.settings.company) db.settings.company = { ...DEFAULT_COMPANY };
      db.settings.company.__ops = data.__ops;
      saveDb();
    }
  } catch (e) { console.warn('refreshOpsFromCloud:', e); }
}

/* --- Зарплата команды --- */
function teamMemberUsers() {
  if (!currentUser || !isGlobalAdmin(currentUser)) return [];
  const roles = ['measurer', 'installer', 'measurer_installer', 'assembler'];
  const users = db && Array.isArray(db.users) ? db.users : [];
  const superOwner = users.find(u => u.role === 'superowner') || null;
  const superAdminIds = users.filter(u => u.role === 'superadmin').map(u => u.id);
  const branchRoot = superOwner ? superOwner.id : currentUser.id;
  const allowedOwners = new Set([branchRoot, currentUser.id, ...superAdminIds].filter(Boolean));
  const roleOrder = { measurer: 0, installer: 1, assembler: 2, measurer_installer: 1 };
  return users.filter(u => roles.includes(u.role) && (
    !u.ownerId ||
    allowedOwners.has(u.ownerId) ||
    (u.parentId && allowedOwners.has(u.parentId))
  )).sort((a, b) => {
    const d = (roleOrder[a.role] ?? 9) - (roleOrder[b.role] ?? 9);
    if (d) return d;
    return String(a.name || a.email || '').localeCompare(String(b.name || b.email || ''), 'ru');
  });
}
function teamEarnedEntries(user) {
  const list = [];
  (db.orders || []).forEach(o => {
    (o.items || []).forEach(it => {
      if (!it || it.assemblerId !== user.id) return;
      if ((it.assemblyStatus || 'pending') !== 'done') return;
      const qty = Number(it.qty) || 1;
      const wage = Number(it.assemblyPrice) > 0 ? Number(it.assemblyPrice) : assemblyWageForItem(it);
      const amount = Math.round(wage * qty);
      if (amount <= 0) return;
      list.push({ orderId: o.id, num: o.num, createdAt: o.createdAt, amount });
    });
  });
  return list;
}
function teamEarnedSince(entries, days) {
  const from = Date.now() - days * 24 * 3600 * 1000;
  return entries.reduce((s, e) => {
    const t = new Date(e.createdAt).getTime();
    return (Number.isFinite(t) && t >= from) ? s + e.amount : s;
  }, 0);
}
function teamPaidFor(userId) {
  return opsData().teamPayouts.filter(p => p.userId === userId).reduce((s, p) => s + (Number(p.amount) || 0), 0);
}
function teamBalanceFor(user) {
  const entries = teamEarnedEntries(user);
  const total = entries.reduce((s, e) => s + e.amount, 0);
  return Math.max(0, Math.round(total - teamPaidFor(user.id)));
}
async function payTeamMember(userId, amount, all) {
  if (!currentUser || !isGlobalAdmin(currentUser)) return;
  const u = (db.users || []).find(x => x.id === userId);
  if (!u) return;
  const balance = teamBalanceFor(u);
  if (balance <= 0) { toast('К выплате пока нет суммы'); return; }
  const pay = all ? balance : Math.round(Number(String(amount == null ? '' : amount).replace(',', '.')) || 0);
  if (!Number.isFinite(pay) || pay <= 0) { toast('Укажите сумму выплаты'); return; }
  if (pay > balance) { toast('Сумма больше остатка: ' + fmtMoney(balance)); return; }
  const ops = opsData();
  ops.teamPayouts.push({ id: 'pay-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 5), userId, amount: pay, createdAt: new Date().toISOString(), by: currentUser ? currentUser.id : '' });
  const ok = await saveOpsData();
  renderOps();
  if (ok) toast('Выплата ' + fmtMoney(pay) + ' записана');
}
function renderWageCalcBlock() {
  const wr = opsData().wageRates || defaultWageRates();
  const rowHtml = (role, key, label, value) => `<label class="wage-row"><span class="wage-name">${esc(label)}</span><input class="mat-input wage-input" type="number" inputmode="decimal" min="0" step="1" data-wage-role="${esc(role)}" data-wage-key="${esc(key)}" value="${Number(value) > 0 ? esc(Math.round(Number(value))) : ''}" aria-label="${esc(role + ' ' + label)}"></label>`;
  const roleBlock = (role, title) => `<div class="wage-block"><h3>${esc(title)}</h3><div class="wage-rows">${WAGE_CATS.map(c => rowHtml(role, c.key, c.label, (wr[role] || {})[c.key])).join('')}</div></div>`;
  const assemblyHtml = ASSEMBLY_WAGE_GROUPS.map(group => `<div class="wage-subgroup"><div class="wage-group-title">${esc(group.title)}</div><div class="wage-rows">${group.rows.map(r => rowHtml('assembly', r.key, r.label, (wr.assembly || {})[r.key])).join('')}</div></div>`).join('');
  return `<div class="card" id="wage-calc-card">
    <button type="button" class="wage-calc-toggle" data-wage-calc-toggle aria-expanded="${wageCalcOpen ? 'true' : 'false'}">
      <span>Расчёт</span><span class="wage-calc-arrow">${wageCalcOpen ? '▴' : '▾'}</span>
    </button>
    <div class="wage-calc-body"${wageCalcOpen ? '' : ' hidden'}>
      <div class="hint" style="margin:6px 0 8px;">Ставки зарплаты: рубли за м². Замерщик/Монтажник считается по ставкам замерщика и монтажника — отдельной таблицы для него нет.</div>
      ${roleBlock('measurer', 'Замерщик')}
      ${roleBlock('installer', 'Монтажник')}
      <div class="wage-block"><h3>Сборщик</h3>${assemblyHtml}</div>
    </div>
  </div>`;
}
function renderOpsTeam() {
  const calcHtml = renderWageCalcBlock();
  const members = teamMemberUsers();
  if (!members.length) {
    return calcHtml + '<div class="card"><h2>Зарплата команды</h2><div class="empty">В ветке владельца пока нет замерщиков, монтажников или сборщиков.</div></div>';
  }
  const ops = opsData();
  const cards = members.map(u => {
    const entries = teamEarnedEntries(u);
    const total = entries.reduce((s, e) => s + e.amount, 0);
    const week = teamEarnedSince(entries, 7);
    const month = teamEarnedSince(entries, 30);
    const half = teamEarnedSince(entries, 183);
    const year = teamEarnedSince(entries, 365);
    const paid = teamPaidFor(u.id);
    const balance = Math.max(0, Math.round(total - paid));
    const payouts = ops.teamPayouts.filter(p => p.userId === u.id).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    const historyHtml = payouts.length
      ? `<details><summary style="cursor:pointer;font-size:12px;color:var(--muted);">История выплат (${payouts.length})</summary><div class="ops-history" style="margin-top:6px;">${payouts.map(p => `<div>${esc(fmtDateTime(p.createdAt))} — <b>${fmtMoney(p.amount)}</b></div>`).join('')}</div></details>`
      : '';
    const roleLabel = roleLabelFor(u.role, currentUser);
    return `<div class="ops-member" data-team-member="${esc(u.id)}">
      <div class="ops-member-head">
        <div>
          <div class="ops-member-name">${esc(u.name || u.email || 'Без имени')}</div>
          <div class="meta" style="font-size:12px;color:var(--muted);margin-top:3px;">${esc([u.phone, u.email].filter(Boolean).join(' · '))}</div>
        </div>
        <span class="ops-badge">${esc(roleLabel)}</span>
      </div>
      <div class="ops-stats">
        <div class="ops-stat"><div class="k">За 7 дней</div><div class="v">${fmtMoney(week)}</div></div>
        <div class="ops-stat"><div class="k">За 30 дней</div><div class="v">${fmtMoney(month)}</div></div>
        <div class="ops-stat"><div class="k">За 6 мес.</div><div class="v">${fmtMoney(half)}</div></div>
        <div class="ops-stat"><div class="k">За год</div><div class="v">${fmtMoney(year)}</div></div>
        <div class="ops-stat"><div class="k">Всего заработано</div><div class="v">${fmtMoney(total)}</div></div>
        <div class="ops-stat"><div class="k">Выплачено</div><div class="v">${fmtMoney(paid)}</div></div>
        <div class="ops-stat" style="grid-column:1/-1;background:#fff4e5;"><div class="k">К выплате (остаток)</div><div class="v" style="color:var(--orange,#f57c00);">${fmtMoney(balance)}</div></div>
      </div>
      <div class="ops-pay-row">
        <input type="number" inputmode="decimal" min="0" step="1" placeholder="Сумма (аванс)" data-team-amount="${esc(u.id)}">
        <button class="btn small" data-team-pay="${esc(u.id)}">Оплачено</button>
        <button class="btn small secondary" data-team-payall="${esc(u.id)}">Всё</button>
      </div>
      ${historyHtml}
    </div>`;
  }).join('');
  return calcHtml + `<div class="card"><h2>Зарплата команды</h2><div class="hint" style="margin-bottom:10px;">Замерщики, монтажники и сборщики ветки владельца. В сумму входят выполненные изделия (статус «Собрано»). «Оплачено» — частичная выплата (аванс), «Всё» — выплатить весь остаток и сбросить счётчик в 0.</div></div>
    <div style="display:flex;flex-direction:column;gap:10px;">${cards}</div>`;
}

/* --- Материалы: расчёт по карте раскроя --- */
const MATCUT_GEO_DEFAULT = { frameHeight: 50, frameWidth: 30, sash: 52, meshHeight: 25, meshInsert: 55, profileHeight: 50, threadExtra: 200 };
const MATCUT_GEO_LOW = { frameHeight: 52, sash: 42, meshHeight: 15 };
const MATCUT_ALLOWED_LOW = new Set(['setka_single', 'setka_double', 'partition_single', 'partition_double']);
const MATCUT_MESH_TYPES = new Set(['setka_single', 'setka_double', 'partition_single', 'partition_double', 'mansarda']);
const MATCUT_SHUTTER_TYPES = new Set(['shutters_uyut_50', 'shutters_uyut_blackout']);
function mcLayout(cfg) {
  const t = cfg.type;
  if (t === 'mansarda') return 'mansard';
  if (t === 'setka_double' || t === 'partition_double') return 'fromCenter';
  if (cfg.openingDirection === 'up' || cfg.openingDirection === 'down') return 'up';
  return 'single';
}
function mcEffectiveDims(cfg) {
  const w = parseInt(cfg.widthMm, 10);
  const h = parseInt(cfg.heightMm, 10);
  const swap = ['up', 'mansard'].includes(mcLayout(cfg));
  return swap ? [h, w] : [w, h];
}
function mcThreadBucket(cfg) {
  const [, eH] = mcEffectiveDims(cfg);
  if (eH <= 600) return 2;
  if (eH <= 1500) return 4;
  if (eH <= 2200) return 6;
  return 8;
}
function mcFillKind(cfg) {
  const t = cfg.type;
  if (['partition_single', 'partition_double', 'bath_screen'].includes(t)) return 'fabric';
  if (t === 'mansarda') {
    if (cfg.combined) return 'fabric';
    if (cfg.fillLeft === 'mesh' || cfg.fillRight === 'mesh') {
      if (cfg.fillLeft === 'fabric' || cfg.fillRight === 'fabric') return 'fabric';
      return 'mesh';
    }
    return cfg.meshType ? 'fabric' : 'mesh';
  }
  return 'mesh';
}
function mcFabricHeight(cfg) {
  const [, eH] = mcEffectiveDims(cfg);
  const geo = { ...MATCUT_GEO_DEFAULT };
  const lowThreshold = !!cfg.lowerThreshold && MATCUT_ALLOWED_LOW.has(cfg.type);
  if (lowThreshold) Object.assign(geo, MATCUT_GEO_LOW);
  const t = cfg.type;
  const deductThree = t === 'partition_single' || t === 'partition_double' || t === 'bath_screen' || t === 'mansarda';
  const kind = mcFillKind(cfg);
  return eH - geo.meshHeight - ((deductThree && kind === 'fabric') ? 3 : 0);
}
function mcThreadSpacingMm(cfg) {
  const fabricHeight = mcFabricHeight(cfg);
  const count = mcThreadBucket(cfg);
  if (count <= 1) return fabricHeight - 100;
  return Math.ceil((fabricHeight - 100) / (count - 1));
}
function mcFillStep(kind) { return kind === 'fabric' ? 9.6 : 21; }
function mcComboSideWaves(cfg, kind) {
  const [eW] = mcEffectiveDims(cfg);
  return Math.max(1, Math.ceil(eW / mcFillStep(kind)));
}
function mcFabricWaves(cfg) {
  const [eW] = mcEffectiveDims(cfg);
  const kind = mcFillKind(cfg);
  const sides = mcLayout(cfg) === 'fromCenter' ? 2 : 1;
  return Math.max(1, Math.ceil((eW / mcFillStep(kind)) / sides));
}
function mcKnobRow(cfg) {
  const handle = cfg.handle || 'none';
  if (handle === 'none') return null;
  const layout = mcLayout(cfg);
  let count = (layout === 'fromCenter' || layout === 'mansard') ? 2 : 1;
  if (cfg.handleSide === 'both') count *= 2;
  return { name: 'Ручка', qty: count, unit: 'шт' };
}
function mcCurtainGeometry(cfg) {
  const w = parseInt(cfg.widthMm, 10);
  const h = parseInt(cfg.heightMm, 10);
  const t = cfg.type;
  const step = t === 'shutters_uyut_blackout' ? 7.7 : 9;
  let threadPerUnit;
  if (w <= 600) threadPerUnit = 2 * (2 * w + h) + 100;
  else if (w <= 800) threadPerUnit = 3 * w + 2 * h + 100;
  else threadPerUnit = 3.5 * w + 2 * h + 100;
  const waveCount = Math.ceil(h / step);
  let rivetCount;
  if (w <= 600) rivetCount = 4;
  else if (w <= 800) rivetCount = 6;
  else rivetCount = 8;
  return { frameMm: 2 * (w - 10), step, waveCount, fabricAreaMm2: (w - 2) * 10 * waveCount, insertMm: 2 * (w - 2), threadPerUnitMm: threadPerUnit, threadCount: 2, rivetCount };
}
function mcFrameMeshRoll(w, h) {
  const add = 20;
  const candidates = [];
  for (const rollMm of [1400, 1600]) {
    if (h <= rollMm) candidates.push({ rollMm, cutMm: w + add, orientation: 'height-across' });
    if (w <= rollMm) candidates.push({ rollMm, cutMm: h + add, orientation: 'width-across' });
  }
  if (!candidates.length) return null;
  candidates.sort((a, b) => (a.rollMm * a.cutMm) - (b.rollMm * b.cutMm) || a.rollMm - b.rollMm || a.cutMm - b.cutMm);
  return candidates[0];
}
function mcMansardExtra(variantName) {
  const vn = String(variantName || '');
  if (/2\s*в\s*1|2в1/i.test(vn)) return { meshType: 'antipyl', combined: true, fillLeft: 'mesh', fillRight: 'fabric', fabricColorRight: 'white' };
  if (/москит/i.test(vn)) return { meshType: 'standard', fillLeft: 'mesh', fillRight: 'mesh' };
  return { meshType: 'standard', fillLeft: 'fabric', fillRight: 'fabric', fabricType: 'semi_transparent', fabricColor: 'white', fabricTypeRight: 'semi_transparent', fabricColorRight: 'white' };
}
function mcDirectionFromLabel(label, fallback) {
  const s = String(label || '');
  if (s.includes('От центра')) return 'center';
  if (s.includes('Влево')) return 'left';
  if (s.includes('Вправо')) return 'right';
  if (s.includes('Снизу-вверх')) return 'mansarda';
  if (s.includes('Сверху вниз')) return 'up';
  if (s.includes('Вверх и вниз')) return 'up';
  if (s.includes('Вниз')) return 'up';
  if (s.includes('Вверх')) return 'up';
  return fallback || 'left';
}
function mcHandleSashConfig(item) {
  if (!item) return { handle: 'none' };
  let handleVal = item.handleValue;
  let sashVal = item.sashValue;
  const handleSource = item.handleLabel || (String(item.details || '').match(/ручка:\s*([^·]+)/) || [])[1] || '';
  const sashSource = item.sashLabel || (String(item.details || '').match(/створка:\s*([^·]+)/) || [])[1] || '';
  if (!handleVal) {
    if (/с\s+лицевой/i.test(handleSource)) handleVal = 'front';
    else if (/с\s+обратной/i.test(handleSource)) handleVal = 'back';
    else if (/с двух сторон|спереди/i.test(handleSource) || /Ручк/i.test(handleSource)) handleVal = 'both_handles';
    else if (/Выемк/i.test(handleSource) || /Нет/i.test(handleSource)) handleVal = 'none';
  }
  if (!sashVal) {
    if (/с\s+лицевой/i.test(sashSource)) sashVal = 'front';
    else if (/с\s+обратной/i.test(sashSource)) sashVal = 'back';
    else if (/с двух сторон/i.test(sashSource)) sashVal = 'both';
  }
  const cfg = { handle: 'none' };
  if (handleVal === 'front') { cfg.handle = 'metal'; cfg.handleSide = 'mount'; }
  else if (handleVal === 'back') { cfg.handle = 'metal'; cfg.handleSide = 'opposite'; }
  else if (handleVal === 'both_handles' || handleVal === 'both') { cfg.handle = 'metal'; cfg.handleSide = 'both'; }
  if (sashVal === 'front') cfg.holeType = 'fromTheSideOfTheMount';
  else if (sashVal === 'back') cfg.holeType = 'fromTheOppositeSideOfTheMount';
  else if (sashVal === 'both') cfg.holeType = 'fromTheSideOfTheMount';
  return cfg;
}
function mcConfigForItem(item) {
  if (!item) return null;
  if (item.cutConfig && item.cutConfig.type) return item.cutConfig;
  const cat = item.catId || '';
  const variantName = item.variantName || '';
  const details = item.details || '';
  const widthMm = Math.round(Number(item.width) || 0);
  const heightMm = Math.round(Number(item.height) || 0);
  const base = { widthMm, heightMm, quantity: 1, profileColor: item.profileColor || 'Белый', packaging: 'cardboard' };
  const handleCfg = mcHandleSashConfig(item);
  if (cat === 'mosquito') {
    const meshSource = item.fabricName || details;
    const meshType = /Антипыль/i.test(meshSource) ? 'antipyl' : (/Премиум|Антимошка/i.test(meshSource) ? 'antimosquito' : 'standard');
    return { ...base, type: 'frame_mesh', meshType };
  }
  if (cat === 'mesh') {
    const isDouble = /Двух/i.test(variantName);
    const meshSource = item.fabricName || details;
    const meshType = /Антипыль/i.test(meshSource) ? 'antipyl' : (/Евро/i.test(meshSource) ? 'euro' : 'standard');
    const dir = isDouble ? 'center' : mcDirectionFromLabel(item.directionName, item.directionValue || 'left');
    return { ...base, type: isDouble ? 'setka_double' : 'setka_single', meshType, openingDirection: dir, lowerThreshold: !!item.lowerThreshold, ...handleCfg };
  }
  if (cat === 'curtain') {
    return { ...base, type: /Блэкаут/i.test(variantName) ? 'shutters_uyut_blackout' : 'shutters_uyut_50', openingDirection: 'up', handle: 'none' };
  }
  if (cat === 'partition') {
    const isDouble = /Двух/i.test(variantName);
    const dir = isDouble ? 'center' : mcDirectionFromLabel(item.directionName, item.directionValue || 'left');
    return { ...base, type: isDouble ? 'partition_double' : 'partition_single', openingDirection: dir, lowerThreshold: !!item.lowerThreshold, ...handleCfg };
  }
  if (cat === 'mansard') {
    return { ...base, type: 'mansarda', openingDirection: 'mansarda', ...mcMansardExtra(variantName), ...handleCfg };
  }
  return null;
}
function mcUsageForConfig(cfg) {
  const u = {
    profile_frame: 0, profile_sash: 0, profile_insert: 0,
    mesh: 0, mesh_plisse: 0, fabric_50: 0, fabric_blackout: 0,
    fabric_50_16: 0, fabric_blackout_16: 0,
    profile_sash_jaluzi: 0,
    mosquito_profile: 0, mosquito_mesh: 0, mosquito_corners: 0,
    mosquito_handles: 0, mosquito_cord: 0,
    thread_plisse: 0, thread_jaluzi: 0,
    rivets: 0, stoppers: 0, magnets: 0, handles: 0,
    accessories_frame: 0, accessories_plisse: 0, accessories_jaluzi: 0,
  };
  if (!cfg) return u;
  const t = cfg.type;
  const w = parseInt(cfg.widthMm, 10);
  const h = parseInt(cfg.heightMm, 10);
  if (t === 'frame_mesh') {
    const profileMm = Math.max(0, (w - 70) * 2 + (h - 70) * 2);
    u.mosquito_profile += profileMm / 1000;
    const roll = mcFrameMeshRoll(w, h);
    if (roll) u.mosquito_mesh += (roll.rollMm / 1000) * (roll.cutMm / 1000);
    u.mosquito_cord += Math.max(0, 2 * ((w - 40) + (h - 40))) / 1000;
    u.mosquito_corners += 4;
    u.mosquito_handles += 2;
    u.accessories_frame += 1;
    return u;
  }
  if (MATCUT_SHUTTER_TYPES.has(t)) {
    const geo = mcCurtainGeometry(cfg);
    u.profile_sash_jaluzi += geo.frameMm / 1000;
    u.profile_insert += geo.insertMm / 1000;
    if (t === 'shutters_uyut_blackout') u.fabric_blackout_16 += geo.fabricAreaMm2 / 1e6;
    else u.fabric_50_16 += geo.fabricAreaMm2 / 1e6;
    u.thread_jaluzi += (Math.floor(geo.threadPerUnitMm) * geo.threadCount) / 1000;
    u.rivets += geo.rivetCount;
    u.accessories_jaluzi += 1;
    return u;
  }
  if (!MATCUT_MESH_TYPES.has(t) && t !== 'bath_screen') return u;
  const layout = mcLayout(cfg);
  const fromCenter = layout === 'fromCenter';
  const twoSides = layout === 'fromCenter' || layout === 'mansard';
  const swap = layout === 'up' || layout === 'mansard';
  const [eW, eH] = mcEffectiveDims(cfg);
  const lowThreshold = !!cfg.lowerThreshold && MATCUT_ALLOWED_LOW.has(t);
  const geo = { ...MATCUT_GEO_DEFAULT };
  if (lowThreshold) Object.assign(geo, MATCUT_GEO_LOW);
  let frameVDim, frameHDim, profileDim;
  if (swap) { frameVDim = geo.frameWidth; frameHDim = geo.frameHeight; profileDim = geo.frameWidth; }
  else { frameVDim = geo.frameHeight; frameHDim = geo.frameWidth; profileDim = geo.profileHeight; }
  const heightInsertQty = fromCenter ? 0 : (swap ? 2 : 1);
  const isPartitionLike = ['partition_single', 'partition_double', 'bath_screen'].includes(t);
  const isSetka = t === 'setka_single' || t === 'setka_double';
  const isMansard = t === 'mansarda';
  const deductFabricHeight = isPartitionLike || isMansard;
  const leftKind = isPartitionLike ? 'fabric' : (cfg.fillLeft === 'fabric' ? 'fabric' : (cfg.fillLeft === 'mesh' ? 'mesh' : (isMansard && !cfg.meshType ? 'fabric' : 'mesh')));
  const rightKind = cfg.fillRight === 'mesh' ? 'mesh' : (cfg.fillRight === 'fabric' ? 'fabric' : 'mesh');
  const heightForKind = kind => eH - geo.meshHeight - ((deductFabricHeight && kind === 'fabric') ? 3 : 0);
  const sashCount = twoSides ? 2 : 1;
  const sashSize = eH - geo.sash - 1;
  u.profile_frame += ((h - frameVDim) * 2 + (w - frameHDim) * (lowThreshold ? 1 : 2)) / 1000;
  if (lowThreshold) u.profile_frame += w / 1000;
  u.profile_sash += (sashSize * sashCount) / 1000;
  u.profile_insert += ((w - frameHDim) * ((swap || lowThreshold) ? 1 : 2)) / 1000;
  if (heightInsertQty > 0) u.profile_insert += ((h - profileDim) * heightInsertQty) / 1000;
  u.profile_insert += ((eH - geo.meshInsert) * (twoSides ? 4 : 2)) / 1000;
  const combinedEffective = !!cfg.combined && twoSides;
  const materialKeyFor = kind => {
    if (kind === 'fabric') return isPartitionLike ? 'fabric_blackout' : 'fabric_50';
    return isSetka ? 'mesh_plisse' : 'mesh';
  };
  const addFill = (kind, area) => {
    const key = materialKeyFor(kind);
    u[key] += area;
  };
  if (combinedEffective) {
    addFill(leftKind, heightForKind(leftKind) * mcComboSideWaves(cfg, leftKind) * mcFillStep(leftKind) / 1e6);
    addFill(rightKind, heightForKind(rightKind) * mcComboSideWaves(cfg, rightKind) * mcFillStep(rightKind) / 1e6);
  } else {
    addFill(leftKind, heightForKind(leftKind) * mcFabricWaves(cfg) * mcFillStep(leftKind) * (fromCenter ? 2 : 1) / 1e6);
  }
  const perSashThreads = mcThreadBucket(cfg);
  const totalThreads = perSashThreads * sashCount;
  const spacing = mcThreadSpacingMm(cfg);
  const threadBase = eW + eH + geo.threadExtra;
  if (spacing < 300 || perSashThreads <= 2) {
    u.thread_plisse += (threadBase * totalThreads) / 1000;
  } else {
    const layers = Math.floor(perSashThreads / 2);
    for (let k = 0; k < layers; k++) {
      const qty = 2 * sashCount;
      u.thread_plisse += ((threadBase - 300 * k) * qty) / 1000;
    }
    if (perSashThreads % 2 === 1) {
      const k = layers;
      u.thread_plisse += ((threadBase - 300 * k) * sashCount) / 1000;
    }
  }
  u.rivets += totalThreads;
  u.stoppers += totalThreads;
  let addMagnetic;
  if (t === 'partition_single' || t === 'partition_double') addMagnetic = true;
  else {
    const magnetic = cfg.magneticInsert;
    if (magnetic != null) addMagnetic = !!magnetic;
    else addMagnetic = twoSides;
  }
  if (addMagnetic) u.magnets += 2;
  u.accessories_plisse += twoSides ? 2 : 1;
  const knob = mcKnobRow(cfg);
  if (knob) u.handles += Number(knob.qty) || 0;
  return u;
}
function aggregateMaterialUsage() {
  const totals = {};
  const orders = currentUser ? visibleOrdersForUser(currentUser) : [];
  orders.forEach(o => {
    (o.items || []).forEach(it => {
      const cfg = mcConfigForItem(it);
      if (!cfg) return;
      const u = mcUsageForConfig(cfg);
      const mult = Math.max(1, Math.round(Number(it.qty) || 1));
      Object.keys(u).forEach(k => { if (u[k]) totals[k] = (totals[k] || 0) + u[k] * mult; });
    });
  });
  return totals;
}
function fmtQty(n) {
  const v = Math.round((Number(n) || 0) * 100) / 100;
  return v.toLocaleString('ru-RU', { maximumFractionDigits: 2 });
}
function matStats(m, usageMap) {
  const usage = Number(usageMap[m.key]) || 0;
  const stock = Number(m.stock) || 0;
  const wastePct = Math.max(0, Number(m.wastePct) || 0);
  const waste = usage * wastePct / 100;
  const remainder = stock - usage - waste;
  const price = Math.max(0, Number(m.price) || 0);
  return { usage, stock, wastePct, waste, remainder, price, stockCost: stock * price, usageCost: usage * price, wasteCost: waste * price, remainderCost: remainder * price };
}
function renderMaterialsPane(mode) {
  const usageMap = aggregateMaterialUsage();
  const ops = opsData();
  const byKey = {};
  ops.materials.forEach(m => { byKey[m.key] = m; });
  const custom = ops.materials.filter(m => !MATERIAL_KEYS.has(m.key));
  const totals = { stockCost: 0, usageCost: 0, wasteCost: 0, remainderCost: 0 };
  const countedTotals = new Set();
  const rowHtmlFor = m => {
    const st = matStats(m, usageMap);
    if (!countedTotals.has(m.key)) {
      countedTotals.add(m.key);
      totals.stockCost += st.stockCost;
      totals.usageCost += st.usageCost;
      totals.wasteCost += st.wasteCost;
      totals.remainderCost += st.remainderCost;
    }
    const remStyle = st.remainder < 0 ? ' style="color:#b3261e;"' : '';
    const summary = mode === 'cost'
      ? `Наличие: <b>${fmtMoney(st.stockCost)}</b> · Расход: <b>${fmtMoney(st.usageCost)}</b> · Мусор: <b>${fmtMoney(st.wasteCost)}</b> · Остаток: <b${st.remainderCost < 0 ? ' style="color:#b3261e;"' : ''}>${fmtMoney(st.remainderCost)}</b>`
      : `Расход: <b>${fmtQty(st.usage)} ${esc(m.unit)}</b> · Мусор: <b>${fmtQty(st.waste)} ${esc(m.unit)}</b> · Остаток: <b${remStyle}>${fmtQty(st.remainder)} ${esc(m.unit)}</b>${st.remainder < 0 ? ' — <span style="color:#b3261e;">недостача</span>' : ''}`;
    const del = !MATERIAL_KEYS.has(m.key)
      ? `<button type="button" class="mat-del" data-mat-del="${esc(m.id)}" title="Удалить материал" aria-label="Удалить материал">×</button>`
      : '';
    return `<div class="mat-row" data-mat-card="${esc(m.id)}">
        <div class="mat-name"><span class="mat-name-text">${esc(m.name)}</span><span class="mat-unit">${esc(m.unit)}</span>${del}</div>
        <input class="mat-input" type="number" inputmode="decimal" min="0" step="0.01" data-mat-id="${esc(m.id)}" data-mat-field="stock" value="${esc(m.stock)}" aria-label="Наличие ${esc(m.name)}">
        <input class="mat-input" type="number" inputmode="decimal" min="0" step="1" data-mat-id="${esc(m.id)}" data-mat-field="price" value="${esc(m.price)}" aria-label="Цена ${esc(m.name)}">
        <input class="mat-input" type="number" inputmode="decimal" min="0" max="100" step="0.5" data-mat-id="${esc(m.id)}" data-mat-field="wastePct" value="${esc(m.wastePct)}" aria-label="Мусор ${esc(m.name)}">
        <div class="mat-calc">${summary}</div>
      </div>`;
  };
  const groupsHtml = MATERIAL_CATEGORIES.map(cat => {
    const items = cat.id === 'other' ? custom : cat.keys.map(k => byKey[k]).filter(Boolean);
    if (!items.length) return '';
    const rowsHtml = items.map(rowHtmlFor).join('');
    return `<div class="mat-group mat-cat-group" data-mat-category="${esc(cat.id)}">${cat.title ? `<div class="mat-cat-title">${esc(cat.title)}</div>` : ''}${rowsHtml}</div>`;
  }).join('');
  const table = `<div class="card mat-table-card"><div class="mat-table">
    <div class="mat-head"><span>Материал</span><span>Наличие</span><span>Цена, ₽</span><span>Мусор, %</span></div>
    ${groupsHtml || '<div class="empty">Материалов нет.</div>'}
  </div></div>`;
  const open = mode === 'stock' ? matStockOpen : matCostOpen;
  const title = mode === 'stock' ? 'Наличие материалов' : 'Стоимость материалов';
  const hint = mode === 'stock'
    ? 'Наличие, цена и мусор — общие для обеих вкладок. Остаток считается по картам раскроя.'
    : 'Структура и поля те же, что в наличии. Стоимость считается по наличию, расходу, мусору и остатку.';
  const headCard = `<div class="card">
    <button type="button" class="wage-calc-toggle" data-mats-toggle="${mode}" aria-expanded="${open ? 'true' : 'false'}" aria-controls="mats-body-${mode}">
      <span>${title}</span><span class="wage-calc-arrow">${open ? '▴' : '▾'}</span>
    </button>
    <div class="hint" style="margin:6px 0 0;">${hint}</div>
  </div>`;
  if (mode === 'stock') {
    return `${headCard}
      <div class="mats-collapse" id="mats-body-stock"${matStockOpen ? '' : ' hidden'}>
      ${table}
      <div class="card" style="margin-top:10px;">
        <h3 style="margin:0 0 8px;">Добавить материал</h3>
        <div class="field"><label for="new-mat-name">Название</label><input type="text" id="new-mat-name" autocomplete="off" placeholder="Например, саморезы"></div>
        <div class="field-row">
          <div class="field"><label for="new-mat-unit">Ед. изм.</label><input type="text" id="new-mat-unit" autocomplete="off" placeholder="шт / м / м²"></div>
          <div class="field"><label for="new-mat-price">Цена</label><input class="mat-input" type="number" id="new-mat-price" inputmode="decimal" min="0" step="1" value="0"></div>
        </div>
        <div class="field-row">
          <div class="field"><label for="new-mat-stock">Наличие</label><input class="mat-input" type="number" id="new-mat-stock" inputmode="decimal" min="0" step="0.01" value="0"></div>
          <div class="field"><label for="new-mat-waste">Мусор, %</label><input class="mat-input" type="number" id="new-mat-waste" inputmode="decimal" min="0" max="100" step="0.5" value="0"></div>
        </div>
        <button class="btn small" id="ops-add-mat-btn">Добавить материал</button>
      </div>
      </div>`;
  }
  return `${headCard}
    <div class="mats-collapse" id="mats-body-cost"${matCostOpen ? '' : ' hidden'}>
    ${table}
    <div class="mat-total" style="margin-top:10px;">
      <div>Стоимость наличия: ${fmtMoney(totals.stockCost)}</div>
      <div>Расход по картам: ${fmtMoney(totals.usageCost)} · мусор: ${fmtMoney(totals.wasteCost)}</div>
      <div>Стоимость остатка: ${fmtMoney(totals.remainderCost)}</div>
    </div>
    </div>`;
}
function renderOps() {
  if (!currentUser || !isGlobalAdmin(currentUser)) return;
  const pane = $('ops-content');
  if (!pane) return;
  if (!['team', 'stock', 'cost'].includes(opsTab)) opsTab = 'team';
  document.querySelectorAll('#ops-subtabs [data-ops-tab]').forEach(b => b.classList.toggle('active', b.dataset.opsTab === opsTab));
  if (opsTab === 'stock') pane.innerHTML = renderMaterialsPane('stock');
  else if (opsTab === 'cost') pane.innerHTML = renderMaterialsPane('cost');
  else pane.innerHTML = renderOpsTeam();
}

/* ============ Навигация ============ */
function switchTab(tabId) {
  if (!currentUser) return;
  if (tabId !== 'ops') { wageCalcOpen = false; matStockOpen = false; matCostOpen = false; }
  if (isAssembler(currentUser) && ['config', 'cart', 'users'].includes(tabId)) tabId = 'orders';
  if (tabId === 'users' && !isAdmin(currentUser)) return;
  if (tabId === 'ops' && !isGlobalAdmin(currentUser)) return;
  document.querySelectorAll('#tabs button').forEach(b => b.classList.toggle('active', b.dataset.tab === tabId));
  document.querySelectorAll('.tab-pane').forEach(s => { s.hidden = s.id !== 'tab-' + tabId; });
  if (tabId === 'orders') renderOrders();
  if (tabId === 'cart') renderCart();
  if (tabId === 'profile') renderProfile();
  if (tabId === 'users') { renderUsers(); renderSubdealerRequests(); }
  if (tabId === 'subdealer') renderSubdealerRequests();
  if (tabId === 'ops') {
    renderOps();
    refreshOpsFromCloud().then(() => { if (currentUser && isGlobalAdmin(currentUser) && $('tab-ops') && !$('tab-ops').hidden) renderOps(); });
  }
  if (tabId === 'config') renderPrice();
}

/* ============ Вход в приложение ============ */
function enterApp(user) {
  if (user && user.role === 'owner' && !PARTNER_ROLE_ENABLED) {
    sbSignOut();
    showLoginScreen();
    showAuthError('login-error', 'Роль «Партнёр» временно отключена. Обратитесь к администратору.');
    return;
  }
  currentUser = user; pendingUser = null;
  bonusSpendRequested = false;
  $('app-lock-card').hidden = true; $('lock').style.display = 'none';
  $('appbar').hidden = false; $('tabs').hidden = false; $('main').hidden = false;
  const asm = isAssembler(user);
  $('tab-users-btn').hidden = !isAdmin(user);
  const opsBtn = $('tab-ops-btn');
  if (opsBtn) opsBtn.hidden = !isGlobalAdmin(user);
  const subdealerBtn = $('tab-subdealer-btn');
  if (subdealerBtn) subdealerBtn.hidden = !canCreateSubdealer(user);
  document.querySelectorAll('#tabs button[data-tab]').forEach(b => {
    if (b.dataset.tab === 'config' || b.dataset.tab === 'cart') b.hidden = asm;
    if (b.dataset.tab === 'users') b.hidden = !isAdmin(user) || asm;
    if (b.dataset.tab === 'subdealer') b.hidden = !canCreateSubdealer(user);
    if (b.dataset.tab === 'ops') b.hidden = !isGlobalAdmin(user);
  });
  refreshHeaderUser();
  resetDraftStateToDefault();
  ordersTab = asm ? 'assembly' : 'orders';
  montageEditing = false;
  draftTrackingReady = false;
  const draftAllowed = prepareDraftVisit();
  const restored = draftAllowed && restoreDraft();
  renderCategoryChips();
  const initPromise = initCategory();
  renderProfile(); renderCart(); renderOrders(); updateCartBadge();
  Promise.resolve(initPromise).finally(() => { draftTrackingReady = true; });
  if (restored) toast('Черновик восстановлен');
  switchTab(asm ? 'orders' : 'config');
  loadNotifications();
  connectNotificationsRealtime();
  syncPushSubscription();
  preloadPriceBook();
}

/* ============ Привязка событий ============ */
function bindApp() {
  if (appBound) return;
  appBound = true;

  $('setup-btn').addEventListener('click', handleSetup);
  $('setup-pass2').addEventListener('keydown', e => { if (e.key === 'Enter') handleSetup(); });
  $('login-btn').addEventListener('click', handleLogin);
  $('login-pass').addEventListener('keydown', e => { if (e.key === 'Enter') handleLogin(); });
  ['login-email', 'new-user-email', 'setup-email'].forEach(id => {
    const el = $(id);
    if (!el) return;
    el.addEventListener('input', () => {
      const lower = el.value.toLowerCase();
      if (el.value !== lower) el.value = lower;
    });
  });
  ['new-user-phone', 'profile-phone', 'company-phone', 'partner-phone', 'client-phone'].forEach(bindPhoneMask);

  $('app-lock-submit-btn').addEventListener('click', unlockWithPin);
  $('app-lock-pin').addEventListener('keydown', e => { if (e.key === 'Enter') unlockWithPin(); });
  $('app-lock-pin').addEventListener('input', () => {
    const el = $('app-lock-pin');
    const v = appPinDigits(el.value);
    if (el.value !== v) el.value = v;
  });
  $('app-lock-bio-btn').addEventListener('click', () => unlockWithBiometric(false));
  $('app-lock-password-btn').addEventListener('click', useAccountPasswordForLock);
  $('save-app-pin-btn').addEventListener('click', saveAppPin);
  $('remove-app-pin-btn').addEventListener('click', removeAppPin);
  $('app-pin-new').addEventListener('input', () => {
    const el = $('app-pin-new');
    const v = appPinDigits(el.value);
    if (el.value !== v) el.value = v;
  });
  $('app-pin-new').addEventListener('keydown', e => { if (e.key === 'Enter') saveAppPin(); });
  $('biometric-btn').addEventListener('click', toggleBiometric);

  $('tabs').addEventListener('click', e => {
    const btn = e.target.closest('button[data-tab]');
    if (btn) switchTab(btn.dataset.tab);
  });
  $('add-cart-btn').addEventListener('click', addToCart);
  $('orders-subtabs').addEventListener('click', e => {
    const b = e.target.closest('button[data-orders-tab]');
    if (!b) return;
    ordersTab = b.dataset.ordersTab;
    renderOrders();
  });
  $('orders-report-print').addEventListener('click', printOrdersReport);
  $('orders-report-csv').addEventListener('click', downloadOrdersCsv);
  $('montage-save-btn').addEventListener('click', saveMontage);
  $('montage-input').addEventListener('keydown', e => { if (e.key === 'Enter') saveMontage(); });
  $('montage-edit-btn').addEventListener('click', () => {
    montageEditing = true;
    renderMontageCard();
    const el = $('montage-input');
    if (el) { el.focus(); if (el.select) el.select(); }
  });

  $('width-input').addEventListener('input', () => {
    const raw = $('width-input').value.trim();
    const v = raw === '' ? NaN : Number(raw);
    state.width = Number.isFinite(v) ? v : NaN;
    renderPrice();
  });
  $('height-input').addEventListener('input', () => {
    const raw = $('height-input').value.trim();
    const v = raw === '' ? NaN : Number(raw);
    state.height = Number.isFinite(v) ? v : NaN;
    renderPrice();
  });
  ['width-input', 'height-input'].forEach(id => {
    const el = $(id);
    el.addEventListener('focus', () => { if (el.value === '0') el.value = ''; });
    el.addEventListener('blur', () => {
      if (el.value.trim() === '') {
        el.value = '0';
        if (id === 'width-input') state.width = 0; else state.height = 0;
        renderPrice();
      }
    });
  });

  const ordersSearch = $('orders-search');
  if (ordersSearch) ordersSearch.addEventListener('input', () => { if (currentUser) renderOrders(); });
  const ordersMoreBtn = $('orders-more-btn');
  if (ordersMoreBtn) ordersMoreBtn.addEventListener('click', async () => {
    if (!ordersHasMore) return;
    ordersFetchLimit += ORDERS_PAGE_SIZE;
    await refreshOrdersFromCloud();
  });

  const clientMap = { 'client-name': 'name', 'client-phone': 'phone', 'client-address': 'address', 'client-comment': 'comment' };
  Object.keys(clientMap).forEach(id => {
    $(id).addEventListener('input', () => {
      if (!currentUser || isDealerActor(currentUser)) return;
      const cl = getCartClient();
      const val = $(id).value;
      cl[clientMap[id]] = id === 'client-phone' ? formatPhoneRu(val) : val;
      db.cartClients[currentUser.id] = cl;
      saveDb();
      syncUserState();
    });
  });

  $('make-kp-btn').addEventListener('click', () => showCartDoc('kp'));
  $('make-contract-btn').addEventListener('click', () => showCartDoc('contract'));
  $('send-order-btn').addEventListener('click', submitOrder);
  const bonusApplyBtn = $('bonus-use-apply');
  if (bonusApplyBtn) bonusApplyBtn.addEventListener('click', () => { bonusSpendRequested = true; if (currentUser) renderCart(); });
  const bonusSkipBtn = $('bonus-use-skip');
  if (bonusSkipBtn) bonusSkipBtn.addEventListener('click', () => { bonusSpendRequested = false; if (currentUser) renderCart(); });
  $('clear-cart-btn').addEventListener('click', () => {
    if (!currentUser || !getCart().length) return;
    if (!confirm('Очистить корзину?')) return;
    setCart([]);
    renderCart();
    updateCartBadge();
  });

  $('doc-print-btn').addEventListener('click', () => { consumeContractNumber(); window.print(); });
  $('doc-download-btn').addEventListener('click', () => {
    if (docCurrent && docCurrent.kind === 'cutting') { window.print(); return; }
    downloadDoc();
  });
  $('doc-close-btn').addEventListener('click', closeDocModal);

  $('create-user-btn').addEventListener('click', createUserFromForm);
  const subdealerBtn = $('subdealer-submit-btn');
  if (subdealerBtn) subdealerBtn.addEventListener('click', submitSubdealerRequest);
  const opsSubtabs = $('ops-subtabs');
  if (opsSubtabs) opsSubtabs.addEventListener('click', e => {
    const b = e.target.closest('button[data-ops-tab]');
    if (!b) return;
    opsTab = b.dataset.opsTab;
    matStockOpen = false;
    matCostOpen = false;
    renderOps();
  });
  const opsContent = $('ops-content');
  if (opsContent) {
    opsContent.addEventListener('change', e => {
      const wageInp = e.target.closest('[data-wage-role][data-wage-key]');
      if (wageInp) {
        if (!currentUser || !isGlobalAdmin(currentUser)) return;
        const role = wageInp.dataset.wageRole;
        const key = wageInp.dataset.wageKey;
        const raw = String(wageInp.value || '').replace(',', '.');
        const num = raw === '' ? 0 : Number(raw);
        const ops = opsData();
        if (!ops.wageRates || typeof ops.wageRates !== 'object') ops.wageRates = defaultWageRates();
        if (!ops.wageRates[role] || typeof ops.wageRates[role] !== 'object') ops.wageRates[role] = {};
        ops.wageRates[role][key] = Number.isFinite(num) && num >= 0 ? num : 0;
        saveOpsData().then(() => renderOps());
        return;
      }
      const inp = e.target.closest('[data-mat-id][data-mat-field]');
      if (!inp || !currentUser || !isGlobalAdmin(currentUser)) return;
      const ops = opsData();
      const m = ops.materials.find(x => x.id === inp.dataset.matId);
      if (!m) return;
      const f = inp.dataset.matField;
      const raw = String(inp.value || '').replace(',', '.');
      const num = raw === '' ? 0 : Number(raw);
      if (f === 'name' || f === 'unit') m[f] = String(inp.value || '').trim();
      else m[f] = Number.isFinite(num) && num >= 0 ? num : 0;
      saveOpsData().then(() => renderOps());
    });
    opsContent.addEventListener('click', e => {
      const matsToggle = e.target.closest('[data-mats-toggle]');
      if (matsToggle) {
        if (matsToggle.dataset.matsToggle === 'stock') matStockOpen = !matStockOpen;
        else if (matsToggle.dataset.matsToggle === 'cost') matCostOpen = !matCostOpen;
        renderOps();
        return;
      }
      const wageToggle = e.target.closest('[data-wage-calc-toggle]');
      if (wageToggle) {
        wageCalcOpen = !wageCalcOpen;
        renderOps();
        return;
      }
      const payBtn = e.target.closest('[data-team-pay]');
      if (payBtn) {
        const uid = payBtn.dataset.teamPay;
        const inp = opsContent.querySelector(`[data-team-amount="${uid}"]`);
        payTeamMember(uid, inp ? inp.value : '', false);
        return;
      }
      const payAllBtn = e.target.closest('[data-team-payall]');
      if (payAllBtn) { payTeamMember(payAllBtn.dataset.teamPayall, '', true); return; }
      const del = e.target.closest('[data-mat-del]');
      if (del) {
        const id = del.dataset.matDel;
        const ops = opsData();
        const m = ops.materials.find(x => x.id === id);
        if (!m) return;
        if (!confirm('Удалить материал «' + m.name + '»?')) return;
        ops.materials = ops.materials.filter(x => x.id !== id);
        saveOpsData().then(() => renderOps());
        return;
      }
      const addBtn = e.target.closest('#ops-add-mat-btn');
      if (addBtn) {
        const name = ($('new-mat-name') && $('new-mat-name').value.trim()) || '';
        if (!name) { toast('Укажите название материала'); return; }
        const unit = (($('new-mat-unit') && $('new-mat-unit').value.trim()) || 'шт');
        const num = el => { const v = el ? Number(String(el.value || '').replace(',', '.')) : 0; return Number.isFinite(v) && v >= 0 ? v : 0; };
        const price = num($('new-mat-price'));
        const stock = num($('new-mat-stock'));
        const wastePct = num($('new-mat-waste'));
        const ops = opsData();
        const id = 'mat-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 5);
        ops.materials.push({ id, key: id, name, unit, price, stock, wastePct });
        saveOpsData().then(() => renderOps());
        toast('Материал добавлен');
      }
    });
  }
  document.addEventListener('click', e => {
    const appr = e.target.closest('[data-subreq-approve]');
    if (appr) { approveSubdealerRequest(appr.dataset.subreqApprove); return; }
    const rej = e.target.closest('[data-subreq-reject]');
    if (rej) { rejectSubdealerRequest(rej.dataset.subreqReject); return; }
    const srs = e.target.closest('[data-subrate-save]');
    if (srs) { saveSubdealerRate(srs.dataset.subrateSave); }
  });
  $('save-profile-btn').addEventListener('click', saveProfile);
  $('save-markup-btn').addEventListener('click', saveMarkup);
  $('save-company-btn').addEventListener('click', saveCompany);
  $('save-partner-btn').addEventListener('click', () => saveContactCard('partner'));

  $('change-password-btn').addEventListener('click', changePassword);
  $('logout-btn').addEventListener('click', logout);
  const enablePushBtn = $('enable-push-btn');
  if (enablePushBtn) enablePushBtn.addEventListener('click', enablePushNotifications);
  const testPushBtn = $('test-push-btn');
  if (testPushBtn) testPushBtn.addEventListener('click', testPushNotification);
  const notifBtn = $('notif-btn');
  if (notifBtn) notifBtn.addEventListener('click', () => {
    const panel = $('notif-panel');
    if (!panel) return;
    panel.hidden = !panel.hidden;
    if (!panel.hidden) renderNotifList();
  });
  const notifClose = $('notif-close');
  if (notifClose) notifClose.addEventListener('click', () => { $('notif-panel').hidden = true; });
  const notifReadAll = $('notif-read-all');
  if (notifReadAll) notifReadAll.addEventListener('click', markAllNotificationsRead);
}
function syncInputs() {
  $('width-input').value = Number.isFinite(state.width) ? String(state.width) : '0';
  $('height-input').value = Number.isFinite(state.height) ? String(state.height) : '0';
  renderPrice();
}

async function loadLogoDataUrl() {
  try {
    const r = await fetch('logo.jpg');
    if (!r.ok) return;
    const blob = await r.blob();
    logoDataUrl = await new Promise((res, rej) => {
      const fr = new FileReader();
      fr.onload = () => res(fr.result);
      fr.onerror = rej;
      fr.readAsDataURL(blob);
    });
  } catch (e) { /* остаётся относительный путь */ }
}

window.addEventListener('DOMContentLoaded', () => {
  loadDb();
  bindApp();
  loadLogoDataUrl();
  if ('serviceWorker' in navigator) {
    const hadController = !!navigator.serviceWorker.controller;
    let swReloading = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!hadController || swReloading) return;
      swReloading = true;
      location.reload();
    });
    navigator.serviceWorker.register('sw.js').then(reg => {
      reg.update().catch(() => {});
      if (reg.waiting) reg.waiting.postMessage({ type: 'SKIP_WAITING' });
    }).catch(() => {});
  }
  if (!localStorage.getItem(SB_SESSION_KEY)) showLoginScreen();
  cloudRestoreSession().then(user => {
    if (!user) { showLoginScreen(); return; }
    if (user.blocked) { showLoginScreen(); showAuthError('login-error', 'Аккаунт заблокирован. Обратитесь к администратору.'); return; }
    if (user.disabledRole) { showLoginScreen(); showAuthError('login-error', 'Роль «Партнёр» временно отключена. Обратитесь к администратору.'); return; }
    if (hasAppPin(user)) showAppLock(user);
    else enterApp(user);
  }).catch(e => { console.warn('init:', e); showLoginScreen(); });

  let hiddenAt = 0;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { hiddenAt = Date.now(); return; }
    const wasHidden = hiddenAt;
    hiddenAt = 0;
    if (currentUser && !authPromptBusy && wasHidden && Date.now() - wasHidden > 500 && hasAppPin(currentUser)) {
      showAppLock(currentUser);
    }
  });
});
