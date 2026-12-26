(() => {
'use strict';

const CATS = [
  {id:'rent',      type:'expense', name:'Аренда',           icon:'🏠', color:'#f97316'},
  {id:'groceries', type:'expense', name:'Продукты',         icon:'🛒', color:'#a3e635'},
  {id:'transport', type:'expense', name:'Проезд',           icon:'🚌', color:'#38bdf8'},
  {id:'utilities', type:'expense', name:'Коммуналка',       icon:'💡', color:'#facc15'},
  {id:'cafe',      type:'expense', name:'Кафе и рестораны', icon:'🍜', color:'#f472b6'},
  {id:'health',    type:'expense', name:'Здоровье',         icon:'💊', color:'#fb7185'},
  {id:'fun',       type:'expense', name:'Развлечения',      icon:'🎬', color:'#a78bfa'},
  {id:'clothes',   type:'expense', name:'Одежда',           icon:'👕', color:'#2dd4bf'},
  {id:'internet',  type:'expense', name:'Связь и интернет', icon:'📶', color:'#818cf8'},
  {id:'subs',      type:'expense', name:'Подписки',         icon:'🔁', color:'#e879f9'},
  {id:'education', type:'expense', name:'Образование',      icon:'📚', color:'#22d3ee'},
  {id:'other_e',   type:'expense', name:'Прочее',           icon:'📦', color:'#a8a29e'},
  {id:'salary',    type:'income',  name:'Зарплата',         icon:'💼', color:'#34d399'},
  {id:'side',      type:'income',  name:'Подработка',       icon:'🧰', color:'#a7f3d0'},
  {id:'bonus',     type:'income',  name:'Премия',           icon:'🏆', color:'#fde047'},
  {id:'freelance', type:'income',  name:'Фриланс',          icon:'💻', color:'#5eead4'},
  {id:'invest',    type:'income',  name:'Инвестиции',       icon:'📈', color:'#60a5fa'},
  {id:'gift',      type:'income',  name:'Подарки',          icon:'🎁', color:'#f472b6'},
  {id:'cashback',  type:'income',  name:'Кэшбэк',           icon:'💳', color:'#fdba74'},
  {id:'other_i',   type:'income',  name:'Прочее',           icon:'✨', color:'#a8a29e'},
];
const CAT = Object.fromEntries(CATS.map(c => [c.id, c]));
const MONTHS = ['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'];
const SHORT  = ['янв','фев','мар','апр','май','июн','июл','авг','сен','окт','ноя','дек'];
const LS_KEY = 'balance-app:v1';
const BASE_CURRENCY = 'UZS';
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const now0 = new Date();

const CURRENCIES = {
  UZS: { symbol: "so'm",name: 'Узбекский сум',    decimals: 0, position: 'suffix', flag: '🇺🇿' },
  RUB: { symbol: '₽',   name: 'Российский рубль',  decimals: 2, position: 'suffix', flag: '🇷🇺' },
  USD: { symbol: '$',   name: 'Доллар США',        decimals: 2, position: 'prefix', flag: '🇺🇸' },
  EUR: { symbol: '€',   name: 'Евро',              decimals: 2, position: 'prefix', flag: '🇪🇺' },
  KZT: { symbol: '₸',   name: 'Тенге',             decimals: 0, position: 'suffix', flag: '🇰🇿' },
  KGS: { symbol: 'сом', name: 'Кыргызский сом',    decimals: 2, position: 'suffix', flag: '🇰🇬' },
  TRY: { symbol: '₺',   name: 'Турецкая лира',     decimals: 2, position: 'prefix', flag: '🇹🇷' },
  CNY: { symbol: '¥',   name: 'Китайский юань',    decimals: 2, position: 'prefix', flag: '🇨🇳' },
  GBP: { symbol: '£',   name: 'Фунт стерлингов',   decimals: 2, position: 'prefix', flag: '🇬🇧' },
  AED: { symbol: 'AED', name: 'Дирхам ОАЭ',        decimals: 2, position: 'suffix', flag: '🇦🇪' },
  GEL: { symbol: '₾',   name: 'Грузинский лари',   decimals: 2, position: 'suffix', flag: '🇬🇪' },
  AMD: { symbol: '֏',   name: 'Армянский драм',    decimals: 0, position: 'suffix', flag: '🇦🇲' },
  BYN: { symbol: 'Br',  name: 'Белорусский рубль', decimals: 2, position: 'suffix', flag: '🇧🇾' },
  UAH: { symbol: '₴',   name: 'Украинская гривна', decimals: 2, position: 'suffix', flag: '🇺🇦' },
  JPY: { symbol: '¥',   name: 'Японская иена',     decimals: 0, position: 'prefix', flag: '🇯🇵' },
};

const DEFAULT_RATES = {
  UZS: 1, RUB: 147.60, USD: 12106.23, EUR: 12942.77, KZT: 26.41, KGS: 138.39,
  TRY: 234.70, CNY: 1812.53, GBP: 15472.97, AED: 3296.01, GEL: 4686.89,
  AMD: 33.97, BYN: 4031.11, UAH: 269.18, JPY: 74.75
};

let appCurrency = BASE_CURRENCY;
let rates = {...DEFAULT_RATES};

const svg = (p, s = 16) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const I = {
  pen:   svg('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>', 14),
  copy:  svg('<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>'),
  trash: svg('<path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="m19 6-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>'),
  x:     svg('<path d="M18 6 6 18M6 6l12 12"/>'),
  check: svg('<path d="M20 6 9 17l-5-5"/>', 15),
  info:  svg('<circle cx="12" cy="12" r="9"/><path d="M12 16v-4"/><path d="M12 8h.01"/>', 15),
  warn:  svg('<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>', 15),
  grip:  '<svg class="grip" viewBox="0 0 24 24" width="10" height="14" fill="currentColor"><circle cx="9" cy="6" r="1.6"/><circle cx="15" cy="6" r="1.6"/><circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/><circle cx="9" cy="18" r="1.6"/><circle cx="15" cy="18" r="1.6"/></svg>',
};

const $ = id => document.getElementById(id);
const pad = n => String(n).padStart(2, '0');
const iso = (y, m, d) => `${y}-${pad(m + 1)}-${pad(d)}`;
const isoDate = d => iso(d.getFullYear(), d.getMonth(), d.getDate());
const parseDate = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : 't' + Date.now().toString(36) + Math.random().toString(36).slice(2, 9));
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const ease = p => 1 - Math.pow(1 - p, 3);
const monthKey = () => `${state.y}-${pad(state.m + 1)}`;

function fmtMoney(n) {
  const cur = CURRENCIES[appCurrency];
  const abs = Math.abs(n);
  const formatted = new Intl.NumberFormat('ru-RU', {
    minimumFractionDigits: cur.decimals,
    maximumFractionDigits: cur.decimals
  }).format(abs);
  const sign = n < 0 ? '−' : '';
  return cur.position === 'prefix' ? `${sign}${cur.symbol}${formatted}` : `${sign}${formatted} ${cur.symbol}`;
}
function fmtNet(n) { return fmtMoney(n); }
function fmtBal(n) { return fmtMoney(n); }
function fmtShort(v) {
  if (v >= 1e6) return (v / 1e6).toFixed(v >= 1e7 ? 0 : 1).replace('.', ',') + 'М';
  if (v >= 1000) return Math.round(v / 1000) + 'к';
  return String(Math.round(v));
}
const hexA = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`; };

function convert(amount, fromCur, toCur) {
  if (fromCur === toCur) return amount;
  const inBase = amount * rates[fromCur];
  return inBase / rates[toCur];
}

function seedData() {
  let s = 20261225 >>> 0;
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  const R = (a, b) => Math.round((a + rnd() * (b - a)) / 1000) * 1000;
  const pick = arr => arr[Math.floor(rnd() * arr.length)];
  const tx = []; const today = new Date();
  for (let off = 3; off >= 0; off--) {
    const base = new Date(today.getFullYear(), today.getMonth() - off, 1);
    const y = base.getFullYear(), m = base.getMonth();
    const dim = new Date(y, m + 1, 0).getDate();
    const cap = off === 0 ? today.getDate() : dim;
    const add = (d, catId, amount, note) => {
      if (d > cap || amount <= 0) return;
      tx.push({id: uid(), type: CAT[catId].type, catId, amount, date: iso(y, m, d), note, createdAt: new Date(y, m, d, 12).getTime()});
    };
    add(1, 'rent', 4500000, 'Аренда квартиры');
    add(5, 'salary', off >= 2 ? 12000000 : 12800000, 'Зарплата за ' + MONTHS[m].toLowerCase());
    add(7, 'internet', 95000, 'Домашний интернет и ТВ');
    add(10, 'utilities', R(800000, 1000000), 'ЖКХ: квитанция');
    add(3, 'subs', 75000, 'Подписки: музыка и кино');
    add(12, 'subs', 38000, 'Облачное хранилище');
    add(28, 'cashback', R(60000, 110000), 'Кэшбэк по карте');
    [2, 6, 9, 13, 17, 21, 25, 28].forEach(d => { if (rnd() > 0.14) add(d, 'groceries', R(150000, 480000), pick(['Корзинка','Макро','Караван','Сити','Базар'])); });
    [4, 8, 12, 15, 19, 23, 26].forEach(d => { if (rnd() > 0.2) add(d, 'transport', R(15000, 120000), pick(['Метро и автобус','Такси','Бензин'])); });
    [5, 11, 16, 22, 27].forEach(d => { if (rnd() > 0.25) add(d, 'cafe', R(45000, 320000), pick(['Кофе','Бизнес-ланч','Ужин','Пекарня','Доставка'])); });
    if (off === 0) { add(14, 'side', 1500000, 'Подработка: лендинг'); add(20, 'fun', 230000, 'Кино с друзьями'); add(15, 'health', 110000, 'Аптека: витамины'); }
    if (off === 1) { add(18, 'bonus', 2000000, 'Премия по итогам квартала'); add(21, 'side', 1100000, 'Подработка: правки макетов'); add(24, 'fun', 340000, 'Концерт'); add(9, 'health', 310000, 'Аптека'); add(13, 'clothes', 780000, 'Кроссовки'); }
    if (off === 2) { add(16, 'freelance', 1800000, 'Фриланс: интернет-магазин'); add(25, 'invest', 420000, 'Дивиденды по акциям'); add(11, 'fun', 150000, 'Боулинг'); add(6, 'education', 1000000, 'Курс по программированию'); }
    if (off === 3) { add(12, 'gift', 650000, 'Подарок на день рождения'); add(20, 'side', 950000, 'Подработка: фотосъёмка'); add(17, 'health', 620000, 'Стоматолог'); add(22, 'fun', 125000, 'Кино'); add(8, 'clothes', 450000, 'Джинсы'); }
  }
  return tx;
}
const defaultViews = () => [
  {id: uid(), name: 'Крупные расходы', allTime: false, f: {q:'', type:'expense', cat:'all', sort:'amount_desc'}},
  {id: uid(), name: 'Доходы месяца',   allTime: false, f: {q:'', type:'income',  cat:'all', sort:'date_desc'}},
];

let storageWarned = false;
function load() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      if (Array.isArray(p.tx)) {
        p.tx = p.tx.filter(t => t && t.id && CAT[t.catId] && typeof t.amount === 'number' && /^\d{4}-\d{2}-\d{2}$/.test(t.date));
        return {
          tx: p.tx,
          limit: typeof p.limit === 'number' ? p.limit : 6000000,
          views: Array.isArray(p.views) ? p.views : defaultViews(),
          currency: p.currency || BASE_CURRENCY,
          rates: p.rates || {...DEFAULT_RATES},
          fresh: false
        };
      }
    }
  } catch (e) { /* повреждённые данные → посев */ }
  return {tx: [], limit: 6000000, views: defaultViews(), currency: BASE_CURRENCY, rates: {...DEFAULT_RATES}, fresh: true};
}
let db = load();
const firstRun = db.fresh;
appCurrency = db.currency || BASE_CURRENCY;
rates = db.rates || {...DEFAULT_RATES};

function save() {
  try { localStorage.setItem(LS_KEY, JSON.stringify({tx: db.tx, limit: db.limit, views: db.views, currency: appCurrency, rates})); }
  catch (e) {
    if (!storageWarned) { storageWarned = true; toast('Не удалось сохранить: данные живут только в этой сессии', {type:'danger', duration:8000}); }
  }
}
if (firstRun) save();

const PERIOD_KEY = 'balance-app:period';
function loadPeriod() {
  try {
    const raw = sessionStorage.getItem(PERIOD_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      if (typeof p.y === 'number' && typeof p.m === 'number') return {y: p.y, m: p.m, allTime: !!p.allTime};
    }
  } catch (e) {}
  return {y: now0.getFullYear(), m: now0.getMonth(), allTime: false};
}
function savePeriod() {
  try { sessionStorage.setItem(PERIOD_KEY, JSON.stringify({y: state.y, m: state.m, allTime: state.allTime})); } catch (e) {}
}
const initPeriod = loadPeriod();
const initParams = new URLSearchParams(location.search);
const initType = ['all', 'income', 'expense'].includes(initParams.get('type')) ? initParams.get('type') : 'all';
const initCat = initParams.get('cat') && CAT[initParams.get('cat')] ? initParams.get('cat') : 'all';
const state = {
  y: initPeriod.y, m: initPeriod.m, allTime: initPeriod.allTime,
  filter: {q:'', type: initType, cat: initCat, sort:'date_desc'},
  donutType: 'expense', selection: new Set(),
  lastType: 'expense', lastAdded: null, drawerId: null, editing: null,
};
let modalType = 'expense', modalCat = 'groceries', confirmCb = null, dragViewId = null, editingRateCode = null;

const balanceVal = $('balanceVal'), balanceSub = $('balanceSub'),
  incomeLabel = $('incomeLabel'), incomeVal = $('incomeVal'), incomeSub = $('incomeSub'),
  expenseLabel = $('expenseLabel'), expenseVal = $('expenseVal'), expenseSub = $('expenseSub'),
  budgetBlock = $('budgetBlock'), budgetLeft = $('budgetLeft'), budgetBar = $('budgetBar'), budgetMeta = $('budgetMeta'),
  limitWrap = $('limitWrap'), limitInput = $('limitInput'),
  savingsLabel = $('savingsLabel'), savingsVal = $('savingsVal'), savingsRing = $('savingsRing'),
  savingsPct = $('savingsPct'), savingsSub = $('savingsSub'),
  donutTotal = $('donutTotal'), donutLabel = $('donutLabel'), legendEl = $('legend'),
  barsTip = $('barsTip'), monthName = $('monthName'), todayBtn = $('todayBtn'),
  prevM = $('prevM'), nextM = $('nextM'), periodSeg = $('periodSeg'),
  searchInput = $('searchInput'), typeSeg = $('typeSeg'), catSelect = $('catSelect'), sortSelect = $('sortSelect'),
  viewsChips = $('viewsChips'), viewNamePop = $('viewNamePop'), viewNameInput = $('viewNameInput'),
  bulkBar = $('bulkBar'), bulkCount = $('bulkCount'), selectAll = $('selectAll'),
  txList = $('txList'), listHead = $('listHead'), emptyState = $('emptyState'), emptyText = $('emptyText'),
  emptyAdd = $('emptyAdd'), emptyReset = $('emptyReset'), ledgerFoot = $('ledgerFoot'),
  footInfo = $('footInfo'), footSum = $('footSum'), txCount = $('txCount'),
  recentList = $('recentList'), recentEmpty = $('recentEmpty'),
  drawer = $('drawer'), scrim = $('scrim'),
  txDialog = $('txDialog'), txForm = $('txForm'), dlgTitle = $('dlgTitle'), dlgType = $('dlgType'),
  fAmount = $('fAmount'), fDate = $('fDate'), fNote = $('fNote'), catChips = $('catChips'),
  fError = $('fError'), dlgSubmit = $('dlgSubmit'), amountSymbol = $('amountSymbol'),
  confirmDialog = $('confirmDialog'), confirmTitle = $('confirmTitle'), confirmText = $('confirmText'), confirmOk = $('confirmOk'),
  menuPop = $('menuPop'), toastsEl = $('toasts'),
  currencyBtn = $('currencyBtn'), currencyPop = $('currencyPop'), currencyGrid = $('currencyGrid'), currencySymbolEl = $('currencySymbol'),
  refreshRatesBtn = $('refreshRatesBtn'),
  rateDialog = $('rateDialog'), rateInput = $('rateInput'), rateCurrencyName = $('rateCurrencyName'),
  rateExample = $('rateExample'), rateError = $('rateError'), rateSave = $('rateSave');

function toast(msg, {type = 'ok', action = null, duration = 5000} = {}) {
  while (toastsEl.children.length >= 3) toastsEl.firstChild.remove();
  const t = document.createElement('div');
  t.className = 'toast ' + type;
  const ic = document.createElement('span'); ic.className = 'toast-icon';
  ic.innerHTML = type === 'ok' ? I.check : type === 'info' ? I.info : type === 'danger' ? I.trash : I.warn;
  const m = document.createElement('span'); m.className = 'toast-msg'; m.textContent = msg;
  t.append(ic, m);
  const dismiss = () => {
    if (!t.isConnected) return;
    clearTimeout(t._timer); t.classList.add('out');
    setTimeout(() => t.remove(), 260);
  };
  if (action) {
    const b = document.createElement('button'); b.className = 'toast-act'; b.textContent = action.label;
    b.addEventListener('click', () => { action.fn(); dismiss(); });
    t.append(b);
  }
  const life = document.createElement('span'); life.className = 'toast-life';
  life.style.animationDuration = duration + 'ms'; t.append(life);
  toastsEl.append(t);
  t._timer = setTimeout(dismiss, duration);
}

const scopeTx = () => db.tx.filter(t => state.allTime || t.date.slice(0, 7) === monthKey());
function visibleTx() {
  const f = state.filter, q = f.q.trim().toLowerCase();
  const arr = scopeTx().filter(t =>
    (f.type === 'all' || t.type === f.type) &&
    (f.cat === 'all' || t.catId === f.cat) &&
    (!q || (t.note || '').toLowerCase().includes(q) || CAT[t.catId].name.toLowerCase().includes(q)));
  const s = f.sort;
  arr.sort((a, b) =>
    s === 'date_desc' ? (a.date < b.date ? 1 : a.date > b.date ? -1 : b.createdAt - a.createdAt) :
    s === 'date_asc'  ? (a.date > b.date ? 1 : a.date < b.date ? -1 : a.createdAt - b.createdAt) :
    s === 'amount_desc' ? b.amount - a.amount : a.amount - b.amount);
  return arr;
}

function tween(el, to, fmt) {
  const from = el._v ?? to; el._v = to;
  cancelAnimationFrame(el._raf);
  if (REDUCED || from === to) { el.textContent = fmt(to); return; }
  el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
  const t0 = performance.now();
  const step = n => {
    const p = Math.min(1, (n - t0) / 520);
    el.textContent = p < 1 ? fmt(Math.round(from + (to - from) * ease(p))) : fmt(to);
    if (p < 1) el._raf = requestAnimationFrame(step);
  };
  el._raf = requestAnimationFrame(step);
}

const donut = {c: $('donut'), data: null, total: 0, segs: [], hover: -1, t: 1, raf: 0};
const bars  = {c: $('bars'), months: null, max: 1, groups: [], hover: -1, t: 1, raf: 0};
const sparkCh = {c: $('spark')};
function fitChart(ch) {
  const r = ch.c.getBoundingClientRect();
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  ch.c.width = Math.max(1, Math.round(r.width * dpr));
  ch.c.height = Math.max(1, Math.round(r.height * dpr));
  ch.ctx = ch.c.getContext('2d');
  ch.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ch.w = r.width; ch.h = r.height;
  return ch;
}
function animateChart(ch, draw, dur) {
  cancelAnimationFrame(ch.raf);
  if (dur <= 0 || REDUCED) { ch.t = 1; draw(1); return; }
  const t0 = performance.now();
  const step = n => {
    const p = Math.min(1, (n - t0) / dur);
    ch.t = ease(p); draw(ch.t);
    ch.raf = p < 1 ? requestAnimationFrame(step) : 0;
  };
  ch.raf = requestAnimationFrame(step);
}
function topRoundRect(ctx, x, y, w, h, r) {
  r = Math.min(r, w / 2, h);
  ctx.beginPath();
  ctx.moveTo(x, y + h); ctx.lineTo(x, y + r);
  ctx.arcTo(x, y, x + r, y, r); ctx.lineTo(x + w - r, y);
  ctx.arcTo(x + w, y, x + w, y + r, r); ctx.lineTo(x + w, y + h);
  ctx.closePath();
}
function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}

function renderDonut(anim) {
  if (!donut.c) return;
  const type = state.donutType, map = new Map();
  scopeTx().forEach(t => {
    if (t.type === type) {
      const converted = convert(t.amount, BASE_CURRENCY, appCurrency);
      map.set(t.catId, (map.get(t.catId) || 0) + converted);
    }
  });
  const data = [...map.entries()].map(([id, val]) => ({cat: CAT[id], val})).sort((a, b) => b.val - a.val);
  donut.data = data; donut.total = data.reduce((s, d) => s + d.val, 0); donut.hover = -1;
  fitChart(donut);
  setDonutCenter(-1);
  buildLegend(data, donut.total);
  animateChart(donut, drawDonut, anim ? 700 : 0);
}
function setDonutCenter(hover) {
  if (hover >= 0 && donut.data[hover]) {
    const d = donut.data[hover];
    donutTotal.textContent = fmtMoney(d.val);
    donutTotal.style.color = d.cat.color;
    donutLabel.textContent = `${d.cat.name} · ${Math.max(1, Math.round(d.val / donut.total * 100))}%`;
  } else {
    donutTotal.textContent = fmtMoney(donut.total);
    donutTotal.style.color = '';
    donutLabel.textContent = (state.donutType === 'expense' ? 'расходы ' : 'доходы ') + (state.allTime ? 'за всё время' : 'за месяц');
  }
  donutTotal.classList.toggle('small', donutTotal.textContent.length > 11);
}
function drawDonut(t) {
  const {ctx, w, h} = donut;
  ctx.clearRect(0, 0, w, h);
  const cx = w / 2, cy = h / 2, R = Math.min(w, h) / 2 - 10, r = R * 0.66;
  ctx.lineWidth = R - r; ctx.strokeStyle = 'rgba(255,255,255,0.04)';
  ctx.beginPath(); ctx.arc(cx, cy, (R + r) / 2, 0, 7); ctx.stroke();
  if (!donut.total) {
    ctx.setLineDash([4, 8]); ctx.lineWidth = 2; ctx.strokeStyle = '#2a4237';
    ctx.beginPath(); ctx.arc(cx, cy, (R + r) / 2, 0, 7); ctx.stroke(); ctx.setLineDash([]);
    return;
  }
  const gap = donut.data.length > 1 ? 0.03 : 0;
  let a = -Math.PI / 2; donut.segs = [];
  donut.data.forEach((d, i) => {
    const a0 = a, a1 = a + (d.val / donut.total) * Math.PI * 2; a = a1;
    donut.segs.push({a0, a1, i});
    const s = -Math.PI / 2 + (a0 + Math.PI / 2) * t + gap / 2;
    const e = -Math.PI / 2 + (a1 + Math.PI / 2) * t - gap / 2;
    if (e <= s) return;
    const hov = donut.hover === i, rr = hov ? R + 5 : R;
    ctx.save();
    if (hov) { ctx.shadowColor = d.cat.color; ctx.shadowBlur = 20; }
    ctx.globalAlpha = donut.hover >= 0 && !hov ? 0.4 : 1;
    ctx.beginPath(); ctx.arc(cx, cy, rr, s, e); ctx.arc(cx, cy, r, e, s, true); ctx.closePath();
    ctx.fillStyle = d.cat.color; ctx.fill(); ctx.restore();
  });
}
function donutHit(mx, my) {
  const cx = donut.w / 2, cy = donut.h / 2, R = Math.min(donut.w, donut.h) / 2 - 10, r = R * 0.66;
  const dx = mx - cx, dy = my - cy, dist = Math.hypot(dx, dy);
  if (dist < r - 2 || dist > R + 7 || !donut.total) return -1;
  const ang = (Math.atan2(dy, dx) + Math.PI / 2 + Math.PI * 2) % (Math.PI * 2);
  for (const s of donut.segs) {
    if (ang >= s.a0 + Math.PI / 2 && ang < s.a1 + Math.PI / 2) return s.i;
  }
  return -1;
}
function buildLegend(data, total) {
  if (!data.length) { legendEl.innerHTML = '<li class="legend-empty">Нет операций за период</li>'; return; }
  legendEl.innerHTML = data.map(d => {
    const pct = total ? Math.round(d.val / total * 100) : 0;
    const on = state.filter.cat === d.cat.id && state.filter.type === state.donutType;
    return `<li data-cat="${d.cat.id}" class="${on ? 'on' : ''}" title="Показать в журнале">
      <span class="l-dot" style="--c:${d.cat.color}">${d.cat.icon}</span>
      <span class="l-name">${esc(d.cat.name)}</span>
      <span class="l-val">${fmtMoney(d.val)}</span>
      <span class="l-pct">${pct < 1 ? '&lt;1' : pct}%</span></li>`;
  }).join('');
}
function updateLegendActive() {
  legendEl.querySelectorAll('li[data-cat]').forEach(li =>
    li.classList.toggle('on', li.dataset.cat === state.filter.cat && state.filter.type === state.donutType));
}
function toggleDonutFilter(id) {
  if (!$('ledger')) {
    location.href = `transactions.html?cat=${encodeURIComponent(id)}&type=${encodeURIComponent(state.donutType)}`;
    return;
  }
  if (state.filter.cat === id && state.filter.type === state.donutType) { state.filter.cat = 'all'; state.filter.type = 'all'; }
  else { state.filter.cat = id; state.filter.type = state.donutType; }
  syncFilterUI(); renderLedger(); renderViews();
  $('ledger').scrollIntoView({behavior: REDUCED ? 'auto' : 'smooth', block: 'start'});
}

function niceMax(m) {
  if (m <= 0) return 1000000;
  const p = Math.pow(10, Math.floor(Math.log10(m)));
  for (const k of [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) if (k * p >= m) return k * p;
  return 10 * p;
}
function renderBars(anim) {
  if (!bars.c) return;
  const anchor = state.allTime ? {y: now0.getFullYear(), m: now0.getMonth()} : {y: state.y, m: state.m};
  const months = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(anchor.y, anchor.m - i, 1);
    const k = `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
    let inc = 0, exp = 0;
    db.tx.forEach(t => { if (t.date.slice(0, 7) === k) t.type === 'income' ? inc += t.amount : exp += t.amount; });
    inc = convert(inc, BASE_CURRENCY, appCurrency);
    exp = convert(exp, BASE_CURRENCY, appCurrency);
    months.push({y: d.getFullYear(), m: d.getMonth(), inc, exp});
  }
  bars.months = months;
  bars.max = niceMax(Math.max(1, ...months.flatMap(m => [m.inc, m.exp])));
  bars.hover = -1; barsTip.hidden = true;
  fitChart(bars);
  animateChart(bars, drawBars, anim ? 700 : 0);
}
function drawBars(t) {
  const {ctx, w, h} = bars;
  ctx.clearRect(0, 0, w, h);
  const L = 46, Rp = 12, T = 18, B = 30, pw = w - L - Rp, ph = h - T - B, base = T + ph;
  ctx.font = '10px "JetBrains Mono",monospace'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
  for (let i = 0; i <= 4; i++) {
    const y = base - ph * i / 4;
    ctx.strokeStyle = 'rgba(154,182,168,0.10)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(L, y); ctx.lineTo(w - Rp, y); ctx.stroke();
    ctx.fillStyle = '#7e958a'; ctx.fillText(fmtShort(bars.max * i / 4), L - 8, y);
  }
  const gw = pw / 6; bars.groups = [];
  bars.months.forEach((mo, i) => {
    const x0 = L + i * gw; bars.groups.push({x0, x1: x0 + gw, i});
    const hov = bars.hover === i;
    const sel = !state.allTime && mo.y === state.y && mo.m === state.m;
    if (hov) { ctx.fillStyle = 'rgba(110,231,183,0.05)'; roundRectPath(ctx, x0 + 2, T - 8, gw - 4, ph + 14, 8); ctx.fill(); }
    const bw = Math.min(24, gw * 0.26), gap = 6, cx = x0 + gw / 2;
    const hi = Math.max(ph * (mo.inc / bars.max) * t, mo.inc > 0 ? 2 : 0);
    const he = Math.max(ph * (mo.exp / bars.max) * t, mo.exp > 0 ? 2 : 0);
    const bar = (x, hh, c1, c2) => {
      if (hh <= 0) return;
      const g = ctx.createLinearGradient(0, base - hh, 0, base);
      g.addColorStop(0, c1); g.addColorStop(1, c2);
      ctx.save();
      if (hov) { ctx.shadowColor = c1; ctx.shadowBlur = 14; }
      ctx.fillStyle = g; topRoundRect(ctx, x, base - hh, bw, hh, 5); ctx.fill(); ctx.restore();
    };
    bar(cx - gap / 2 - bw, hi, '#6ee7b7', '#0e9f6e');
    bar(cx + gap / 2, he, '#fda4af', '#e11d48');
    ctx.textAlign = 'center';
    ctx.font = (sel ? '700 ' : '600 ') + '10px Manrope,system-ui';
    ctx.fillStyle = sel ? '#6ee7b7' : hov ? '#cfe4d8' : '#7e958a';
    const lbl = SHORT[mo.m] + ((mo.m === 0 || i === 0) ? ' ’' + String(mo.y).slice(2) : '');
    ctx.fillText(lbl, cx, h - 9);
    if (sel) { ctx.fillStyle = '#34d399'; ctx.beginPath(); ctx.arc(cx, h - 21, 2, 0, 7); ctx.fill(); }
    if (hov) {
      ctx.font = '600 9px "JetBrains Mono",monospace';
      ctx.fillStyle = '#6ee7b7'; ctx.fillText(fmtShort(mo.inc), cx - gap / 2 - bw / 2, base - hi - 9);
      ctx.fillStyle = '#fda4af'; ctx.fillText(fmtShort(mo.exp), cx + gap / 2 + bw / 2, base - he - 9);
    }
  });
  ctx.strokeStyle = '#2a4237'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(L, base); ctx.lineTo(w - Rp, base); ctx.stroke();
}
function barsHit(mx) {
  for (const g of bars.groups) if (mx >= g.x0 && mx < g.x1) return g.i;
  return -1;
}
function showBarsTip(i) {
  const mo = bars.months[i];
  barsTip.innerHTML = `<b>${MONTHS[mo.m]} ${mo.y}</b>
    <span class="tt-row"><i class="dot mint"></i>Доходы: ${fmtMoney(mo.inc)}</span>
    <span class="tt-row"><i class="dot coral"></i>Расходы: ${fmtMoney(mo.exp)}</span>
    <span class="tt-net">Итог: ${fmtNet(mo.inc - mo.exp)}</span>`;
  barsTip.hidden = false;
  const g = bars.groups[i], cx = (g.x0 + g.x1) / 2;
  barsTip.style.left = clamp(cx - barsTip.offsetWidth / 2, 6, bars.w - barsTip.offsetWidth - 6) + 'px';
  barsTip.style.top = '6px';
}

