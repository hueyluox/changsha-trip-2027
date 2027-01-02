import { DEFAULT_TRIP_DATA } from "./trip-data.js?v=29";
import { downloadIcs } from "./ics.js?v=29";
import { MAP_NODES, getDayRoutes, renderCartoonMap } from "./cartoon-map.js?v=29";

const STORAGE_KEY = "changsha_trip_2027_v29";
const LEGACY_STORAGE_KEYS = [
  "changsha_trip_2027_v28",
  "changsha_trip_2027_v27",
  "changsha_trip_2027_v26",
  "changsha_trip_2027_v25",
  "changsha_trip_2027_v24",
  "changsha_trip_2027_v23",
  "changsha_trip_2027_v22",
  "changsha_trip_2027_v21",
  "changsha_trip_2027_v20",
  "changsha_trip_2027_v19",
  "changsha_trip_2027_v18",
  "changsha_trip_2027_v17",
  "changsha_trip_2027_v16",
  "changsha_trip_2027_v15",
  "changsha_trip_2027_v14",
  "changsha_trip_2027_v13",
  "changsha_trip_2027_v12",
  "changsha_trip_2027_v11",
  "changsha_trip_2027_v10",
  "changsha_trip_2027_v9",
  "changsha_trip_2027_v8",
  "changsha_trip_2027_v7",
  "changsha_trip_2027_v6",
  "changsha_trip_2027_v5",
  "changsha_trip_2027_v4",
  "changsha_trip_2027_v3",
  "changsha_trip_2027_v2",
  "changsha_trip_2027_v1"
];
const VAULT_KEY = "changsha_trip_2027_private_vault_v1";
const UI_PREFS_KEY = "changsha_trip_2027_ui_prefs_v1";

const ITEM_VAULT_MAP = {
  "d2-7": { key: "showPickupCode", label: "《电波》取票码" },
  "d1-2": { key: "hotelOrder", label: "城际酒店单号" },
  "d1-1": { key: "trainGo", label: "去程高铁备忘" },
  "d3-6": { key: "trainBack", label: "返程高铁备忘" }
};

const VAULT_FIELDS = [
  { key: "showPickupCode", shortLabel: "《电波》取票码", label: "《永不消逝的电波》自助取票码", placeholder: "粘贴 12 位取票码，到大剧院随时看" },
  { key: "hotelOrder", shortLabel: "城际酒店单号", label: "城际酒店订单号", placeholder: "手动粘贴，仅本机可见" },
  { key: "trainGo", shortLabel: "去程高铁备忘", label: "1/1 去程高铁订单号 / 同行人座位", placeholder: "G6002 16车09F 已入表；可记订单号或同行人座次" },
  { key: "trainBack", shortLabel: "返程高铁备忘", label: "1/3 返程高铁订单号 / 同行人座位", placeholder: "G6007 11车02C 已入表；可记订单号或同行人座次" }
];

const CATEGORY_LABELS = {
  transport: "交通",
  hotel: "酒店",
  food: "饮食",
  sight: "游览",
  show: "演出",
  relax: "休整"
};

const EDITABLE_ITEM_FIELDS = [
  "time",
  "category",
  "title",
  "location",
  "mapQuery",
  "transit",
  "transferFromPrev",
  "transferTag",
  "note",
  "warning",
  "bothAltTransfer",
  "rainAltTransfer",
  "noTicketAltTransfer"
];

const ALT_BRANCH_KEYS = ["bothAlt", "rainAlt", "noTicketAlt"];

const ICONS = {
  calendar: `<svg class="icon" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>`,
  map: `<svg class="icon" viewBox="0 0 24 24"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><path d="M9 3v15M15 6v15"/></svg>`,
  checkSquare: `<svg class="icon" viewBox="0 0 24 24"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`,
  utensils: `<svg class="icon" viewBox="0 0 24 24"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>`,
  book: `<svg class="icon" viewBox="0 0 24 24"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>`,
  mapPin: `<svg class="icon" viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  train: `<svg class="icon" viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="15" rx="2"/><path d="M4 11h16M12 3v8M8 21l2-3M16 21l-2-3M8 15h.01M16 15h.01"/></svg>`,
  cloudRain: `<svg class="icon" viewBox="0 0 24 24"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242M16 14v6M8 14v6M12 16v6"/></svg>`,
  sun: `<svg class="icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
  ticket: `<svg class="icon" viewBox="0 0 24 24"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2M13 17v2M13 11v2"/></svg>`,
  edit: `<svg class="icon" viewBox="0 0 24 24"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>`,
  up: `<svg class="icon" viewBox="0 0 24 24"><path d="m18 15-6-6-6 6"/></svg>`,
  down: `<svg class="icon" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>`,
  plus: `<svg class="icon" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>`,
  trash: `<svg class="icon" viewBox="0 0 24 24"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`,
  check: `<svg class="icon" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg>`,
  alert: `<svg class="icon" viewBox="0 0 24 24"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/></svg>`,
  lock: `<svg class="icon" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
  bell: `<svg class="icon" viewBox="0 0 24 24"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>`,
  download: `<svg class="icon" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>`,
  upload: `<svg class="icon" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>`,
  share: `<svg class="icon" viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
  navArrow: `<svg class="icon" viewBox="0 0 24 24"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>`,
  refresh: `<svg class="icon" viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>`,
  phone: `<svg class="icon" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z"/></svg>`,
  copy: `<svg class="icon" viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
  home: `<svg class="icon" viewBox="0 0 24 24"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path d="M9 22V12h6v10"/></svg>`,
  close: `<svg class="icon" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg>`,
  search: `<svg class="icon" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  info: `<svg class="icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>`
};

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function isPlainObject(v) {
  return Boolean(v) && typeof v === "object" && !Array.isArray(v);
}

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// 把已 esc() 转义后的文本里的国内座机号（如 0731-85174931）自动转为一键 tel: 拨号胶囊
function linkifyPhones(escapedHtml) {
  return String(escapedHtml ?? "").replace(/(^|[^\d])(0\d{2,3}-\d{7,8})(?!\d)/g, (_, pre, phone) => {
    const digits = phone.replace(/-/g, "");
    return `${pre}<a class="tel-pill" href="tel:${digits}">${ICONS.phone}<span class="tabular">${phone}</span></a>`;
  });
}

// 仅保护极短的原子数据记号（车次、钟点、温度、金额、短距离/楼层），不包裹长括号或中文地名，避免手机端留白锯齿和溢出
const KEEP_TOGETHER_RE = new RegExp(
  "(?:" +
    [
      "G\\d{3,4}",
      "\\d{1,2}\\s*车\\s*\\d{2}[A-F]",
      "\\d{1,2}:\\d{2}(?:[–—\\-~～]\\d{1,2}:\\d{2})?",
      "\\d{1,2}/\\d{1,2}(?:[–—\\-]\\d{1,2}/\\d{1,2})?",
      "[+-]?\\d+(?:\\.\\d+)?(?:[–—\\-]\\d+(?:\\.\\d+)?)?°C",
      "\\d+(?:[–—\\-]\\d+)?\\s*级",
      "\\d+(?:\\.\\d+)?(?:[–—\\-]\\d+(?:\\.\\d+)?)?\\s*(?:km|m|h\\d*m?)",
      "¥[\\d,]+(?:[–—\\-][\\d,]+)?\\+?",
      "(?:L|B)?\\d{1,2}[F层排座]",
      "D·O·C"
    ].join("|") +
    ")",
  "g"
);

function protectInlineTokens(escapedText) {
  return String(escapedText ?? "").replace(KEEP_TOGETHER_RE, (m) => `<span class="nw">${m}</span>`);
}

function emphasizeLeadTag(html) {
  return String(html ?? "").replace(
    /^((?:<span class="nw">)?(?:(?:①|②|③|④)\s*|(?:\d{1,2}:\d{2}(?:[–—\-]\d{1,2}:\d{2})?\s*)|(?:已电话锁定|已双锁|已锁定|忌口避雷|同楼临时兜底备选|同片区临时备选|满房兜底|商场零等位兜底|必点|必做|招牌|推荐|首选|备选|兜底|避雷|注意|提示|营业|地址)[:：]?)(?:<\/span>)?)/,
    (m) => `<strong class="lead-tag">${m}</strong>`
  );
}

function formatInline(str, { linkPhone = false, leadTag = false } = {}) {
  let out = protectInlineTokens(esc(str));
  if (linkPhone) out = linkifyPhones(out);
  if (leadTag) out = emphasizeLeadTag(out);
  return out;
}

// 渲染带中点分隔的交通/状态短语（至少一侧带空格，兼容「（免定金）· 0731」且绝不误切「君庭·珍湘」「油脂厂·1936」）；长说明自动走满行文字
function renderTransitMeta(transit, { splitSlash = false } = {}) {
  const raw = String(transit ?? "").trim();
  if (!raw) return "";
  const sepRe = splitSlash ? /(?:\s+(?:·|\/)\s*|\s*(?:·|\/)\s+)/ : /(?:\s+·\s*|\s*·\s+)/;
  const parts = raw.split(sepRe).map((s) => s.trim()).filter(Boolean);
  if (!parts.length) return "";
  return parts
    .map((p) => {
      if (/^0\d{2,3}-\d{7,8}$/.test(p)) {
        return linkifyPhones(esc(p));
      }
      const isLong = p.length > 26;
      return `<span class="transit-seg${isLong ? " is-long" : ""}">${formatInline(p, { linkPhone: true })}</span>`;
    })
    .join("");
}

// 把每日 summary 的「A → B → C」渲染成自然换行的动线，箭头紧跟下一节点，不出现行尾孤立箭头
function renderFlowSummary(summary) {
  const rows = String(summary ?? "").split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
  if (!rows.length) return "";
  return rows.map((row) => {
    const segs = row.split(/\s*→\s*/).map((s) => s.trim()).filter(Boolean);
    if (segs.length <= 1) {
      return `<p class="flow-line">${formatInline(row, { linkPhone: true })}</p>`;
    }
    return `
      <p class="flow-line">
        ${segs.map((seg, i) => `<span class="flow-step">${i > 0 ? `<span class="flow-arrow" aria-hidden="true">→</span>` : ""}${formatInline(seg)}</span>`).join("")}
      </p>
    `;
  }).join("");
}

// 把带 \n 的多行文本渲染成有呼吸感的短句列表（彻底告别大段字墙）
function renderBulletLines(text, cls = "note-lines") {
  const lines = String(text ?? "").split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
  if (!lines.length) return "";
  if (lines.length === 1) return `<p class="${cls}-single">${formatInline(lines[0], { linkPhone: true, leadTag: true })}</p>`;
  return `<ul class="${cls}">${lines.map((l) => `<li>${formatInline(l, { linkPhone: true, leadTag: true })}</li>`).join("")}</ul>`;
}

function renderBreakLines(text) {
  return String(text ?? "").split(/\r?\n/).map((s) => formatInline(s.trim(), { linkPhone: true, leadTag: true })).filter(Boolean).join("<br/>");
}

function amapUrl(query) {
  return `https://uri.amap.com/search?keyword=${encodeURIComponent(query || "长沙")}&city=长沙`;
}

