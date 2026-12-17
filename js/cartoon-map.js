// 长沙河东/河西手绘卡通交互路线地图模块（100% 真实地理方位 + 晴雨/省博 4 态联动）

export const MAP_NODES = {
  hotel: {
    id: "hotel",
    x: 478,
    y: 196,
    shortName: "城际酒店",
    subName: "⭐ 大本营 · 同街颐而康",
    fullName: "长沙芙蓉中路古开福寺江景城际酒店（88 号）",
    area: "河东 · 1 号线开福寺站（步 8 min）· 距颐而康华创旗舰 5 min",
    days: ["day-1", "day-2", "day-3"],
    summary: "已锁 2 晚高空景观房（含双早+每日咖啡+迷你吧）；同条芙蓉中路 109 号就是颐而康 1,500㎡ 森林负氧离子旗舰店，晚上按脚回房点夜宵外卖极爽。",
    tip: "1/1 中午到站先存行李，15:00 后优雅入住；1/3 退房先存包再逛。",
    mapQuery: "长沙芙蓉中路古开福寺江景城际酒店",
    jumpItemId: "d1-8",
    jumpItemByDay: { "day-1": "d1-8", "day-2": "d2-1", "day-3": "d3-1" }
  },
  binjiang: {
    id: "binjiang",
    x: 452,
    y: 102,
    shortName: "滨江双年展",
    subName: "雨天 / 无票首选",
    fullName: "滨江文化园（长沙美术馆 + 长沙市博物馆）",
    area: "河东 · 1 号线北辰三角洲（距酒店 1 站，含步约 25 min）",
    days: ["day-2", "day-3"],
    summary: "免费看第十届「艺术长沙」五层高水准双年展 + 长沙市博物馆，全室内恒温暖气足，开福寺坐 1 号线 1 站即达北辰三角洲（含步行共约 25 分钟）。",
    tip: "寒潮大雨或省博没抢到票时的零落差王牌平替；省博 12/28 未中当晚即刻顺手抢 1/2 市博票。",
    mapQuery: "长沙美术馆 滨江文化园",
    jumpItemId: "d2-4",
    jumpItemByDay: { "day-2": "d2-4", "day-3": "d3-2" }
  },
  museum: {
    id: "museum",
    x: 626,
    y: 224,
    shortName: "省博 · 富兴",
    subName: "D2 午饭 · 省博",
    fullName: "湖南博物院 & 田小狗（富兴店）& 西园北里",
    area: "河东 · 东风路 / 1/6 号线文昌阁（CFC 富兴时代）",
    days: ["day-2"],
    summary: "11:10 吃田小狗黑羊肉（满位换同楼 5F 炊烟/坛宗或 6F 大碗先生），12:30 精华逛省博马王堆（1h55m），14:40 顺步西园北里转苏家巷 Deeper 与丰盈西里。",
    tip: "必带二代身份证原件；无票平替时仍先在富兴时代吃完午饭再转场。",
    mapQuery: "湖南博物院 长沙",
    jumpItemId: "d2-4",
    jumpItemByDay: { "day-2": "d2-4" }
  },
  wanxiang: {
    id: "wanxiang",
    x: 264,
    y: 238,
    shortName: "长沙万象城",
    subName: "D2 雨雪无票双替",
    fullName: "长沙万象城（岳麓区 · 4/6 号线六沟垅站直连）",
    area: "河西 · 4/6 号线六沟垅站（富兴 6 号线 1 站直达）",
    days: ["day-2"],
    summary: "Day 2 同时遇雨雪与省博无票时的下午全室内王牌场：富兴坐 6 号线 1 站地下过江零淋雨，慢逛买手店、精品书店与咖啡馆，绝不重复上午滨江文化园。",
    tip: "已在河西！16:45 坐 4 号线 2 站溁湾镇换 2 号线 7 站梅溪湖西（约 30–35 分钟），彻底避开过江晚高峰。",
    mapQuery: "长沙万象城",
    jumpItemId: "d2-4",
    jumpItemByDay: { "day-2": "d2-4" }
  },
  wuyi: {
    id: "wuyi",
    x: 552,
    y: 358,
    shortName: "芙蓉 · 苏家巷",
    subName: "D1 晚 · D2 午后 · D3 午",
    fullName: "宴长沙 / 苏家巷 Deeper & 唐姑娘 / 火宫殿正厅",
    area: "河东 · 1/2 号线核心外围（距酒店 3 站）",
    days: ["day-1", "day-2", "day-3"],
    summary: "D1 晚吃宴长沙（世茂 5F）；D2 午后逛苏家巷 Deeper + 丰盈西里唐姑娘不姓唐/D·O·C 咖啡，16:40 步去五一坐 2 号线直达梅溪湖；D3 午吃火宫殿正厅或光脑壳，三巷买失眠面包。",
    tip: "宴长沙 12/31 致电 0731-85174931 订座；避开冷清的潮宗街和太平街美食城。",
    mapQuery: "苏家巷 长沙",
    jumpItemId: "d1-7",
    jumpItemByDay: { "day-1": "d1-7", "day-2": "d2-5", "day-3": "d3-3" }
  },
  dufu: {
    id: "dufu",
    x: 454,
    y: 446,
    shortName: "油脂厂 · 江阁",
    subName: "D1 16:15–18:15",
    fullName: "长沙油脂厂·1936 + 碧湘楚巷 + 杜甫江阁亮灯",
    area: "湘江东岸 · 湘江中路（沿江向北步行串联）",
    days: ["day-1"],
    summary: "16:15 先逛油脂厂 1936（此刻巨型油罐咖啡、2Walk、YOU Market 艺术商店）+ 隔壁碧湘楚巷，17:40 沿江往北走 12–15 分钟到杜甫江阁看 18:00 整点亮灯！",
    tip: "油脂厂到江阁约 1 公里，17:40 准时动身最从容；不用花钱登江阁。",
    mapQuery: "长沙油脂厂1936",
    jumpItemId: "d1-5",
    jumpItemByDay: { "day-1": "d1-5" }
  },
  south: {
    id: "south",
    x: 694,
    y: 558,
    shortName: "长沙南站",
    subName: "深圳往返高铁",
    fullName: "长沙南站（深圳北 ⇄ 长沙南）",
    area: "城东南 · 地铁 2 / 4 号线（至五一 11 站，至酒店约 55m）",
    days: ["day-1", "day-3"],
    summary: "D1 上午 G6002（09:00→11:41）标杆快车抵长；D3 下午首选 G1017（16:07→19:31）或 G1019（17:15→20:40）从容返深，20–21 点前到家。",
    tip: "D1 进城走西广场 B1 打车或地铁；D3 坐 G1017 请 14:00 酒店取包出发（坐约 15:40 的 G279 须 13:30 离酒店）。",
    mapQuery: "长沙南站",
    jumpItemId: "d1-1",
    jumpItemByDay: { "day-1": "d1-1", "day-3": "d3-6" }
  },
  juzi: {
    id: "juzi",
    x: 372,
    y: 356,
    shortName: "橘子洲头",
    subName: "D2 9点前抢跑",
    fullName: "橘子洲景区（青年毛泽东艺术雕塑）",
    area: "湘江江心岛 · 地铁 2 号线直达",
    days: ["day-2"],
    summary: "08:45 上岛卡在 10 点旅游团人海前！买 ¥40 环全洲往返小火车直达终点雕像打卡拍照，10:30 离岛顺手远程给田小狗取号。",
    tip: "出租车进不去核心；小火车中途绝不下车；2023 年后橘子洲已常态化无烟花。",
    mapQuery: "橘子洲景区 长沙",
    jumpItemId: "d2-2",
    jumpItemByDay: { "day-2": "d2-2" }
  },
  yuelu: {
    id: "yuelu",
    x: 242,
    y: 386,
    shortName: "岳麓书院",
    subName: "D3 晴天轻人文",
    fullName: "岳麓书院 & 爱晚亭（岳麓山南门）",
    area: "河西 · 岳麓山脚 / 湖南大学",
    days: ["day-3"],
    summary: "09:50 细逛千年学府红墙冬韵（1/1 零点抢 ¥40 票），出西门在岳麓山文创店让师傅现场手刻印章，步 3 分钟拍爱晚亭，在湖大喝杯古德墨柠「有凉风」。",
    tip: "1 月无红叶且滑道停运改造中，不硬爬陡阶不排 2h 索道；遇雨直切滨江双年展。",
    mapQuery: "岳麓书院 长沙",
    jumpItemId: "d3-2",
    jumpItemByDay: { "day-3": "d3-2" }
  },
  meixi: {
    id: "meixi",
    x: 112,
    y: 282,
    shortName: "梅溪湖大剧院",
    subName: "D2 晚《电波》",
    fullName: "梅溪湖国际文化艺术中心大剧院（1层11排10&12座）",
    area: "河西 · 2 号线文化艺术中心站（南景在梅溪湖西站）",
    days: ["day-2"],
    summary: "17:25 先吃高端湘菜「南景饭店（梅溪湖店）」（备选提前两站文化艺术中心站览秀城 3F 麓湘小镇/味上，或时间仓），18:35 打车 10–15 分钟到大剧院拍夜景自助取票，19:30 看《永不消逝的电波》。",
    tip: "南景距大剧院 2.5–3km 演出夜打车 10–15 分钟切忌步行；18:55–19:25 前大厅取纸质票。",
    mapQuery: "长沙梅溪湖国际文化艺术中心大剧院",
    jumpItemId: "d2-7",
    jumpItemByDay: { "day-2": "d2-7" }
  },
  yanghu: {
    id: "yanghu",
    x: 248,
    y: 538,
    shortName: "洋湖双馆",
    subName: "D1 1h20m 快逛",
    fullName: "李自健美术馆 & 谢子龙影像艺术馆（快逛版）",
    area: "河西南 · 洋湖湿地片区",
    days: ["day-1"],
    summary: "14:25 抵达洋湖快逛：李自健美术馆（12/29 起提前 3 天可免费约）精逛 50 分钟 + 步行 3 分钟拍谢子龙清水混凝土外立面与 1F 免费公区 25 分钟即撤，马上转场油脂厂 1936。",
    tip: "不买谢子龙 ¥60–70 付费通票；免费寄存柜 300×300×460mm，背轻便小包免排队寄存。",
    mapQuery: "李自健美术馆 长沙",
    jumpItemId: "d1-4",
    jumpItemByDay: { "day-1": "d1-4" }
  }
};