function drawSpark() {
  if (!sparkCh.c) return;
  const {ctx, w, h} = fitChart(sparkCh);
  ctx.clearRect(0, 0, w, h);
  const pts = [];
  if (state.allTime) {
    const keys = [...new Set(db.tx.map(t => t.date.slice(0, 7)))].sort();
    let acc = 0;
    keys.forEach(k => { db.tx.forEach(t => { if (t.date.slice(0, 7) === k) acc += t.type === 'income' ? t.amount : -t.amount; }); pts.push(convert(acc, BASE_CURRENCY, appCurrency)); });
  } else {
    const k = monthKey(), dim = new Date(state.y, state.m + 1, 0).getDate();
    const isCur = state.y === now0.getFullYear() && state.m === now0.getMonth();
    const cap = isCur ? now0.getDate() : dim;
    const daily = new Array(Math.max(cap, 1)).fill(0);
    db.tx.forEach(t => {
      if (t.date.slice(0, 7) === k) { const d = +t.date.slice(8, 10); if (d <= cap) daily[d - 1] += t.type === 'income' ? t.amount : -t.amount; }
    });
    let acc = 0; daily.forEach(v => { acc += v; pts.push(convert(acc, BASE_CURRENCY, appCurrency)); });
  }
  if (!pts.length) pts.push(0, 0);
  if (pts.length === 1) pts.push(pts[0]);
  const min = Math.min(0, ...pts), max = Math.max(0, ...pts), span = (max - min) || 1;
  const X = i => 4 + (w - 10) * i / (pts.length - 1);
  const Y = v => h - 6 - (h - 12) * (v - min) / span;
  const up = pts[pts.length - 1] >= 0, col = up ? '#34d399' : '#fb7185';
  if (min < 0) {
    ctx.setLineDash([3, 4]); ctx.strokeStyle = 'rgba(154,182,168,.2)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(4, Y(0)); ctx.lineTo(w - 6, Y(0)); ctx.stroke(); ctx.setLineDash([]);
  }
  const area = ctx.createLinearGradient(0, 0, 0, h);
  area.addColorStop(0, hexA(col, .28)); area.addColorStop(1, hexA(col, 0));
  ctx.beginPath(); ctx.moveTo(X(0), Y(pts[0]));
  pts.forEach((v, i) => ctx.lineTo(X(i), Y(v)));
  ctx.lineTo(X(pts.length - 1), h - 2); ctx.lineTo(X(0), h - 2); ctx.closePath();
  ctx.fillStyle = area; ctx.fill();
  ctx.beginPath(); ctx.moveTo(X(0), Y(pts[0]));
  pts.forEach((v, i) => ctx.lineTo(X(i), Y(v)));
  ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 8;
  ctx.fillStyle = col; ctx.beginPath(); ctx.arc(X(pts.length - 1), Y(pts[pts.length - 1]), 2.6, 0, 7); ctx.fill(); ctx.restore();
}

