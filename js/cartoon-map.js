// 长沙河东/河西手绘卡通交互路线地图模块（100% 真实地理方位 + 晴雨/省博 4 态联动）

export const MAP_NODES = {
  hotel: {
    id: "hotel",
    x: 478,
    y: 196,
    shortName: "城际 · 开福寺",
    subName: "⭐ 大本营 · 步 10m 古开福寺",
    fullName: "长沙芙蓉中路古开福寺江景城际酒店 & 古开福寺",
    area: "河东 · 1 号线开福寺站（1/5 号口步 3 min 达古开福寺；酒店步 8–12 min）",
    days: ["day-1", "day-2", "day-3"],
    summary: "已入住 2 晚高空景观房；同街步行 5–8 分钟有华创国际广场「颐而康·华创店」可作晚间按脚备选；Day 3 下午逛完滨江文化园坐 1 站回开福寺，顺步逛千年古开福寺（门票 ¥10 含清香），走 8–12 分钟直接回酒店拿箱返深。",
    tip: "1/1 中午已提前办妥入住；1/3 退房先存包，15:35 逛完古开福寺慢走回酒店取箱零焦虑。",
    mapQuery: "长沙芙蓉中路古开福寺江景城际酒店",
    jumpItemId: "d1-2",
    jumpItemByDay: { "day-1": "d1-2", "day-2": "d2-1", "day-3": "d3-4b" }
  },
  spa: {
    id: "spa",
    x: 258,
    y: 128,
    shortName: "颐而康贵宾楼",
    subName: "D1 20:45 足疗鲜食",
    fullName: "颐而康·滨江贵宾楼（异国印象酒店/原 W 酒店 4F）",
    area: "河西 · 潇湘北路三段 808 号（过银盆岭/福元路大桥 6.5–7km，约 15–18 min）",
    days: ["day-1"],
    summary: "中午已提前入住，Day 1 晚吃完君庭·珍湘直接打车过江 20–25 分钟即达全城唯一预约制贵宾楼（已锁 20:45 双人房）：无烟独立卫浴+投影、资深技师足疗推拿 + 现做鲜食夜宵；按完过桥 15–18 分钟回房躺睡。",
    tip: "已锁定 1/1 20:45 双人房；务必导河西「异国印象酒店（原异国印象 W 酒店）4F」（勿导成雨花区万豪 W 酒店），进房先点现做热菜。",
    mapQuery: "颐而康 滨江贵宾店 异国印象W酒店 长沙",
    jumpItemId: "d1-8",
    jumpItemByDay: { "day-1": "d1-8" }
  },
  binjiang: {
    id: "binjiang",
    x: 452,
    y: 102,
    shortName: "滨江 · 北辰荟",
    subName: "D3 午饭·两江交汇",
    fullName: "滨江文化园（长沙市博物馆 & 两江交汇风光带）& 长沙北辰荟",
    area: "河东城北 · 1 号线北辰三角洲站 1/2 号口（距酒店仅 1 站）",
    days: ["day-2", "day-3"],
    summary: "Day 3 逛完橘子洲彻底避开五一/坡子街人潮！城北吃地道本地湘菜（北辰荟 4F 味上湘菜馆 / 湘春路老店湘春酒家 / 开福寺路荣康小饭局），步 5–10 分钟进滨江文化园看湘江×浏阳河两江交汇超大开阔江景 + 免费逛 1/3 正常开放的长沙市博物馆（公号免费预约）。",
    tip: "注意：园区内「长沙规划展示馆」正在闭馆改造中（1/3 不开放），只逛江景风光带与长沙市博物馆即可。",
    mapQuery: "长沙市博物馆",
    jumpItemId: "d3-4",
    jumpItemByDay: { "day-2": "d2-2", "day-3": "d3-4" }
  },
  museum: {
    id: "museum",
    x: 626,
    y: 224,
    shortName: "省博 · 富兴",
    subName: "D2 上午省博·午饭",
    fullName: "湖南博物院 & 田小狗（富兴店）",
    area: "河东 · 东风路 / 6 号线湘雅医院站（CFC 富兴时代）",
    days: ["day-2"],
    summary: "09:40 自然醒后从容逛省博 3F 马王堆 2 小时，12:00 步行 10 分钟直奔已锁座的田小狗（富兴店）吃粉皮炖黑山羊（同楼实查备选：5F L504 炊烟小炒黄牛肉 / 6F L601a 大碗先生）。",
    tip: "必带二代身份证原件（上午场 09:00–12:00 入馆，辛追夫人展区禁拍）；无票平替时上午逛滨江市博，12:00 仍来富兴吃午饭。",
    mapQuery: "湖南博物院 长沙",
    jumpItemId: "d2-2",
    jumpItemByDay: { "day-2": "d2-2" }
  },
  wanxiang: {
    id: "wanxiang",
    x: 264,
    y: 238,
    shortName: "长沙万象城",
    subName: "D2 雨雪室内平替",
    fullName: "长沙万象城（岳麓区 · 4/6 号线六沟垅站直连）",
    area: "河西 · 4/6 号线六沟垅站 6 号口直连（富兴 6 号线 2 站直达）",
    days: ["day-2"],
    summary: "Day 2 遇雨雪时的下午全室内王牌场：富兴吃完午饭直进楼下 6 号线湘雅医院站坐 2 站地下过江零淋雨（六沟垅 6 号口直连），慢逛买手店、精品书店与咖啡馆，绝不淋雨爬岳麓山。",
    tip: "已在河西！16:45 坐 4 号线 2 站溁湾镇换 2 号线终点「龙虎岭」大交路车 5 站到文化艺术中心站直达金茂览秀城与大剧院（约 30 分钟，勿上溁湾镇折返小交路）。",
    mapQuery: "长沙万象城",
    jumpItemId: "d2-4",
    jumpItemByDay: { "day-2": "d2-4" }
  },
  junting: {
    id: "junting",
    x: 682,
    y: 308,
    shortName: "君庭·珍湘",
    subName: "D1 18:30 已锁靠窗",
    fullName: "君庭·珍湘（年嘉湖店 · 米其林入选）",
    area: "河东 · 晚报大道 7 号（年嘉湖隧道东/近烈士公园东门 · 距酒店约 10 min）",
    days: ["day-1"],
    summary: "已锁定 1/1 18:30 晚市 2 人靠窗位！2026 首版湖南米其林入选精致湘菜，湖畔雅境不油腻，推荐红土芋头炖汉寿甲鱼、茶油爆炒黑牛、玻璃脆皮乳鸽，吃七八分饱留胃给贵宾楼鲜食夜宵。",
    tip: "电话 0731-85538888；门店称晚市 20:30 结束，中午已办妥入住，18:30 开吃踏实吃到 20:05–20:10 再去颐而康正合适；避开擂辣椒糖心皮蛋。",
    mapQuery: "君庭珍湘 年嘉湖店 长沙",
    jumpItemId: "d1-7",
    jumpItemByDay: { "day-1": "d1-7" }
  },
  wuyi: {
    id: "wuyi",
    x: 552,
    y: 358,
    shortName: "苏家巷 · 坡子街",
    subName: "D1 已游览",
    fullName: "五一 / 苏家巷 / 坡子街片区（Day 1 已打卡）",
    area: "河东 · 1/2 号线核心商圈",
    days: ["day-1"],
    summary: "Day 1 已游览坡子街及老城区商圈；Day 3 彻底避开五一人潮，改去更开阔清静的滨江文化园两江交汇与古开福寺。",
    tip: "人多商业化重，Day 3 不再重复前往。",
    mapQuery: "坡子街 长沙",
    jumpItemId: "d1-4",
    jumpItemByDay: { "day-1": "d1-4" }
  },
  dufu: {
    id: "dufu",
    x: 454,
    y: 446,
    shortName: "油脂厂 · 江阁",
    subName: "D1 16:30–18:15",
    fullName: "长沙油脂厂·1936 + 碧湘楚巷 + 杜甫江阁亮灯",
    area: "湘江东岸 · 湘江中路（沿江向北步行串联）",
    days: ["day-1"],
    summary: "Day 1 已游览油脂厂·1936、碧湘楚巷与杜甫江阁 18:00 亮灯。",
    tip: "油脂厂沿江往北到杜甫江阁约 850m（步 11 分钟）；拍照在马路对面拍飞檐全景即可，不用花钱登阁。",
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
    summary: "D1 上午 G6002（09:00→11:42 · 16 车 09F）复兴号抵长；D3 傍晚 G6007（18:00→20:44 · 11 车 02C）复兴号返深（仅停广州南），双向标杆车已全锁！",
    tip: "D1 进城优先站内免安检地铁，或就近走西广场地下出租车/网约车双专区；D3 坐 G6007 请 15:45 酒店取包走东二环（35–45m），返程高峰优先走「东进站口」快速安检（参考 6B 检票口，留足 1h+ 候车）。",
    mapQuery: "长沙南站",
    jumpItemId: "d1-1",
    jumpItemByDay: { "day-1": "d1-1", "day-3": "d3-6" }
  },
  juzi: {
    id: "juzi",
    x: 372,
    y: 356,
    shortName: "橘子洲头",
    subName: "D3 已抢上午场",
    fullName: "橘子洲景区（青年毛泽东艺术雕塑）",
    area: "湘江江心岛 · 地铁 2 号线直达",
    days: ["day-3"],
    summary: "已抢妥 1/3 上午场！D3 自然醒 09:20 出门、09:50 上岛，买 ¥40 环全洲往返观光车打卡青年雕塑（按固定站点上下），11:40 离岛直奔城北吃地道湘菜午饭，再逛滨江文化园与古开福寺。",
    tip: "出租车进不去核心；勿误买 ¥20 短途专线；元旦无烟花，大客流时留意地铁站临时管控公告。",
    mapQuery: "橘子洲景区 长沙",
    jumpItemId: "d3-2",
    jumpItemByDay: { "day-3": "d3-2" }
  },
  yuelu: {
    id: "yuelu",
    x: 242,
    y: 386,
    shortName: "岳麓书院",
    subName: "D2 午后轻人文",
    fullName: "岳麓书院 & 爱晚亭（岳麓山南门）",
    area: "河西 · 4 号线湖南大学站 2 号口 / 岳麓山脚",
    days: ["day-2"],
    summary: "已双锁 1/2 岳麓书院门票 + 岳麓山下午场入园码！13:45–16:00 留足 2h15m 从容刷二代身份证正门/右门进、西门出（冬季 07:50–17:30，17:10 停入），出西门步几分钟拍爱晚亭，余兴还可顺步 10–15 分钟去免费清静的桃子湖走亲水木栈道。",
    tip: "岳麓山滑道已于 2025-04 起停运改造，不硬爬陡阶；节假日湖大周边易交通管制，富兴坐地铁 6 转 4 最稳不堵车。",
    mapQuery: "岳麓书院 长沙",
    jumpItemId: "d2-4",
    jumpItemByDay: { "day-2": "d2-4" }
  },
  meixi: {
    id: "meixi",
    x: 112,
    y: 282,
    shortName: "梅溪湖大剧院",
    subName: "D2 览秀城 · 电波",
    fullName: "梅溪湖片区（大剧院提前取票 / 金茂览秀城晚饭 / 《电波》）",
    area: "河西 · 2 号线文化艺术中心站上盖（览秀城步行 5–8 min 达大剧院）",
    days: ["day-2"],
    summary: "16:25 到大剧院先在自助机提前取票 + 趁日落沿湖散步 5–8 分钟到正隔壁金茂览秀城（不干坐长耗时间），17:15 现场现挑晚饭（L3 牛家酒场烧肉 / 麓湘小镇 / 味上湘菜馆 / 海底捞），19:30 看《永不消逝的电波》；21:45 散场后可选梅澜坊「燃社烧烤·Bistro」宵夜小酌，或回酒店旁「颐而康·华创店」按脚。",
    tip: "记得打 0731-89697698 取消原南景免定金订座；金茂览秀城 22:00 闭店，散场后不去商场；2 号线往梅溪湖务必选终点「龙虎岭」大交路车。",
    mapQuery: "长沙梅溪湖国际文化艺术中心大剧院",
    jumpItemId: "d2-7",
    jumpItemByDay: { "day-2": "d2-7" }
  }
};

