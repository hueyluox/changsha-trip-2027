import { DEFAULT_TRIP_DATA } from "./trip-data.js?v=7";
import { downloadIcs } from "./ics.js?v=7";
import { renderCartoonMap } from "./cartoon-map.js?v=7";

const STORAGE_KEY = "changsha_trip_2027_v7";
const LEGACY_STORAGE_KEY = "changsha_trip_2027_v6";
const VAULT_KEY = "changsha_trip_2027_private_vault_v1";

const CATEGORY_LABELS = {
  transport: "交通",
  hotel: "酒店",
  food: "饮食",
  sight: "游览",
  show: "演出",
  relax: "休整"
};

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
  share: `<svg class="icon" viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
  navArrow: `<svg class="icon" viewBox="0 0 24 24"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>`,
  refresh: `<svg class="icon" viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>`
};

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// 把带 \n 的多行文本渲染成有呼吸感的短句列表（彻底告别大段字墙）
function renderBulletLines(text, cls = "note-lines") {
  const lines = String(text ?? "").split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
  if (!lines.length) return "";
  if (lines.length === 1) return `<p class="${cls}-single">${esc(lines[0])}</p>`;
  return `<ul class="${cls}">${lines.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>`;
}

function renderBreakLines(text) {
  return String(text ?? "").split(/\r?\n/).map((s) => esc(s.trim())).filter(Boolean).join("<br/>");
}

function amapUrl(query) {
  return `https://uri.amap.com/search?keyword=${encodeURIComponent(query || "长沙")}&city=长沙`;
}

// 解析 "08:45 – 10:30" 并计算与上一项之间的真实转场/候车间隔（分钟）
function parseTimeRange(timeStr) {
  const m = String(timeStr || "").match(/(\d{1,2}):(\d{2})\s*[–—\-~～]\s*(\d{1,2}):(\d{2})/);
  if (!m) return null;
  return {
    start: Number(m[1]) * 60 + Number(m[2]),
    end: Number(m[3]) * 60 + Number(m[4]),
    startLabel: `${m[1].padStart(2, "0")}:${m[2]}`,
    endLabel: `${m[3].padStart(2, "0")}:${m[4]}`
  };
}

function calcGapInfo(prevTime, currTime) {
  const p = parseTimeRange(prevTime);
  const c = parseTimeRange(currTime);
  if (!p || !c) return null;
  const mins = c.start - p.end;
  if (mins <= 0) return null;
  const label = mins >= 60
    ? `${Math.floor(mins / 60)} 小时${mins % 60 ? ` ${mins % 60} 分钟` : ""}`
    : `${mins} 分钟`;
  return { mins, label, window: `${p.endLabel}–${c.startLabel}` };
}

function encodeSharePayload(data) {
  const json = JSON.stringify(data);
  const bytes = new TextEncoder().encode(json);
  let binary = "";
  bytes.forEach((b) => { binary += String.fromCharCode(b); });
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decodeSharePayload(str) {
  const padded = str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  const json = new TextDecoder().decode(bytes);
  return JSON.parse(json);
}

function loadTrip() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.days)) return parsed;
    }
    const fresh = deepClone(DEFAULT_TRIP_DATA);
    // 升级版本时平滑保留用户已勾选状态与随手记，不丢失个人操作
    const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (legacyRaw) {
      const old = JSON.parse(legacyRaw);
      if (old && typeof old === "object") {
        if (typeof old.quickNotes === "string") fresh.quickNotes = old.quickNotes;
        const doneAlarms = new Set((old.alarms || []).filter((a) => a.done).map((a) => a.id));
        fresh.alarms.forEach((a) => { if (doneAlarms.has(a.id)) a.done = true; });
        const donePacks = new Set((old.packing || []).filter((p) => p.done).map((p) => p.id));
        fresh.packing.forEach((p) => { if (donePacks.has(p.id)) p.done = true; });
        const doneItems = new Set((old.days || []).flatMap((d) => d.items || []).filter((i) => i.done).map((i) => i.id));
        fresh.days.forEach((d) => d.items.forEach((i) => { if (doneItems.has(i.id)) i.done = true; }));
      }
    }
    return fresh;
  } catch {
    return deepClone(DEFAULT_TRIP_DATA);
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

const state = {
  trip: loadTrip(),
  vault: loadVault(),
  tab: "itinerary", // itinerary | map | checklist | food | notes
  dayFilter: "all", // all | day-1 | day-2 | day-3
  mapDay: "day-1", // all | day-1 | day-2 | day-3
  selectedMapNode: "hotel",
  editMode: false, // 平时纯净杂志浏览态；打开后才展示调序/修改/新增按钮
  rainMode: false,
  noMuseumTicket: false,
  foodFilter: "all",
  editingItemId: null,
  addingDayId: null,
  flashItemId: null,
  shareLink: "",
  pendingSyncData: null
};

(function checkSyncHash() {
  const hash = window.location.hash || "";
  if (hash.startsWith("#sync=")) {
    try {
      const incoming = decodeSharePayload(hash.slice(6));
      if (incoming && Array.isArray(incoming.days)) {
        state.pendingSyncData = incoming;
      }
    } catch {
      // 忽略无效串
    }
  }
})();

function saveTrip() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.trip));
  } catch {
    toast("浏览器存储空间不足，请导出 JSON 备份");
  }
}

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