function renderStats() {
  if (!balanceVal) return;
  const scope = scopeTx();
  let inc = 0, exp = 0;
  scope.forEach(t => t.type === 'income' ? inc += t.amount : exp += t.amount);
  inc = convert(inc, BASE_CURRENCY, appCurrency);
  exp = convert(exp, BASE_CURRENCY, appCurrency);
  const balRaw = db.tx.reduce((s, t) => s + (t.type === 'income' ? t.amount : -t.amount), 0);
  const bal = convert(balRaw, BASE_CURRENCY, appCurrency);
  const suffix = state.allTime ? 'всё время' : MONTHS[state.m].toLowerCase();
  incomeLabel.textContent = 'Доходы · ' + suffix;
  expenseLabel.textContent = 'Расходы · ' + suffix;
  savingsLabel.textContent = 'Сбережения · ' + suffix;
  tween(balanceVal, bal, fmtBal); balanceVal.classList.toggle('neg', bal < 0);
  tween(incomeVal, inc, v => fmtMoney(v));
  tween(expenseVal, exp, v => fmtMoney(v));
  const net = inc - exp;
  tween(savingsVal, net, v => fmtNet(v));
  savingsVal.classList.toggle('pos', net > 0); savingsVal.classList.toggle('neg', net < 0);
  const span = new Set(db.tx.map(t => t.date.slice(0, 7))).size;
  balanceSub.textContent = `${db.tx.length} операций · ${span} мес.`;
  const incMap = new Map();
  scope.forEach(t => { if (t.type === 'income') incMap.set(t.catId, (incMap.get(t.catId) || 0) + t.amount); });
  const top = [...incMap.entries()].sort((a, b) => b[1] - a[1])[0];
  incomeSub.textContent = top ? `Лидер: ${CAT[top[0]].icon} ${CAT[top[0]].name}` : 'Нет доходов за период';
  const pct = inc > 0 ? Math.round(net / inc * 100) : null;
  savingsPct.textContent = pct === null ? '—' : pct + '%';
  savingsRing.style.setProperty('--p', clamp(pct ?? 0, 0, 100) + '%');
  savingsRing.style.setProperty('--rc', pct === null ? '#3a5247' : pct < 0 ? 'var(--coral)' : pct < 20 ? 'var(--amber)' : 'var(--mint)');
  savingsSub.textContent = pct === null ? 'Добавьте доход, чтобы увидеть прогресс'
    : pct < 0 ? 'Расходы превышают доходы'
    : pct >= 20 ? 'Отличный темп — так держать' : 'Цель — откладывать 20% дохода';
  renderBudget(exp);
  drawSpark();
}
function renderBudget(exp) {
  budgetBlock.hidden = state.allTime;
  expenseSub.hidden = !state.allTime;
  if (state.allTime) { expenseSub.textContent = scopeTx().filter(t => t.type === 'expense').length + ' расходных операций'; return; }
  const limitRaw = db.limit;
  const limit = convert(limitRaw, BASE_CURRENCY, appCurrency);
  if (!limitRaw) {
    budgetLeft.textContent = 'Лимит не задан'; budgetLeft.classList.remove('over');
    budgetBar.style.width = '0%'; budgetBar.className = 'budget-fill';
    budgetMeta.textContent = 'Нажмите ✎, чтобы задать лимит на месяц';
    return;
  }
  const ratio = exp / limit, left = limit - exp;
  budgetBar.style.width = clamp(ratio * 100, 0, 100) + '%';
  budgetBar.className = 'budget-fill' + (ratio >= 1 ? ' over' : ratio >= 0.8 ? ' warn' : '');
  budgetLeft.classList.toggle('over', left < 0);
  budgetLeft.textContent = left >= 0 ? 'Осталось ' + fmtMoney(left) : 'Перерасход ' + fmtMoney(-left);
  const dim = new Date(state.y, state.m + 1, 0).getDate();
  const isCur = state.y === now0.getFullYear() && state.m === now0.getMonth();
  const isPast = state.y < now0.getFullYear() || (state.y === now0.getFullYear() && state.m < now0.getMonth());
  let meta = 'Лимит ' + fmtMoney(limit);
  if (isCur) {
    const daysLeft = dim - now0.getDate() + 1;
    meta += ` · ${daysLeft} дн. до конца`;
    if (left > 0) meta += ` · ≈ ${fmtMoney(Math.floor(left / daysLeft))}/день`;
  } else if (isPast) meta += ' · месяц завершён';
  budgetMeta.textContent = meta;
}