function formatClock(totalMinutes) {
  const normalized = ((totalMinutes % 1440) + 1440) % 1440;
  const h = Math.floor(normalized / 60);
  const m = normalized % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

// 解析 "08:45 – 10:30" / "19：30" 并严格校验 0<=h<=23、0<=m<=59，兼容跨午夜时段
function parseTimeRange(timeStr) {
  const raw = String(timeStr || "").replace(/：/g, ":");
  const rangeMatch = raw.match(/(\d{1,2}):(\d{2})\s*[–—\-~～]\s*(\d{1,2}):(\d{2})/);
  if (rangeMatch) {
    const sh = Number(rangeMatch[1]);
    const sm = Number(rangeMatch[2]);
    const eh = Number(rangeMatch[3]);
    const em = Number(rangeMatch[4]);
    if (sh < 0 || sh > 23 || sm < 0 || sm > 59 || eh < 0 || eh > 23 || em < 0 || em > 59) {
      return null;
    }
    const start = sh * 60 + sm;
    let end = eh * 60 + em;
    const crossesMidnight = end < start;
    if (crossesMidnight) end += 1440;
    return {
      start,
      end,
      crossesMidnight,
      startLabel: `${String(sh).padStart(2, "0")}:${String(sm).padStart(2, "0")}`,
      endLabel: `${String(eh).padStart(2, "0")}:${String(em).padStart(2, "0")}`
    };
  }
  const singleMatch = raw.match(/(\d{1,2}):(\d{2})/);
  if (singleMatch) {
    const h = Number(singleMatch[1]);
    const m = Number(singleMatch[2]);
    if (h < 0 || h > 23 || m < 0 || m > 59) return null;
    const mins = h * 60 + m;
    const label = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
    return {
      start: mins,
      end: mins,
      crossesMidnight: false,
      startLabel: label,
      endLabel: label
    };
  }
  return null;
}

// 计算相邻两项的转场间隔，同时标记时间是否倒挂（用于调序后隐藏失真转场条）
function analyzeGap(prevTime, currTime) {
  const p = parseTimeRange(prevTime);
  const c = parseTimeRange(currTime);
  if (!p || !c) return { gap: null, inverted: false };

  let cStart = c.start;
  if (p.crossesMidnight) {
    if (c.start < 6 * 60) cStart = c.start + 1440;
  } else if (c.start < p.end && p.end >= 21 * 60 && c.start <= 4 * 60) {
    const rolled = c.start + 1440 - p.end;
    if (rolled > 0 && rolled <= 240) cStart = c.start + 1440;
  }

  const mins = cStart - p.end;
  if (mins < 0) return { gap: null, inverted: true };
  if (mins === 0 || mins > 12 * 60) return { gap: null, inverted: false };

  const label = mins >= 60
    ? `${Math.floor(mins / 60)} 小时${mins % 60 ? ` ${mins % 60} 分钟` : ""}`
    : `${mins} 分钟`;
  return {
    gap: { mins, label, window: `${p.endLabel}–${c.startLabel}` },
    inverted: false
  };
}

function calcGapInfo(prevTime, currTime) {
  return analyzeGap(prevTime, currTime).gap;
}

function encodeBase64Url(data) {
  const json = JSON.stringify(data);
  const bytes = new TextEncoder().encode(json);
  let binary = "";
  bytes.forEach((b) => { binary += String.fromCharCode(b); });
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decodeBase64Url(str) {
  const padded = str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  const json = new TextDecoder().decode(bytes);
  return JSON.parse(json);
}

function normalizeAltBranch(alt) {
  if (!isPlainObject(alt)) return undefined;
  const out = {};
  const keys = ["time", "category", "title", "location", "mapQuery", "transit", "transferFromPrev", "transferTag", "note", "warning", "altLabel"];
  keys.forEach((k) => {
    if (typeof alt[k] === "string") out[k] = alt[k];
  });
  return Object.keys(out).length ? out : undefined;
}

function normalizeItem(it, fallbackId = "") {
  const item = {
    id: typeof it?.id === "string" && it.id.trim() ? it.id.trim() : (fallbackId || `custom-${Date.now()}`),
    time: typeof it?.time === "string" ? it.time : "",
    title: typeof it?.title === "string" ? it.title : "未命名事项",
    category: typeof it?.category === "string" && CATEGORY_LABELS[it.category] ? it.category : "sight",
    location: typeof it?.location === "string" ? it.location : "",
    mapQuery: typeof it?.mapQuery === "string" ? it.mapQuery : (typeof it?.location === "string" ? it.location : ""),
    transit: typeof it?.transit === "string" ? it.transit : "",
    transferFromPrev: typeof it?.transferFromPrev === "string" ? it.transferFromPrev : "",
    note: typeof it?.note === "string" ? it.note : "",
    warning: typeof it?.warning === "string" ? it.warning : "",
    done: Boolean(it?.done)
  };
  if (typeof it?.transferTag === "string" && it.transferTag) item.transferTag = it.transferTag;
  if (typeof it?.bothAltTransfer === "string") item.bothAltTransfer = it.bothAltTransfer;
  if (typeof it?.rainAltTransfer === "string") item.rainAltTransfer = it.rainAltTransfer;
  if (typeof it?.noTicketAltTransfer === "string") item.noTicketAltTransfer = it.noTicketAltTransfer;
  ALT_BRANCH_KEYS.forEach((k) => {
    const normalized = normalizeAltBranch(it?.[k]);
    if (normalized) item[k] = normalized;
  });
  return item;
}

// 统一校验并补齐缺失分区，防止旧数据、损坏同步串或残缺 JSON 导致白屏
function normalizeTripData(incoming) {
  if (!isPlainObject(incoming)) return null;
  const recognizedKeys = ["meta", "bookings", "alarms", "days", "food", "packing", "insights", "quickNotes"];
  if (!recognizedKeys.some((k) => k in incoming)) return null;

  const base = deepClone(DEFAULT_TRIP_DATA);

  if (isPlainObject(incoming.meta)) {
    base.meta = {
      ...base.meta,
      ...incoming.meta,
      dietRules: Array.isArray(incoming.meta.dietRules)
        ? incoming.meta.dietRules.map((r) => String(r ?? "")).filter(Boolean)
        : base.meta.dietRules
    };
  }

  if (Array.isArray(incoming.bookings)) {
    const validBookings = incoming.bookings.filter(isPlainObject).map((b, idx) => ({
      id: typeof b.id === "string" && b.id ? b.id : `bk-${idx + 1}`,
      type: typeof b.type === "string" ? b.type : "hotel",
      status: b.status === "confirmed" ? "confirmed" : "pending",
      title: String(b.title ?? ""),
      badge: String(b.badge ?? ""),
      spec: String(b.spec ?? ""),
      price: String(b.price ?? ""),
      address: String(b.address ?? ""),
      mapQuery: String(b.mapQuery ?? b.address ?? "长沙"),
      notes: Array.isArray(b.notes) ? b.notes.map((n) => String(n ?? "")) : []
    }));
    if (validBookings.length) base.bookings = validBookings;
  }

  if (Array.isArray(incoming.alarms)) {
    const validAlarms = incoming.alarms.filter(isPlainObject).map((a, idx) => ({
      id: typeof a.id === "string" && a.id ? a.id : `al-${idx + 1}`,
      date: String(a.date ?? ""),
      time: String(a.time ?? "09:00"),
      remindMinutes: Number.isFinite(Number(a.remindMinutes)) ? Number(a.remindMinutes) : 10,
      title: String(a.title ?? ""),
      channel: String(a.channel ?? ""),
      detail: String(a.detail ?? ""),
      priority: typeof a.priority === "string" ? a.priority : "high",
      done: Boolean(a.done)
    }));
    if (validAlarms.length) base.alarms = validAlarms;
  }

  if (Array.isArray(incoming.days)) {
    const validDays = incoming.days.filter(isPlainObject).map((d, idx) => {
      const fallbackDay = base.days[idx] || base.days[0];
      const rawItems = Array.isArray(d.items) ? d.items.filter(isPlainObject) : (fallbackDay?.items || []);
      return {
        id: typeof d.id === "string" && d.id ? d.id : (fallbackDay?.id || `day-${idx + 1}`),
        date: typeof d.date === "string" ? d.date : (fallbackDay?.date || ""),
        label: typeof d.label === "string" ? d.label : (fallbackDay?.label || `Day ${idx + 1}`),
        weekday: typeof d.weekday === "string" ? d.weekday : (fallbackDay?.weekday || ""),
        weather: typeof d.weather === "string" ? d.weather : (fallbackDay?.weather || ""),
        weatherTone: typeof d.weatherTone === "string" ? d.weatherTone : (fallbackDay?.weatherTone || ""),
        theme: typeof d.theme === "string" ? d.theme : (fallbackDay?.theme || ""),
        summary: typeof d.summary === "string" ? d.summary : (fallbackDay?.summary || ""),
        items: rawItems.map((it, i) => normalizeItem(it, `${d.id || `d${idx + 1}`}-${i + 1}`))
      };
    });
    if (validDays.length) base.days = validDays;
  }

  if (isPlainObject(incoming.food)) {
    if (Array.isArray(incoming.food.picks)) {
      const picks = incoming.food.picks.filter(isPlainObject).map((f) => ({
        name: String(f.name ?? ""),
        category: String(f.category ?? "meal"),
        area: String(f.area ?? ""),
        mustOrder: String(f.mustOrder ?? ""),
        avoid: String(f.avoid ?? ""),
        tip: String(f.tip ?? ""),
        mapQuery: String(f.mapQuery ?? f.name ?? "长沙")
      }));
      if (picks.length) base.food.picks = picks;
    }
    if (Array.isArray(incoming.food.blacklist)) {
      const blacklist = incoming.food.blacklist.filter(isPlainObject).map((b) => ({
        name: String(b.name ?? ""),
        reason: String(b.reason ?? "")
      }));
      if (blacklist.length) base.food.blacklist = blacklist;
    }
  }

  if (Array.isArray(incoming.packing)) {
    base.packing = incoming.packing
      .filter((p) => isPlainObject(p) && typeof p.text === "string" && p.text.trim())
      .map((p, idx) => ({
        id: typeof p.id === "string" && p.id ? p.id : `pk-imp-${idx + 1}`,
        group: typeof p.group === "string" && p.group.trim() ? p.group.trim() : "自添项",
        text: p.text.trim(),
        done: Boolean(p.done)
      }));
  }

  if (Array.isArray(incoming.insights)) {
    const validInsights = incoming.insights.filter(isPlainObject).map((ins) => ({
      title: String(ins.title ?? ""),
      detail: String(ins.detail ?? "")
    }));
    if (validInsights.length) base.insights = validInsights;
  }

  if (typeof incoming.quickNotes === "string") {
    base.quickNotes = incoming.quickNotes;
  }

  return base;
}

// 生成紧凑差分包（仅编码相对 DEFAULT_TRIP_DATA 的变更，微信单条消息轻松发送）
function buildTripDiff(trip) {
  const def = DEFAULT_TRIP_DATA;
  const diff = { v: 1 };

  if ((trip.quickNotes || "") !== (def.quickNotes || "")) {
    diff.n = trip.quickNotes || "";
  }

  const defAlarmsMap = new Map(def.alarms.map((a) => [a.id, a]));
  const alarmsStructureChanged = trip.alarms.length !== def.alarms.length || trip.alarms.some((a) => {
    const da = defAlarmsMap.get(a.id);
    if (!da) return true;
    return a.date !== da.date || a.time !== da.time || a.title !== da.title || a.channel !== da.channel || a.detail !== da.detail;
  });
  if (alarmsStructureChanged) {
    diff.x = diff.x || {};
    diff.x.alarms = trip.alarms;
  } else {
    const doneAlarms = trip.alarms.filter((a) => a.done).map((a) => a.id);
    const defDoneAlarms = def.alarms.filter((a) => a.done).map((a) => a.id);
    if (JSON.stringify(doneAlarms) !== JSON.stringify(defDoneAlarms)) {
      diff.ad = doneAlarms;
    }
  }

  const defPackIds = new Set(def.packing.map((p) => p.id));
  const currPackIds = new Set(trip.packing.map((p) => p.id));
  const removedPacks = def.packing.filter((p) => !currPackIds.has(p.id)).map((p) => p.id);
  const addedPacks = trip.packing.filter((p) => !defPackIds.has(p.id)).map((p) => ({
    id: p.id,
    group: p.group,
    text: p.text,
    done: Boolean(p.done)
  }));
  const donePacks = trip.packing.filter((p) => p.done).map((p) => p.id);
  const defDonePacks = def.packing.filter((p) => p.done).map((p) => p.id);
  if (removedPacks.length) diff.pr = removedPacks;
  if (addedPacks.length) diff.pa = addedPacks;
  if (JSON.stringify(donePacks) !== JSON.stringify(defDonePacks)) diff.pd = donePacks;

  const doneItems = trip.days.flatMap((d) => d.items).filter((i) => i.done).map((i) => i.id);
  const defDoneItems = def.days.flatMap((d) => d.items).filter((i) => i.done).map((i) => i.id);
  if (JSON.stringify(doneItems) !== JSON.stringify(defDoneItems)) {
    diff.id = doneItems;
  }

  const dayDiffs = {};
  trip.days.forEach((day) => {
    const defDay = def.days.find((d) => d.id === day.id);
    if (!defDay) return;
    const defItemsMap = new Map(defDay.items.map((i) => [i.id, i]));
    const defOrder = defDay.items.map((i) => i.id);
    const currOrder = day.items.map((i) => i.id);

    const edited = {};
    const added = [];

    day.items.forEach((it) => {
      const dit = defItemsMap.get(it.id);
      if (!dit) {
        const clean = deepClone(it);
        delete clean.done;
        added.push(clean);
        return;
      }
      const patch = {};
      EDITABLE_ITEM_FIELDS.forEach((k) => {
        if ((it[k] ?? "") !== (dit[k] ?? "")) {
          patch[k] = it[k] ?? "";
        }
      });
      ALT_BRANCH_KEYS.forEach((altKey) => {
        const currAlt = it[altKey];
        const defAlt = dit[altKey];
        if (!currAlt && !defAlt) return;
        if (JSON.stringify(currAlt || null) !== JSON.stringify(defAlt || null)) {
          if (isPlainObject(currAlt) && isPlainObject(defAlt)) {
            const subPatch = {};
            const allKeys = new Set([...Object.keys(currAlt), ...Object.keys(defAlt)]);
            allKeys.forEach((sk) => {
              if ((currAlt[sk] ?? "") !== (defAlt[sk] ?? "")) {
                subPatch[sk] = currAlt[sk] ?? "";
              }
            });
            if (Object.keys(subPatch).length) patch[altKey] = subPatch;
          } else {
            patch[altKey] = currAlt || null;
          }
        }
      });
      if (Object.keys(patch).length) edited[it.id] = patch;
    });

    const dPatch = {};
    if (JSON.stringify(currOrder) !== JSON.stringify(defOrder)) dPatch.o = currOrder;
    if (Object.keys(edited).length) dPatch.e = edited;
    if (added.length) dPatch.a = added;
    if (Object.keys(dPatch).length) dayDiffs[day.id] = dPatch;
  });
  if (Object.keys(dayDiffs).length) diff.d = dayDiffs;

  ["meta", "bookings", "food", "insights"].forEach((section) => {
    if (JSON.stringify(trip[section]) !== JSON.stringify(def[section])) {
      diff.x = diff.x || {};
      diff.x[section] = trip[section];
    }
  });

  return diff;
}

function applyTripDiff(diff) {
  if (!isPlainObject(diff)) return null;
  const base = deepClone(DEFAULT_TRIP_DATA);

  if (typeof diff.n === "string") base.quickNotes = diff.n;

  if (isPlainObject(diff.x)) {
    ["meta", "bookings", "alarms", "food", "insights"].forEach((k) => {
      if (diff.x[k] !== undefined) base[k] = diff.x[k];
    });
  }

  if (Array.isArray(diff.ad)) {
    const doneSet = new Set(diff.ad);
    base.alarms.forEach((a) => { a.done = doneSet.has(a.id); });
  }

  if (Array.isArray(diff.pr)) {
    const removedSet = new Set(diff.pr);
    base.packing = base.packing.filter((p) => !removedSet.has(p.id));
  }
  if (Array.isArray(diff.pa)) {
    const existingIds = new Set(base.packing.map((p) => p.id));
    diff.pa.forEach((p) => {
      if (isPlainObject(p) && typeof p.id === "string" && typeof p.text === "string" && p.text.trim() && !existingIds.has(p.id)) {
        existingIds.add(p.id);
        base.packing.push({
          id: p.id,
          group: typeof p.group === "string" && p.group.trim() ? p.group.trim() : "自添项",
          text: p.text.trim(),
          done: Boolean(p.done)
        });
      }
    });
  }
  if (Array.isArray(diff.pd)) {
    const doneSet = new Set(diff.pd);
    base.packing.forEach((p) => { p.done = doneSet.has(p.id); });
  }

  if (isPlainObject(diff.d)) {
    base.days.forEach((day) => {
      const dPatch = diff.d[day.id];
      if (!isPlainObject(dPatch)) return;
      const itemMap = new Map(day.items.map((i) => [i.id, i]));

      if (isPlainObject(dPatch.e)) {
        Object.entries(dPatch.e).forEach(([itemId, patch]) => {
          const target = itemMap.get(itemId);
          if (!target || !isPlainObject(patch)) return;
          Object.entries(patch).forEach(([k, val]) => {
            if (ALT_BRANCH_KEYS.includes(k)) {
              if (val === null) delete target[k];
              else if (isPlainObject(val)) target[k] = { ...(target[k] || {}), ...val };
            } else {
              target[k] = val;
            }
          });
        });
      }

      if (Array.isArray(dPatch.a)) {
        dPatch.a.forEach((rawAdded) => {
          if (!isPlainObject(rawAdded)) return;
          const added = normalizeItem(rawAdded);
          if (!itemMap.has(added.id)) {
            itemMap.set(added.id, added);
            if (!Array.isArray(dPatch.o)) day.items.push(added);
          }
        });
      }

      if (Array.isArray(dPatch.o)) {
        day.items = dPatch.o.map((id) => itemMap.get(id)).filter(Boolean);
      }
    });
  }

  if (Array.isArray(diff.id)) {
    const doneSet = new Set(diff.id);
    base.days.forEach((d) => d.items.forEach((i) => { i.done = doneSet.has(i.id); }));
  }

  return normalizeTripData(base);
}

function encodeSharePayload(data) {
  return `d.${encodeBase64Url(buildTripDiff(data))}`;
}

function decodeSharePayload(str) {
  const raw = String(str || "").trim();
  if (!raw) return null;
  if (raw.startsWith("d.")) {
    const parsedDiff = decodeBase64Url(raw.slice(2));
    return applyTripDiff(parsedDiff);
  }
  const parsedFull = decodeBase64Url(raw);
  return normalizeTripData(parsedFull);
}

function loadTrip() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = normalizeTripData(JSON.parse(raw));
      if (parsed) return { trip: parsed, migrated: false };
    }

    const fresh = deepClone(DEFAULT_TRIP_DATA);
    for (const legacyKey of LEGACY_STORAGE_KEYS) {
      const legacyRaw = localStorage.getItem(legacyKey);
      if (!legacyRaw) continue;
      let old = null;
      try {
        old = JSON.parse(legacyRaw);
      } catch {
        continue;
      }
      if (!isPlainObject(old)) continue;

      // 升级版本时平滑保留随手记、勾选状态、自添打包项（pk-*）与自添行程项（custom-*）
      if (typeof old.quickNotes === "string") fresh.quickNotes = old.quickNotes;

      const oldAlarms = Array.isArray(old.alarms) ? old.alarms : [];
      const doneAlarms = new Set(oldAlarms.filter((a) => a && a.done).map((a) => a.id));
      fresh.alarms.forEach((a) => { if (doneAlarms.has(a.id)) a.done = true; });

      const oldPacking = Array.isArray(old.packing) ? old.packing : [];
      const donePacks = new Set(oldPacking.filter((p) => p && p.done).map((p) => p.id));
      const defaultPackIds = new Set(fresh.packing.map((p) => p.id));
      fresh.packing.forEach((p) => { if (donePacks.has(p.id)) p.done = true; });
      const seenCustomPackIds = new Set();
      oldPacking.forEach((p) => {
        if (
          isPlainObject(p) &&
          typeof p.id === "string" &&
          p.id.startsWith("pk-") &&
          !defaultPackIds.has(p.id) &&
          !seenCustomPackIds.has(p.id) &&
          typeof p.text === "string" &&
          p.text.trim()
        ) {
          seenCustomPackIds.add(p.id);
          fresh.packing.push({
            id: p.id,
            group: typeof p.group === "string" && p.group.trim() ? p.group.trim() : "自添项",
            text: p.text.trim(),
            done: Boolean(p.done)
          });
        }
      });

      const oldDays = Array.isArray(old.days) ? old.days : [];
      const doneItems = new Set(
        oldDays
          .flatMap((d) => (Array.isArray(d?.items) ? d.items : []))
          .filter((i) => i && i.done)
          .map((i) => i.id)
      );
      fresh.days.forEach((d) => d.items.forEach((i) => { if (doneItems.has(i.id)) i.done = true; }));

      const seenCustomItemIds = new Set();
      oldDays.forEach((oldDay, idx) => {
        const items = Array.isArray(oldDay?.items) ? oldDay.items : [];
        const targetDay = fresh.days.find((d) => d.id === oldDay?.id) || fresh.days[idx] || fresh.days[0];
        if (!targetDay) return;
        items.forEach((it) => {
          if (
            isPlainObject(it) &&
            typeof it.id === "string" &&
            it.id.startsWith("custom-") &&
            !seenCustomItemIds.has(it.id)
          ) {
            seenCustomItemIds.add(it.id);
            targetDay.items.push(normalizeItem(it));
          }
        });
      });

      return { trip: fresh, migrated: true };
    }

    return { trip: fresh, migrated: false };
  } catch {
    return { trip: deepClone(DEFAULT_TRIP_DATA), migrated: false };
  }
}