export function getDayRoutes(rainMode, noMuseumTicket) {
  let d2Stops;
  let d2Legs;

  if (rainMode && noMuseumTicket) {
    // 🌧️🎫 雨雪 + 无票双替：北辰上午市博 → 富兴午饭 → 6号线2站过江万象城 → 河西地铁去梅溪湖 → 回酒店
    d2Stops = ["hotel", "binjiang", "museum", "wanxiang", "meixi", "hotel"];
    d2Legs = [
      { from: "hotel", to: "binjiang", label: "1站市博 25m", curve: -85, labelOffset: { dx: -78, dy: 6 } },
      { from: "binjiang", to: "museum", label: "富兴午饭 22m", curve: -58, labelOffset: { dx: 18, dy: -36 } },
      { from: "museum", to: "wanxiang", label: "6号线2站 15m", curve: -130, labelOffset: { dx: -4, dy: -26 } },
      { from: "wanxiang", to: "meixi", label: "河西地铁 35m", curve: -74, labelOffset: { dx: 18, dy: 20 } },
      { from: "meixi", to: "hotel", label: "散场 25–50m", curve: -145, labelOffset: { dx: -58, dy: -16 } }
    ];
  } else if (rainMode) {
    // 🌧️ 雨雪 + 省博有票：上午省博&富兴 → 6号线2站过江万象城 → 河西地铁去梅溪湖 → 回酒店
    d2Stops = ["hotel", "museum", "wanxiang", "meixi", "hotel"];
    d2Legs = [
      { from: "hotel", to: "museum", label: "打车省博 15m", curve: -52, labelOffset: { dx: 38, dy: -28 } },
      { from: "museum", to: "wanxiang", label: "雨天6号线 15m", curve: -130, labelOffset: { dx: -4, dy: -26 } },
      { from: "wanxiang", to: "meixi", label: "河西地铁 35m", curve: -74, labelOffset: { dx: 18, dy: 20 } },
      { from: "meixi", to: "hotel", label: "散场 25–50m", curve: -145, labelOffset: { dx: -6, dy: -22 } }
    ];
  } else if (noMuseumTicket) {
    // 🎫 晴天 + 无票平替：上午滨江市博 → 富兴午饭 → 过江岳麓书院 → 河西梅溪湖 → 回酒店
    d2Stops = ["hotel", "binjiang", "museum", "yuelu", "meixi", "hotel"];
    d2Legs = [
      { from: "hotel", to: "binjiang", label: "无票1站 25m", curve: -85, labelOffset: { dx: -78, dy: 6 } },
      { from: "binjiang", to: "museum", label: "富兴午饭 22m", curve: -58, labelOffset: { dx: 18, dy: -36 } },
      { from: "museum", to: "yuelu", label: "过江书院 35m", curve: 105, labelOffset: { dx: 18, dy: 24 } },
      { from: "yuelu", to: "meixi", label: "河西直达 25m", curve: 62, labelOffset: { dx: -36, dy: 22 } },
      { from: "meixi", to: "hotel", label: "散场 25–50m", curve: -145, labelOffset: { dx: -58, dy: -16 } }
    ];
  } else {
    // ☀️ 晴天 + 省博有票（主方案）：上午省博&富兴 → 午后一次过江岳麓书院 → 河西直达梅溪湖 → 散场回酒店
    d2Stops = ["hotel", "museum", "yuelu", "meixi", "hotel"];
    d2Legs = [
      { from: "hotel", to: "museum", label: "打车省博 15m", curve: -52, labelOffset: { dx: 38, dy: -28 } },
      { from: "museum", to: "yuelu", label: "过江书院 35m", curve: 105, labelOffset: { dx: 18, dy: 24 } },
      { from: "yuelu", to: "meixi", label: "河西直达 25m", curve: 62, labelOffset: { dx: -36, dy: 22 } },
      { from: "meixi", to: "hotel", label: "散场 25–50m", curve: -145, labelOffset: { dx: -6, dy: -22 } }
    ];
  }

  return {
    "day-1": {
      id: "day-1",
      label: "Day 1 · 1/1",
      color: "#C44536",
      soft: "#F9EAE7",
      stops: ["south", "hotel", "wuyi", "dufu", "junting", "spa"],
      legs: [
        { from: "south", to: "hotel", label: "进城入住 54m", curve: 250, labelOffset: { dx: 24, dy: 112 } },
        { from: "hotel", to: "wuyi", label: rainMode ? "吃粉慢咖 15m" : "嗦粉·老巷 15m", curve: -58, labelOffset: { dx: -68, dy: 10 } },
        { from: "wuyi", to: "dufu", label: rainMode ? "油罐避风 12m" : "油脂厂 12m", curve: 52, labelOffset: { dx: -44, dy: -10 } },
        { from: "dufu", to: "junting", label: "君庭 15m", curve: 52, labelOffset: { dx: 20, dy: 44 } },
        { from: "junting", to: "spa", label: "过江足疗 22m", curve: 120, labelOffset: { dx: -138, dy: -46 } }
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
      stops: rainMode
        ? ["hotel", "binjiang", "hotel", "south"]
        : ["hotel", "juzi", "binjiang", "hotel", "south"],
      legs: rainMode
        ? [
            { from: "hotel", to: "binjiang", label: "1站北辰 20m", curve: -85, labelOffset: { dx: -78, dy: 6 } },
            { from: "binjiang", to: "hotel", label: "开福寺取包 10m", curve: -72, labelOffset: { dx: 66, dy: -4 } },
            { from: "hotel", to: "south", label: "东二环 40m", curve: -185, labelOffset: { dx: 40, dy: -40 } }
          ]
        : [
            { from: "hotel", to: "juzi", label: "地铁1→2 30m", curve: 74, labelOffset: { dx: -48, dy: 4 } },
            { from: "juzi", to: "binjiang", label: "北辰午饭 35m", curve: -95, labelOffset: { dx: -76, dy: -16 } },
            { from: "binjiang", to: "hotel", label: "开福寺取包 10m", curve: -78, labelOffset: { dx: 72, dy: -4 } },
            { from: "hotel", to: "south", label: "东二环 40m", curve: -185, labelOffset: { dx: 40, dy: -40 } }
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
    case "junting":
      return `
        <g transform="translate(0,-2)">
          <circle cx="0" cy="0" r="16" fill="#F9EFE0" stroke="#B83A28" stroke-width="1.8"/>
          <path d="M-11 -3 L11 -3 L9 8 C9 10 5 11 0 11 C-5 11 -9 10 -9 8 Z" fill="#C44536"/>
          <ellipse cx="0" cy="-3" rx="11" ry="3.2" fill="#E9B85B" stroke="#8C261A" stroke-width="1.4"/>
          <path d="M-4 -8 L4 -8" stroke="#8C261A" stroke-width="2" stroke-linecap="round"/>
          <circle cx="0" cy="-9.5" r="2.2" fill="#C44536"/>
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
    case "spa":
      return `
        <g transform="translate(0,-2)">
          <circle cx="0" cy="0" r="16" fill="#F8E9E4" stroke="#B83A28" stroke-width="1.8"/>
          <path d="M-10 2 C-10 9 -5 11 0 11 C5 11 10 9 10 2 Z" fill="#C44536"/>
          <path d="M-11 2 L11 2" stroke="#8A2619" stroke-width="1.8" stroke-linecap="round"/>
          <path d="M-5 -2 Q-6 -7 -3 -10 M0 -3 Q-1 -8 2 -11 M5 -2 Q4 -7 7 -10" fill="none" stroke="#B83A28" stroke-width="1.6" stroke-linecap="round"/>
        </g>`;
    default:
      return `<circle r="12" fill="#1F4E5F" stroke="#FCFBF8" stroke-width="2"/>`;
  }
}

function escAttr(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function renderCartoonMap({ activeDay = "all", selectedNodeId = "hotel", rainMode = false, noMuseumTicket = false, zoomed = false, amapUrl }) {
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
    if (selected.id === "binjiang" && noMuseumTicket) resolvedJumpId = "d2-2";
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
        <button type="button" class="btn btn-sm map-zoom-btn" data-action="toggle-map-zoom" aria-pressed="${zoomed ? "true" : "false"}">${zoomed ? "全图适配" : "放大看细节"}</button>
      </div>

      <div class="map-canvas-wrap ${zoomed ? "is-zoomed" : ""}">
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

          <!-- 柔和地形分区：河西岳麓山脉、梅溪湖、河东公园绿地 -->
          <path d="M 140 426 Q 175 305 246 325 Q 292 288 314 404 Q 245 456 140 426 Z" fill="url(#hillGrad)" opacity="0.65"/>
          <path d="M 162 404 Q 208 322 268 364 Q 292 400 228 426 Z" fill="#8FB18B" opacity="0.45"/>
          <!-- 梅溪湖水体 -->
          <ellipse cx="118" cy="308" rx="74" ry="34" fill="#B7DAE2" opacity="0.72"/>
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
          <text x="56" y="48" class="map-region-label">河西 · 岳麓 / 梅溪湖 / 万象城</text>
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
            <button type="button" class="btn btn-sm" data-action="copy-text" data-copy="${escAttr(selected.mapQuery)}">复制地址</button>
            <button type="button" class="btn btn-sm" data-action="jump-to-item" data-item-id="${resolvedJumpId}">看对应行程</button>
          </div>
        </div>
        <p class="map-inspector-desc">${selected.summary}</p>
        <p class="map-inspector-tip">贴士：${selected.tip}</p>
      </div>
    </div>
  `;
}