function dayLabel(dateStr) {
  const today = isoDate(new Date()), yest = isoDate(new Date(Date.now() - 864e5));
  if (dateStr === today) return 'Сегодня';
  if (dateStr === yest) return 'Вчера';
  const s = new Intl.DateTimeFormat('ru-RU', {weekday:'short', day:'numeric', month:'long'}).format(parseDate(dateStr));
  return s.charAt(0).toUpperCase() + s.slice(1);
}
function rowHTML(t) {
  const c = CAT[t.catId];
  const title = t.note || c.name;
  const d = parseDate(t.date);
  const ds = new Intl.DateTimeFormat('ru-RU', {day:'numeric', month:'short'}).format(d).replace('.', '');
  const meta = t.note ? `${esc(c.name)} · ${ds}` : ds;
  const sel = state.selection.has(t.id);
  const sign = t.type === 'income' ? '+' : '−';
  const converted = convert(t.amount, BASE_CURRENCY, appCurrency);
  return `<div class="tx-row${sel ? ' selected' : ''}${state.lastAdded === t.id ? ' flash' : ''}" data-id="${t.id}">
    <label class="cb"><input type="checkbox" class="row-check" ${sel ? 'checked' : ''} aria-label="Выбрать операцию"><span></span></label>
    <span class="cat-tile" style="--c:${c.color}">${c.icon}</span>
    <span class="tx-info"><span class="tx-title">${esc(title)}</span><span class="tx-meta">${meta}</span></span>
    <span class="tx-amt ${t.type}">${sign}${fmtMoney(converted)}</span>
    <button class="row-edit" title="Редактировать" aria-label="Редактировать">${I.pen}</button>
  </div>`;
}
function renderLedger() {
  if (!txList) return;
  const scope = scopeTx(), arr = visibleTx();
  const dateSort = state.filter.sort.startsWith('date');
  const dayNet = new Map();
  if (dateSort) arr.forEach(t => {
    const net = t.type === 'income' ? t.amount : -t.amount;
    dayNet.set(t.date, (dayNet.get(t.date) || 0) + net);
  });
  let html = '', lastDate = null;
  for (const t of arr) {
    if (dateSort && t.date !== lastDate) {
      lastDate = t.date;
      const netRaw = dayNet.get(t.date);
      const net = convert(netRaw, BASE_CURRENCY, appCurrency);
      html += `<div class="day-head"><span>${dayLabel(t.date)}</span><span class="day-net ${net >= 0 ? 'pos' : 'neg'}">${fmtNet(net)}</span></div>`;
    }
    html += rowHTML(t);
  }
  const tpl = document.createElement('template');
  tpl.innerHTML = html;
  const frag = document.createDocumentFragment();
  frag.appendChild(tpl.content);
  txList.replaceChildren(frag);
  const visIds = new Set(arr.map(t => t.id));
  state.selection = new Set([...state.selection].filter(id => visIds.has(id)));
  selectAll.checked = arr.length > 0 && state.selection.size === arr.length;
  selectAll.indeterminate = state.selection.size > 0 && state.selection.size < arr.length;
  bulkBar.hidden = state.selection.size === 0;
  bulkCount.textContent = state.selection.size;
  txCount.textContent = arr.length;
  const empty = arr.length === 0;
  emptyState.hidden = !empty; listHead.hidden = empty; ledgerFoot.hidden = empty;
  if (empty) {
    emptyText.textContent = scope.length === 0
      ? (state.allTime ? 'Пока нет ни одной операции' : 'В этом месяце пока нет операций')
      : 'Ничего не найдено по текущим фильтрам';
    emptyAdd.hidden = scope.length > 0;
    emptyReset.hidden = scope.length === 0;
  } else {
    footInfo.textContent = `Показано ${arr.length} из ${scope.length} за период`;
    const netRaw = arr.reduce((s, t) => s + (t.type === 'income' ? t.amount : -t.amount), 0);
    const net = convert(netRaw, BASE_CURRENCY, appCurrency);
    footSum.textContent = 'Итог: ' + fmtNet(net);
    footSum.className = 'mono ' + (net > 0 ? 'pos' : net < 0 ? 'neg' : '');
  }
  updateLegendActive();
  if (state.lastAdded) {
    const el = txList.querySelector(`[data-id="${state.lastAdded}"]`);
    if (el) el.scrollIntoView({block: 'nearest', behavior: REDUCED ? 'auto' : 'smooth'});
    const id = state.lastAdded;
    setTimeout(() => { if (state.lastAdded === id) state.lastAdded = null; }, 1400);
  }
}