function loadVault() {
  try {
    const raw = localStorage.getItem(VAULT_KEY);
    if (!raw) return { hotelOrder: "", showPickupCode: "", trainGo: "", trainBack: "" };
    return { hotelOrder: "", showPickupCode: "", trainGo: "", trainBack: "", ...JSON.parse(raw) };
  } catch {
    return { hotelOrder: "", showPickupCode: "", trainGo: "", trainBack: "" };
  }
}

// 解析只读 URL 预览参数 ?today=YYYY-MM-DD（仅用于预览/回归验证，绝不写入 localStorage）
function getQueryTodayOverride() {
  try {
    const val = new URLSearchParams(window.location.search).get("today") || "";
    if (!/^\d{4}-\d{2}-\d{2}$/.test(val)) return null;
    const [y, m, d] = val.split("-").map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    if (dt.getUTCFullYear() !== y || dt.getUTCMonth() + 1 !== m || dt.getUTCDate() !== d) return null;
    return val;
  } catch {
    return null;
  }
}

// 统一按东八区（Asia/Shanghai，固定 UTC+8 无夏令时）返回自然日 YYYY-MM-DD
function getShanghaiTodayStr(now = new Date()) {
  const override = getQueryTodayOverride();
  if (override) return override;
  const shifted = new Date(now.getTime() + 8 * 60 * 60 * 1000);
  const y = shifted.getUTCFullYear();
  const m = String(shifted.getUTCMonth() + 1).padStart(2, "0");
  const d = String(shifted.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getTodayDayId(days, now = new Date()) {
  if (!Array.isArray(days)) return null;
  const todayStr = getShanghaiTodayStr(now);
  const matched = days.find((d) => d && d.date === todayStr);
  return matched ? matched.id : null;
}

function getDefaultDayId(days, now = new Date()) {
  return getTodayDayId(days, now) || days?.[0]?.id || "day-1";
}

function formatShortDate(dateStr) {
  const m = String(dateStr || "").match(/^\d{4}-(\d{2})-(\d{2})$/);
  if (!m) return String(dateStr || "").slice(5).replace("-", "/");
  return `${Number(m[1])}/${Number(m[2])}`;
}

function shortWeekday(weekdayStr) {
  const raw = String(weekdayStr || "").trim();
  const m = raw.match(/^(周[一二三四五六日天])/);
  return m ? m[1] : raw.slice(0, 2);
}

const DAY_PAGER_LABELS = {
  "day-1": "1/1 抵长",
  "day-2": "1/2 省博与电波",
  "day-3": "1/3 橘子洲"
};

function getDayPagerLabel(day) {
  if (!day) return "";
  return DAY_PAGER_LABELS[day.id] || `${formatShortDate(day.date)} ${day.label}`;
}

function loadUiPrefs() {
  try {
    const raw = localStorage.getItem(UI_PREFS_KEY);
    if (!raw) return { rainMode: false, noMuseumTicket: false };
    const parsed = JSON.parse(raw);
    return {
      rainMode: Boolean(parsed?.rainMode),
      noMuseumTicket: Boolean(parsed?.noMuseumTicket)
    };
  } catch {
    return { rainMode: false, noMuseumTicket: false };
  }
}

function saveUiPrefs() {
  try {
    localStorage.setItem(UI_PREFS_KEY, JSON.stringify({
      rainMode: Boolean(state.rainMode),
      noMuseumTicket: Boolean(state.noMuseumTicket)
    }));
  } catch {
    // 忽略存储限制
  }
}

// 解析只读 URL 测试参数 ?now=HH:MM（仅用于验证，绝不写入 localStorage）
function getQueryNowOverride() {
  try {
    const val = new URLSearchParams(window.location.search).get("now") || "";
    const m = val.match(/^([01]?\d|2[0-3]):([0-5]\d)$/);
    if (!m) return null;
    return Number(m[1]) * 60 + Number(m[2]);
  } catch {
    return null;
  }
}

// 返回东八区当前分钟数（0–1439）
function getShanghaiNowMinutes(now = new Date()) {
  const override = getQueryNowOverride();
  if (override !== null) return override;
  const shifted = new Date(now.getTime() + 8 * 60 * 60 * 1000);
  return shifted.getUTCHours() * 60 + shifted.getUTCMinutes();
}

function getCurrentFocusItem(todayDay, nowMins = getShanghaiNowMinutes()) {
  if (!todayDay || !Array.isArray(todayDay.items)) return null;
  let nextCandidate = null;
  for (const item of todayDay.items) {
    if (item.done) continue;
    const view = resolveItemView(item);
    const range = parseTimeRange(view.time);
    if (!range) continue;
    if (nowMins >= range.start && nowMins <= range.end) {
      return { kind: "now", label: "进行中", item, view, startLabel: range.startLabel };
    }
    if (!nextCandidate && range.start > nowMins) {
      nextCandidate = { kind: "next", label: "下一站", item, view, startLabel: range.startLabel };
    }
  }
  return nextCandidate;
}

const initialLoaded = loadTrip();
const initialUiPrefs = loadUiPrefs();
const initialTodayDayId = getTodayDayId(initialLoaded.trip.days);
const initialDefaultDayId = getDefaultDayId(initialLoaded.trip.days);

const state = {
  trip: initialLoaded.trip,
  vault: loadVault(),
  tab: "itinerary", // itinerary | map | checklist | food | notes
  todayDayId: initialTodayDayId,
  dayFilter: initialDefaultDayId, // day-1 | day-2 | day-3 | all
  mapDay: initialDefaultDayId, // day-1 | day-2 | day-3 | all
  userPinnedDay: false, // 用户手动切日期/地图天之后置 true，跨天唤醒不打断
  selectedMapNode: "hotel",
  mapZoomed: false,
  editMode: false, // 平时纯净杂志浏览态；打开后才展示调序/修改/新增按钮
  rainMode: initialUiPrefs.rainMode,
  noMuseumTicket: initialUiPrefs.noMuseumTicket,
  foodFilter: "all",
  foodQuery: "",
  expandedItems: {},
  activeSheet: null, // null | "hotel" | "info"
  editingItemId: null,
  addingDayId: null,
  flashItemId: null,
  flashAlarmId: null,
  shareLink: "",
  pendingSyncData: null
};

syncSelectedMapNode();

// 静默注册离线缓存 Service Worker（仅 HTTPS 或本机预览环境）
if (
  typeof window !== "undefined" &&
  "serviceWorker" in navigator &&
  (window.location.protocol === "https:" || window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")
) {
  navigator.serviceWorker.register("./sw.js?v=29").catch(() => {});
}

function saveTrip() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.trip));
  } catch {
    toast("浏览器存储空间不足，请导出 JSON 备份");
  }
}

if (initialLoaded.migrated) {
  saveTrip();
}

function checkSyncHash() {
  const hash = window.location.hash || "";
  if (hash.startsWith("#sync=")) {
    try {
      const incoming = decodeSharePayload(hash.slice(6));
      if (incoming) {
        state.pendingSyncData = incoming;
      }
    } catch {
      // 忽略无效同步串
    }
  }
}

checkSyncHash();
window.addEventListener("hashchange", () => {
  checkSyncHash();
  if (state.pendingSyncData) render();
});

function saveVault() {
  try {
    localStorage.setItem(VAULT_KEY, JSON.stringify(state.vault));
  } catch {
    toast("本地私密存储失败");
  }
}

let toastTimer = null;
function toast(msg) {
  const root = document.getElementById("toast-root");
  if (!root) return;
  root.innerHTML = `<div class="toast">${esc(msg)}</div>`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { root.innerHTML = ""; }, 2400);
}

function copyText(rawText, label = "") {
  const text = String(rawText ?? "").trim();
  if (!text) {
    toast("暂无内容可复制");
    return;
  }
  const preview = label || (text.length > 22 ? `${text.slice(0, 22)}…` : text);
  const fallbackCopy = () => {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      ta.style.top = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      toast(ok ? `已复制：${preview}` : "复制失败，请长按手动复制");
    } catch {
      toast("复制失败，请长按手动复制");
    }
  };
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).then(() => toast(`已复制：${preview}`)).catch(fallbackCopy);
  } else {
    fallbackCopy();
  }
}