function getNextUrgentNotice() {
  const now = new Date();
  const pendingAlarms = state.trip.alarms
    .filter((a) => !a.done)
    .map((a) => ({ ...a, dt: new Date(`${a.date}T${a.time || "09:00"}:00+08:00`) }))
    .filter((a) => !Number.isNaN(a.dt.getTime()))
    .sort((a, b) => a.dt - b.dt);

  const upcoming = pendingAlarms.find((a) => a.dt.getTime() > now.getTime() - 3600 * 1000);
  if (upcoming) {
    const diffMs = upcoming.dt.getTime() - now.getTime();
    const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
    const badge = diffMs <= 0 ? "就在今天" : diffDays === 1 ? "明天" : `${diffDays} 天后`;
    return {
      urgent: true,
      label: `下一节点 · ${badge}`,
      time: `${upcoming.date.slice(5)} ${upcoming.time}`,
      text: upcoming.title
    };
  }

  const tripStart = new Date(`${state.trip.meta.startDate}T09:00:00+08:00`);
  const daysLeft = Math.ceil((tripStart.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  return {
    urgent: false,
    label: daysLeft > 0 ? `距出发还有 ${daysLeft} 天` : "祝长沙旅途愉快",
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

function renderHero() {
  const notice = getNextUrgentNotice();
  const compactMobile = state.tab !== "itinerary";
  return `
    <header class="hero-banner ${compactMobile ? "mobile-compact" : ""}">
      <img class="hero-img" src="assets/hero-changsha.jpg" alt="冬日长沙湘江、杜甫江阁、橘子洲与梅溪湖水彩插画" />
      <div class="hero-scrim" aria-hidden="true"></div>

      <div class="hero-top-actions">
        <span class="hero-pill">${ICONS.cloudRain}<span>1–10°C 湿冷</span></span>
        <button type="button" class="hero-pill" data-tab="notes">
          ${ICONS.share}<span>笔记与备份</span>
        </button>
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

    ${!compactMobile ? `
      <button type="button" class="mobile-urgent-strip" data-tab="checklist">
        <span class="urgent-left">
          <span class="urgent-dot" style="${notice.urgent ? "" : "background:var(--pine)"}"></span>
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
        ${renderNavBtn("map", ICONS.map, "卡通路线图", "10 地标")}
        ${renderNavBtn("checklist", ICONS.checkSquare, "核对与抢票", stats.pendingAlarms > 0 ? `待办 ${stats.pendingAlarms}` : "已齐")}
        ${renderNavBtn("food", ICONS.utensils, "吃逛与伴手礼", `${state.trip.food.picks.length} 项`)}
        ${renderNavBtn("notes", ICONS.book, "笔记与同步", "本地")}
      </nav>

      <div class="sidebar-card">
        <div class="countdown-box ${notice.urgent ? "" : "calm"}">
          <div class="countdown-head">
            <span>${esc(notice.label)}</span>
            <span class="tabular">${esc(notice.time)}</span>
          </div>
          <div>${esc(notice.text)}</div>
        </div>
      </div>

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
    { key: "map", icon: ICONS.map, label: "卡通地图" },
    { key: "checklist", icon: ICONS.checkSquare, label: "核对" },
    { key: "food", icon: ICONS.utensils, label: "吃逛" }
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
  const v = item || {
    id: "",
    time: "14:00 – 15:30",
    title: "",
    category: "sight",
    location: "",
    mapQuery: "",
    transferFromPrev: "",
    transit: "",
    note: "",
    warning: ""
  };
  return `
    <form class="editor-panel" data-form="${isNew ? "add-item" : "edit-item"}" data-day-id="${esc(dayId)}" data-item-id="${esc(v.id)}">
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

function renderItineraryView() {
  const daysToShow = state.dayFilter === "all"
    ? state.trip.days
    : state.trip.days.filter((d) => d.id === state.dayFilter);

  return `
    <header class="view-header">
      <div>
        <h2 class="view-title">三日行程手账</h2>
        <p class="view-sub">河东开福寺城际为大本营，错峰反挤；点击右上角可随时修改行程。</p>
      </div>
      <button type="button" class="btn ${state.editMode ? "btn-primary" : "btn-soft"} btn-sm" data-action="toggle-edit-mode">
        ${state.editMode ? ICONS.check : ICONS.edit}
        <span>${state.editMode ? "完成修改" : "修改行程"}</span>
      </button>
    </header>

    <div class="controls-bar">
      <div class="segmented day-tabs" role="tablist" aria-label="选择日期">
        <button type="button" class="seg-btn ${state.dayFilter === "all" ? "active" : ""}" data-day-filter="all">全部三天</button>
        ${state.trip.days.map((d) => `
          <button type="button" class="seg-btn ${state.dayFilter === d.id ? "active" : ""}" data-day-filter="${d.id}">
            ${esc(d.date.slice(5).replace("-", "/"))} · ${esc(d.label.replace("Day ", "D"))}
          </button>
        `).join("")}
      </div>

      <div class="scenario-toggles">
        <button type="button" class="toggle-chip ${state.rainMode ? "active" : ""}" data-action="toggle-rain">
          ${state.rainMode ? ICONS.cloudRain : ICONS.sun}
          <span>${state.rainMode ? "雨雪 B 计划" : "晴天方案"}</span>
        </button>
        <button type="button" class="toggle-chip ${state.noMuseumTicket ? "active-warn" : ""}" data-action="toggle-museum">
          ${ICONS.ticket}
          <span>${state.noMuseumTicket ? "省博无票平替" : "省博有票"}</span>
        </button>
      </div>
    </div>

    <div class="map-teaser-bar">
      <div class="map-teaser-left">
        <span class="map-teaser-icon">${ICONS.map}</span>
        <div>
          <p class="map-teaser-title">手绘卡通路线地图</p>
          <p class="map-teaser-sub">河东 ⇄ 河西动态箭头，一眼看清从哪到哪</p>
        </div>
      </div>
      <button type="button" class="btn btn-primary btn-sm" data-action="open-map" data-map-day="${state.dayFilter === "all" ? "day-1" : state.dayFilter}">打开地图</button>
    </div>

    ${daysToShow.map((day) => {
      const doneCnt = day.items.filter((i) => i.done).length;
      return `
        <section class="day-block" aria-label="${esc(day.label)}">
          <div class="day-head">
            <div>
              <div class="day-title-line">
                <h3 class="day-name">${esc(day.label)} · ${esc(day.weekday)}</h3>
                <span class="day-date tabular">${esc(day.date)}</span>
              </div>
              <div class="day-summary">${renderBreakLines(day.summary)}</div>
            </div>
            <div class="day-head-right">
              <button type="button" class="btn btn-sm" data-action="open-map" data-map-day="${esc(day.id)}">${ICONS.map}<span>本日路线</span></button>
              <span class="day-progress tabular">${doneCnt}/${day.items.length}</span>
            </div>
          </div>

          <ol class="timeline">
            ${day.items.map((item, idx) => {
              const useRain = state.rainMode && item.rainAlt;
              const useNoTicket = state.noMuseumTicket && item.noTicketAlt;
              const activeAlt = useRain ? item.rainAlt : (useNoTicket ? item.noTicketAlt : null);
              const viewTime = (activeAlt && activeAlt.time) || item.time;
              const viewTitle = activeAlt ? activeAlt.title : item.title;
              const viewLoc = activeAlt ? activeAlt.location : item.location;
              const viewQuery = activeAlt ? activeAlt.mapQuery : (item.mapQuery || item.location);
              const viewTransit = activeAlt ? activeAlt.transit : item.transit;
              const viewTransfer = (activeAlt && activeAlt.transferFromPrev) || item.transferFromPrev || "";
              const viewTransferTag = (activeAlt && activeAlt.transferTag) || item.transferTag || "转场";
              const viewNote = activeAlt ? activeAlt.note : item.note;
              const viewWarn = activeAlt ? activeAlt.warning : item.warning;
              const isEditing = state.editingItemId === item.id;

              let transferHtml = "";
              if (idx > 0) {
                const prevItem = day.items[idx - 1];
                const prevAlt = (state.rainMode && prevItem.rainAlt) ? prevItem.rainAlt : ((state.noMuseumTicket && prevItem.noTicketAlt) ? prevItem.noTicketAlt : null);
                const prevTime = (prevAlt && prevAlt.time) || prevItem.time;
                const gap = calcGapInfo(prevTime, viewTime);
                if (gap || viewTransfer) {
                  transferHtml = `
                    <li class="timeline-transfer" aria-label="转场时间">
                      <div class="transfer-rail" aria-hidden="true">
                        <span class="transfer-stem"></span>
                      </div>
                      <div class="transfer-card">
                        <span class="transfer-badge tabular">
                          ${ICONS.train}
                          <span>${esc(viewTransferTag)}${gap ? ` ${esc(gap.label)}` : ""}</span>
                          ${gap ? `<span class="transfer-window">${esc(gap.window)}</span>` : ""}
                        </span>
                        ${viewTransfer ? `<span class="transfer-desc">${esc(viewTransfer)}</span>` : ""}
                      </div>
                    </li>
                  `;
                }
              }

              return `
                ${transferHtml}
                <li id="item-${esc(item.id)}" class="timeline-item ${item.done ? "is-done" : ""} ${activeAlt ? "is-alt" : ""} ${state.flashItemId === item.id ? "is-flash" : ""}">
                  <button type="button" class="check-btn ${item.done ? "checked" : ""}"
                    aria-label="标记完成：${esc(viewTitle)}"
                    data-action="toggle-item" data-day-id="${esc(day.id)}" data-item-id="${esc(item.id)}">
                    ${item.done ? ICONS.check : ""}
                  </button>
                  <div class="item-body">
                    <div class="item-top">
                      <div class="item-time-group">
                        <span class="item-time">${esc(viewTime)}</span>
                        <span class="cat-pill ${esc(item.category)}">${esc(CATEGORY_LABELS[item.category] || "事项")}</span>
                        ${activeAlt ? `<span class="alt-pill">${useRain ? "雨雪 B 计划" : "省博平替"}</span>` : ""}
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
                      ` : ""}
                    </div>

                    <h4 class="item-title">${esc(viewTitle)}</h4>

                    ${(viewLoc || viewTransit) ? `
                      <div class="item-loc-row">
                        ${viewLoc ? `
                          <span class="item-loc-piece">
                            ${ICONS.mapPin}
                            <span>${esc(viewLoc)}</span>
                            <a class="map-link" href="${amapUrl(viewQuery)}" target="_blank" rel="noopener noreferrer">
                              ${ICONS.navArrow}<span>高德</span>
                            </a>
                          </span>
                        ` : ""}
                        ${viewTransit ? `<span class="item-loc-piece">${ICONS.train}<span>${esc(viewTransit)}</span></span>` : ""}
                      </div>
                    ` : ""}

                    ${viewNote ? `<div class="item-note">${renderBulletLines(viewNote, "note-lines")}</div>` : ""}

                    ${viewWarn ? `
                      <div class="item-warning">
                        ${ICONS.alert}
                        <div>${renderBreakLines(viewWarn)}</div>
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
        <p class="view-sub">真实河东 / 河西方位一目了然，自动联动上方晴雨与省博票务状态。</p>
      </div>
      <div class="scenario-toggles">
        <button type="button" class="toggle-chip ${state.rainMode ? "active" : ""}" data-action="toggle-rain">
          ${state.rainMode ? ICONS.cloudRain : ICONS.sun}
          <span>${state.rainMode ? "雨雪 B 计划" : "晴天方案"}</span>
        </button>
        <button type="button" class="toggle-chip ${state.noMuseumTicket ? "active-warn" : ""}" data-action="toggle-museum">
          ${ICONS.ticket}
          <span>${state.noMuseumTicket ? "省博无票平替" : "省博有票"}</span>
        </button>
      </div>
    </header>

    ${renderCartoonMap({
      activeDay: state.mapDay,
      selectedNodeId: state.selectedMapNode,
      rainMode: state.rainMode,
      noMuseumTicket: state.noMuseumTicket,
      amapUrl
    })}
  `;
}

function renderChecklistView() {
  const doneAlarms = state.trip.alarms.filter((a) => a.done).length;
  const donePack = state.trip.packing.filter((p) => p.done).length;
  return `
    <header class="view-header">
      <div>
        <h2 class="view-title">已订凭证 · 抢票闹钟 · 打包</h2>
        <p class="view-sub">酒店与舞剧已稳锁，剩下按时间红线逐个打勾即可。</p>
      </div>
      <button type="button" class="btn btn-primary btn-sm" data-action="export-ics">
        ${ICONS.bell}<span>导入 iPhone 日历 (.ics)</span>
      </button>
    </header>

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
              <span class="item-loc-piece">
                ${ICONS.mapPin}<span>${esc(b.address)}</span>
                <a class="map-link" href="${amapUrl(b.mapQuery)}" target="_blank" rel="noopener noreferrer">${ICONS.navArrow}<span>高德</span></a>
              </span>
            </div>
            <ul class="booking-notes">
              ${b.notes.map((n) => `<li>${esc(n)}</li>`).join("")}
            </ul>
          </article>
        `).join("")}
      </div>
    </section>

    <section class="section-block">
      <div class="vault-card">
        <div class="section-head">
          <h3 class="section-title">本地私密凭证收纳</h3>
          <span class="status-badge confirmed">仅存本机 · 不上传</span>
        </div>
        <p class="vault-notice">${ICONS.lock}<span>你的订单号、演出取票码和已购高铁座次只存在当前设备本地，绝不进入公开代码或分享链接。</span></p>
        <div class="form-grid">
          <div class="field">
            <label>城际酒店订单号</label>
            <input data-vault="hotelOrder" value="${esc(state.vault.hotelOrder)}" placeholder="手动粘贴，仅本机可见" />
          </div>
          <div class="field">
            <label>《永不消逝的电波》自助取票码</label>
            <input data-vault="showPickupCode" value="${esc(state.vault.showPickupCode)}" placeholder="粘贴 12 位取票码，到大剧院随时看" />
          </div>
          <div class="field">
            <label>1/1 去程高铁车次与座位</label>
            <input data-vault="trainGo" value="${esc(state.vault.trainGo)}" placeholder="抢到后记下：如 G6002 · 04车 06A" />
          </div>
          <div class="field">
            <label>1/3 返程高铁车次与座位</label>
            <input data-vault="trainBack" value="${esc(state.vault.trainBack)}" placeholder="抢到后记下：如 G279 · 05车 12F" />
          </div>
        </div>
      </div>
    </section>

    <section class="section-block">
      <div class="section-head">
        <h3 class="section-title">抢票与预约时间红线（${doneAlarms}/${state.trip.alarms.length}）</h3>
        <button type="button" class="btn btn-sm" data-action="export-ics">${ICONS.download}<span>下载 .ics</span></button>
      </div>
      <ul class="check-list">
        ${state.trip.alarms.map((a) => `
          <li class="check-row ${a.done ? "is-done" : ""}">
            <button type="button" class="check-btn ${a.done ? "checked" : ""}"
              aria-label="勾选提醒：${esc(a.title)}"
              data-action="toggle-alarm" data-alarm-id="${esc(a.id)}">
              ${a.done ? ICONS.check : ""}
            </button>
            <div>
              <div class="row-head">
                <span class="row-title">${esc(a.title)}</span>
                <span class="row-time-tag ${a.priority === "normal" ? "normal" : ""}">${esc(a.date)} · ${esc(a.time)}</span>
              </div>
              <div class="row-meta">${esc(a.channel)}</div>
              <div class="row-detail">${renderBulletLines(a.detail, "note-lines")}</div>
            </div>
          </li>
        `).join("")}
      </ul>
    </section>

    <section class="section-block">
      <div class="section-head">
        <h3 class="section-title">深圳人抗湿冷打包清单（${donePack}/${state.trip.packing.length}）</h3>
      </div>
      <ul class="check-list">
        ${state.trip.packing.map((p) => `
          <li class="check-row ${p.done ? "is-done" : ""}">
            <button type="button" class="check-btn ${p.done ? "checked" : ""}"
              aria-label="勾选物品：${esc(p.text)}"
              data-action="toggle-pack" data-pack-id="${esc(p.id)}">
              ${p.done ? ICONS.check : ""}
            </button>
            <div class="row-head">
              <span class="row-title" style="font-weight:500;">
                <span class="cat-pill" style="margin-right:8px;">${esc(p.group)}</span>${esc(p.text)}
              </span>
              <button type="button" class="btn btn-icon btn-sm" title="移除" aria-label="移除物品"
                data-action="delete-pack" data-pack-id="${esc(p.id)}">${ICONS.trash}</button>
            </div>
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

function renderFoodView() {
  const categories = [
    { key: "all", label: "全部" },
    { key: "gift", label: "伴手礼" },
    { key: "spa", label: "具体足浴" },
    { key: "shop", label: "顺路好店" },
    { key: "delivery", label: "夜宵外卖" },
    { key: "meal", label: "正餐湘菜" },
    { key: "noodle", label: "清爽米粉" },
    { key: "cafe", label: "咖啡烘焙" }
  ];
  const picks = state.foodFilter === "all"
    ? state.trip.food.picks
    : state.trip.food.picks.filter((f) => f.category === state.foodFilter);

  const labelMap = {
    gift: { ok: "带啥", no: "注意" },
    spa: { ok: "项目", no: "注意" },
    shop: { ok: "看点", no: "注意" },
    delivery: { ok: "必点", no: "避开" },
    meal: { ok: "必点", no: "避开" },
    noodle: { ok: "必点", no: "避开" },
    cafe: { ok: "必点", no: "避开" }
  };

  return `
    <header class="view-header">
      <div>
        <h2 class="view-title">吃喝玩乐 · 伴手礼与具体门店</h2>
        <p class="view-sub">含纯长沙线下限定伴手礼（深圳无店、淘宝买不到）、酒店同街足浴、顺路好店与夜宵外卖，全带高德一键导航。</p>
      </div>
    </header>

    <section class="section-block">
      <div class="section-head">
        <h3 class="section-title">严选具体门店（${picks.length}）</h3>
        <div class="segmented food-tabs" role="tablist" aria-label="筛选门店类别">
          ${categories.map((c) => `
            <button type="button" class="seg-btn ${state.foodFilter === c.key ? "active" : ""}" data-food-filter="${c.key}">${c.label}</button>
          `).join("")}
        </div>
      </div>

      <div class="food-list">
        ${picks.map((f) => {
          const lm = labelMap[f.category] || { ok: "必点", no: "避开" };
          return `
            <article class="food-row">
              <div class="food-head">
                <h4 class="food-name">${esc(f.name)}<span class="food-area">${esc(f.area)}</span></h4>
                <a class="map-link" href="${amapUrl(f.mapQuery)}" target="_blank" rel="noopener noreferrer">${ICONS.navArrow}<span>高德导航</span></a>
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
    </section>

    <section class="section-block">
      <div class="section-head">
        <h3 class="section-title">实锤避雷黑名单</h3>
      </div>
      <div class="blacklist-table">
        ${state.trip.food.blacklist.map((b) => `
          <div class="black-row">
            <div class="black-name">${esc(b.name)}</div>
            <div class="black-reason">${esc(b.reason)}</div>
          </div>
        `).join("")}
      </div>
    </section>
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
            <span>导入 JSON</span>
            <input type="file" accept="application/json" data-action="import-json" style="display:none;" />
          </label>
          <button type="button" class="btn btn-danger" data-action="reset-trip">${ICONS.refresh}<span>恢复初始方案</span></button>
        </div>
        ${state.shareLink ? `<div class="share-output">${esc(state.shareLink)}</div>` : ""}
      </div>
    </section>

    <section class="section-block">
      <div class="section-head">
        <h3 class="section-title">为什么这么排？4 条调研定调</h3>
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

function render() {
  const app = document.getElementById("app");
  if (!app) return;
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
  `;
}

const appEl = document.getElementById("app");

appEl.addEventListener("click", (e) => {
  const mapNodeEl = e.target.closest("[data-map-node]");
  if (mapNodeEl) {
    state.selectedMapNode = mapNodeEl.dataset.mapNode;
    render();
    return;
  }

  const mapDayBtn = e.target.closest("[data-map-day]");
  if (mapDayBtn && !mapDayBtn.dataset.action) {
    state.mapDay = mapDayBtn.dataset.mapDay;
    render();
    return;
  }

  const tabBtn = e.target.closest("[data-tab]");
  if (tabBtn) {
    state.tab = tabBtn.dataset.tab;
    state.editingItemId = null;
    state.addingDayId = null;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  const dayFilterBtn = e.target.closest("[data-day-filter]");
  if (dayFilterBtn) {
    state.dayFilter = dayFilterBtn.dataset.dayFilter;
    render();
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

  if (action === "open-map") {
    state.tab = "map";
    state.mapDay = actionEl.dataset.mapDay || "day-1";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  if (action === "jump-to-item") {
    const targetId = actionEl.dataset.itemId;
    const targetDay = state.trip.days.find((d) => d.items.some((i) => i.id === targetId));
    state.tab = "itinerary";
    state.dayFilter = targetDay ? targetDay.id : "all";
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
    toast(state.rainMode ? "已切换为雨雪室内 B 计划（行程与地图同步更新）" : "已切回晴天主方案");
    render();
    return;
  }

  if (action === "toggle-museum") {
    state.noMuseumTicket = !state.noMuseumTicket;
    toast(state.noMuseumTicket ? "已切换为省博无票平替（行程与地图同步更新）" : "已切回湖南博物院主方案");
    render();
    return;
  }

  if (action === "toggle-item") {
    const day = state.trip.days.find((d) => d.id === actionEl.dataset.dayId);
    const item = day?.items.find((i) => i.id === actionEl.dataset.itemId);
    if (item) {
      item.done = !item.done;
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
    downloadIcs(state.trip.alarms);
    toast("已下载 .ics 日历文件，点开即可导入苹果/手机日历");
    return;
  }

  if (action === "make-share-link") {
    try {
      const encoded = encodeSharePayload(state.trip);
      const url = `${window.location.origin}${window.location.pathname}#sync=${encoded}`;
      state.shareLink = url;
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(url).then(() => toast("跨设备同步链接已复制！")).catch(() => toast("已生成同步链接，请手动复制"));
      } else {
        toast("已生成同步链接，请手动复制");
      }
      render();
    } catch {
      toast("生成链接失败，请改用导出 JSON");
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
    state.shareLink = "";
    saveTrip();
    render();
    toast("已恢复初始定稿行程");
    return;
  }

  if (action === "apply-sync") {
    if (state.pendingSyncData) {
      state.trip = state.pendingSyncData;
      state.pendingSyncData = null;
      saveTrip();
      history.replaceState(null, "", window.location.pathname);
      render();
      toast("已同步导入链接中的行程");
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
      item.time = String(fd.get("time") || "").trim();
      item.category = String(fd.get("category") || "sight");
      item.title = String(fd.get("title") || "").trim();
      item.location = String(fd.get("location") || "").trim();
      item.mapQuery = item.location;
      item.transit = String(fd.get("transit") || "").trim();
      item.transferFromPrev = String(fd.get("transferFromPrev") || "").trim();
      item.note = String(fd.get("note") || "").trim();
      item.warning = String(fd.get("warning") || "").trim();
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
  const vaultInput = e.target.closest("[data-vault]");
  if (vaultInput) {
    state.vault[vaultInput.dataset.vault] = vaultInput.value;
    saveVault();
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
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || ""));
      if (!parsed || !Array.isArray(parsed.days)) throw new Error("invalid");
      state.trip = parsed;
      saveTrip();
      render();
      toast("已成功导入 JSON 备份");
    } catch {
      toast("文件格式无效，请选择本工具导出的 JSON");
    }
  };
  reader.readAsText(imp.files[0]);
});

render();