const viewActive = v => v.allTime === state.allTime &&
  v.f.type === state.filter.type && v.f.cat === state.filter.cat &&
  v.f.sort === state.filter.sort && (v.f.q || '').trim().toLowerCase() === state.filter.q.trim().toLowerCase();
function renderViews() {
  if (!viewsChips) return;
  viewsChips.innerHTML = db.views.map(v =>
    `<button class="view-chip${viewActive(v) ? ' on' : ''}" draggable="true" data-id="${v.id}" title="Применить вид · перетащите для порядка">
      ${I.grip}${esc(v.name)}<span class="v-x" data-del="${v.id}" title="Удалить вид">×</span></button>`).join('');
}
function saveView() {
  const name = viewNameInput.value.trim() || `Вид ${db.views.length + 1}`;
  db.views.push({id: uid(), name, allTime: state.allTime, f: {...state.filter}});
  save(); renderViews(); hideViewPop();
  toast(`Вид «${name}» сохранён`, {type: 'ok'});
}
function hideViewPop() { viewNamePop.hidden = true; viewNameInput.value = ''; }

function renderRecent() {
  if (!recentList) return;
  const arr = [...scopeTx()].sort((a, b) =>
    a.date < b.date ? 1 : a.date > b.date ? -1 : b.createdAt - a.createdAt
  ).slice(0, 5);
  if (!arr.length) {
    recentList.innerHTML = '';
    recentEmpty.hidden = false;
    return;
  }
  recentEmpty.hidden = true;
  recentList.innerHTML = arr.map(t => {
    const c = CAT[t.catId], sign = t.type === 'income' ? '+' : '−';
    const note = t.note ? esc(t.note) : `<span class="muted">${esc(c.name)}</span>`;
    const sub = `${dayLabel(t.date)}${t.note ? ' · ' + esc(c.name) : ''}`;
    const convertedAmt = convert(t.amount, BASE_CURRENCY, appCurrency);
    return `<div class="tx-row${t.id === state.lastAdded ? ' added' : ''}" data-id="${t.id}">
      <div class="cat-tile" style="--cat:${c.color};--cat-bg:${hexA(c.color, .15)}">${c.icon}</div>
      <div class="tx-body">
        <div class="tx-title">${note}</div>
        <div class="tx-sub">${sub}</div>
      </div>
      <div class="tx-amt ${t.type}">${sign}${fmtMoney(convertedAmt)}</div>
      <button class="row-edit" title="Редактировать" aria-label="Редактировать">${I.edit}</button>
    </div>`;
  }).join('');
}

function syncFilterUI() {
  if (!searchInput) return;
  if (searchInput.value !== state.filter.q) searchInput.value = state.filter.q;
  typeSeg.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.type === state.filter.type));
  catSelect.querySelectorAll('option').forEach(o => {
    if (!o.value || o.value === 'all') return;
    o.disabled = state.filter.type !== 'all' && CAT[o.value] && CAT[o.value].type !== state.filter.type;
  });
  catSelect.value = state.filter.cat;
  sortSelect.value = state.filter.sort;
}
function syncPeriodUI() {
  savePeriod();
  monthName.textContent = `${MONTHS[state.m]} ${state.y}`;
  prevM.disabled = nextM.disabled = state.allTime;
  document.querySelector('.period-bar').classList.toggle('all-time', state.allTime);
  periodSeg.querySelectorAll('button').forEach(b => b.classList.toggle('on', (b.dataset.period === 'all') === state.allTime));
  todayBtn.hidden = !state.allTime && state.y === now0.getFullYear() && state.m === now0.getMonth();
}
function renderAll() {
  syncPeriodUI(); syncFilterUI();
  renderStats(); renderRecent(); renderDonut(true); renderBars(true); renderLedger(); renderViews();
}

function removeTx(ids) {
  const set = new Set(ids);
  const removed = db.tx.filter(t => set.has(t.id));
  if (!removed.length) return;
  db.tx = db.tx.filter(t => !set.has(t.id));
  ids.forEach(id => state.selection.delete(id));
  save(); renderAll();
  toast(removed.length === 1 ? 'Операция удалена' : `Удалено операций: ${removed.length}`, {
    type: 'warn',
    action: {label: 'Отменить', fn: () => { db.tx.push(...removed); save(); renderAll(); toast('Восстановлено', {type: 'ok'}); }}
  });
}
function announceAdd(t, msg) {
  const out = !state.allTime && t.date.slice(0, 7) !== monthKey();
  toast(msg, {
    type: 'ok',
    action: out ? {label: 'Показать', fn: () => {
      state.y = +t.date.slice(0, 4); state.m = +t.date.slice(5, 7) - 1; state.allTime = false;
      Object.assign(state.filter, {q: '', type: 'all', cat: 'all'});
      renderAll();
    }} : null
  });
}