export function getDayRoutes(rainMode, noMuseumTicket) {
  let d2Stops;
  let d2Legs;

  if (rainMode && noMuseumTicket) {
    // 🌧️🎫 雨雪 + 无票双替：北辰上午双年展 → 富兴午饭 → 6号线1站过江万象城 → 河西地铁去梅溪湖 → 回酒店
    d2Stops = ["hotel", "binjiang", "museum", "wanxiang", "meixi", "hotel"];
    d2Legs = [
      { from: "hotel", to: "binjiang", label: "雨天 1站 25m", curve: -85, labelOffset: { dx: -45, dy: 45 } },
      { from: "binjiang", to: "museum", label: "富兴午饭 25m", curve: -58, labelOffset: { dx: 10, dy: -39 } },
      { from: "museum", to: "wanxiang", label: "6号线 1站 15m", curve: -140, labelOffset: { dx: -7, dy: -27 } },
      { from: "wanxiang", to: "meixi", label: "河西地铁 35m", curve: -74, labelOffset: { dx: 20, dy: 20 } },
      { from: "meixi", to: "hotel", label: "散场 30–45m", curve: -145, labelOffset: { dx: -6, dy: -23 } }
    ];
  } else if (rainMode) {
    // 🌧️ 雨雪 + 省博有票：北辰双年展 → 富兴午饭 & 省博 → 苏家巷 Deeper/唐姑娘 → 2号线梅溪湖 → 回酒店
    d2Stops = ["hotel", "binjiang", "museum", "wuyi", "meixi", "hotel"];
    d2Legs = [
      { from: "hotel", to: "binjiang", label: "雨天 1站 25m", curve: -85, labelOffset: { dx: -45, dy: 45 } },
      { from: "binjiang", to: "museum", label: "富兴午饭 25m", curve: -58, labelOffset: { dx: 10, dy: -39 } },
      { from: "museum", to: "wuyi", label: "苏家巷 15m", curve: -58, labelOffset: { dx: 50, dy: 13 } },
      { from: "wuyi", to: "meixi", label: "2号线直达 45m", curve: -245, labelOffset: { dx: 5, dy: 19 } },
      { from: "meixi", to: "hotel", label: "散场 30–45m", curve: -135, labelOffset: { dx: -6, dy: -23 } }
    ];
  } else if (noMuseumTicket) {
    // 🎫 晴天 + 无票平替：橘子洲 → 富兴午饭 → 北辰市博双年展 → 苏家巷 → 2号线梅溪湖 → 回酒店
    d2Stops = ["hotel", "juzi", "museum", "binjiang", "wuyi", "meixi", "hotel"];
    d2Legs = [
      { from: "hotel", to: "juzi", label: "早场地铁 30m", curve: 74, labelOffset: { dx: -37, dy: -37 } },
      { from: "juzi", to: "museum", label: "富兴午饭 40m", curve: 46, labelOffset: { dx: -20, dy: -35 } },
      { from: "museum", to: "binjiang", label: "无票切市博 20m", curve: 64, labelOffset: { dx: 0, dy: -52 } },
      { from: "binjiang", to: "wuyi", label: "转三巷 20m", curve: -365, labelOffset: { dx: 56, dy: 0 } },
      { from: "wuyi", to: "meixi", label: "2号线直达 45m", curve: -245, labelOffset: { dx: 5, dy: 19 } },
      { from: "meixi", to: "hotel", label: "散场 30–45m", curve: -135, labelOffset: { dx: -6, dy: -23 } }
    ];
  } else {
    // ☀️ 晴天 + 省博有票（主方案）：橘子洲 → 富兴 & 省博 → 苏家巷 Deeper/唐姑娘 → 2号线梅溪湖 → 回酒店
    d2Stops = ["hotel", "juzi", "museum", "wuyi", "meixi", "hotel"];
    d2Legs = [
      { from: "hotel", to: "juzi", label: "早场地铁 30m", curve: 74, labelOffset: { dx: -37, dy: -37 } },
      { from: "juzi", to: "museum", label: "地铁 2→1 40m", curve: 46, labelOffset: { dx: -34, dy: -34 } },
      { from: "museum", to: "wuyi", label: "西园·三巷 15m", curve: -58, labelOffset: { dx: 62, dy: 17 } },
      { from: "wuyi", to: "meixi", label: "2号线直达 45m", curve: -245, labelOffset: { dx: 5, dy: 19 } },
      { from: "meixi", to: "hotel", label: "散场 30–45m", curve: -135, labelOffset: { dx: -6, dy: -23 } }
    ];
  }

  return {
    "day-1": {
      id: "day-1",
      label: "Day 1 · 1/1",
      color: "#C44536",
      soft: "#F9EAE7",
      stops: ["south", "hotel", "yanghu", "dufu", "wuyi", "hotel"],
      legs: [
        { from: "south", to: "hotel", label: "11+3站 54m", curve: 185, labelOffset: { dx: 40, dy: -40 } },
        { from: "hotel", to: "yanghu", label: "过江打车 40m", curve: 185, labelOffset: { dx: -54, dy: -14 } },
        { from: "yanghu", to: "dufu", label: "过江打车 30m", curve: 60, labelOffset: { dx: 16, dy: 28 } },
        { from: "dufu", to: "wuyi", label: "宴长沙 15m", curve: 54, labelOffset: { dx: 42, dy: 24 } },
        { from: "wuyi", to: "hotel", label: "回酒店 25m", curve: 46, labelOffset: { dx: -45, dy: 26 } }
      ]
    },
    "day-2": {
      id: "day-2",
      label: "Day 2 · 1/2",
      color: "#1F5E73",
      soft: "#E4F0F3",
      stops: d2Stops,
      legs: d2Legs
    },
    "day-3": {
      id: "day-3",
      label: "Day 3 · 1/3",
      color: "#B47218",
      soft: "#F7EEDC",
      stops: [
        "hotel",
        rainMode ? "binjiang" : "yuelu",
        "wuyi",
        "hotel",
        "south"
      ],
      legs: [
        rainMode
          ? { from: "hotel", to: "binjiang", label: "雨天 1站 25m", curve: -85, labelOffset: { dx: -70, dy: -19 } }
          : { from: "hotel", to: "yuelu", label: "过江打车 30m", curve: 120, labelOffset: { dx: 45, dy: 26 } },
        rainMode
          ? { from: "binjiang", to: "wuyi", label: "1号线 5站 30m", curve: 215, labelOffset: { dx: -59, dy: 34 } }
          : { from: "yuelu", to: "wuyi", label: "地铁 4→2 35m", curve: 165, labelOffset: { dx: 12, dy: 46 } },
        rainMode
          ? { from: "wuyi", to: "hotel", label: "打车取包 15m", curve: 54, labelOffset: { dx: -54, dy: 14 } }
          : { from: "wuyi", to: "hotel", label: "打车取包 15m", curve: 46, labelOffset: { dx: -54, dy: 14 } },
        { from: "hotel", to: "south", label: "11+3站 55m", curve: -185, labelOffset: { dx: 40, dy: -40 } }
      ]
    }
  };
}