// 统一按东八区（Asia/Shanghai，固定 UTC+8 无夏令时）计算自然日差，杜绝 Math.ceil 误报「明天」
function getShanghaiDayDiff(targetDateStr, now = new Date()) {
  const m = String(targetDateStr || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return null;
  const targetUtcDay = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  const shifted = new Date(now.getTime() + 8 * 60 * 60 * 1000);
  const todayUtcDay = Date.UTC(shifted.getUTCFullYear(), shifted.getUTCMonth(), shifted.getUTCDate());
  return Math.round((targetUtcDay - todayUtcDay) / 86400000);
}

function getNextUrgentNotice() {
  const now = new Date();
  const pendingAlarms = state.trip.alarms
    .filter((a) => !a.done)
    .map((a) => ({ ...a, dt: new Date(`${a.date}T${a.time || "09:00"}:00+08:00`) }))
    .filter((a) => !Number.isNaN(a.dt.getTime()))
    .sort((a, b) => a.dt - b.dt);

  const upcoming = pendingAlarms.find((a) => a.dt.getTime() > now.getTime() - 3600 * 1000);
  if (upcoming) {
    const diffDays = getShanghaiDayDiff(upcoming.date, now);
    const badge = diffDays === null || diffDays <= 0
      ? "今天"
      : diffDays === 1
        ? "明天"
        : `${diffDays} 天后`;
    return {
      urgent: true,
      alarmId: upcoming.id,
      label: `下一节点 · ${badge}`,
      time: `${upcoming.date.slice(5)} ${upcoming.time}`,
      text: upcoming.title
    };
  }

  const daysLeft = getShanghaiDayDiff(state.trip.meta.startDate, now);
  return {
    urgent: false,
    alarmId: null,
    label: daysLeft !== null && daysLeft > 0
      ? `距出发还有 ${daysLeft} 天`
      : (daysLeft === 0 ? "今天出发 · 祝旅途愉快" : "祝长沙旅途愉快"),
    time: "1/1 – 1/3",
    text: "行前抢票与预约均已核对完成"
  };
}

function countStats() {
  const allItems = state.trip.days.flatMap((d) => d.items);
  const doneItems = allItems.filter((i) => i.done).length;
  const doneAlarms = state.trip.alarms.filter((a) => a.done).length;
  return {
    items: `${doneItems}/${allItems.length}`,
    pendingAlarms: state.trip.alarms.length - doneAlarms
  };
}

// 四情景统一解析器：支持 bothAlt / rainAlt / noTicketAlt 与三档转场路线覆盖
function resolveItemView(item) {
  const both = state.rainMode && state.noMuseumTicket;
  let activeAltKey = null;
  if (both && isPlainObject(item.bothAlt)) activeAltKey = "bothAlt";
  else if (state.rainMode && isPlainObject(item.rainAlt)) activeAltKey = "rainAlt";
  else if (state.noMuseumTicket && isPlainObject(item.noTicketAlt)) activeAltKey = "noTicketAlt";

  const activeAlt = activeAltKey ? item[activeAltKey] : null;

  let transferKey = "transferFromPrev";
  let transferFromPrev = item.transferFromPrev || "";

  if (both && typeof item.bothAltTransfer === "string") {
    transferKey = "bothAltTransfer";
    transferFromPrev = item.bothAltTransfer;
  } else if (state.rainMode && !both && typeof item.rainAltTransfer === "string") {
    transferKey = "rainAltTransfer";
    transferFromPrev = item.rainAltTransfer;
  } else if (state.noMuseumTicket && !both && typeof item.noTicketAltTransfer === "string") {
    transferKey = "noTicketAltTransfer";
    transferFromPrev = item.noTicketAltTransfer;
  } else if (activeAlt && typeof activeAlt.transferFromPrev === "string") {
    transferKey = `${activeAltKey}.transferFromPrev`;
    transferFromPrev = activeAlt.transferFromPrev;
  } else if (both && typeof item.rainAltTransfer === "string") {
    transferKey = "rainAltTransfer";
    transferFromPrev = item.rainAltTransfer;
  } else if (both && typeof item.noTicketAltTransfer === "string") {
    transferKey = "noTicketAltTransfer";
    transferFromPrev = item.noTicketAltTransfer;
  }

  const altLabel = (activeAlt && activeAlt.altLabel) || (
    activeAltKey === "bothAlt"
      ? "雨雪 + 无票"
      : activeAltKey === "rainAlt"
        ? "雨雪 B 计划"
        : activeAltKey === "noTicketAlt"
          ? "省博平替"
          : ""
  );

  const time = (activeAlt && activeAlt.time) || item.time || "";
  const category = (activeAlt && activeAlt.category) || item.category || "sight";
  const title = (activeAlt && activeAlt.title !== undefined) ? activeAlt.title : (item.title || "");
  const location = (activeAlt && activeAlt.location !== undefined) ? activeAlt.location : (item.location || "");
  const mapQuery = (activeAlt && activeAlt.mapQuery) || (activeAlt && activeAlt.location) || item.mapQuery || item.location || "";
  const transit = (activeAlt && activeAlt.transit !== undefined) ? activeAlt.transit : (item.transit || "");
  const transferTag = (activeAlt && activeAlt.transferTag) || item.transferTag || "转场";
  const note = (activeAlt && activeAlt.note !== undefined) ? activeAlt.note : (item.note || "");
  const warning = (activeAlt && activeAlt.warning !== undefined) ? activeAlt.warning : (item.warning || "");

  return {
    activeAltKey,
    activeAlt,
    altLabel,
    transferKey,
    time,
    category,
    title,
    location,
    mapQuery,
    transit,
    transferFromPrev,
    transferTag,
    note,
    warning
  };
}

function syncSelectedMapNode() {
  if (state.mapDay === "all") return;
  const routes = getDayRoutes(state.rainMode, state.noMuseumTicket);
  const route = routes?.[state.mapDay];
  if (route && Array.isArray(route.stops) && route.stops.length && !route.stops.includes(state.selectedMapNode)) {
    state.selectedMapNode = route.stops[0];
  }
}

function getSuggestedNewTime(dayId) {
  const day = state.trip.days.find((d) => d.id === dayId);
  const lastItem = day?.items?.[day.items.length - 1];
  if (!lastItem) return "14:00 – 15:30";
  const parsed = parseTimeRange(resolveItemView(lastItem).time);
  if (!parsed || parsed.crossesMidnight || parsed.end > 22 * 60 + 30) return "14:00 – 15:30";
  const start = parsed.end + 15;
  const end = Math.min(start + 60, 23 * 60 + 45);
  return `${formatClock(start)} – ${formatClock(end)}`;
}

function isMuseumTicketLocked() {
  return Boolean(state.trip.alarms.find((a) => a.id === "al-4")?.done);
}

function renderScenarioToggles({ showMuseumOption = true } = {}) {
  const locked = isMuseumTicketLocked();
  const rainBtn = `
    <button type="button" class="toggle-chip ${state.rainMode ? "active" : ""}" data-action="toggle-rain">
      ${state.rainMode ? ICONS.cloudRain : ICONS.sun}
      <span>${state.rainMode ? "雨天 B 计划" : "晴天方案"}</span>
    </button>
  `;
  let museumBtn = "";
  if (!locked || state.noMuseumTicket) {
    museumBtn = `
      <button type="button" class="toggle-chip ${state.noMuseumTicket ? "active-warn" : ""}" data-action="toggle-museum">
        ${ICONS.ticket}
        <span>${state.noMuseumTicket ? "省博无票平替（点击关回）" : "省博有票"}</span>
      </button>
    `;
  } else if (showMuseumOption) {
    museumBtn = `
      <button type="button" class="toggle-chip toggle-chip-subtle" data-action="toggle-museum">
        ${ICONS.ticket}
        <span>省博已锁 · 预演平替</span>
      </button>
    `;
  }
  return `<div class="scenario-toggles ${museumBtn ? "" : "single-toggle"}">${rainBtn}${museumBtn}</div>`;
}

function renderHero() {
  const notice = getNextUrgentNotice();
  const compactMobile = state.tab !== "itinerary";
  return `
    <header class="hero-banner ${compactMobile ? "mobile-compact" : ""}">
      <img class="hero-img" src="assets/hero-changsha.jpg" alt="冬日长沙湘江、杜甫江阁、橘子洲与梅溪湖水彩插画" />
      <div class="hero-scrim" aria-hidden="true"></div>

      <div class="hero-top-actions">
        <button type="button" class="hero-pill hero-pill-btn" data-action="open-info-sheet" aria-label="查看实测天气与饮食红线">
          ${/无雨/.test(state.trip.meta.weatherPill || "") || !/(雨|雪)/.test(state.trip.meta.weatherPill || "") ? ICONS.sun : ICONS.cloudRain}<span>${esc(state.trip.meta.weatherPill || "0–11°C 干冷无雨")}</span><span class="hero-pill-hint" aria-hidden="true">${ICONS.info}</span>
        </button>
        <div class="hero-right-actions">
          <button type="button" class="hero-pill hero-pill-btn hero-hotel-btn" data-action="open-hotel-sheet">
            ${ICONS.home}<span>回酒店</span>
          </button>
          <button type="button" class="hero-pill hero-notes-desktop" data-tab="notes">
            ${ICONS.share}<span>笔记与备份</span>
          </button>
        </div>
      </div>

      <div class="hero-content">
        <div class="hero-title-group">
          <div class="seal" aria-hidden="true">湘</div>
          <div>
            <h1 class="hero-title">${esc(state.trip.meta.title)}</h1>
            <p class="hero-sub">${esc(state.trip.meta.dateRange)} · 深圳高铁 ⇄ 长沙</p>
          </div>
        </div>
        <div class="hero-badges">
          <span class="hero-pill">${ICONS.mapPin}<span>住 · 开福寺江景城际</span></span>
          <span class="hero-pill">${ICONS.ticket}<span>1/2 晚 · 舞剧《电波》</span></span>
        </div>
      </div>
    </header>

    ${!compactMobile && notice.urgent ? `
      <button type="button" class="mobile-urgent-strip" data-action="jump-to-alarm" data-alarm-id="${esc(notice.alarmId || "")}">
        <span class="urgent-left">
          <span class="urgent-dot"></span>
          <span class="urgent-text">${esc(notice.text)}</span>
        </span>
        <span class="urgent-time tabular">${esc(notice.time)}</span>
      </button>
    ` : ""}
  `;
}

function renderDesktopSidebar() {
  const notice = getNextUrgentNotice();
  const stats = countStats();
  return `
    <aside class="desktop-sidebar">
      <nav class="desktop-nav" aria-label="主导航">
        ${renderNavBtn("itinerary", ICONS.calendar, "三日行程", stats.items)}
        ${renderNavBtn("map", ICONS.map, "卡通路线图", `${Object.keys(MAP_NODES).length} 地标`)}
        ${renderNavBtn("checklist", ICONS.checkSquare, "核对与抢票", stats.pendingAlarms > 0 ? `待办 ${stats.pendingAlarms}` : "已齐")}
        ${renderNavBtn("food", ICONS.utensils, "吃逛与伴手礼", `${state.trip.food.picks.length} 项`)}
        ${renderNavBtn("notes", ICONS.book, "笔记与同步", "本地")}
      </nav>

      <div class="sidebar-card">
        <button type="button" class="countdown-box ${notice.urgent ? "" : "calm"} countdown-btn"
          ${notice.alarmId ? `data-action="jump-to-alarm" data-alarm-id="${esc(notice.alarmId)}"` : `data-tab="checklist"`}>
          <div class="countdown-head">
            <span>${esc(notice.label)}</span>
            <span class="tabular">${esc(notice.time)}</span>
          </div>
          <div>${esc(notice.text)}</div>
        </button>
      </div>

      <section class="sidebar-card">
        <h2 class="quick-title">元旦实测天气</h2>
        <p class="sidebar-weather-note">${esc(state.trip.meta.weatherSummary || "")}</p>
      </section>

      <section class="sidebar-card">
        <h2 class="quick-title">饮食三条红线</h2>
        <ul class="diet-list">
          ${state.trip.meta.dietRules.map((r) => `<li><span class="diet-dot"></span><span>${esc(r)}</span></li>`).join("")}
        </ul>
      </section>
    </aside>
  `;
}

function renderNavBtn(tabKey, icon, label, count) {
  const active = state.tab === tabKey ? "active" : "";
  return `
    <button type="button" class="nav-btn ${active}" data-tab="${tabKey}">
      <span class="nav-btn-left">${icon}<span>${label}</span></span>
      <span class="nav-count">${esc(count)}</span>
    </button>
  `;
}

function renderMobileNav() {
  const items = [
    { key: "itinerary", icon: ICONS.calendar, label: "行程" },
    { key: "map", icon: ICONS.map, label: "地图" },
    { key: "checklist", icon: ICONS.checkSquare, label: "核对" },
    { key: "food", icon: ICONS.utensils, label: "吃逛" },
    { key: "notes", icon: ICONS.book, label: "笔记" }
  ];
  return `
    <div class="mobile-nav-wrap">
      <nav class="mobile-nav" aria-label="底部导航">
        ${items.map((it) => `
          <button type="button" class="mobile-nav-btn ${state.tab === it.key ? "active" : ""}" data-tab="${it.key}">
            ${it.icon}
            <span>${it.label}</span>
          </button>
        `).join("")}
      </nav>
    </div>
  `;
}

function renderSyncBanner() {
  if (!state.pendingSyncData) return "";
  return `
    <div class="paper-card" style="border-color: var(--river); background: var(--river-soft);">
      <div class="card-head">
        <div>
          <h2 class="card-title">检测到一份同步行程链接</h2>
          <p class="view-sub" style="color: var(--river);">确认后将覆盖当前浏览器里的修改版本（本机私密取票码/单号不受影响）。</p>
        </div>
        <div style="display:flex; gap:8px;">
          <button type="button" class="btn btn-primary btn-sm" data-action="apply-sync">导入此行程</button>
          <button type="button" class="btn btn-sm" data-action="dismiss-sync">忽略</button>
        </div>
      </div>
    </div>
  `;
}

function renderItemEditor(dayId, item) {
  const isNew = !item;
  const resolved = item ? resolveItemView(item) : null;
  const v = resolved
    ? {
        id: item.id,
        time: resolved.time,
        title: resolved.title,
        category: resolved.category,
        location: resolved.location,
        transferFromPrev: resolved.transferFromPrev,
        transit: resolved.transit,
        note: resolved.note,
        warning: resolved.warning
      }
    : {
        id: "",
        time: getSuggestedNewTime(dayId),
        title: "",
        category: "sight",
        location: "",
        transferFromPrev: "",
        transit: "",
        note: "",
        warning: ""
      };

  const altKey = resolved?.activeAltKey || "";
  const transferKey = resolved?.transferKey || "transferFromPrev";

  return `
    <form class="editor-panel"
      data-form="${isNew ? "add-item" : "edit-item"}"
      data-day-id="${esc(dayId)}"
      data-item-id="${esc(v.id)}"
      data-alt-key="${esc(altKey)}"
      data-transfer-key="${esc(transferKey)}">
      ${altKey ? `<p class="editor-branch-hint">正在编辑「${esc(resolved.altLabel)}」情景分支，保存后仅更新当前方案，不影响晴天主行程。</p>` : ""}
      <div class="form-grid">
        <div class="field">
          <label>时间段</label>
          <input name="time" value="${esc(v.time)}" placeholder="例如 14:00 – 16:00" required />
        </div>
        <div class="field">
          <label>类别</label>
          <select name="category">
            ${Object.entries(CATEGORY_LABELS).map(([k, lab]) => `<option value="${k}" ${v.category === k ? "selected" : ""}>${lab}</option>`).join("")}
          </select>
        </div>
        <div class="field full">
          <label>事项标题</label>
          <input name="title" value="${esc(v.title)}" placeholder="例如：打卡某咖啡馆 / 调整午饭地点" required />
        </div>
        <div class="field">
          <label>地点名称</label>
          <input name="location" value="${esc(v.location)}" placeholder="高德导航可搜索的名称" />
        </div>
        <div class="field">
          <label>地点标识 / 地铁站</label>
          <input name="transit" value="${esc(v.transit)}" placeholder="例如：2 号线梅溪湖西站步 2 分钟" />
        </div>
        <div class="field full">
          <label>与上一项转场路线（两张卡之间自动显示）</label>
          <input name="transferFromPrev" value="${esc(v.transferFromPrev || "")}" placeholder="例如：地铁 2 号线直达 20 分钟 / 打车约 25 分钟" />
        </div>
        <div class="field full">
          <label>行动与点单备注</label>
          <textarea name="note" placeholder="要做什么、点什么菜、注意事项">${esc(v.note)}</textarea>
        </div>
        <div class="field full">
          <label>避坑红线提醒（可选，留空不显示）</label>
          <input name="warning" value="${esc(v.warning)}" placeholder="例如：拒收臭豆腐 / 提前取号" />
        </div>
      </div>
      <div class="editor-actions">
        <div>
          ${!isNew ? `<button type="button" class="btn btn-danger btn-sm" data-action="delete-item" data-day-id="${esc(dayId)}" data-item-id="${esc(v.id)}">${ICONS.trash}删除</button>` : ""}
        </div>
        <div style="display:flex; gap:8px;">
          <button type="button" class="btn btn-sm" data-action="cancel-edit">取消</button>
          <button type="submit" class="btn btn-primary btn-sm">${ICONS.check}${isNew ? "确认添加" : "保存修改"}</button>
        </div>
      </div>
    </form>
  `;
}

function renderDayPager(day) {
  if (state.dayFilter === "all") return "";
  const days = state.trip.days;
  const idx = days.findIndex((d) => d.id === day.id);
  if (idx < 0) return "";
  const prevDay = idx > 0 ? days[idx - 1] : null;
  const nextDay = idx < days.length - 1 ? days[idx + 1] : null;

  const leftHtml = prevDay
    ? `<button type="button" class="day-pager-btn prev" data-day-filter="${esc(prevDay.id)}" data-from-pager="1">
        <span class="day-pager-dir">← 上一天</span>
        <span class="day-pager-name">${esc(getDayPagerLabel(prevDay))}</span>
      </button>`
    : "";

  const rightHtml = nextDay
    ? `<button type="button" class="day-pager-btn next" data-day-filter="${esc(nextDay.id)}" data-from-pager="1">
        <span class="day-pager-dir">下一天 →</span>
        <span class="day-pager-name">${esc(getDayPagerLabel(nextDay))}</span>
      </button>`
    : `<button type="button" class="day-pager-btn next all-days" data-day-filter="all" data-from-pager="1">
        <span class="day-pager-dir">全景纵览</span>
        <span class="day-pager-name">看全部三天</span>
      </button>`;

  return `
    <nav class="day-pager ${prevDay ? "two-col" : "single-right"}" aria-label="切换上一天或下一天">
      ${leftHtml}
      ${rightHtml}
    </nav>
  `;
}

function renderQuickSheet() {
  if (!state.activeSheet) return "";
  if (state.activeSheet === "hotel") {
    const hotel = state.trip.bookings.find((b) => b.id === "bk-hotel") || {
      title: "长沙芙蓉中路古开福寺江景城际酒店",
      address: "长沙市开福区芙蓉中路一段 88 号 S2 栋 106",
      mapQuery: "长沙芙蓉中路古开福寺江景城际酒店"
    };
    const hotelOrder = String(state.vault.hotelOrder || "").trim();
    return `
      <div class="quick-sheet-backdrop" role="presentation">
        <div class="quick-sheet" role="dialog" aria-modal="true" aria-label="回酒店快捷卡">
          <div class="quick-sheet-head">
            <div class="quick-sheet-title-wrap">
              <span class="quick-sheet-icon">${ICONS.home}</span>
              <div>
                <h3 class="quick-sheet-title">${esc(hotel.title)}</h3>
                <p class="quick-sheet-sub">1 号线开福寺站 3 号口步行约 8 分钟</p>
              </div>
            </div>
            <button type="button" class="btn btn-icon btn-sm" data-action="close-sheet" aria-label="关闭">${ICONS.close}</button>
          </div>
          <div class="quick-sheet-body">
            <div class="sheet-info-box">
              <span class="sheet-info-label">打车地址</span>
              <div class="sheet-info-val">${esc(hotel.address)}</div>
            </div>
            ${hotelOrder ? `
              <div class="sheet-info-box sheet-vault-box">
                <div>
                  <span class="sheet-info-label">本机已存订单号</span>
                  <div class="sheet-info-val tabular mono">${esc(hotelOrder)}</div>
                </div>
                <button type="button" class="btn btn-sm" data-action="copy-text" data-copy="${esc(hotelOrder)}" data-copy-label="酒店订单号">
                  ${ICONS.copy}<span>复制单号</span>
                </button>
              </div>
            ` : ""}
            <div class="sheet-actions">
              <a class="btn btn-primary sheet-btn-lg" href="${amapUrl(hotel.mapQuery || hotel.address)}" target="_blank" rel="noopener noreferrer">
                ${ICONS.navArrow}<span>高德导航回酒店</span>
              </a>
              <button type="button" class="btn sheet-btn-lg" data-action="copy-text" data-copy="${esc(hotel.address)}" data-copy-label="酒店地址">
                ${ICONS.copy}<span>复制地址给滴滴</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (state.activeSheet === "info") {
    return `
      <div class="quick-sheet-backdrop" role="presentation">
        <div class="quick-sheet" role="dialog" aria-modal="true" aria-label="实测天气与饮食红线">
          <div class="quick-sheet-head">
            <div class="quick-sheet-title-wrap">
              <span class="quick-sheet-icon">${/无雨/.test(state.trip.meta.weatherPill || "") || !/(雨|雪)/.test(state.trip.meta.weatherPill || "") ? ICONS.sun : ICONS.cloudRain}</span>
              <div>
                <h3 class="quick-sheet-title">元旦实测天气 · 饮食红线</h3>
                <p class="quick-sheet-sub">${esc(state.trip.meta.weatherPill || "")}</p>
              </div>
            </div>
            <button type="button" class="btn btn-icon btn-sm" data-action="close-sheet" aria-label="关闭">${ICONS.close}</button>
          </div>
          <div class="quick-sheet-body">
            <p class="sheet-weather-summary">${esc(state.trip.meta.weatherSummary || "")}</p>
            <div class="sheet-day-weathers">
              ${state.trip.days.map((d) => `
                <div class="sheet-weather-row">
                  <span class="sheet-weather-day tabular">${esc(formatShortDate(d.date))} ${esc(shortWeekday(d.weekday))}</span>
                  <span class="day-weather-pill ${esc(d.weatherTone || "")}">${d.weatherTone === "mild" ? ICONS.sun : ICONS.cloudRain}<span>${esc(d.weather)}</span></span>
                </div>
              `).join("")}
            </div>
            <div class="sheet-diet-block">
              <h4 class="sheet-section-title">饮食三条红线</h4>
              <ul class="diet-list">
                ${state.trip.meta.dietRules.map((r) => `<li><span class="diet-dot"></span><span>${esc(r)}</span></li>`).join("")}
              </ul>
            </div>
          </div>
        </div>
      </div>
    `;
  }
  return "";
}

function renderItemVaultChip(itemId) {
  const cfg = ITEM_VAULT_MAP[itemId];
  if (!cfg) return "";
  const val = String(state.vault[cfg.key] || "").trim();
  if (!val) return "";
  return `
    <div class="item-vault-chip">
      <div class="item-vault-left">
        ${ICONS.lock}
        <span class="item-vault-label">${esc(cfg.label)}</span>
        <span class="item-vault-val tabular">${esc(val)}</span>
      </div>
      <button type="button" class="copy-link" data-action="copy-text" data-copy="${esc(val)}" data-copy-label="${esc(cfg.label)}">
        ${ICONS.copy}<span>复制</span>
      </button>
    </div>
  `;
}

function renderItineraryView() {
  const daysToShow = state.dayFilter === "all"
    ? state.trip.days
    : state.trip.days.filter((d) => d.id === state.dayFilter);

  const todayDay = state.todayDayId
    ? state.trip.days.find((d) => d.id === state.todayDayId)
    : null;
  const focusInfo = todayDay ? getCurrentFocusItem(todayDay) : null;
  const currentDay = state.dayFilter !== "all"
    ? state.trip.days.find((d) => d.id === state.dayFilter)
    : null;
  const showTodayReturn = Boolean(todayDay && state.dayFilter !== state.todayDayId);
  const currentViewLabel = state.dayFilter === "all"
    ? "全部三天"
    : (currentDay ? formatShortDate(currentDay.date) : "");
  const showMuseumToggle = state.dayFilter === "day-2" || state.dayFilter === "all";

  return `
    <header class="view-header itinerary-header">
      <div>
        <h2 class="view-title">三日行程手账</h2>
        <p class="view-sub">河东开福寺城际为大本营，错峰反挤；点「修改行程」可随时增删调序。</p>
      </div>
      <button type="button" class="btn ${state.editMode ? "btn-primary" : "btn-soft"} btn-sm" data-action="toggle-edit-mode">
        ${state.editMode ? ICONS.check : ICONS.edit}
        <span>${state.editMode ? "完成修改" : "修改行程"}</span>
      </button>
    </header>

    <div class="day-switcher-sticky" role="navigation" aria-label="切换行程日期">
      <div class="day-switcher-grid" role="tablist" aria-label="选择日期">
        ${state.trip.days.map((d) => {
          const isToday = state.todayDayId === d.id;
          const isActive = state.dayFilter === d.id;
          return `
            <button type="button" role="tab" aria-selected="${isActive ? "true" : "false"}"
              class="day-tab-btn ${isActive ? "active" : ""} ${isToday ? "is-today" : ""}"
              data-day-filter="${esc(d.id)}">
              <span class="day-tab-main tabular">${esc(formatShortDate(d.date))}</span>
              <span class="day-tab-sub">${isToday ? `<span class="today-dot" aria-hidden="true"></span>今天` : esc(shortWeekday(d.weekday))}</span>
            </button>
          `;
        }).join("")}
        <button type="button" role="tab" aria-selected="${state.dayFilter === "all" ? "true" : "false"}"
          class="day-tab-btn day-tab-all ${state.dayFilter === "all" ? "active" : ""}"
          data-day-filter="all">
          <span class="day-tab-main">全部</span>
          <span class="day-tab-sub">3天</span>
        </button>
      </div>
    </div>

    ${focusInfo ? `
      <div class="now-bar is-${esc(focusInfo.kind)}">
        <div class="now-bar-main">
          <span class="now-badge ${esc(focusInfo.kind)}">${esc(focusInfo.label)}</span>
          <span class="now-time tabular">${esc(focusInfo.startLabel)}</span>
          <span class="now-title">${esc(focusInfo.view.title)}</span>
        </div>
        <div class="now-bar-actions">
          <button type="button" class="now-action-btn" data-action="jump-focus-item" data-day-id="${esc(todayDay.id)}" data-item-id="${esc(focusInfo.item.id)}">跳过去</button>
          <a class="map-link" href="${amapUrl(focusInfo.view.mapQuery || focusInfo.view.location)}" target="_blank" rel="noopener noreferrer">${ICONS.navArrow}<span>高德</span></a>
        </div>
      </div>
    ` : ""}

    ${showTodayReturn ? `
      <div class="today-return-bar">
        <span class="today-return-info">
          <span class="today-dot" aria-hidden="true"></span>
          <span>当前正在看 ${esc(currentViewLabel)}</span>
        </span>
        <button type="button" class="today-return-btn" data-action="go-today">
          回到今天 ${esc(formatShortDate(todayDay.date))}
        </button>
      </div>
    ` : ""}

    <div class="scenario-strip">
      ${renderScenarioToggles({ showMuseumOption: showMuseumToggle })}
    </div>

    <div class="map-teaser-bar">
      <div class="map-teaser-left">
        <span class="map-teaser-icon">${ICONS.map}</span>
        <div>
          <p class="map-teaser-title">手绘卡通路线地图</p>
          <p class="map-teaser-sub">河东 ⇄ 河西动态箭头，一眼看清从哪到哪</p>
        </div>
      </div>
      <button type="button" class="btn btn-primary btn-sm" data-action="open-map" data-map-day="${state.dayFilter === "all" ? getDefaultDayId(state.trip.days) : state.dayFilter}">打开地图</button>
    </div>

    ${daysToShow.map((day) => {
      const doneCnt = day.items.filter((i) => i.done).length;
      const isToday = state.todayDayId === day.id;
      const resolvedItems = day.items.map((item) => ({ item, view: resolveItemView(item) }));
      return `
        <section class="day-block" data-day-id="${esc(day.id)}" aria-label="${esc(day.label)}">
          <div class="day-head">
            <div>
              <div class="day-title-line">
                <h3 class="day-name">${esc(day.label)} · ${esc(day.weekday)}</h3>
                ${isToday ? `<span class="today-badge">今天</span>` : ""}
                <span class="day-date tabular">${esc(day.date)}</span>
                ${day.weather ? `<span class="day-weather-pill ${esc(day.weatherTone || "")}">${day.weatherTone === "mild" ? ICONS.sun : ICONS.cloudRain}<span>${esc(day.weather)}</span></span>` : ""}
              </div>
              <div class="day-summary">${renderFlowSummary(day.summary)}</div>
            </div>
            <div class="day-head-right">
              <button type="button" class="btn btn-sm" data-action="open-map" data-map-day="${esc(day.id)}">${ICONS.map}<span>本日路线</span></button>
              <span class="day-progress tabular">${doneCnt}/${day.items.length}</span>
            </div>
          </div>

          <ol class="timeline">
            ${resolvedItems.map(({ item, view }, idx) => {
              const isEditing = state.editingItemId === item.id;
              const isExpanded = Boolean(state.expandedItems[item.id]);
              const isDoneCollapsed = item.done && !state.editMode && !isEditing && !isExpanded;
              const isFocus = Boolean(isToday && focusInfo && focusInfo.item.id === item.id);

              let transferHtml = "";
              if (idx > 0 && !isDoneCollapsed) {
                const prevView = resolvedItems[idx - 1].view;
                const { gap, inverted } = analyzeGap(prevView.time, view.time);
                const trimmedTransfer = String(view.transferFromPrev || "").trim();
                // 时间倒挂且无正间隔时隐藏静态旧转场，避免出现空「转场」胶囊或错位起点
                if (gap || (trimmedTransfer && !inverted)) {
                  transferHtml = `
                    <li class="timeline-transfer" aria-label="转场时间">
                      <div class="transfer-rail" aria-hidden="true">
                        <span class="transfer-stem"></span>
                      </div>
                      <div class="transfer-card">
                        <span class="transfer-badge tabular">
                          ${ICONS.train}
                          <span>${esc(view.transferTag)}${gap ? ` ${esc(gap.label)}` : ""}</span>
                          ${gap ? `<span class="transfer-window">${esc(gap.window)}</span>` : ""}
                        </span>
                        ${trimmedTransfer ? `<span class="transfer-desc">${formatInline(trimmedTransfer, { linkPhone: true })}</span>` : ""}
                      </div>
                    </li>
                  `;
                }
              }

              if (isDoneCollapsed) {
                return `
                  <li id="item-${esc(item.id)}" class="timeline-item is-done is-collapsed ${state.flashItemId === item.id ? "is-flash" : ""}">
                    <button type="button" class="check-btn checked"
                      aria-label="取消完成：${esc(view.title)}"
                      data-action="toggle-item" data-day-id="${esc(day.id)}" data-item-id="${esc(item.id)}">
                      ${ICONS.check}
                    </button>
                    <div class="item-collapsed-row">
                      <span class="item-collapsed-time tabular">${esc(view.time)}</span>
                      <span class="item-collapsed-title">${esc(view.title)}</span>
                      <button type="button" class="collapse-toggle-btn" data-action="toggle-expand-item" data-item-id="${esc(item.id)}">展开</button>
                    </div>
                  </li>
                `;
              }

              const noteLines = String(view.note || "").split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
              const canFoldNote = !state.editMode && !isEditing && noteLines.length > 2;
              const isNoteFolded = canFoldNote && !isExpanded;
              const displayedNoteText = isNoteFolded ? noteLines.slice(0, 2).join("\n") : view.note;
              const hiddenLinesCount = noteLines.length - 2;
              const copyTarget = view.mapQuery || view.location;

              return `
                ${transferHtml}
                <li id="item-${esc(item.id)}" class="timeline-item ${item.done ? "is-done" : ""} ${view.activeAlt ? "is-alt" : ""} ${isFocus ? `is-current-now is-focus-${esc(focusInfo.kind)}` : ""} ${state.flashItemId === item.id ? "is-flash" : ""}">
                  <button type="button" class="check-btn ${item.done ? "checked" : ""}"
                    aria-label="标记完成：${esc(view.title)}"
                    data-action="toggle-item" data-day-id="${esc(day.id)}" data-item-id="${esc(item.id)}">
                    ${item.done ? ICONS.check : ""}
                  </button>
                  <div class="item-body">
                    <div class="item-top">
                      <div class="item-time-group">
                        <span class="item-time">${esc(view.time)}</span>
                        <span class="cat-pill ${esc(view.category)}">${esc(CATEGORY_LABELS[view.category] || "事项")}</span>
                        ${isFocus ? `<span class="focus-pill ${esc(focusInfo.kind)}">${esc(focusInfo.label)}</span>` : ""}
                        ${view.activeAlt ? `<span class="alt-pill">${esc(view.altLabel)}</span>` : ""}
                      </div>
                      ${state.editMode ? `
                        <div class="item-actions">
                          <button type="button" class="btn btn-icon btn-sm" title="上移" aria-label="上移"
                            ${idx === 0 ? "disabled" : ""}
                            data-action="move-item" data-dir="-1" data-day-id="${esc(day.id)}" data-item-id="${esc(item.id)}">${ICONS.up}</button>
                          <button type="button" class="btn btn-icon btn-sm" title="下移" aria-label="下移"
                            ${idx === day.items.length - 1 ? "disabled" : ""}
                            data-action="move-item" data-dir="1" data-day-id="${esc(day.id)}" data-item-id="${esc(item.id)}">${ICONS.down}</button>
                          <button type="button" class="btn btn-sm" data-action="edit-item" data-item-id="${esc(item.id)}">
                            ${ICONS.edit}<span>${isEditing ? "收起" : "编辑"}</span>
                          </button>
                        </div>
                      ` : (item.done ? `<button type="button" class="collapse-toggle-btn" data-action="toggle-expand-item" data-item-id="${esc(item.id)}">收起</button>` : "")}
                    </div>

                    <h4 class="item-title">${formatInline(view.title)}</h4>

                    ${renderItemVaultChip(item.id)}

                    ${(view.location || view.transit) ? `
                      <div class="item-loc-row">
                        ${view.location ? `
                          <div class="item-loc-line">
                            <span class="loc-icon" aria-hidden="true">${ICONS.mapPin}</span>
                            <div class="loc-content">
                              <span class="loc-text">${formatInline(view.location)}</span>
                              <span class="loc-action-group">
                                <a class="map-link" href="${amapUrl(view.mapQuery)}" target="_blank" rel="noopener noreferrer">
                                  ${ICONS.navArrow}<span>高德</span>
                                </a>
                                <button type="button" class="copy-link" data-action="copy-text" data-copy="${esc(copyTarget)}" data-copy-label="地址">
                                  ${ICONS.copy}<span>复制</span>
                                </button>
                              </span>
                            </div>
                          </div>
                        ` : ""}
                        ${view.transit ? `
                          <div class="item-loc-line is-transit">
                            <span class="loc-icon" aria-hidden="true">${ICONS.train}</span>
                            <div class="loc-content loc-transit">${renderTransitMeta(view.transit)}</div>
                          </div>
                        ` : ""}
                      </div>
                    ` : ""}

                    ${displayedNoteText ? `<div class="item-note">${renderBulletLines(displayedNoteText, "note-lines")}</div>` : ""}

                    ${canFoldNote ? `
                      <button type="button" class="note-expand-btn" data-action="toggle-expand-item" data-item-id="${esc(item.id)}">
                        ${isNoteFolded ? `展开其余 ${hiddenLinesCount} 条备选与说明` : "收起详细说明"}
                      </button>
                    ` : ""}

                    ${view.warning ? `
                      <div class="item-warning">
                        ${ICONS.alert}
                        <div>${renderBreakLines(view.warning)}</div>
                      </div>
                    ` : ""}

                    ${isEditing ? renderItemEditor(day.id, item) : ""}
                  </div>
                </li>
              `;
            }).join("")}
          </ol>

          ${state.editMode ? `
            <div class="day-foot">
              ${state.addingDayId === day.id
                ? `<div style="width:100%">${renderItemEditor(day.id, null)}</div>`
                : `<button type="button" class="btn btn-sm" data-action="open-add-item" data-day-id="${esc(day.id)}">${ICONS.plus}<span>在 ${esc(day.label)} 新增一项行程</span></button>`}
            </div>
          ` : ""}
          ${renderDayPager(day)}
        </section>
      `;
    }).join("")}
  `;
}

function renderMapView() {
  return `
    <header class="view-header">
      <div>
        <h2 class="view-title">长沙手绘卡通路线图</h2>
        <p class="view-sub">真实河东 / 河西方位一目了然，自动联动晴雨与省博票务状态。</p>
      </div>
      ${renderScenarioToggles({ showMuseumOption: true })}
    </header>

    <div class="map-mobile-hint-bar">
      <span class="map-pan-pill">${state.mapZoomed ? "↔ 左右拖动看全图" : "点任意地标看详情"}</span>
      <span class="map-pan-sub">${state.mapZoomed ? "点步进条自动居中" : "需细看点右上放大"}</span>
    </div>

    ${renderCartoonMap({
      activeDay: state.mapDay,
      selectedNodeId: state.selectedMapNode,
      rainMode: state.rainMode,
      noMuseumTicket: state.noMuseumTicket,
      zoomed: state.mapZoomed,
      amapUrl
    })}
  `;
}

function renderVaultQuickStripHtml() {
  const filled = VAULT_FIELDS
    .map((f) => ({ ...f, val: String(state.vault[f.key] || "").trim() }))
    .filter((f) => f.val);
  if (!filled.length) return "";
  return `
    <div class="vault-quick-strip" aria-label="已存凭证速览">
      ${filled.map((f) => `
        <div class="vault-quick-chip">
          <div class="vault-quick-meta">
            <span class="vault-quick-label">${esc(f.shortLabel)}</span>
            <span class="vault-quick-val tabular">${esc(f.val)}</span>
          </div>
          <button type="button" class="btn btn-sm" data-action="copy-vault" data-vault-key="${esc(f.key)}" data-copy-label="${esc(f.shortLabel)}">
            ${ICONS.copy}<span>复制</span>
          </button>
        </div>
      `).join("")}
    </div>
  `;
}

function renderChecklistView() {
  const doneAlarms = state.trip.alarms.filter((a) => a.done).length;
  const pendingAlarms = state.trip.alarms.length - doneAlarms;
  const donePack = state.trip.packing.filter((p) => p.done).length;
  const checklistSub = pendingAlarms > 0
    ? `酒店、舞剧、往返高铁、省博、岳麓书院与橘子洲均已稳锁，下方还有 ${pendingAlarms} 项行程中待办提醒。`
    : "酒店、舞剧、往返高铁、省博、岳麓书院与橘子洲门票均已稳锁，全部提醒已完成。";
  return `
    <header class="view-header">
      <div>
        <h2 class="view-title">已订凭证 · 抢票闹钟 · 打包</h2>
        <p class="view-sub">${esc(checklistSub)}</p>
      </div>
      <div class="header-actions">
        <button type="button" class="btn btn-primary btn-sm" data-action="export-ics">
          ${ICONS.bell}<span>导入日历 (.ics)</span>
        </button>
        <a class="btn btn-sm" href="changsha-2027-alarms.ics" download="changsha-2027-alarms.ics" title="微信内置浏览器如无法下载，点此静态直链">
          ${ICONS.download}<span>直链 .ics</span>
        </a>
      </div>
    </header>

    <section class="section-block">
      <div class="vault-card">
        <div class="section-head">
          <h3 class="section-title">本地私密凭证收纳</h3>
          <span class="status-badge confirmed">仅存本机 · 不上传</span>
        </div>
        <p class="vault-notice">${ICONS.lock}<span>取票码、酒店单号与座次仅存本机，填好后自动透出到对应行程卡并可一键复制。</span></p>
        <div id="vault-quick-mount">${renderVaultQuickStripHtml()}</div>
        <div class="form-grid">
          ${VAULT_FIELDS.map((f) => {
            const val = String(state.vault[f.key] || "");
            return `
              <div class="field">
                <label>${esc(f.label)}</label>
                <div class="vault-input-row">
                  <input data-vault="${esc(f.key)}" value="${esc(val)}" placeholder="${esc(f.placeholder)}" />
                  <button type="button" class="btn btn-sm vault-copy-btn"
                    data-action="copy-vault" data-vault-key="${esc(f.key)}" data-copy-label="${esc(f.shortLabel)}"
                    ${val.trim() ? "" : "disabled"}>
                    ${ICONS.copy}<span>复制</span>
                  </button>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    </section>

    <section class="section-block">
      <div class="section-head">
        <h3 class="section-title">抢票与预约时间红线（${doneAlarms}/${state.trip.alarms.length}）</h3>
        <div class="inline-btn-group">
          <button type="button" class="btn btn-sm" data-action="export-ics">${ICONS.download}<span>导出 .ics</span></button>
          <a class="btn btn-sm" href="changsha-2027-alarms.ics" download="changsha-2027-alarms.ics" title="微信内置浏览器备用直链">${ICONS.bell}<span>直链 .ics</span></a>
        </div>
      </div>
      <ul class="check-list">
        ${state.trip.alarms.map((a) => `
          <li id="alarm-${esc(a.id)}" class="check-row ${a.done ? "is-done" : ""} ${state.flashAlarmId === a.id ? "is-flash" : ""}">
            <button type="button" class="check-btn ${a.done ? "checked" : ""}"
              aria-label="勾选提醒：${esc(a.title)}"
              data-action="toggle-alarm" data-alarm-id="${esc(a.id)}">
              ${a.done ? ICONS.check : ""}
            </button>
            <div>
              <div class="row-head">
                <span class="row-title">${formatInline(a.title)}</span>
                <span class="row-time-tag ${a.priority === "normal" ? "normal" : ""}">${esc(a.date)} · ${esc(a.time)}</span>
              </div>
              <div class="row-meta">${renderTransitMeta(a.channel, { splitSlash: true })}</div>
              <div class="row-detail">${renderBulletLines(a.detail, "note-lines")}</div>
            </div>
          </li>
        `).join("")}
      </ul>
    </section>

    <section class="section-block">
      <div class="section-head">
        <h3 class="section-title">四大核心预订状态</h3>
      </div>
      <div class="booking-grid">
        ${state.trip.bookings.map((b) => `
          <article class="paper-card">
            <div class="card-head">
              <h4 class="card-title">${esc(b.title)}</h4>
              <span class="status-badge ${esc(b.status)}">${esc(b.badge)}</span>
            </div>
            <p class="booking-spec">${renderBreakLines(b.spec)}</p>
            <p class="booking-price tabular">${esc(b.price)}</p>
            <div class="item-loc-row" style="margin-top:8px;">
              <div class="item-loc-line">
                <span class="loc-icon" aria-hidden="true">${ICONS.mapPin}</span>
                <div class="loc-content">
                  <span class="loc-text">${formatInline(b.address)}</span>
                  <span class="loc-action-group">
                    <a class="map-link" href="${amapUrl(b.mapQuery)}" target="_blank" rel="noopener noreferrer">${ICONS.navArrow}<span>高德</span></a>
                    <button type="button" class="copy-link" data-action="copy-text" data-copy="${esc(b.address || b.mapQuery)}" data-copy-label="地址">${ICONS.copy}<span>复制</span></button>
                  </span>
                </div>
              </div>
            </div>
            <ul class="booking-notes">
              ${b.notes.map((n) => `<li>${formatInline(n, { linkPhone: true, leadTag: true })}</li>`).join("")}
            </ul>
          </article>
        `).join("")}
      </div>
    </section>

    <section class="section-block">
      <div class="section-head">
        <h3 class="section-title">深圳人抗湿冷打包清单（${donePack}/${state.trip.packing.length}）</h3>
      </div>
      <ul class="check-list">
        ${state.trip.packing.map((p) => `
          <li class="check-row check-row-pack ${p.done ? "is-done" : ""}">
            <button type="button" class="check-btn ${p.done ? "checked" : ""}"
              aria-label="勾选物品：${esc(p.text)}"
              data-action="toggle-pack" data-pack-id="${esc(p.id)}">
              ${p.done ? ICONS.check : ""}
            </button>
            <div class="pack-text">
              <span class="cat-pill pack-group-pill">${esc(p.group)}</span><span class="row-title pack-title">${esc(p.text)}</span>
            </div>
            <button type="button" class="btn btn-icon btn-sm pack-del-btn" title="移除" aria-label="移除物品"
              data-action="delete-pack" data-pack-id="${esc(p.id)}">${ICONS.trash}</button>
          </li>
        `).join("")}
      </ul>
      <form class="inline-add" data-form="add-pack">
        <input name="text" placeholder="再补充一件要带的东西（回车添加）" required />
        <button type="submit" class="btn btn-primary">${ICONS.plus}<span>添加</span></button>
      </form>
    </section>
  `;
}

function renderFoodResultsHtml() {
  const q = String(state.foodQuery || "").trim().toLowerCase();
  const onlyBlacklist = state.foodFilter === "blacklist";

  const labelMap = {
    gift: { ok: "带啥", no: "注意" },
    spa: { ok: "项目", no: "注意" },
    shop: { ok: "看点", no: "注意" },
    delivery: { ok: "必点", no: "避开" },
    meal: { ok: "必点", no: "避开" },
    noodle: { ok: "必点", no: "避开" },
    cafe: { ok: "必点", no: "避开" }
  };

  let picks = onlyBlacklist
    ? []
    : (state.foodFilter === "all"
      ? state.trip.food.picks
      : state.trip.food.picks.filter((f) => f.category === state.foodFilter));

  let blacklist = state.trip.food.blacklist;

  if (q) {
    picks = picks.filter((f) =>
      [f.name, f.area, f.mustOrder, f.avoid, f.tip].join(" ").toLowerCase().includes(q)
    );
    blacklist = blacklist.filter((b) =>
      [b.name, b.reason].join(" ").toLowerCase().includes(q)
    );
  }

  const blacklistSection = `
    <section class="section-block">
      <div class="section-head">
        <h3 class="section-title">实锤避雷黑名单（${blacklist.length}）</h3>
      </div>
      ${blacklist.length ? `
        <div class="blacklist-table">
          ${blacklist.map((b) => `
            <div class="black-row">
              <div class="black-name">${esc(b.name)}</div>
              <div class="black-reason">${esc(b.reason)}</div>
            </div>
          `).join("")}
        </div>
      ` : `<p class="empty-hint">避雷黑名单中未匹配到「${esc(state.foodQuery)}」。</p>`}
    </section>
  `;

  if (onlyBlacklist) {
    return blacklistSection;
  }

  const picksSection = `
    <section class="section-block">
      <div class="section-head">
        <h3 class="section-title">严选具体门店（${picks.length}）</h3>
      </div>
      ${picks.length ? `
        <div class="food-list">
          ${picks.map((f) => {
            const lm = labelMap[f.category] || { ok: "必点", no: "避开" };
            return `
              <article class="food-row">
                <div class="food-head">
                  <div class="food-title-block">
                    <h4 class="food-name">${formatInline(f.name)}</h4>
                    <div class="food-area">${renderTransitMeta(f.area)}</div>
                  </div>
                  <span class="loc-action-group">
                    <a class="map-link" href="${amapUrl(f.mapQuery)}" target="_blank" rel="noopener noreferrer">${ICONS.navArrow}<span>高德</span></a>
                    <button type="button" class="copy-link" data-action="copy-text" data-copy="${esc(f.mapQuery || f.name)}" data-copy-label="店名地址">${ICONS.copy}<span>复制</span></button>
                  </span>
                </div>
                <div class="food-kv">
                  <div class="kv-line"><span class="kv-label ok">${lm.ok}</span><div class="kv-val">${renderBulletLines(f.mustOrder, "kv-lines")}</div></div>
                  <div class="kv-line"><span class="kv-label no">${lm.no}</span><div class="kv-val">${renderBulletLines(f.avoid, "kv-lines")}</div></div>
                  <div class="kv-line"><span class="kv-label info">贴士</span><div class="kv-val">${renderBulletLines(f.tip, "kv-lines")}</div></div>
                </div>
              </article>
            `;
          }).join("")}
        </div>
      ` : `<p class="empty-hint">严选门店中未找到「${esc(state.foodQuery)}」。</p>`}
    </section>
  `;

  // 搜索时若命中避雷黑名单，置顶黑名单方便路边店 1 秒验雷
  if (q && blacklist.length) {
    return `${blacklistSection}${picksSection}`;
  }
  return `${picksSection}${q ? "" : blacklistSection}`;
}

function renderFoodView() {
  const categories = [
    { key: "all", label: "全部" },
    { key: "blacklist", label: `避雷黑名单 (${state.trip.food.blacklist.length})` },
    { key: "gift", label: "伴手礼" },
    { key: "spa", label: "足浴按摩" },
    { key: "shop", label: "顺路好店" },
    { key: "delivery", label: "夜宵外卖" },
    { key: "meal", label: "正餐湘菜" },
    { key: "noodle", label: "清爽米粉" },
    { key: "cafe", label: "咖啡烘焙" }
  ];

  return `
    <header class="view-header">
      <div>
        <h2 class="view-title">吃喝玩乐 · 伴手礼与具体门店</h2>
        <p class="view-sub">搜店名/菜名一秒查必点或避雷，支持座机一键拨号与高德导航。</p>
      </div>
    </header>

    <div class="food-controls">
      <div class="food-search-bar">
        <span class="food-search-icon" aria-hidden="true">${ICONS.search}</span>
        <input type="search" class="food-search-input" data-action="food-search"
          value="${esc(state.foodQuery)}"
          placeholder="搜店名、片区、必点菜或查避雷（如：笨罗卜 / 牛肉 / 梅溪湖）"
          aria-label="搜索吃逛门店或避雷黑名单" />
        <button type="button" class="food-search-clear ${state.foodQuery ? "" : "is-hidden"}"
          data-action="clear-food-search" aria-label="清空搜索">${ICONS.close}</button>
      </div>

      <div class="segmented food-tabs" role="tablist" aria-label="筛选门店类别">
        ${categories.map((c) => `
          <button type="button" class="seg-btn ${c.key === "blacklist" ? "seg-btn-danger" : ""} ${state.foodFilter === c.key ? "active" : ""}" data-food-filter="${c.key}">${esc(c.label)}</button>
        `).join("")}
      </div>
    </div>

    <div id="food-results">${renderFoodResultsHtml()}</div>
  `;
}

function renderNotesView() {
  return `
    <header class="view-header">
      <div>
        <h2 class="view-title">随手记 · 调研依据 · 同步备份</h2>
        <p class="view-sub">所有修改自动保存于本机；换手机或发同行人点下方生成同步链接。</p>
      </div>
    </header>

    <section class="section-block">
      <div class="paper-card">
        <h3 class="section-title" style="margin-bottom:10px;">行程随手记</h3>
        <textarea class="notes-area" data-notes placeholder="记下临时想去的小店、同行人忌口、天气提醒……">${esc(state.trip.quickNotes || "")}</textarea>
      </div>
    </section>

    <section class="section-block">
      <div class="paper-card">
        <h3 class="section-title">跨设备同步与备份</h3>
        <p class="view-sub" style="margin-top:4px;">分享链接与导出文件均<strong>不包含</strong>本机私密单号与取票码，放心发给同行人。</p>
        <div class="sync-actions">
          <button type="button" class="btn btn-primary" data-action="make-share-link">${ICONS.share}<span>生成同步链接并复制</span></button>
          <button type="button" class="btn" data-action="export-json">${ICONS.download}<span>导出 JSON</span></button>
          <label class="btn" style="cursor:pointer;">
            ${ICONS.upload}<span>导入 JSON</span>
            <input type="file" accept="application/json" data-action="import-json" style="display:none;" />
          </label>
          <button type="button" class="btn btn-danger" data-action="reset-trip">${ICONS.refresh}<span>恢复初始方案</span></button>
        </div>
        ${state.shareLink ? `
          <div class="share-output-row">
            <input type="text" readonly class="share-url-input" value="${esc(state.shareLink)}" aria-label="跨设备同步链接" data-action="select-share-link" />
            <button type="button" class="btn btn-sm" data-action="copy-share-link">${ICONS.share}<span>复制</span></button>
          </div>
        ` : ""}
      </div>
    </section>

    <section class="section-block">
      <div class="section-head">
        <h3 class="section-title">为什么这么排？${state.trip.insights.length} 条调研定调</h3>
      </div>
      <div class="traps-grid">
        ${state.trip.insights.map((ins) => `
          <article class="paper-card">
            <h4 class="card-title">${esc(ins.title)}</h4>
            <p class="row-detail" style="margin-top:6px;">${esc(ins.detail)}</p>
          </article>
        `).join("")}
      </div>
    </section>
  `;
}

function render(opts = {}) {
  const app = document.getElementById("app");
  if (!app) return;

  const prevMapWrap = app.querySelector(".map-canvas-wrap, .map-stage");
  const prevStepStrip = app.querySelector(".map-step-strip, .map-steps");
  const savedMapScroll = prevMapWrap ? prevMapWrap.scrollLeft : null;
  const savedStepScroll = prevStepStrip ? prevStepStrip.scrollLeft : null;

  let mainHtml = "";
  if (state.tab === "itinerary") mainHtml = renderItineraryView();
  else if (state.tab === "map") mainHtml = renderMapView();
  else if (state.tab === "checklist") mainHtml = renderChecklistView();
  else if (state.tab === "food") mainHtml = renderFoodView();
  else mainHtml = renderNotesView();

  app.innerHTML = `
    ${renderHero()}
    <div class="layout-grid">
      ${renderDesktopSidebar()}
      <main class="main-content">
        ${renderSyncBanner()}
        ${mainHtml}
      </main>
    </div>
    ${renderMobileNav()}
    ${renderQuickSheet()}
  `;

  if (state.tab === "map") {
    const nextMapWrap = app.querySelector(".map-canvas-wrap, .map-stage");
    const nextStepStrip = app.querySelector(".map-step-strip, .map-steps");
    if (nextMapWrap && nextMapWrap.scrollWidth > nextMapWrap.clientWidth) {
      if (opts.centerMap || savedMapScroll === null) {
        const node = MAP_NODES[state.selectedMapNode];
        const ratio = node ? Math.min(1, Math.max(0, node.x / 800)) : 0.5;
        nextMapWrap.scrollLeft = Math.max(0, Math.round(nextMapWrap.scrollWidth * ratio - nextMapWrap.clientWidth / 2));
      } else {
        nextMapWrap.scrollLeft = savedMapScroll;
      }
    }
    if (nextStepStrip && savedStepScroll !== null && !opts.centerMap) {
      nextStepStrip.scrollLeft = savedStepScroll;
    }
  }
}

function switchDayFilter(nextDayId, { scroll = true, forceScroll = false, pin = true } = {}) {
  state.dayFilter = nextDayId;
  state.editingItemId = null;
  state.addingDayId = null;
  if (pin) state.userPinnedDay = true;
  render();

  if (!scroll) return;
  requestAnimationFrame(() => {
    const switcher = appEl.querySelector(".day-switcher-sticky");
    const target = appEl.querySelector(".today-return-bar, .day-block");
    if (!target) return;
    const stickyRect = switcher ? switcher.getBoundingClientRect() : null;
    const isStuck = Boolean(stickyRect && stickyRect.top <= 4);
    const stickyH = stickyRect ? stickyRect.height : 0;
    const targetTop = Math.max(0, target.getBoundingClientRect().top + window.scrollY - stickyH - 12);
    if (forceScroll || isStuck || window.scrollY > targetTop + 8) {
      window.scrollTo({ top: targetTop, behavior: "smooth" });
    }
  });
}

const appEl = document.getElementById("app");

appEl.addEventListener("click", (e) => {
  // 点击遮罩空白处关闭快捷抽屉（点抽屉本体不关闭）
  if (e.target.classList.contains("quick-sheet-backdrop")) {
    state.activeSheet = null;
    render();
    return;
  }

  const mapNodeEl = e.target.closest("[data-map-node]");
  if (mapNodeEl) {
    state.selectedMapNode = mapNodeEl.dataset.mapNode;
    render({ centerMap: state.mapZoomed });
    return;
  }

  const mapDayBtn = e.target.closest("[data-map-day]");
  if (mapDayBtn && !mapDayBtn.dataset.action) {
    state.mapDay = mapDayBtn.dataset.mapDay;
    state.userPinnedDay = true;
    syncSelectedMapNode();
    render({ centerMap: state.mapZoomed });
    return;
  }

  const tabBtn = e.target.closest("[data-tab]");
  if (tabBtn) {
    state.tab = tabBtn.dataset.tab;
    state.editingItemId = null;
    state.addingDayId = null;
    if (state.tab === "map") syncSelectedMapNode();
    render({ centerMap: state.tab === "map" && state.mapZoomed });
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  const dayFilterBtn = e.target.closest("[data-day-filter]");
  if (dayFilterBtn) {
    const fromPager = dayFilterBtn.dataset.fromPager === "1";
    switchDayFilter(dayFilterBtn.dataset.dayFilter, { scroll: true, forceScroll: fromPager, pin: true });
    return;
  }

  const foodFilterBtn = e.target.closest("[data-food-filter]");
  if (foodFilterBtn) {
    state.foodFilter = foodFilterBtn.dataset.foodFilter;
    render();
    return;
  }

  const actionEl = e.target.closest("[data-action]");
  if (!actionEl) return;
  const action = actionEl.dataset.action;

  if (action === "open-hotel-sheet") {
    state.activeSheet = "hotel";
    render();
    return;
  }

  if (action === "open-info-sheet") {
    state.activeSheet = "info";
    render();
    return;
  }

  if (action === "close-sheet") {
    state.activeSheet = null;
    render();
    return;
  }

  if (action === "copy-text") {
    copyText(actionEl.dataset.copy || "", actionEl.dataset.copyLabel || "");
    return;
  }

  if (action === "copy-vault") {
    const key = actionEl.dataset.vaultKey || "";
    copyText(state.vault[key] || "", actionEl.dataset.copyLabel || "");
    return;
  }

  if (action === "toggle-map-zoom") {
    state.mapZoomed = !state.mapZoomed;
    render({ centerMap: state.mapZoomed });
    return;
  }

  if (action === "toggle-expand-item") {
    const id = actionEl.dataset.itemId;
    if (id) {
      state.expandedItems[id] = !state.expandedItems[id];
      render();
    }
    return;
  }

  if (action === "clear-food-search") {
    state.foodQuery = "";
    const input = appEl.querySelector('[data-action="food-search"]');
    if (input) {
      input.value = "";
      input.focus();
    }
    actionEl.classList.add("is-hidden");
    const mount = document.getElementById("food-results");
    if (mount) mount.innerHTML = renderFoodResultsHtml();
    return;
  }

  if (action === "jump-focus-item") {
    const dayId = actionEl.dataset.dayId || state.todayDayId;
    const itemId = actionEl.dataset.itemId || "";
    if (!itemId) return;
    if (dayId) state.dayFilter = dayId;
    state.flashItemId = itemId;
    render();
    setTimeout(() => {
      document.getElementById(`item-${itemId}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 60);
    setTimeout(() => {
      state.flashItemId = null;
      document.getElementById(`item-${itemId}`)?.classList.remove("is-flash");
    }, 1800);
    return;
  }

  if (action === "jump-to-alarm") {
    const alarmId = actionEl.dataset.alarmId || "";
    state.tab = "checklist";
    state.editingItemId = null;
    state.addingDayId = null;
    state.flashAlarmId = alarmId || null;
    render();
    if (alarmId) {
      setTimeout(() => {
        document.getElementById(`alarm-${alarmId}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 60);
      setTimeout(() => {
        state.flashAlarmId = null;
        document.getElementById(`alarm-${alarmId}`)?.classList.remove("is-flash");
      }, 1800);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    return;
  }

  if (action === "go-today") {
    const todayId = state.todayDayId || getDefaultDayId(state.trip.days);
    state.userPinnedDay = false;
    switchDayFilter(todayId, { scroll: true, forceScroll: true, pin: false });
    return;
  }

  if (action === "open-map") {
    state.tab = "map";
    state.mapDay = actionEl.dataset.mapDay || getDefaultDayId(state.trip.days);
    state.userPinnedDay = true;
    syncSelectedMapNode();
    render({ centerMap: state.mapZoomed });
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  if (action === "jump-to-item") {
    const rawItemId = actionEl.dataset.itemId || "";
    const node = MAP_NODES[actionEl.dataset.nodeId || state.selectedMapNode];
    const byDay = node?.jumpItemByDay?.[state.mapDay];
    const resolvedByDay = typeof byDay === "function" ? byDay(state.rainMode, state.noMuseumTicket) : byDay;
    const targetId = (rawItemId && rawItemId !== node?.jumpItemId)
      ? rawItemId
      : (resolvedByDay || rawItemId || node?.jumpItemId);
    if (!targetId) return;
    const targetDay = state.trip.days.find((d) => d.items.some((i) => i.id === targetId));
    state.tab = "itinerary";
    state.dayFilter = targetDay ? targetDay.id : getDefaultDayId(state.trip.days);
    state.userPinnedDay = true;
    state.flashItemId = targetId;
    render();
    setTimeout(() => {
      document.getElementById(`item-${targetId}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 60);
    setTimeout(() => {
      state.flashItemId = null;
      document.getElementById(`item-${targetId}`)?.classList.remove("is-flash");
    }, 1800);
    return;
  }

  if (action === "toggle-edit-mode") {
    state.editMode = !state.editMode;
    if (!state.editMode) {
      state.editingItemId = null;
      state.addingDayId = null;
      toast("已回到纯净浏览模式");
    } else {
      toast("已开启修改模式，可编辑、调序或新增行程");
    }
    render();
    return;
  }

  if (action === "toggle-rain") {
    state.rainMode = !state.rainMode;
    saveUiPrefs();
    syncSelectedMapNode();
    toast(state.rainMode ? "已切换为雨天室内 B 计划（刷新后保持）" : "已切回晴天主方案");
    render();
    return;
  }

  if (action === "toggle-museum") {
    state.noMuseumTicket = !state.noMuseumTicket;
    saveUiPrefs();
    syncSelectedMapNode();
    toast(state.noMuseumTicket ? "已切换为省博无票平替（行程与地图同步更新）" : "已切回湖南博物院主方案");
    render();
    return;
  }

  if (action === "toggle-item") {
    const day = state.trip.days.find((d) => d.id === actionEl.dataset.dayId);
    const item = day?.items.find((i) => i.id === actionEl.dataset.itemId);
    if (item) {
      item.done = !item.done;
      if (item.done) delete state.expandedItems[item.id];
      saveTrip();
      render();
    }
    return;
  }

  if (action === "move-item") {
    const dir = Number(actionEl.dataset.dir);
    const day = state.trip.days.find((d) => d.id === actionEl.dataset.dayId);
    if (!day) return;
    const idx = day.items.findIndex((i) => i.id === actionEl.dataset.itemId);
    const target = idx + dir;
    if (idx >= 0 && target >= 0 && target < day.items.length) {
      const [moved] = day.items.splice(idx, 1);
      day.items.splice(target, 0, moved);
      saveTrip();
      render();
      toast("已调整行程顺序");
    }
    return;
  }

  if (action === "edit-item") {
    const id = actionEl.dataset.itemId;
    state.editingItemId = state.editingItemId === id ? null : id;
    state.addingDayId = null;
    render();
    return;
  }

  if (action === "open-add-item") {
    state.addingDayId = actionEl.dataset.dayId;
    state.editingItemId = null;
    render();
    return;
  }

  if (action === "cancel-edit") {
    state.editingItemId = null;
    state.addingDayId = null;
    render();
    return;
  }

  if (action === "delete-item") {
    if (!window.confirm("确定删除这项行程吗？")) return;
    const day = state.trip.days.find((d) => d.id === actionEl.dataset.dayId);
    if (day) {
      day.items = day.items.filter((i) => i.id !== actionEl.dataset.itemId);
      state.editingItemId = null;
      saveTrip();
      render();
      toast("已删除该行程项");
    }
    return;
  }

  if (action === "toggle-alarm") {
    const a = state.trip.alarms.find((x) => x.id === actionEl.dataset.alarmId);
    if (a) {
      a.done = !a.done;
      saveTrip();
      render();
    }
    return;
  }

  if (action === "toggle-pack") {
    const p = state.trip.packing.find((x) => x.id === actionEl.dataset.packId);
    if (p) {
      p.done = !p.done;
      saveTrip();
      render();
    }
    return;
  }

  if (action === "delete-pack") {
    state.trip.packing = state.trip.packing.filter((x) => x.id !== actionEl.dataset.packId);
    saveTrip();
    render();
    toast("已移除打包项");
    return;
  }

  if (action === "export-ics") {
    const pending = state.trip.alarms.filter((a) => !a.done);
    downloadIcs(pending.length ? pending : state.trip.alarms);
    toast("已下载 .ics 日历文件，点开即可导入日历");
    return;
  }

  if (action === "make-share-link") {
    try {
      const encoded = encodeSharePayload(state.trip);
      const url = `${window.location.origin}${window.location.pathname}#sync=${encoded}`;
      state.shareLink = url;
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(url).then(() => toast("跨设备同步链接已复制")).catch(() => toast("已生成同步链接，点输入框即可复制"));
      } else {
        toast("已生成同步链接，点输入框即可复制");
      }
      render();
    } catch {
      toast("生成链接失败，请改用导出 JSON");
    }
    return;
  }

  if (action === "select-share-link") {
    if (typeof actionEl.select === "function") actionEl.select();
    return;
  }

  if (action === "copy-share-link") {
    if (!state.shareLink) return;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(state.shareLink).then(() => toast("同步链接已复制")).catch(() => toast("请点选输入框手动复制"));
    } else {
      const input = appEl.querySelector(".share-url-input");
      if (input && typeof input.select === "function") input.select();
      toast("已选中链接，直接复制即可");
    }
    return;
  }

  if (action === "export-json") {
    const blob = new Blob([JSON.stringify(state.trip, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "changsha-trip-2027-backup.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast("已导出 JSON 备份");
    return;
  }

  if (action === "reset-trip") {
    if (!window.confirm("确定恢复为初始定稿行程吗？（本地私密凭证不受影响）")) return;
    state.trip = deepClone(DEFAULT_TRIP_DATA);
    state.todayDayId = getTodayDayId(state.trip.days);
    state.rainMode = false;
    state.noMuseumTicket = false;
    state.expandedItems = {};
    state.editingItemId = null;
    state.addingDayId = null;
    state.shareLink = "";
    saveUiPrefs();
    syncSelectedMapNode();
    saveTrip();
    render();
    toast("已恢复初始定稿行程");
    return;
  }

  if (action === "apply-sync") {
    if (state.pendingSyncData) {
      const normalized = normalizeTripData(state.pendingSyncData);
      if (normalized) {
        state.trip = normalized;
        state.todayDayId = getTodayDayId(state.trip.days);
        saveTrip();
        toast("已同步导入链接中的行程");
      } else {
        toast("同步链接数据无效，已跳过");
      }
      state.pendingSyncData = null;
      history.replaceState(null, "", window.location.pathname);
      render();
    }
    return;
  }

  if (action === "dismiss-sync") {
    state.pendingSyncData = null;
    history.replaceState(null, "", window.location.pathname);
    render();
  }
});

// 键盘回车支持点击卡通地图地标
appEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    const nodeEl = e.target.closest("[data-map-node]");
    if (nodeEl) {
      e.preventDefault();
      state.selectedMapNode = nodeEl.dataset.mapNode;
      render();
    }
  }
});

appEl.addEventListener("submit", (e) => {
  const form = e.target.closest("[data-form]");
  if (!form) return;
  e.preventDefault();
  const fd = new FormData(form);
  const type = form.dataset.form;

  if (type === "edit-item") {
    const day = state.trip.days.find((d) => d.id === form.dataset.dayId);
    const item = day?.items.find((i) => i.id === form.dataset.itemId);
    if (item) {
      const newTime = String(fd.get("time") || "").trim();
      const newCategory = String(fd.get("category") || "sight");
      const newTitle = String(fd.get("title") || "").trim();
      const newLocation = String(fd.get("location") || "").trim();
      const newTransit = String(fd.get("transit") || "").trim();
      const newTransfer = String(fd.get("transferFromPrev") || "").trim();
      const newNote = String(fd.get("note") || "").trim();
      const newWarning = String(fd.get("warning") || "").trim();

      const altKey = form.dataset.altKey || "";
      const transferKey = form.dataset.transferKey || "transferFromPrev";
      const isTransferOverride = transferKey === "bothAltTransfer" || transferKey === "rainAltTransfer" || transferKey === "noTicketAltTransfer";

      if (altKey && isPlainObject(item[altKey])) {
        const target = item[altKey];
        const prevLoc = target.location !== undefined ? target.location : (item.location || "");
        target.time = newTime;
        target.category = newCategory;
        target.title = newTitle;
        target.location = newLocation;
        // 仅当用户真正修改了地点文本时才更新 mapQuery，避免冲掉人工精调的高德检索词
        if (newLocation !== prevLoc) {
          target.mapQuery = newLocation;
        }
        target.transit = newTransit;
        target.note = newNote;
        target.warning = newWarning;
        if (isTransferOverride) {
          item[transferKey] = newTransfer;
        } else {
          target.transferFromPrev = newTransfer;
        }
      } else {
        const prevLoc = item.location || "";
        item.time = newTime;
        item.category = newCategory;
        item.title = newTitle;
        item.location = newLocation;
        if (newLocation !== prevLoc) {
          item.mapQuery = newLocation;
        }
        item.transit = newTransit;
        item.note = newNote;
        item.warning = newWarning;
        if (isTransferOverride) {
          item[transferKey] = newTransfer;
        } else {
          item.transferFromPrev = newTransfer;
        }
      }

      state.editingItemId = null;
      saveTrip();
      render();
      toast("行程已保存");
    }
    return;
  }

  if (type === "add-item") {
    const day = state.trip.days.find((d) => d.id === form.dataset.dayId);
    if (day) {
      const loc = String(fd.get("location") || "").trim();
      day.items.push({
        id: `custom-${Date.now()}`,
        time: String(fd.get("time") || "").trim(),
        category: String(fd.get("category") || "sight"),
        title: String(fd.get("title") || "").trim(),
        location: loc,
        mapQuery: loc,
        transit: String(fd.get("transit") || "").trim(),
        transferFromPrev: String(fd.get("transferFromPrev") || "").trim(),
        note: String(fd.get("note") || "").trim(),
        warning: String(fd.get("warning") || "").trim(),
        done: false
      });
      state.addingDayId = null;
      saveTrip();
      render();
      toast(`已添加到 ${day.label}`);
    }
    return;
  }

  if (type === "add-pack") {
    const text = String(fd.get("text") || "").trim();
    if (text) {
      state.trip.packing.push({
        id: `pk-${Date.now()}`,
        group: "自添项",
        text,
        done: false
      });
      saveTrip();
      render();
      toast("已添加到打包清单");
    }
  }
});

appEl.addEventListener("input", (e) => {
  const foodSearch = e.target.closest('[data-action="food-search"]');
  if (foodSearch) {
    state.foodQuery = foodSearch.value;
    const clearBtn = appEl.querySelector('[data-action="clear-food-search"]');
    if (clearBtn) clearBtn.classList.toggle("is-hidden", !state.foodQuery);
    const mount = document.getElementById("food-results");
    if (mount) mount.innerHTML = renderFoodResultsHtml();
    return;
  }

  const vaultInput = e.target.closest("[data-vault]");
  if (vaultInput) {
    const key = vaultInput.dataset.vault;
    state.vault[key] = vaultInput.value;
    saveVault();
    const rowBtn = vaultInput.parentElement?.querySelector(".vault-copy-btn");
    if (rowBtn) rowBtn.disabled = !vaultInput.value.trim();
    const mount = document.getElementById("vault-quick-mount");
    if (mount) mount.innerHTML = renderVaultQuickStripHtml();
    return;
  }
  const notesEl = e.target.closest("[data-notes]");
  if (notesEl) {
    state.trip.quickNotes = notesEl.value;
    saveTrip();
  }
});

appEl.addEventListener("change", (e) => {
  const imp = e.target.closest('[data-action="import-json"]');
  if (!imp || !imp.files?.[0]) return;
  const file = imp.files[0];
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || ""));
      const normalized = normalizeTripData(parsed);
      if (!normalized) throw new Error("invalid");
      state.trip = normalized;
      state.todayDayId = getTodayDayId(state.trip.days);
      saveTrip();
      render();
      toast("已成功导入 JSON 备份");
    } catch {
      toast("文件格式无效，请选择本工具导出的 JSON");
    } finally {
      imp.value = "";
    }
  };
  reader.readAsText(file);
});

// 手机端单日浏览轻量左右轻扫切天（防误触：仅单日非编辑态、水平位移 >68px 且横向明显主导）
let swipeTrack = null;
appEl.addEventListener("touchstart", (e) => {
  if (state.tab !== "itinerary" || state.dayFilter === "all" || state.editMode) {
    swipeTrack = null;
    return;
  }
  if (!e.touches || e.touches.length !== 1) {
    swipeTrack = null;
    return;
  }
  if (e.target.closest("input, textarea, select, button, a")) {
    swipeTrack = null;
    return;
  }
  if (!e.target.closest(".day-block")) {
    swipeTrack = null;
    return;
  }
  const t = e.touches[0];
  if (t.clientX < 24) {
    swipeTrack = null;
    return;
  }
  swipeTrack = { x: t.clientX, y: t.clientY, time: Date.now() };
}, { passive: true });

appEl.addEventListener("touchcancel", () => {
  swipeTrack = null;
}, { passive: true });

appEl.addEventListener("touchend", (e) => {
  if (!swipeTrack) return;
  const start = swipeTrack;
  swipeTrack = null;
  if (state.tab !== "itinerary" || state.dayFilter === "all" || state.editMode) return;
  const t = e.changedTouches && e.changedTouches[0];
  if (!t) return;
  const dx = t.clientX - start.x;
  const dy = t.clientY - start.y;
  if (Date.now() - start.time > 800) return;
  if (Math.abs(dx) <= 68 || Math.abs(dx) <= Math.abs(dy) * 1.8) return;

  const ids = state.trip.days.map((d) => d.id);
  const idx = ids.indexOf(state.dayFilter);
  if (idx < 0) return;
  const nextIdx = dx < 0 ? idx + 1 : idx - 1;
  if (nextIdx < 0 || nextIdx >= ids.length) return;

  const nextDay = state.trip.days[nextIdx];
  switchDayFilter(nextDay.id, { scroll: true, forceScroll: true, pin: true });
  toast(`已切换至 ${formatShortDate(nextDay.date)} · ${nextDay.label}`);
}, { passive: true });

function isUserEditingNow() {
  const ae = document.activeElement;
  return Boolean(
    state.editingItemId ||
    state.addingDayId ||
    state.activeSheet ||
    (ae && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName))
  );
}

let lastFocusSignature = "";
function computeFocusSignature() {
  const todayDay = state.todayDayId ? state.trip.days.find((d) => d.id === state.todayDayId) : null;
  const f = todayDay ? getCurrentFocusItem(todayDay) : null;
  return `${state.todayDayId || ""}|${f ? `${f.kind}:${f.item.id}` : ""}`;
}
lastFocusSignature = computeFocusSignature();

// Escape 关闭快捷抽屉
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && state.activeSheet) {
    state.activeSheet = null;
    render();
  }
});

// 后台切回前台时重算东八区当天与进行中/下一站状态
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState !== "visible") return;
  const nextTodayId = getTodayDayId(state.trip.days);
  let changed = false;
  if (nextTodayId !== state.todayDayId) {
    state.todayDayId = nextTodayId;
    changed = true;
    if (!state.userPinnedDay) {
      const nextDefault = getDefaultDayId(state.trip.days);
      state.dayFilter = nextDefault;
      state.mapDay = nextDefault;
      syncSelectedMapNode();
    }
  }
  const nextSig = computeFocusSignature();
  if (nextSig !== lastFocusSignature) {
    lastFocusSignature = nextSig;
    changed = true;
  }
  if (changed && !isUserEditingNow()) {
    render();
  }
});

// 每 60 秒轻刷新进行中/下一站高亮（正在编辑或输入时跳过，绝不打断打字）
setInterval(() => {
  if (document.visibilityState !== "visible" || isUserEditingNow()) return;
  const nextTodayId = getTodayDayId(state.trip.days);
  let changed = false;
  if (nextTodayId !== state.todayDayId) {
    state.todayDayId = nextTodayId;
    changed = true;
    if (!state.userPinnedDay) {
      const nextDefault = getDefaultDayId(state.trip.days);
      state.dayFilter = nextDefault;
      state.mapDay = nextDefault;
      syncSelectedMapNode();
    }
  }
  const nextSig = computeFocusSignature();
  if (nextSig !== lastFocusSignature) {
    lastFocusSignature = nextSig;
    changed = true;
  }
  if (changed && state.tab === "itinerary") {
    render();
  }
}, 60000);

render();