let scrimTimer = 0;
function updateLock() {
  document.body.classList.toggle('locked', drawer.classList.contains('open') || txDialog.open || confirmDialog.open || rateDialog.open);
}
function openDrawer(id) {
  const t = db.tx.find(x => x.id === id);
  if (!t) return;
  state.drawerId = id;
  const c = CAT[t.catId], mk = t.date.slice(0, 7);
  let catSumRaw = 0;
  db.tx.forEach(x => { if (x.catId === t.catId && x.date.slice(0, 7) === mk) catSumRaw += x.amount; });
  const catSum = convert(catSumRaw, BASE_CURRENCY, appCurrency);
  const full = new Intl.DateTimeFormat('ru-RU', {weekday:'long', day:'numeric', month:'long', year:'numeric'}).format(parseDate(t.date));
  const dtf = new Intl.DateTimeFormat('ru-RU', {day:'2-digit', month:'2-digit', year:'numeric', hour:'2-digit', minute:'2-digit'});
  const converted = convert(t.amount, BASE_CURRENCY, appCurrency);
  drawer.innerHTML = `
    <div class="drawer-head">
      <span class="cat-tile big" style="--c:${c.color}">${c.icon}</span>
      <div class="drawer-title"><b>${esc(c.name)}</b><span class="type-badge ${t.type}">${t.type === 'income' ? 'Доход' : 'Расход'}</span></div>
      <button class="icon-btn" data-act="close" aria-label="Закрыть">${I.x}</button>
    </div>
    <div class="drawer-amt ${t.type}">${t.type === 'income' ? '+' : '−'}${fmtMoney(converted)}</div>
    <dl class="drawer-dl">
      <div><dt>Дата</dt><dd>${full}</dd></div>
      <div><dt>Заметка</dt><dd>${t.note ? esc(t.note) : '—'}</dd></div>
      <div><dt>${esc(c.name)} · ${MONTHS[+mk.slice(5, 7) - 1].toLowerCase()}</dt><dd>${fmtMoney(catSum)}</dd></div>
      <div><dt>Добавлено</dt><dd>${dtf.format(new Date(t.createdAt))}</dd></div>
      ${t.updatedAt ? `<div><dt>Изменено</dt><dd>${dtf.format(new Date(t.updatedAt))}</dd></div>` : ''}
    </dl>
    <div class="drawer-actions">
      <button class="btn primary" data-act="edit">${I.pen} Редактировать</button>
      <button class="btn ghost" data-act="dup">${I.copy} Дублировать на сегодня</button>
      <button class="btn danger" data-act="del">${I.trash} Удалить</button>
    </div>`;
  clearTimeout(scrimTimer);
  scrim.hidden = false;
  requestAnimationFrame(() => scrim.classList.add('show'));
  drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false');
  updateLock();
}
function closeDrawer() {
  drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true');
  scrim.classList.remove('show');
  clearTimeout(scrimTimer);
  scrimTimer = setTimeout(() => { scrim.hidden = true; }, 320);
  state.drawerId = null;
  updateLock();
}

const defaultCatFor = t => t === 'income' ? 'salary' : 'groceries';
function buildChips(type, selected) {
  catChips.innerHTML = CATS.filter(c => c.type === type).map(c =>
    `<button type="button" class="cat-chip${c.id === selected ? ' on' : ''}" data-id="${c.id}" style="--c:${c.color}" aria-pressed="${c.id === selected}">
      <span class="ci">${c.icon}</span><span class="cn">${esc(c.name)}</span></button>`).join('');
}
function setModalType(type, keepCat) {
  modalType = type;
  dlgType.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.t === type));
  modalCat = keepCat && CAT[keepCat] && CAT[keepCat].type === type ? keepCat : defaultCatFor(type);
  buildChips(type, modalCat);
}
function openModal(mode, id) {
  state.editing = mode === 'edit' ? id : null;
  const t = state.editing ? db.tx.find(x => x.id === id) : null;
  if (mode === 'edit' && !t) return;
  dlgTitle.textContent = t ? 'Редактирование' : 'Новая операция';
  dlgSubmit.textContent = t ? 'Сохранить' : 'Добавить';
  setModalType(t ? t.type : state.lastType, t ? t.catId : null);
  const displayAmount = t ? convert(t.amount, BASE_CURRENCY, appCurrency) : 0;
  fAmount.value = displayAmount ? String(displayAmount).replace('.', ',') : '';
  fDate.value = t ? t.date : isoDate(new Date());
  fNote.value = t ? t.note || '' : '';
  fError.hidden = true;
  if (!txDialog.open) txDialog.showModal();
  updateLock();
  setTimeout(() => { fAmount.focus(); fAmount.select(); }, 60);
}
function formFail(msg) {
  fError.textContent = msg; fError.hidden = false;
  const card = txForm; card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake');
}
txForm.addEventListener('submit', e => {
  e.preventDefault();
  const raw = fAmount.value.trim().replace(/\s/g, '').replace(',', '.');
  const displayAmount = Number(raw);
  if (!raw || !isFinite(displayAmount) || displayAmount <= 0) return formFail('Введите сумму больше нуля');
  if (displayAmount > 1e12) return formFail('Слишком большая сумма');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fDate.value)) return formFail('Выберите дату');
  if (!modalCat || !CAT[modalCat]) return formFail('Выберите категорию');
  const note = fNote.value.trim().slice(0, 80);
  const amountInBase = convert(displayAmount, appCurrency, BASE_CURRENCY);
  const rounded = Math.round(amountInBase);
  state.lastType = modalType;
  let t;
  if (state.editing) {
    t = db.tx.find(x => x.id === state.editing);
    if (!t) { txDialog.close(); return; }
    Object.assign(t, {type: modalType, catId: modalCat, amount: rounded, date: fDate.value, note, updatedAt: Date.now()});
  } else {
    t = {id: uid(), type: modalType, catId: modalCat, amount: rounded, date: fDate.value, note, createdAt: Date.now()};
    db.tx.push(t);
  }
  save();
  txDialog.close();
  state.lastAdded = t.id;
  renderAll();
  const sign = (t.type === 'income' ? '+' : '−') + fmtMoney(convert(t.amount, BASE_CURRENCY, appCurrency));
  announceAdd(t, state.editing ? 'Операция обновлена: ' + sign : (t.type === 'income' ? 'Доход добавлен: ' : 'Расход добавлен: ') + sign);
  state.editing = null;
});

function askConfirm({title, text, ok = 'Удалить', onOk}) {
  confirmTitle.textContent = title; confirmText.textContent = text; confirmOk.textContent = ok;
  confirmCb = onOk;
  confirmDialog.showModal(); updateLock();
}
confirmOk.addEventListener('click', () => { confirmDialog.close(); const cb = confirmCb; confirmCb = null; cb && cb(); });
$('confirmCancel').addEventListener('click', () => confirmDialog.close());

function openLimitEdit() {
  limitWrap.hidden = false;
  const displayLimit = convert(db.limit, BASE_CURRENCY, appCurrency);
  limitInput.value = displayLimit ? String(displayLimit).replace('.', ',') : '';
  limitInput.focus(); limitInput.select();
}
function saveLimit() {
  const v = Number(limitInput.value.trim().replace(/\s/g, '').replace(',', '.'));
  if (!isFinite(v) || v < 0) { limitInput.focus(); return; }
  const limitInBase = convert(v, appCurrency, BASE_CURRENCY);
  db.limit = Math.round(limitInBase);
  save(); limitWrap.hidden = true; renderStats();
  toast(db.limit ? 'Лимит на месяц: ' + fmtMoney(convert(db.limit, BASE_CURRENCY, appCurrency)) : 'Лимит отключён', {type: 'ok'});
}