function quadPath(a, b, bend = 30) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const cx = mx + nx * bend;
  const cy = my + ny * bend;
  return {
    d: `M ${a.x} ${a.y} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${b.x} ${b.y}`,
    lx: (0.25 * a.x + 0.5 * cx + 0.25 * b.x).toFixed(1),
    ly: (0.25 * a.y + 0.5 * cy + 0.25 * b.y).toFixed(1)
  };
}

// 每个地标的手绘卡通 SVG 迷你图标（中心 0,0，尺寸约 44×44）
function renderCartoonGlyph(id) {
  switch (id) {
    case "hotel":
      return `
        <g transform="translate(0,-4)">
          <rect x="-15" y="-17" width="30" height="32" rx="5" fill="#1F4E5F" stroke="#FCFBF8" stroke-width="2.2"/>
          <rect x="-10" y="-11" width="5" height="5" rx="1" fill="#F9DA8B"/>
          <rect x="-2.5" y="-11" width="5" height="5" rx="1" fill="#F9DA8B"/>
          <rect x="5" y="-11" width="5" height="5" rx="1" fill="#F9DA8B"/>
          <rect x="-10" y="-3" width="5" height="5" rx="1" fill="#F9DA8B"/>
          <rect x="-2.5" y="-3" width="5" height="5" rx="1" fill="#E5EFF2"/>
          <rect x="5" y="-3" width="5" height="5" rx="1" fill="#F9DA8B"/>
          <rect x="-4" y="6" width="8" height="9" rx="1.5" fill="#FCFBF8"/>
          <circle cx="13" cy="-16" r="8" fill="#C44536" stroke="#FCFBF8" stroke-width="1.8"/>
          <path d="M13 -20.5 L14.4 -17.4 L17.8 -17 L15.2 -14.7 L15.9 -11.4 L13 -13.1 L10.1 -11.4 L10.8 -14.7 L8.2 -17 L11.6 -17.4 Z" fill="#FCFBF8"/>
        </g>`;
    case "meixi":
      return `
        <g transform="translate(0,-2)">
          <ellipse cx="0" cy="11" rx="20" ry="6" fill="#9AC5CE" opacity="0.7"/>
          <path d="M-19 9 C-18 -8 -8 -16 0 -13 C8 -16 18 -8 19 9 Z" fill="#FCFBF8" stroke="#1F4E5F" stroke-width="2"/>
          <path d="M-10 9 C-9 -4 -2 -10 4 -7 C10 -4 12 3 12 9" fill="none" stroke="#6293A2" stroke-width="1.6"/>
          <path d="M-4 9 C-4 1 1 -3 6 -1" fill="none" stroke="#C44536" stroke-width="1.6"/>
          <circle cx="15" cy="-12" r="7" fill="#C44536" stroke="#FCFBF8" stroke-width="1.6"/>
          <path d="M13 -9 L13 -15 L17.5 -16 L17.5 -10.5" fill="none" stroke="#FCFBF8" stroke-width="1.6" stroke-linecap="round"/>
          <circle cx="12" cy="-9" r="1.4" fill="#FCFBF8"/><circle cx="16.5" cy="-10.5" r="1.4" fill="#FCFBF8"/>
        </g>`;
    case "wanxiang":
      return `
        <g transform="translate(0,-2)">
          <rect x="-17" y="-11" width="34" height="22" rx="4" fill="#FCFBF8" stroke="#B47218" stroke-width="2"/>
          <path d="M-17 -3 L17 -3" stroke="#D99B38" stroke-width="1.6"/>
          <path d="M-11 11 L-11 1 A5 5 0 0 1 -1 1 L-1 11 Z" fill="#E9D6B0" stroke="#B47218" stroke-width="1.3"/>
          <path d="M3 11 L3 1 A5 5 0 0 1 13 1 L13 11 Z" fill="#A8CDD7" stroke="#1F5E73" stroke-width="1.3"/>
          <circle cx="0" cy="-7" r="2.2" fill="#C44536"/>
          <rect x="-10" y="-8.5" width="6" height="3" rx="1" fill="#D99B38"/>
          <rect x="4" y="-8.5" width="6" height="3" rx="1" fill="#D99B38"/>
        </g>`;
    case "juzi":
      return `
        <g transform="translate(0,-2)">
          <ellipse cx="0" cy="8" rx="19" ry="7" fill="#6D9B6E" stroke="#FCFBF8" stroke-width="1.8"/>
          <rect x="-13" y="-6" width="26" height="12" rx="3.5" fill="#C44536" stroke="#FCFBF8" stroke-width="1.8"/>
          <rect x="-9" y="-3" width="6" height="4.5" rx="1" fill="#FBE9B7"/>
          <rect x="-1" y="-3" width="6" height="4.5" rx="1" fill="#FBE9B7"/>
          <rect x="7" y="-3" width="3.5" height="4.5" rx="1" fill="#FBE9B7"/>
          <circle cx="-7" cy="7" r="2.5" fill="#2A2622"/><circle cx="7" cy="7" r="2.5" fill="#2A2622"/>
        </g>`;
    case "yuelu":
      return `
        <g transform="translate(0,-2)">
          <path d="M-19 11 Q-7 -8 5 11 Z" fill="#6F9473"/>
          <path d="M-7 11 Q8 -12 20 11 Z" fill="#51785B"/>
          <path d="M-12 -1 L0 -12 L12 -1 Z" fill="#C44536" stroke="#FCFBF8" stroke-width="1.6" stroke-linejoin="round"/>
          <rect x="-8" y="-1" width="16" height="9" fill="#F7EBD5" stroke="#B53827" stroke-width="1.5"/>
          <line x1="-4" y1="-1" x2="-4" y2="8" stroke="#B53827" stroke-width="1.4"/>
          <line x1="4" y1="-1" x2="4" y2="8" stroke="#B53827" stroke-width="1.4"/>
        </g>`;
    case "yanghu":
      return `
        <g transform="translate(0,-2)">
          <rect x="-17" y="-10" width="24" height="19" rx="2" fill="#D9D3C7" stroke="#4D4A45" stroke-width="1.8"/>
          <path d="M-17 -10 L7 -10 L17 -2 L17 9 L7 9" fill="#ECE7DC" stroke="#4D4A45" stroke-width="1.6"/>
          <polygon points="-11,9 -11,-1 1,-1 1,9" fill="#587C87"/>
          <path d="M7 11 Q13 8 18 11" fill="none" stroke="#1F4E5F" stroke-width="2" stroke-linecap="round"/>
        </g>`;
    case "dufu":
      return `
        <g transform="translate(0,-2)">
          <circle cx="0" cy="-1" r="18" fill="#F7D57E" opacity="0.32"/>
          <path d="M-14 -7 Q0 -16 14 -7 Z" fill="#C44536" stroke="#7A2419" stroke-width="1.4"/>
          <path d="M-17 0 Q0 -7 17 0 Z" fill="#D98B2B" stroke="#7A2419" stroke-width="1.4"/>
          <rect x="-10" y="0" width="20" height="10" fill="#F5C96B" stroke="#8C5414" stroke-width="1.5"/>
          <line x1="-4" y1="0" x2="-4" y2="10" stroke="#8C5414" stroke-width="1.3"/>
          <line x1="4" y1="0" x2="4" y2="10" stroke="#8C5414" stroke-width="1.3"/>
        </g>`;
    case "museum":
      return `
        <g transform="translate(0,-2)">
          <path d="M-18 -4 L0 -15 L18 -4 Z" fill="#3B626E" stroke="#FCFBF8" stroke-width="1.8" stroke-linejoin="round"/>
          <rect x="-15" y="-4" width="30" height="14" rx="2" fill="#E8DFCE" stroke="#3B626E" stroke-width="1.8"/>
          <rect x="-10" y="-1" width="4" height="10" fill="#3B626E"/>
          <rect x="-2" y="-1" width="4" height="10" fill="#3B626E"/>
          <rect x="6" y="-1" width="4" height="10" fill="#3B626E"/>
        </g>`;
    case "wuyi":
      return `
        <g transform="translate(0,-2)">
          <path d="M-15 0 A15 13 0 0 0 15 0 Z" fill="#FCFBF8" stroke="#C44536" stroke-width="2"/>
          <ellipse cx="0" cy="0" rx="15" ry="4.5" fill="#E69A3B" stroke="#C44536" stroke-width="1.6"/>
          <path d="M-5 -7 Q-6 -12 -3 -15 M1 -7 Q0 -13 3 -16 M7 -6 Q6 -11 9 -14" fill="none" stroke="#C44536" stroke-width="1.6" stroke-linecap="round"/>
          <rect x="-6" y="10" width="12" height="3" rx="1.5" fill="#C44536"/>
        </g>`;
    case "binjiang":
      return `
        <g transform="translate(0,-2)">
          <polygon points="-17,10 -12,-11 -2,-5 -2,10" fill="#5D8490" stroke="#FCFBF8" stroke-width="1.6"/>
          <polygon points="-3,10 2,-14 14,-8 17,10" fill="#2F5A69" stroke="#FCFBF8" stroke-width="1.6"/>
          <circle cx="8" cy="-2" r="3" fill="#F6D47A"/>
        </g>`;
    case "south":
      return `
        <g transform="translate(0,-2)">
          <rect x="-18" y="-9" width="36" height="18" rx="9" fill="#FCFBF8" stroke="#1F4E5F" stroke-width="2"/>
          <path d="M-14 -2 L14 -2" stroke="#C44536" stroke-width="2.5" stroke-linecap="round"/>
          <rect x="-11" y="-7" width="8" height="4" rx="1.5" fill="#1F4E5F"/>
          <rect x="2" y="-7" width="9" height="4" rx="1.5" fill="#1F4E5F"/>
          <circle cx="-9" cy="4" r="2" fill="#D98B2B"/><circle cx="9" cy="4" r="2" fill="#D98B2B"/>
        </g>`;
    default:
      return `<circle r="12" fill="#1F4E5F" stroke="#FCFBF8" stroke-width="2"/>`;
  }
}