function exportCSV() {
  if (!db.tx.length) { toast('Нет операций для экспорта', {type: 'info'}); return; }
  const cur = CURRENCIES[appCurrency];
  const rows = [[`Дата`, `Тип`, `Категория`, `Сумма (${appCurrency})`, 'Заметка']];
  [...db.tx].sort((a, b) => a.date < b.date ? -1 : 1).forEach(t => {
    let note = t.note || '';
    if (/^[=+\-@]/.test(note)) note = "'" + note;
    const converted = convert(t.amount, BASE_CURRENCY, appCurrency);
    const sumStr = new Intl.NumberFormat('ru-RU', {
      minimumFractionDigits: cur.decimals,
      maximumFractionDigits: cur.decimals
    }).format(converted).replace('.', ',') + (cur.position === 'suffix' ? ' ' + cur.symbol : cur.symbol);
    rows.push([t.date, t.type === 'income' ? 'Доход' : 'Расход', CAT[t.catId].name, sumStr, note]);
  });
  const csv = '\uFEFF' + rows.map(r => r.map(c => /[;"\n]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c).join(';')).join('\r\n');
  const blob = new Blob([csv], {type: 'text/csv;charset=utf-8'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `balance-${isoDate(new Date())}.csv`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  toast(`Экспортировано операций: ${db.tx.length}`, {type: 'ok'});
}

const CBU_API_URL = 'https://cbu.uz/ru/arkhiv-kursov-valyut/json/';

async function fetchRates(manual = false) {
  if (refreshRatesBtn) refreshRatesBtn.classList.add('loading');
  try {
    const res = await fetch(CBU_API_URL, {cache: 'no-store'});
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const list = await res.json();
    if (!Array.isArray(list)) throw new Error('Invalid response');
    let updated = 0;
    for (const item of list) {
      const code = item && item.Ccy;
      if (!code || code === BASE_CURRENCY || !CURRENCIES[code]) continue;
      const rateVal = parseFloat(String(item.Rate).replace(',', '.'));
      const nominal = parseFloat(String(item.Nominal || 1).replace(',', '.')) || 1;
      if (isFinite(rateVal) && rateVal > 0 && isFinite(nominal) && nominal > 0) {
        rates[code] = rateVal / nominal;
        updated++;
      }
    }
    if (!updated) throw new Error('No matching currencies');
    rates[BASE_CURRENCY] = 1;
    save();
    renderCurrencyGrid();
    renderAll();
    if (manual) toast('Курсы ЦБ обновлены', {type: 'ok', duration: 3000});
  } catch (err) {
    if (manual || !navigator.onLine) {
      toast('Не удалось загрузить курсы ЦБ — используются сохранённые', {type: 'warn', duration: 4500});
    }
  } finally {
    if (refreshRatesBtn) refreshRatesBtn.classList.remove('loading');
  }
}

function renderCurrencyGrid() {
  currencyGrid.innerHTML = Object.entries(CURRENCIES).map(([code, c]) => {
    const rate = rates[code] || 1;
    const rateStr = code === BASE_CURRENCY ? 'базовая' : `1 ${code} = ${formatRate(rate)} ${CURRENCIES[BASE_CURRENCY].symbol}`;
    return `<div class="currency-option${code === appCurrency ? ' on' : ''}" data-code="${code}" role="button" tabindex="0" aria-pressed="${code === appCurrency}">
      <span class="currency-flag">${c.flag}</span>
      <span class="currency-info"><span class="currency-name">${esc(c.name)}</span><span class="currency-code">${code}</span><span class="currency-rate">${rateStr}</span></span>
      <span class="currency-sym">${c.symbol}</span>
      <button class="currency-edit" data-edit="${code}" type="button" title="Изменить курс" aria-label="Изменить курс ${code}">${I.pen}</button>
    </div>`;
  }).join('');
}
function formatRate(r) {
  if (r >= 100) return Math.round(r).toLocaleString('ru-RU');
  if (r >= 1) return r.toFixed(2).replace('.', ',');
  return r.toFixed(4).replace('.', ',');
}
function updateCurrencyUI() {
  const sym = CURRENCIES[appCurrency].symbol;
  currencySymbolEl.textContent = sym;
  if (amountSymbol) amountSymbol.textContent = sym;
}
function setCurrency(code) {
  if (!CURRENCIES[code] || code === appCurrency) return;
  appCurrency = code;
  save();
  updateCurrencyUI();
  renderCurrencyGrid();
  renderAll();
  toast(`Валюта: ${CURRENCIES[code].name}`, {type: 'info', duration: 2500});
}
function openRateEditor(code) {
  editingRateCode = code;
  const c = CURRENCIES[code];
  rateCurrencyName.textContent = `${c.flag} ${c.name} (${code})`;
  const currentRate = rates[code] || 1;
  rateInput.value = String(currentRate).replace('.', ',');
  rateError.hidden = true;
  updateRateExample();
  if (!rateDialog.open) rateDialog.showModal();
  updateLock();
  setTimeout(() => { rateInput.focus(); rateInput.select(); }, 60);
}
function updateRateExample() {
  const raw = rateInput.value.trim().replace(',', '.');
  const r = Number(raw);
  if (!isFinite(r) || r <= 0) {
    rateExample.textContent = 'Введите число больше нуля';
    return;
  }
  const example = 100;
  const converted = example * r;
  rateExample.textContent = `Пример: ${example} ${editingRateCode} = ${new Intl.NumberFormat('ru-RU', {maximumFractionDigits: 0}).format(converted)} ${CURRENCIES[BASE_CURRENCY].symbol}`;
}
function saveRate() {
  const raw = rateInput.value.trim().replace(',', '.');
  const r = Number(raw);
  if (!isFinite(r) || r <= 0) {
    rateError.textContent = 'Введите корректный курс (число больше нуля)';
    rateError.hidden = false;
    return;
  }
  rates[editingRateCode] = r;
  save();
  rateDialog.close();
  renderCurrencyGrid();
  renderAll();
  toast(`Курс ${editingRateCode} обновлён`, {type: 'ok'});
  editingRateCode = null;
}
rateInput.addEventListener('input', updateRateExample);
rateInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') { e.preventDefault(); saveRate(); }
  if (e.key === 'Escape') rateDialog.close();
});
rateSave.addEventListener('click', saveRate);
$('rateCancel').addEventListener('click', () => rateDialog.close());
$('rateClose').addEventListener('click', () => rateDialog.close());
rateDialog.addEventListener('click', e => { if (e.target === rateDialog) rateDialog.close(); });
rateDialog.addEventListener('close', updateLock);

if (refreshRatesBtn) {
  refreshRatesBtn.addEventListener('click', e => {
    e.stopPropagation();
    fetchRates(true);
  });
}
currencyBtn.addEventListener('click', e => {
  e.stopPropagation();
  renderCurrencyGrid();
  currencyPop.hidden = !currencyPop.hidden;
});
currencyGrid.addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' ') {
    const opt = e.target.closest('.currency-option');
    if (opt && !e.target.closest('[data-edit]')) { e.preventDefault(); opt.click(); }
  }
});
currencyGrid.addEventListener('click', e => {
  const editBtn = e.target.closest('[data-edit]');
  if (editBtn) {
    e.stopPropagation();
    currencyPop.hidden = true;
    openRateEditor(editBtn.dataset.edit);
    return;
  }
  const btn = e.target.closest('.currency-option');
  if (btn) {
    const newCode = btn.dataset.code;
    if (newCode === appCurrency) { currencyPop.hidden = true; return; }
    if (db.tx.length > 0) {
      askConfirm({
        title: `Сменить валюту на ${CURRENCIES[newCode].name}?`,
        text: 'Суммы хранятся в сумах и будут отображаться в новой валюте по текущему курсу.',
        ok: 'Сменить',
        onOk: () => { setCurrency(newCode); currencyPop.hidden = true; }
      });
    } else {
      setCurrency(newCode);
      currencyPop.hidden = true;
    }
  }
});
document.addEventListener('click', e => {
  if (!e.target.closest('#currencyPop') && !e.target.closest('#currencyBtn')) currencyPop.hidden = true;
  if (viewNamePop && !e.target.closest('#viewNamePop') && !e.target.closest('#saveViewBtn')) hideViewPop();
});

function bind() {
  $('addBtn').addEventListener('click', () => openModal('add'));
  if ($('recentEmptyAdd')) $('recentEmptyAdd').addEventListener('click', () => openModal('add'));
  if (recentList) recentList.addEventListener('click', e => {
    const edit = e.target.closest('.row-edit');
    const row = e.target.closest('.tx-row');
    if (!row) return;
    if (edit) { openModal('edit', row.dataset.id); return; }
    openDrawer(row.dataset.id);
  });
  if (emptyAdd) emptyAdd.addEventListener('click', () => openModal('add'));
  if (emptyReset) emptyReset.addEventListener('click', () => {
    Object.assign(state.filter, {q: '', type: 'all', cat: 'all'});
    syncFilterUI(); renderLedger(); renderViews();
  });
  $('exportBtn').addEventListener('click', exportCSV);
  $('menuBtn').addEventListener('click', e => { e.stopPropagation(); menuPop.hidden = !menuPop.hidden; });
  $('demoBtn').addEventListener('click', () => {
    menuPop.hidden = true;
    askConfirm({
      title: 'Загрузить демо-данные?', ok: 'Загрузить',
      text: 'Текущие операции, лимит и виды будут заменены демонстрационными (в сумах).',
      onOk: () => {
        const snap = {tx: db.tx, limit: db.limit, views: db.views};
        db.tx = seedData(); db.limit = 6000000; db.views = defaultViews();
        state.selection.clear(); save(); renderAll();
        toast('Демо-данные загружены', {type: 'info', action: {label: 'Отменить', fn: () => {
          db.tx = snap.tx; db.limit = snap.limit; db.views = snap.views; save(); renderAll(); toast('Восстановлено', {type: 'ok'});
        }}});
      }
    });
  });
  $('clearBtn').addEventListener('click', () => {
    menuPop.hidden = true;
    if (!db.tx.length) { toast('Данных и так нет', {type: 'info'}); return; }
    askConfirm({
      title: 'Очистить все данные?', ok: 'Очистить',
      text: `Будут удалены все операции (${db.tx.length} шт.).`,
      onOk: () => {
        const snap = [...db.tx];
        db.tx = []; state.selection.clear(); save(); renderAll();
        toast('Все операции удалены', {type: 'warn', action: {label: 'Отменить', fn: () => { db.tx = snap; save(); renderAll(); toast('Восстановлено', {type: 'ok'}); }}});
      }
    });
  });

  prevM.addEventListener('click', () => { state.m--; if (state.m < 0) { state.m = 11; state.y--; } renderAll(); });
  nextM.addEventListener('click', () => { state.m++; if (state.m > 11) { state.m = 0; state.y++; } renderAll(); });
  todayBtn.addEventListener('click', () => { state.y = now0.getFullYear(); state.m = now0.getMonth(); state.allTime = false; renderAll(); });
  periodSeg.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    state.allTime = b.dataset.period === 'all'; renderAll();
  });

  let searchTimer = 0;
  if (searchInput) searchInput.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => { state.filter.q = searchInput.value; renderLedger(); renderViews(); }, 140);
  });
  if (typeSeg) typeSeg.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    state.filter.type = b.dataset.type;
    if (state.filter.cat !== 'all' && state.filter.type !== 'all' && CAT[state.filter.cat].type !== state.filter.type) state.filter.cat = 'all';
    syncFilterUI(); renderLedger(); renderViews();
  });
  if (catSelect) catSelect.addEventListener('change', () => { state.filter.cat = catSelect.value; renderLedger(); renderViews(); });
  if (sortSelect) sortSelect.addEventListener('change', () => { state.filter.sort = sortSelect.value; renderLedger(); renderViews(); });

  if ($('donutSeg')) $('donutSeg').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    state.donutType = b.dataset.t;
    $('donutSeg').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
    renderDonut(true); updateLegendActive();
  });
  if (donut.c) {
    donut.c.addEventListener('mousemove', e => {
      const r = donut.c.getBoundingClientRect();
      const idx = donutHit(e.clientX - r.left, e.clientY - r.top);
      if (idx !== donut.hover) { donut.hover = idx; drawDonut(donut.t); setDonutCenter(idx); }
      donut.c.style.cursor = idx >= 0 ? 'pointer' : 'default';
    });
    donut.c.addEventListener('mouseleave', () => { donut.hover = -1; drawDonut(donut.t); setDonutCenter(-1); });
    donut.c.addEventListener('click', e => {
      const r = donut.c.getBoundingClientRect();
      const idx = donutHit(e.clientX - r.left, e.clientY - r.top);
      if (idx >= 0) toggleDonutFilter(donut.data[idx].cat.id);
    });
  }
  if (legendEl) {
    legendEl.addEventListener('click', e => {
      const li = e.target.closest('li[data-cat]'); if (li) toggleDonutFilter(li.dataset.cat);
    });
    legendEl.addEventListener('mouseover', e => {
      const li = e.target.closest('li[data-cat]'); if (!li || !donut.data) return;
      const idx = donut.data.findIndex(d => d.cat.id === li.dataset.cat);
      if (idx >= 0 && idx !== donut.hover) { donut.hover = idx; drawDonut(donut.t); setDonutCenter(idx); }
    });
    legendEl.addEventListener('mouseleave', () => { donut.hover = -1; drawDonut(donut.t); setDonutCenter(-1); });
  }

  if (bars.c) {
    bars.c.addEventListener('mousemove', e => {
      const r = bars.c.getBoundingClientRect();
      const idx = barsHit(e.clientX - r.left);
      if (idx !== bars.hover) { bars.hover = idx; drawBars(bars.t); idx >= 0 ? showBarsTip(idx) : barsTip.hidden = true; }
      bars.c.style.cursor = idx >= 0 ? 'pointer' : 'default';
    });
    bars.c.addEventListener('mouseleave', () => { bars.hover = -1; drawBars(bars.t); barsTip.hidden = true; });
    bars.c.addEventListener('click', e => {
      const r = bars.c.getBoundingClientRect();
      const idx = barsHit(e.clientX - r.left);
      if (idx >= 0) { const mo = bars.months[idx]; state.y = mo.y; state.m = mo.m; state.allTime = false; renderAll(); }
    });
  }

  if (txList) txList.addEventListener('click', e => {
    if (e.target.matches('.row-check')) {
      const row = e.target.closest('.tx-row');
      e.target.checked ? state.selection.add(row.dataset.id) : state.selection.delete(row.dataset.id);
      renderLedger(); return;
    }
    if (e.target.closest('.cb')) return;
    const edit = e.target.closest('.row-edit');
    const row = e.target.closest('.tx-row');
    if (!row) return;
    if (edit) { openModal('edit', row.dataset.id); return; }
    openDrawer(row.dataset.id);
  });
  if (selectAll) selectAll.addEventListener('change', () => {
    const arr = visibleTx();
    if (selectAll.checked) arr.forEach(t => state.selection.add(t.id));
    else state.selection.clear();
    renderLedger();
  });
  if ($('bulkDelete')) $('bulkDelete').addEventListener('click', () => removeTx([...state.selection]));
  if ($('bulkClear')) $('bulkClear').addEventListener('click', () => { state.selection.clear(); renderLedger(); });

  drawer.addEventListener('click', e => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const id = state.drawerId, act = b.dataset.act;
    if (act === 'close') closeDrawer();
    else if (act === 'edit') { closeDrawer(); openModal('edit', id); }
    else if (act === 'del') { closeDrawer(); removeTx([id]); }
    else if (act === 'dup') {
      const t = db.tx.find(x => x.id === id); if (!t) return;
      const copy = {...t, id: uid(), date: isoDate(new Date()), createdAt: Date.now()};
      delete copy.updatedAt;
      db.tx.push(copy); save(); closeDrawer();
      state.lastAdded = copy.id; renderAll();
      announceAdd(copy, 'Копия создана на сегодня');
    }
  });
  scrim.addEventListener('click', closeDrawer);

  dlgType.addEventListener('click', e => {
    const b = e.target.closest('button'); if (b) setModalType(b.dataset.t);
  });
  catChips.addEventListener('click', e => {
    const b = e.target.closest('button[data-id]'); if (!b) return;
    modalCat = b.dataset.id;
    catChips.querySelectorAll('.cat-chip').forEach(x => {
      const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on);
    });
    fError.hidden = true;
  });
  fAmount.addEventListener('input', () => { fError.hidden = true; });
  $('dlgClose').addEventListener('click', () => txDialog.close());
  $('dlgCancel').addEventListener('click', () => txDialog.close());
  [txDialog, confirmDialog].forEach(d => {
    d.addEventListener('click', e => { if (e.target === d) d.close(); });
    d.addEventListener('close', updateLock);
  });

  if ($('saveViewBtn')) $('saveViewBtn').addEventListener('click', e => {
    e.stopPropagation();
    viewNamePop.hidden = !viewNamePop.hidden;
    if (!viewNamePop.hidden) viewNameInput.focus();
  });
  if ($('viewNameSave')) $('viewNameSave').addEventListener('click', saveView);
  if (viewNameInput) viewNameInput.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); saveView(); } });
  if (viewsChips) {
    viewsChips.addEventListener('click', e => {
      const del = e.target.closest('[data-del]');
      if (del) {
        e.stopPropagation();
        const idx = db.views.findIndex(v => v.id === del.dataset.del);
        if (idx < 0) return;
        const [v] = db.views.splice(idx, 1);
        save(); renderViews();
        toast(`Вид «${v.name}» удалён`, {type: 'warn', action: {label: 'Отменить', fn: () => { db.views.splice(Math.min(idx, db.views.length), 0, v); save(); renderViews(); }}});
        return;
      }
      const chip = e.target.closest('.view-chip'); if (!chip) return;
      const v = db.views.find(x => x.id === chip.dataset.id); if (!v) return;
      state.filter = {...v.f}; state.allTime = v.allTime;
      renderAll();
    });
    viewsChips.addEventListener('dragstart', e => {
      const chip = e.target.closest('.view-chip'); if (!chip) return;
      dragViewId = chip.dataset.id;
      e.dataTransfer.setData('text/plain', dragViewId);
      e.dataTransfer.effectAllowed = 'move';
      chip.classList.add('dragging');
    });
    viewsChips.addEventListener('dragover', e => {
      e.preventDefault(); e.dataTransfer.dropEffect = 'move';
      const chip = e.target.closest('.view-chip');
      viewsChips.querySelectorAll('.drop-hint').forEach(x => x.classList.remove('drop-hint'));
      if (chip && chip.dataset.id !== dragViewId) chip.classList.add('drop-hint');
    });
    viewsChips.addEventListener('drop', e => {
      e.preventDefault();
      const chip = e.target.closest('.view-chip');
      if (!chip || !dragViewId || chip.dataset.id === dragViewId) return;
      const from = db.views.findIndex(v => v.id === dragViewId);
      if (from < 0) return;
      const [item] = db.views.splice(from, 1);
      const to = db.views.findIndex(v => v.id === chip.dataset.id);
      db.views.splice(to < 0 ? db.views.length : to, 0, item);
      save(); renderViews();
    });
    viewsChips.addEventListener('dragend', () => {
      dragViewId = null;
      viewsChips.querySelectorAll('.dragging,.drop-hint').forEach(x => x.classList.remove('dragging', 'drop-hint'));
    });
  }

  if ($('limitEditBtn')) $('limitEditBtn').addEventListener('click', openLimitEdit);
  if ($('limitSaveBtn')) $('limitSaveBtn').addEventListener('click', saveLimit);
  if (limitInput) limitInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); saveLimit(); }
    if (e.key === 'Escape') { limitWrap.hidden = true; }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (!txDialog.open && !confirmDialog.open && !rateDialog.open && drawer.classList.contains('open')) closeDrawer();
      menuPop.hidden = true;
      return;
    }
    if (txDialog.open || confirmDialog.open || rateDialog.open) return;
    const tag = document.activeElement && document.activeElement.tagName;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) return;
    if (e.code === 'KeyN' && !e.metaKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); openModal('add'); }
    else if (e.key === '/' && searchInput) { e.preventDefault(); searchInput.focus(); }
  });

  let resizeTimer = 0;
  const redrawStatic = () => {
    if (donut.c && donut.data) { fitChart(donut); drawDonut(1); }
    if (bars.c && bars.months) { fitChart(bars); drawBars(1); }
    if (sparkCh.c) drawSpark();
  };
  window.addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(redrawStatic, 130); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(redrawStatic);
}

function buildCatSelect() {
  if (!catSelect) return;
  const grp = type => CATS.filter(c => c.type === type).map(c => `<option value="${c.id}">${c.icon} ${esc(c.name)}</option>`).join('');
  catSelect.innerHTML = `<option value="all">Все категории</option>
    <optgroup label="Расходы">${grp('expense')}</optgroup>
    <optgroup label="Доходы">${grp('income')}</optgroup>`;
}

function setupReveal() {
  const els = document.querySelectorAll('.reveal');
  if (REDUCED || !('IntersectionObserver' in window)) { els.forEach(el => el.classList.add('in')); return; }
  els.forEach((el, i) => { el.style.transitionDelay = Math.min(i, 6) * 70 + 'ms'; });
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, {threshold: 0.1});
  els.forEach(el => io.observe(el));
}

buildCatSelect();
bind();
renderAll();
setupReveal();
updateCurrencyUI();
fetchRates(false);
if (firstRun) setTimeout(() => toast('Приложение готово. Основная валюта: сум', {type: 'info', duration: 5000}), 700);

})();