export function renderCartoonMap({ activeDay = "all", selectedNodeId = "hotel", rainMode = false, noMuseumTicket = false, amapUrl }) {
  const routes = getDayRoutes(rainMode, noMuseumTicket);
  const visibleRouteKeys = activeDay === "all" ? ["day-1", "day-2", "day-3"] : [activeDay];
  const activeRoute = activeDay === "all" ? null : routes[activeDay];

  // 计算哪些节点属于当前高亮天
  const activeNodeSet = new Set();
  visibleRouteKeys.forEach((rk) => {
    routes[rk].stops.forEach((sid) => activeNodeSet.add(sid));
  });

  // 为单天路线给每个节点收集序号（如 ① / ⑥）
  const stepBadges = {};
  if (activeRoute) {
    activeRoute.stops.forEach((sid, i) => {
      if (!stepBadges[sid]) stepBadges[sid] = [];
      stepBadges[sid].push(i + 1);
    });
  }

  const selected = MAP_NODES[selectedNodeId] || MAP_NODES.hotel;
  let resolvedJumpId = selected.jumpItemByDay?.[activeDay] || selected.jumpItemId;
  if (activeDay === "day-2") {
    if (selected.id === "binjiang" && rainMode) resolvedJumpId = "d2-2";
    if (selected.id === "museum" && noMuseumTicket) resolvedJumpId = "d2-3";
  }

  // 预计算路径与标签，确保全部虚线先画、全部标签胶囊后画，绝不被后续路径压字
  const isSingle = activeDay !== "all";
  const pathItems = [];
  const labelItems = [];
  visibleRouteKeys.forEach((rk) => {
    const r = routes[rk];
    const markerId = rk === "day-1" ? "arr-d1" : (rk === "day-2" ? "arr-d2" : "arr-d3");
    r.legs.forEach((leg) => {
      const a = MAP_NODES[leg.from];
      const b = MAP_NODES[leg.to];
      const { d, lx, ly } = quadPath(a, b, leg.curve);
      pathItems.push(`
        <path d="${d}" fill="none" stroke="${r.color}" stroke-width="${isSingle ? 3.4 : 2.4}"
          stroke-dasharray="7 6" stroke-linecap="round"
          opacity="${isSingle ? 0.92 : 0.62}"
          marker-end="url(#${markerId})"
          class="${isSingle ? "route-flow" : ""}"/>
      `);
      if (isSingle) {
        const ox = Number(lx) + (leg.labelOffset?.dx || 0);
        const oy = Number(ly) + (leg.labelOffset?.dy || 0);
        const pillW = Math.max(76, leg.label.length * 10.2 + 18);
        labelItems.push(`
          <g transform="translate(${ox.toFixed(1)}, ${oy.toFixed(1)})">
            <rect x="${(-pillW / 2).toFixed(1)}" y="-11" width="${pillW.toFixed(1)}" height="22" rx="11" fill="#FCFBF8" stroke="${r.color}" stroke-width="1.2" opacity="0.98"/>
            <text x="0" y="4" text-anchor="middle" font-size="10.5" font-weight="700" fill="${r.color}">${leg.label}</text>
          </g>
        `);
      }
    });
  });

  return `
    <div class="cartoon-map-shell">
      <div class="map-toolbar">
        <div class="map-day-pills" role="tablist" aria-label="切换地图路线">
          <button type="button" class="map-pill ${activeDay === "all" ? "active" : ""}" data-map-day="all">三日全景</button>
          <button type="button" class="map-pill d1 ${activeDay === "day-1" ? "active" : ""}" data-map-day="day-1"><span class="dot d1"></span>D1 1/1</button>
          <button type="button" class="map-pill d2 ${activeDay === "day-2" ? "active" : ""}" data-map-day="day-2"><span class="dot d2"></span>D2 1/2</button>
          <button type="button" class="map-pill d3 ${activeDay === "day-3" ? "active" : ""}" data-map-day="day-3"><span class="dot d3"></span>D3 1/3</button>
        </div>
        ${activeRoute ? `
          <div class="map-step-strip" aria-label="当日顺序">
            ${activeRoute.stops.map((sid, idx) => `
              <button type="button" class="step-chip ${selectedNodeId === sid ? "active" : ""}" data-map-node="${sid}">
                <span class="step-num" style="background:${activeRoute.color}">${idx + 1}</span>
                <span>${MAP_NODES[sid].shortName}</span>
              </button>
              ${idx < activeRoute.stops.length - 1 ? `<span class="step-arrow" aria-hidden="true">→</span>` : ""}
            `).join("")}
          </div>
        ` : `<p class="map-hint">点上方 D1 / D2 / D3 看每天带编号的「从哪里到哪里」动线，点地图上任意卡通地标看详情与导航。</p>`}
      </div>

      <div class="map-canvas-wrap">
        <svg class="cartoon-map-svg" viewBox="0 0 800 650" role="img" aria-label="长沙三日手绘卡通路线地图">
          <defs>
            <linearGradient id="riverGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#A8CDD7"/>
              <stop offset="50%" stop-color="#B9DAE3"/>
              <stop offset="100%" stop-color="#9DC3CF"/>
            </linearGradient>
            <linearGradient id="hillGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#A9C2A3"/>
              <stop offset="100%" stop-color="#CFE0C8"/>
            </linearGradient>
            <filter id="softDrop" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#1C1B19" flood-opacity="0.14"/>
            </filter>
            <marker id="arr-d1" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#C44536"/>
            </marker>
            <marker id="arr-d2" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#1F5E73"/>
            </marker>
            <marker id="arr-d3" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#B47218"/>
            </marker>
          </defs>

          <!-- 暖宣纸地图底盘 -->
          <rect width="800" height="650" rx="18" fill="#F4EFE3"/>

          <!-- 柔和地形分区：河西岳麓山脉、梅溪湖、洋湖湿地、河东公园绿地 -->
          <path d="M 140 426 Q 175 305 246 325 Q 292 288 314 404 Q 245 456 140 426 Z" fill="url(#hillGrad)" opacity="0.65"/>
          <path d="M 162 404 Q 208 322 268 364 Q 292 400 228 426 Z" fill="#8FB18B" opacity="0.45"/>
          <!-- 梅溪湖水体 -->
          <ellipse cx="118" cy="308" rx="74" ry="34" fill="#B7DAE2" opacity="0.72"/>
          <!-- 洋湖湿地水体与绿地 -->
          <ellipse cx="250" cy="548" rx="92" ry="44" fill="#CBE0C6" opacity="0.55"/>
          <ellipse cx="242" cy="554" rx="58" ry="22" fill="#B5D8E0" opacity="0.72"/>
          <!-- 烈士公园/省博周边绿意 -->
          <ellipse cx="624" cy="224" rx="68" ry="38" fill="#D5E3CE" opacity="0.55"/>

          <!-- 浏阳河汇入北辰三角洲 -->
          <path d="M 795 148 Q 665 135 570 112 Q 500 92 418 112" fill="none" stroke="#B7DAE2" stroke-width="20" stroke-linecap="round"/>
          <path d="M 795 148 Q 665 135 570 112 Q 500 92 418 112" fill="none" stroke="#FCFBF8" stroke-width="1.5" stroke-dasharray="6 10" opacity="0.6"/>

          <!-- 主轴湘江（南北贯穿，河西在左、河东在右） -->
          <path d="M 398 -10 C 378 95, 366 190, 368 295 C 370 400, 382 515, 360 660" fill="none" stroke="url(#riverGrad)" stroke-width="88" stroke-linecap="round"/>
          <!-- 湘江卡通水波纹 -->
          <path d="M 382 40 Q 388 46 394 40 M 345 188 Q 351 194 357 188 M 404 495 Q 410 501 416 495 M 346 575 Q 352 581 358 575"
            fill="none" stroke="#FCFBF8" stroke-width="2" stroke-linecap="round" opacity="0.7"/>

          <!-- 橘子洲长条江心岛 -->
          <path d="M 372 252 C 386 276, 388 386, 372 448 C 356 386, 358 276, 372 252 Z" fill="#B5CFA9" stroke="#85A77A" stroke-width="1.6"/>

          <!-- 跨江大桥示意（银盆岭大桥 / 橘子洲大桥 / 猴子石大桥） -->
          <line x1="312" y1="196" x2="432" y2="196" stroke="#DFD7C8" stroke-width="5" stroke-linecap="round"/>
          <line x1="312" y1="322" x2="432" y2="322" stroke="#DFD7C8" stroke-width="6" stroke-linecap="round"/>
          <line x1="312" y1="490" x2="432" y2="490" stroke="#DFD7C8" stroke-width="5" stroke-linecap="round"/>

          <!-- 河西 / 河东 / 湘江 / 指北针 手账字标 -->
          <text x="56" y="48" class="map-region-label">河西 · 岳麓 / 梅溪湖 / 万象城 / 洋湖</text>
          <text x="516" y="48" class="map-region-label">河东 · 开福 / 省博 / 五一 / 南站</text>
          <text x="380" y="618" text-anchor="middle" class="map-water-label">湘 江</text>
          <text x="688" y="128" class="map-water-label">浏阳河</text>
          <g transform="translate(744, 50)" opacity="0.72">
            <circle r="16" fill="#FCFBF8" stroke="#CFC7B6" stroke-width="1.2"/>
            <path d="M 0 -10 L 4 2 L 0 -1 L -4 2 Z" fill="#C44536"/>
            <text x="0" y="12" text-anchor="middle" font-size="9" font-weight="700" fill="#545049">N</text>
          </g>

          <!-- 装饰性小树与小云 -->
          <g fill="#7A9D78" opacity="0.65">
            <circle cx="192" cy="348" r="6"/><circle cx="204" cy="354" r="5"/><circle cx="290" cy="412" r="5.5"/>
            <circle cx="582" cy="196" r="5"/><circle cx="668" cy="242" r="5.5"/>
            <circle cx="192" cy="524" r="5"/><circle cx="308" cy="560" r="5"/>
          </g>

          <!-- 动态路线曲线层（全部路径先画，保证绝不压穿标签胶囊） -->
          <g class="map-routes">
            ${pathItems.join("")}
          </g>

          <!-- 卡通地标交互节点层 -->
          <g class="map-nodes">
            ${Object.values(MAP_NODES).map((node) => {
              const isActive = activeNodeSet.has(node.id);
              const isSelected = selectedNodeId === node.id;
              const nums = stepBadges[node.id] || [];
              const badgeColor = activeRoute ? activeRoute.color : "#1F4E5F";
              return `
                <g class="map-node ${isSelected ? "selected" : ""} ${isActive ? "" : "dimmed"}"
                   transform="translate(${node.x}, ${node.y})"
                   data-map-node="${node.id}" role="button" tabindex="0"
                   aria-label="${node.shortName}：${node.fullName}">
                  <rect class="node-hit" x="-52" y="-32" width="104" height="64" fill="transparent" />
                  ${isSelected ? `<circle r="30" fill="${badgeColor}" opacity="0.14" class="pulse-ring"/>` : ""}
                  <g filter="url(#softDrop)">
                    ${renderCartoonGlyph(node.id)}
                  </g>
                  ${nums.length ? `
                    <g transform="translate(-22, -22)">
                      <rect x="-9" y="-9" width="${nums.length > 1 ? 30 : 18}" height="18" rx="9" fill="${badgeColor}" stroke="#FCFBF8" stroke-width="1.8"/>
                      <text x="${nums.length > 1 ? 6 : 0}" y="4" text-anchor="middle" font-size="10.5" font-weight="700" fill="#FCFBF8">${nums.join("·")}</text>
                    </g>
                  ` : ""}
                  <g transform="translate(0, 26)">
                    ${(() => {
                      const tagW = Math.max(78, node.shortName.length * 12 + 18);
                      return `
                        <rect x="${(-tagW / 2).toFixed(1)}" y="-10" width="${tagW.toFixed(1)}" height="21" rx="7"
                          fill="${isSelected ? "#1C1B19" : "#FCFBF8"}"
                          stroke="${isSelected ? "#1C1B19" : "#D6CEBF"}" stroke-width="1.1"/>
                        <text x="0" y="4.5" text-anchor="middle" font-size="11.5" font-weight="700"
                          fill="${isSelected ? "#FCFBF8" : "#1C1B19"}">${node.shortName}</text>
                      `;
                    })()}
                  </g>
                </g>
              `;
            }).join("")}
          </g>

          <!-- 路线耗时标签胶囊层（后置渲染，严格避开所有节点、其他胶囊与虚线） -->
          ${isSingle ? `<g class="map-route-labels">${labelItems.join("")}</g>` : ""}
        </svg>
      </div>

      <!-- 点击任意地标即时弹出的详情卡 -->
      <div class="map-inspector">
        <div class="map-inspector-top">
          <div>
            <div class="map-inspector-title-row">
              <h4 class="map-inspector-title">${selected.fullName}</h4>
              <span class="cat-pill sight">${selected.subName}</span>
            </div>
            <p class="map-inspector-area">${selected.area}</p>
          </div>
          <div class="map-inspector-btns">
            <a class="btn btn-primary btn-sm" href="${amapUrl(selected.mapQuery)}" target="_blank" rel="noopener noreferrer">高德导航</a>
            <button type="button" class="btn btn-sm" data-action="jump-to-item" data-item-id="${resolvedJumpId}">看对应行程</button>
          </div>
        </div>
        <p class="map-inspector-desc">${selected.summary}</p>
        <p class="map-inspector-tip">贴士：${selected.tip}</p>
      </div>
    </div>
  `;
}
