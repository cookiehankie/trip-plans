// LA & Death Valley EV Road Trip (Public sanitized guide)
const MAIN_DAYS = [
  {
    date: '11.26',
    weekday: '周四 · 感恩节 · 第 1 天',
    title: '抵港汇合与休整 · LAX 机场附近',
    body: '这天只做两件事：在机场汇合并入住休息倒时差，不在城里折腾。',
    steps: [
      ['白天 · 北加南下', '从北加开纯电车走 I-5 S 南下到洛杉矶（约 345 英里，中途 Kettleman City / Tejon 超充），赶在傍晚前到机场。'],
      ['傍晚 · LAX 汇合', '同行伙伴航班抵达 LAX，拿完行李在航站楼外直接汇合上车。', true],
      ['18:30 · 泊车慢充', '到 <b>LAX 机场附近住宿</b>停放并接上 Level 2 慢充桩（用自带的 J1772 转接头）。'],
      ['19:00 · 入住早睡', '办理入住，早点休息准备第二天早起看日出。', true],
    ],
    drive: 'LA 段约 2 英里 · 北加南下约 345 英里',
    stay: '住 LAX 机场附近 · 第 1 晚',
    charge: 'Valet Level 2 慢充过夜',
    risk: '感恩节傍晚机场环道车多，提前约好航站楼柱号方便接人'
  },
  {
    date: '11.27',
    weekday: '周五 · 黑五 · 第 2 天',
    title: 'GTA 5 巡礼、海边落日、割烹晚饭与进谷采买',
    body: '趁黑五清晨空路看完天文台日出，回酒店吃早饭补觉避开上午堵车；下午走滨海平路逛完威尼斯和圣莫尼卡，晚上吃割烹顺手买齐进谷物资。',
    steps: [
      ['05:45 - 07:20', '开车上<b>格里菲斯天文台</b>（GTA 5 伽利略天文台原型），看洛杉矶盆地日出。', true],
      ['07:30 - 09:30', '回酒店在酒店用完早餐。'],
      ['09:30 - 12:30', '回套房补觉 3 小时，跳过黑五上午最堵的时段。'],
      ['12:35 - 13:00', '沿 <b>Pershing Dr</b> 滨海北上（绕开 I-405），停 Venice Beach Parking Lot（2100 Ocean Front Walk 露天大车场）。'],
      ['13:10 - 14:15', '逛 Abbot Kinney Blvd，在 <b>Gjusta</b> 阳光后院吃烘焙轻食咖啡（或者去 Erewhon 热餐台）。'],
      ['14:15 - 15:30', '逛<b>威尼斯运河历史街区</b>（GTA 5 威斯普奇运河原型），走木栈桥看水岸房子。'],
      ['15:45 - 16:00', '走平路开 8 分钟到圣莫尼卡海滩南侧平地车场（<b>Beach Parking Lot 4 South, 2030 Ocean Ave</b>），避开市区商圈堵点。'],
      ['16:45 - 17:15', '到海滩开阔处看 <b>16:45 太平洋落日</b>。', true],
      ['17:15 - 18:30', '走木栈道去<b>圣莫尼卡码头</b>（GTA 5 佩罗码头），在引桥连接处俯拍麦克卢尔隧道冲进加州 1 号公路的红光弯道和黄土悬崖。', true],
      ['19:05 - 19:25', '取车走平路去 Sawtelle，停 <b>Mississippi Ave 露天车场</b>。'],
      ['晚间用餐', '在 <b>KOJIMA</b> 吃米其林一星板前割烹（需提前预约）。', true],
      ['21:45 - 22:30', '下 1 楼 <b>Nijiya Market</b> 买 2 大箱矿泉水（48 瓶）、宝矿力水特和高热量干粮，锁进 车辆后备箱。'],
      ['22:45', '回 LAX 机场附近住宿插上慢充休息。'],
    ],
    drive: '城区累计约 62 英里 · 以平路为主',
    stay: '住 LAX 机场附近 · 第 2 晚',
    charge: 'Valet Level 2 慢充至满电',
    risk: '天文台清晨和海边落日后风凉；19:05 准时从圣莫尼卡走，别耽误 KOJIMA 入座'
  },
  {
    date: '11.28',
    weekday: '周六 · 第 3 天',
    title: '西线进死亡谷 · CA-14 / US-395 → 扎布里斯基角落日',
    body: '周六走西线绕开 I-15 堵车，在 Coso Junction 充够电吃午饭，白天翻过 Towne Pass 进谷，赶在 16:38 前到观景台看日落。',
    steps: [
      ['07:30 - 08:30', '吃完早餐办理退房，提前通知备车。'],
      ['08:45 - 09:00', '提满电车辆，走 <b>CA-14 N / US-395 N</b> 出城（绕开 I-15 堵点）。'],
      ['11:45 - 12:45', '到 <b>Coso Junction 特斯拉超充</b>充到 <b>90%-95%</b>，顺便就地吃午饭。', true],
      ['12:45 - 15:15', '转上 <b>CA-190 E</b>，白天翻 <b>Towne Pass（海拔 4,956 英尺陡坡山路）</b>进谷。', true],
      ['15:15 - 15:45', '到 <b>The Ranch at Death Valley</b> 办理园内入住，把车接上园区 Level 2 慢充桩。'],
      ['16:00 - 17:00', '开 8 分钟去<b>扎布里斯基角（Zabriskie Point）</b>看 <b>16:38 日落</b>，泥岩丘陵会染成金黄色。', true],
      ['17:30', '回绿洲，在 <b>The Last Kind Words Saloon</b> 吃美式牛排晚饭。'],
    ],
    drive: '约 279 英里 · 纯驾驶约 5 小时（另含超充午饭 1h）',
    stay: '住 The Ranch at Death Valley · 第 1 晚',
    charge: 'Coso Junction 超充 90-95% + 园区 L2',
    risk: '过 Lone Pine 后谷里几乎没手机信号，离线地图和公园年卡务必提前准备好'
  },
  {
    date: '11.29',
    weekday: '周日 · 第 4 天',
    title: '谷内看地貌与银河 · 恶水盆地、艺术家大道与沙丘',
    body: '11:20 满装出发（出发前把防风厚外套和水粮一次带车上，不折返房间）：主线三站弹性安排，喜欢就多拍、逛得快就顺路加看小景点；16:50 撤离沙丘第一时间回酒店插 5 kW 慢充锁桩，晚上车不动步行看星空。',
    steps: [
      ['11:20 - 12:45', '去<b>恶水盆地（Badwater Basin，海拔 -86 米）</b>，看峭壁海平面标牌并深入盐滩走六边形结晶硬壳（车程 25m + 弹性游玩 45-70m）。', true],
      ['12:45 - 14:30', "开单向<b>艺术家大道（Artist's Drive）</b>看午后最佳侧光下的多彩岩壁（<b>Artist's Palette</b>），打开后斗吃水粮野餐（最晚 14:30 发车保沙丘日落）。", true],
      ['14:30 - 15:10', '沿 CA-190 <b>直奔沙丘</b>（车程约 35-40m，厚外套出发前带车上不回房间；若提前出发有富余，可顺路停 Harmony Borax Works 10-15m）。'],
      ['15:10 - 16:50', '去<b>梅斯基特平沙丘（Mesquite Flat Sand Dunes）</b>拍 15:30-16:25 金光沙脊线与 16:32 日落晚霞（16:50 准时撤离回绿洲抢慢充桩）。', true],
      ['17:25 · 插桩晚饭', '回 The Ranch <b>第一时间接上 5 kW 慢充桩</b>，特斯拉 App 限额拉到 <b>100%</b> 并关掉哨兵模式，随后去吃晚饭（连续充到明早 08:30 约 15h 可稳到 85%+）。', true],
      ['19:30 · 步行观星', '<b>车保持插电不动</b>，饭后步行 5-10 分钟到绿洲外围暗处看暗夜星空（18:03 天全黑，23:09 月亮才升起）。'],
    ],
    drive: '谷内约 90 英里 · 耗电约 30%-33%（60% 出发 → 28% 回酒店过夜充）',
    stay: '住 The Ranch at Death Valley · 第 2 晚',
    charge: '17:25 锁桩连充 15h（限额 100%、关哨兵）→ 明早 85%+',
    risk: '出发前把厚外套和干粮一次装车；14:30 最晚离开调色盘；17:25 优先回绿洲占慢充桩，别轻易二次拔桩'
  },
  {
    date: '11.30',
    weekday: '周一 · 第 5 天',
    title: '登丹特观景台、走东南环线回 LA 与红眼航班',
    body: '上午满电上山顺光看盐滩全貌，随后一路下坡回电走 CA-127 S 去 Baker 补电，周一走 I-15 S 回 LA 吃告别晚饭再送机。',
    steps: [
      ['08:00 - 08:45', 'The Ranch 吃早饭退房，拔下满电的车辆。'],
      ['08:45 - 09:25', '沿 CA-190 E 爬坡进黑山山脉（约 25 英里）。'],
      ['09:25 - 10:20', "登顶<b>丹特观景台（Dante's View）</b>，上午顺光俯瞰 5,500 英尺下的恶水雪白盐滩（山顶强风 5°C-8°C）。", true],
      ['10:20 - 12:20', '长下坡动能回收回电，沿 CA-190 E 接 CA-127 S 开 114 英里到贝克，闭合环线不走回头路。'],
      ['12:20 - 13:30', '到<b>贝克（Baker）</b>，接入 <b>Baker Supercharger</b> 充到 <b>85%-90%</b>，吃午饭顺便打卡世界最高温度计。', true],
      ['13:30 - 16:45', '走 <b>I-15 S</b>（周一工作日车少顺畅）回洛杉矶（约 190 英里，约 3 小时 15 分钟）。'],
      ['17:00 - 19:30', '西区卸行李、交接东西、吃告别晚饭。'],
      ['20:00', '到 LAX 办托运，进航站楼休息室休整洗漱。'],
      ['22:00+', '从 LAX 乘晚间航班返程。', true],
    ],
    drive: '约 329 英里 · 纯驾驶约 5.9 小时（不含超充和午饭）',
    stay: 'LAX 返程',
    charge: '100% 出发 → 下坡回电 → Baker 超充 85-90%',
    risk: "Dante's View 山顶很冷；13:30 准时离开 Baker，给进城留余量确保 20:00 到机场"
  }
];

const SJ_DRIVER_DAYS = [
  {
    ...MAIN_DAYS[0],
    title: '北加 → LAX 接机 · 白天南下汇合',
    body: '从北加开去洛杉矶大约 345 英里，上午出发中途充一次电，赶在傍晚前到 LAX 接同行伙伴。',
    steps: [
      ['10:30 - 13:15', '从<b>北加出发地</b>满电出发，走 US-101 / CA-152 转 <b>I-5 S</b> 南下（约 175 英里）。', true],
      ['13:15 - 13:55', '在 <b>Kettleman City Supercharger</b> 充到 85%-90%，顺便吃午饭喝杯咖啡。'],
      ['13:55 - 17:30', '继续沿 I-5 S 过 Grapevine 进洛杉矶，按航班落地时间到航站楼外接人。'],
      ['18:30 - 19:00', '到 <b>LAX 机场附近住宿</b>接上 Level 2 慢充并办理入住。', true],
    ],
    drive: '约 348 英里 · 纯驾驶约 5.5 小时（+1 次超充）',
    charge: 'Kettleman City SC → LA 酒店 Valet L2',
    risk: '感恩节当天中午 I-5 车流还好，还是留出 45 分钟余量防 Grapevine 和机场堵车'
  },
  MAIN_DAYS[1],
  MAIN_DAYS[2],
  MAIN_DAYS[3],
  {
    ...MAIN_DAYS[4],
    title: '死亡谷回 LA 送机 → 建议休整一晚再返程',
    body: '周一从死亡谷开回洛杉矶已经开了 329 英里，晚上 8 点送完机再连夜开 5 个半小时北返太累了，建议在 LA 睡一晚周二白天回。',
    steps: [
      ...MAIN_DAYS[4].steps.slice(0, 7),
      ['20:00 · 送机', '送同行伙伴到 LAX 航站楼办理托运与值机。'],
      ['返程建议', '当天已经开了 329 英里，<b>不建议晚上连夜开 I-5 长途北返</b>。在 LA 住一晚（或者先开 1.5 小时到 Bakersfield 住），周二白天经 Kettleman City 超充开北返更稳。', true],
    ],
    drive: '当日 329 英里 + 次日北返约 345 英里',
    stay: '建议 LA 住一晚，次日白天北返',
    charge: 'Baker SC 85-90% → 次日 Kettleman SC 北返',
    risk: '避免送机后疲劳夜驾 I-5；如果周二上午有事，周一晚可先往北住到 Bakersfield'
  }
];

const NYC_FLIGHT_DAYS = [
  {
    date: '11.26',
    weekday: 'Day 1 · 航班抵达',
    title: '飞抵 LAX · 落地直接上车',
    body: '同行伙伴不用在机场排队租车，落地提完行李直接坐上 自驾纯电车，10 分钟到酒店倒时差。',
    steps: [
      ['傍晚 · 落地', '航班抵达 LAX，拿完行李到航站楼外直接上车汇合。', true],
      ['18:30 - 19:00', '到 <b>LAX 机场附近住宿</b> 办理入住，早点休息。'],
    ],
    drive: '落地零驾车 · 机场到酒店约 5 分钟',
    stay: '住 LAX 机场附近 · 第 1 晚',
    charge: '随身带一件防风外套',
    risk: '东岸 3 小时时差让第二天 05:45 早起反而轻松，晚上早点睡别熬夜'
  },
  MAIN_DAYS[1],
  MAIN_DAYS[2],
  MAIN_DAYS[3],
  {
    ...MAIN_DAYS[4],
    title: '丹特观景台、告别晚饭 → 休息室洗澡坐红眼乘机返程',
    body: '在沙漠里走两天身上都是沙尘，20:00 进机场休息室洗个澡再登晚间航班会舒服很多。',
    steps: [
      ['08:00 - 16:45', "登 Dante's View → Baker 吃午饭打卡最高温度计 → 走 I-15 S 回洛杉矶。"],
      ['17:00 - 19:30', '西区卸行李、吃告别晚饭。'],
      ['20:00 · 洗澡休整', '到 LAX 办托运，进航站楼休息室洗漱换衣服。', true],
      ['22:00+ · 红眼直飞', '从 LAX 乘晚间航班返程。', true],
    ],
    stay: 'LAX 返程',
    charge: '换洗衣物提前放手提登机箱，方便进休息室淋浴',
    risk: '别把要换的衣服塞进托运行李里，留手提箱里才能在休息室洗完换上'
  }
];

const LA_DETAIL_DAYS = [
  {
    date: '11.27',
    weekday: '周五 · 黑五 · 上午',
    title: '05:45-12:30 · 天文台日出 + 早饭 + 回房补觉',
    body: '趁黑五上午大家还没出门先看完日出，回来吃免费早饭直接睡回笼觉，把最堵的上午跳过去。',
    steps: MAIN_DAYS[1].steps.slice(0, 3),
    drive: '往返约 44 英里 · 清晨不堵车',
    stay: '回酒店补觉',
    charge: '回酒店期间继续 Valet 慢充',
    risk: '05:45 准时走才能赶在日出前到山顶'
  },
  {
    date: '11.27',
    weekday: '周五 · 黑五 · 下午',
    title: '12:35-16:00 · Pershing Dr → 威尼斯运河 → 圣莫尼卡南场',
    body: '大型纯电车车身较宽，黑五尽量别钻市区多层地库。这半天走滨海平路，停的全是露天或平地大车场。',
    steps: MAIN_DAYS[1].steps.slice(3, 7),
    drive: '约 11 英里 · 避开 I-405',
    stay: '停车：2100 Ocean Front Walk → Lot 4 South',
    charge: '全程露天/平地车场',
    risk: '黑五圣莫尼卡商圈很堵，导航直接设 2030 Ocean Ave（Lot 4 South）'
  },
  {
    date: '11.27',
    weekday: '周五 · 黑五 · 傍晚与晚间',
    title: '16:45-22:45 · 落日 → 码头拍隧道 → KOJIMA 割烹 → Nijiya 采买',
    body: '看完 16:45 落日去码头引桥拍弯道车流，晚上去 Sawtelle 吃割烹，吃完下 1 楼把进谷的水和干粮一次买齐。',
    steps: MAIN_DAYS[1].steps.slice(7),
    drive: '约 15 英里 · 晚间回酒店顺畅',
    stay: '住 LAX 机场附近 · 夜间慢充',
    charge: 'Nijiya 48 瓶水 + 干粮锁进封闭后斗',
    risk: '19:05 准时从圣莫尼卡出发去 Sawtelle 用晚餐'
  }
];

window.TRIP_DATA = {
  slug: '2026-thanksgiving-la-dv',
  sortDate: '2026-11-26',
  meta: {
    title: '洛杉矶与死亡谷纯电自驾路线',
    shortTitle: 'LA·死亡谷',
    portalTitle: '洛杉矶与死亡谷纯电 5 日大环线',
    description: '洛杉矶与死亡谷 5 日纯电环线：同行伙伴飞抵 LAX，北加纯电自驾南下汇合，5 天走完洛杉矶 GTA 5 景点、KOJIMA 割烹与死亡谷大环线。',
    dates: '5 天 4 晚 · 秋冬季',
    routeSummary: '北加自驾 / 航班 → LAX → 洛杉矶西区 → US-395 → 死亡谷 → Baker → LAX',
    coverImage: 'assets/zabriskie-sunset.jpg',
    coverAlt: '扎布里斯基角日落照亮死亡谷泥岩丘陵',
    tags: ['5 天 4 晚', '纯电大环线', '洛杉矶 + 死亡谷', '含 iPhone 离线随身版'],
    themeColor: '#122437',
    brandTitle: 'LA & DEATH VALLEY',
    brandSubtitle: 'EV LOOP',
    brandYear: '2026',
    ctaLabel: '看每日安排',
    navLabels: {
      climate: '天气与充电',
      places: '沿途停靠',
      compare: '切换视角',
      map: '路线地图',
      plan: '每日安排',
      verify: '行前检查',
    }
  },

  hero: {
    eyebrow: '2026 EV LOOP ROAD TRIP',
    tag: '★ 洛杉矶 + 死亡谷 · 纯电 5 日环线',
    titleHtml: '感恩节，<br><em>开去死亡谷。</em>',
    intro: '首日，同行伙伴飞抵 LAX，从北加开纯电车南下到洛杉矶汇合。五天四晚，先在 LA 逛 GTA 5 景点和吃板前割烹，再去死亡谷走一圈大环线。',
    pills: ['5 天 4 晚', '纯电大环线', 'LAX 汇合 · 洛杉矶与死亡谷'],
    ctaLabel: '按角色切换视图',
    bottomLabel: '洛杉矶与死亡谷纯电自驾攻略',
    scrollLabel: '向下滚动查看',
    artCaption: '36°14′ N / ZABRISKIE POINT, DEATH VALLEY',
    artSvg: `<svg viewBox="0 0 640 570" preserveAspectRatio="xMidYMax slice">
      <defs>
        <radialGradient id="sunsetGlow" cx="68%" cy="28%" r="42%">
          <stop offset="0%" stop-color="#f7c89e" stop-opacity=".95"/>
          <stop offset="48%" stop-color="#e99a6c" stop-opacity=".35"/>
          <stop offset="100%" stop-color="#172d3d" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="duneGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#e0c2a4"/>
          <stop offset="100%" stop-color="#b47b5c"/>
        </linearGradient>
      </defs>
      <rect width="640" height="570" fill="url(#sunsetGlow)"/>
      <g fill="#f7dec5" opacity=".72">
        <circle cx="95" cy="68" r="1.4"/><circle cx="172" cy="42" r="1.1"/><circle cx="246" cy="84" r="1.6"/>
        <circle cx="318" cy="36" r="1.2"/><circle cx="486" cy="52" r="1.5"/><circle cx="564" cy="96" r="1.3"/>
        <circle cx="140" cy="126" r="1"/><circle cx="520" cy="142" r="1.1"/>
      </g>
      <circle cx="430" cy="168" r="108" fill="#f3bd96"/>
      <path d="M0 390 L85 322 L162 348 L268 250 L345 308 L442 228 L545 304 L640 278 L640 570 L0 570 Z" fill="#5b7788" opacity=".78"/>
      <path d="M0 432 Q95 365 180 402 T378 338 Q465 306 545 365 L640 342 L640 570 L0 570 Z" fill="url(#duneGold)"/>
      <g fill="#264354" opacity=".9">
        <rect x="64" y="394" width="68" height="16"/>
        <path d="M84 394 A14 14 0 0 1 112 394 Z"/>
        <path d="M68 394 A7 7 0 0 1 82 394 Z"/>
        <path d="M114 394 A7 7 0 0 1 128 394 Z"/>
      </g>
      <path d="M0 458 L112 426 L218 462 L348 398 L468 446 L580 412 L640 434 L640 570 L0 570 Z" fill="#1d394b"/>
      <path d="M0 510 Q180 448 358 492 T640 472 L640 570 L0 570 Z" fill="#122737"/>
      <g fill="#0e202e">
        <rect x="526" y="408" width="6" height="104"/>
        <path d="M529 412 C510 398 492 404 482 416 C498 412 512 412 529 418 Z"/>
        <path d="M529 412 C548 396 566 402 576 414 C560 410 546 411 529 418 Z"/>
        <path d="M529 410 C514 388 500 384 488 389 C504 394 516 400 529 414 Z"/>
        <path d="M529 410 C544 386 559 382 571 388 C554 393 542 400 529 414 Z"/>
        <rect x="568" y="440" width="4.5" height="74"/>
        <path d="M570 443 C556 433 544 437 536 446 C548 443 558 443 570 447 Z"/>
        <path d="M570 443 C584 432 596 436 604 445 C592 442 582 443 570 447 Z"/>
        <polygon points="154,485 186,472 222,477 224,485" fill="#d9c6b4" opacity=".88"/>
        <circle cx="168" cy="486" r="4.2" fill="#0d1d29"/><circle cx="210" cy="486" r="4.2" fill="#0d1d29"/>
      </g>
    </svg>`
  },

  climate: {
    eyebrow: '00 / 天气与充电',
    titleHtml: '白天穿短袖，<br><em>早晚风很冷。</em>',
    paragraphs: [
      "11 月底去死亡谷气温刚好，白天谷底大约 18-22°C，比夏天舒服得多。但<strong>清晨天文台、谷内夜间观星和海拔 5,500 英尺的 Dante's View 体感只有 5°C-8°C</strong>，而且山顶风大，每个人都要带抓绒或防风外套。",
      '开电车进谷主要盯住两件事：第一，<strong>公园里大部分路段没有手机信号</strong>，Google Maps 和特斯拉车机必须提前下离线地图；第二，靠 LA 酒店 Valet 慢充、Coso Junction 超充、园区慢充和 Baker 超充四站接力，中间不赌运气。<a href="https://www.nps.gov/deva/planyourvisit/conditions.htm" target="_blank" rel="noopener">NPS 死亡谷路况 ↗</a>'
    ],
    cards: [
      {
        icon: '☀',
        num: '01 / 洛杉矶与海边',
        title: 'Los Angeles & Coast',
        body: '下午晴暖，逛威尼斯运河和海滩很舒服。清晨山顶和 16:45 太阳落海后降温很快，海风会比较凉。',
        chip: '午后晴暖 / 16:45 日落'
      },
      {
        icon: '✦',
        num: '02 / 死亡谷谷底',
        title: 'Death Valley Floor',
        body: '恶水盆地和炉溪绿洲白天干爽少雨，但几乎全程没信号。天黑以后掉温快，抬头就能看银河。',
        chip: '干爽 18-22°C / 无信号 / 看星空'
      },
      {
        icon: '▲',
        num: '03 / 山口与观景台',
        title: "Towne Pass & Dante's View",
        body: '周六白天翻 4,956 英尺陡坡进谷，周一上午登 5,500 英尺观景台。山顶强风 5°C-8°C，下山长坡能回收不少电量。',
        chip: '5°C-8°C 强风 / 长下坡回电'
      }
    ],
    notice: {
      label: '充电接口提醒',
      html: 'LA 酒店 Valet 和 The Ranch 园区的慢充桩都是 <strong>J1772 接口</strong>，出发前确认车里带了官方 <strong>J1772 转 NACS 转接头</strong>。临行前再看一眼 <a href="https://quickmap.dot.ca.gov" target="_blank" rel="noopener">California QuickMap ↗</a> 和 <a href="https://www.nps.gov/deva/planyourvisit/conditions.htm" target="_blank" rel="noopener">NPS 封路信息 ↗</a>。'
    }
  },

  places: {
    eyebrow: '01 / 沿途停靠点',
    titleHtml: '五天要去的 9 个地方<span class="period">.</span>',
    intro: '按时间顺序列出全程 9 站。每张卡片点左右箭头（或左右滑动），可以在照片和现场停车、时间、机位提示之间切换。',
    stops: [
      {
        name: '格里菲斯天文台 · Griffith Observatory',
        kicker: '11.27 · 05:45-07:20',
        region: 'la',
        guideId: 'griffith-observatory',
        desc: 'GTA 5 伽利略天文台原型。趁黑五清晨路上没车，上山看洛杉矶日出，拍完直接回酒店吃早饭补觉。',
        rating: '★★★★★',
        duration: '05:45-07:20 (1.5h)',
        weather: '清晨 9-12°C，有风',
        photo: 'assets/griffith-sunrise.jpg',
        caption: '格里菲斯天文台 · 清晨俯瞰洛杉矶盆地',
        mapQuery: 'Griffith Observatory, Los Angeles, CA',
        copyAddress: '2800 E Observatory Rd, Los Angeles, CA',
        brief: [
          ['GTA 5 打卡', '游戏里的伽利略天文台原型。天刚亮时人少车少，不用抢车位。'],
          ['回程衔接', '07:20 下山回 LAX 机场附近住宿，07:30-09:30 在酒店用完早餐。'],
          ['穿衣提醒', '山顶清晨风凉，带一件防风外套；吃完早饭回套房睡 3 小时，避开黑五上午车流。'],
        ],
        footLeft: 'Day 2 · 黑五清晨',
        footRight: '海拔 1,134 ft'
      },
      {
        name: '威尼斯海滩与运河 · Venice Canals',
        kicker: '11.27 · 12:35-15:30',
        region: 'la',
        guideId: 'venice-canals',
        desc: '走 Pershing Dr 绕开 I-405，停露天大车场。逛 Abbot Kinney、在 Gjusta 吃午饭，再去 GTA 5 威斯普奇运河原型走木栈桥。',
        rating: '★★★★★',
        duration: '12:35-15:30 (3h)',
        weather: '午后晴暖 19-21°C',
        photo: 'assets/venice-canals.jpg',
        caption: '威尼斯运河历史街区 · 木栈桥与水岸洋房',
        mapQuery: '2100 Ocean Front Walk, Venice, CA',
        copyAddress: '2100 Ocean Front Walk, Venice, CA',
        brief: [
          ['路线与停车', '走 Pershing Dr 北上避开 I-405，直接停 2100 Ocean Front Walk 露天大车场，纯电车 好停。'],
          ['午饭选择', '13:10-14:15 逛 Abbot Kinney Blvd，吃 Gjusta 后院烘焙咖啡，或者去 Erewhon 热餐台。'],
          ['运河散步', '14:15-15:30 逛威尼斯运河历史街区（GTA 5 威斯普奇运河原型），拍木栈桥和水岸房子。'],
        ],
        footLeft: 'Day 2 · 下午',
        footRight: '2100 Ocean Front Walk'
      },
      {
        name: '圣莫尼卡码头与落日 · Santa Monica Pier',
        kicker: '11.27 · 15:45-18:30',
        region: 'la',
        guideId: 'santa-monica-pier',
        desc: '停海滩南侧平地车场避开商圈堵点。16:45 在海滩看落日，再去码头引桥俯拍麦克卢尔隧道和加州 1 号公路弯道车流。',
        rating: '★★★★★',
        duration: '15:45-18:30 (2.7h)',
        weather: '16:45 日落，海风转凉',
        photo: 'assets/santa-monica-sunset.jpg',
        caption: '码头引桥视角 · 麦克卢尔隧道与加州 1 号公路弧形车流',
        mapQuery: 'Beach Parking Lot 4 South, 2030 Ocean Ave, Santa Monica, CA',
        copyAddress: '2030 Ocean Ave, Santa Monica, CA',
        brief: [
          ['停车避堵', '从威尼斯走平路开 8 分钟到 Beach Parking Lot 4 South（2030 Ocean Ave），别往商圈车库里钻。'],
          ['拍车流机位', '16:45 看落日；17:15-18:30 上码头（GTA 5 佩罗码头），在引桥连接处俯拍麦克卢尔隧道红光弯道。'],
          ['取车时间', '19:05 准时回南场取车开去 Sawtelle，给晚饭留够时间。'],
        ],
        footLeft: 'Day 2 · 傍晚',
        footRight: 'Lot 4 South (2030 Ocean Ave)'
      },
      {
        name: 'Sawtelle · KOJIMA 割烹与 Nijiya',
        kicker: '11.27 · 19:05-22:30',
        region: 'la',
        guideId: 'sawtelle-kojima',
        desc: '吃米其林一星板前割烹 KOJIMA，吃完直接下 1 楼 Nijiya Market 买齐进谷的 48 瓶水和干粮，锁进车后斗回酒店。',
        rating: '★★★★★',
        duration: '晚间 (约 2.5h)',
        weather: '晚间 13-15°C',
        photo: 'assets/sawtelle-kappo.jpg',
        caption: 'KOJIMA 板前割烹 · Sawtelle 小大阪',
        mapQuery: '2130 Sawtelle Blvd, Los Angeles, CA',
        copyAddress: '2130 Sawtelle Blvd, Los Angeles, CA',
        brief: [
          ['晚饭与停车', '停 Mississippi Ave 露天车场；晚间在 KOJIMA 用餐（需提前预约）。'],
          ['采购清单', '21:45-22:30 下 1 楼 Nijiya Market 买 2 大箱矿泉水（48 瓶）、宝矿力水特和高热量干粮。'],
          ['回酒店充电', '买完放进后备箱；晚间回 LAX 附近住宿插慢充过夜。'],
        ],
        footLeft: 'Day 2 · 晚间',
        footRight: '建议提前预约'
      },
      {
        name: 'Coso Junction 超充与 Towne Pass',
        kicker: '11.28 · 08:45-15:15',
        region: 'dv',
        guideId: 'towne-pass-ca190',
        desc: '走 CA-14 N / US-395 N 绕开周六 I-15 堵车。在 Coso Junction 充到 90%-95% 并吃午饭，下午白天翻 4,956 英尺山路进谷。',
        rating: '★★★★☆',
        duration: '全段约 5.5h（含超充午饭）',
        weather: '晴朗干爽，山口风大',
        photo: 'assets/us395-towne-pass.jpg',
        caption: 'CA-190 E · 白天翻越海拔 4,956 英尺 Towne Pass 进谷',
        mapQuery: 'Coso Junction Tesla Supercharger, CA',
        copyAddress: 'Coso Junction Tesla Supercharger, CA',
        brief: [
          ['进谷前补电', '11:45-12:45 在 Coso Junction 特斯拉超充充到 90%-95%，顺便吃顿快餐午饭。'],
          ['白天翻山', '12:45-15:15 拐上 CA-190 E 翻 Towne Pass（4,956 英尺陡坡），白天开视野清楚，下坡也能回电。'],
          ['离线导航', '过 Lone Pine 往东基本就没手机信号了，进山前确认离线地图已经加载好。'],
        ],
        footLeft: 'Day 3 · 西线进谷',
        footRight: '超充 90%-95%'
      },
      {
        name: '扎布里斯基角 · Zabriskie Point',
        kicker: '11.28 · 16:00-17:00',
        region: 'dv',
        guideId: 'zabriskie-point',
        desc: '先在 The Ranch 办好入住插上慢充，再开 8 分钟来这里看 16:38 日落，泥岩丘陵被夕阳照成一片金黄，看完回绿洲吃牛排。',
        rating: '★★★★★',
        duration: '16:00-17:00 (1h)',
        weather: '16:38 日落，天黑降温快',
        photo: 'assets/zabriskie-sunset.jpg',
        caption: '扎布里斯基角 · 16:38 日落照亮泥岩丘陵',
        mapQuery: 'Zabriskie Point, Death Valley, CA',
        copyAddress: 'Zabriskie Point, Death Valley, CA',
        brief: [
          ['先住下再出门', '15:15-15:45 到 The Ranch 办理园内入住，把车接上园区 Level 2 慢充桩。'],
          ['卡着日落去', '16:00 出发开 8 分钟就到，走一小段上坡看 16:38 日落，太阳落山前后 15 分钟颜色最好看。'],
          ['晚饭安排', '17:30 回绿洲，在 The Last Kind Words Saloon 吃美式牛排。'],
        ],
        footLeft: 'Day 3 · 傍晚',
        footRight: '距 The Ranch 8 分钟'
      },
      {
        name: '恶水盆地与艺术家大道 · Badwater & Palette',
        kicker: '11.29 · 11:20-14:30',
        region: 'dv',
        guideId: 'badwater-basin',
        desc: "11:20 满装出发先走海拔 -86 米的恶水盆地六边形盐壳，13:00 午后最佳侧光开单向 Artist's Drive 看彩色岩壁并后斗野餐；逛得快可顺路加看天然石桥或魔鬼高尔夫球场。",
        rating: '★★★★★',
        duration: '11:20-14:30 (弹性 3.2h)',
        weather: '晴朗干爽 18-22°C',
        photo: 'assets/badwater-artists.jpg',
        caption: '恶水盆地（-86m）六边形盐结晶硬壳',
        mapQuery: 'Badwater Basin, Death Valley, CA',
        copyAddress: 'Badwater Basin, Death Valley, CA',
        brief: [
          ['恶水盆地', '11:20-12:45（车程 25m + 弹性游玩 45-70m），往盐滩里走 1 公里看完整六边形盐壳，回头找峭壁海平面标志。'],
          ['单向景观道', "12:45-14:30 拐进 9 英里单向 Artist's Drive，午后侧光拍彩岩并后斗野餐；最晚 14:30 发车直奔沙丘。"],
          ['多余时间加看', '若恶水或彩岩逛得快，沿途可顺路拐 Natural Bridge（石桥，+25m）、Devil\'s Golf Course（盐峰，+20m）或 Golden Canyon（+20m）。'],
        ],
        footLeft: 'Day 4 · 11:20 出发',
        footRight: '海拔 -86m'
      },
      {
        name: '梅斯基特沙丘与星空 · Dunes & Dark Sky',
        kicker: '11.29 · 15:10-夜间',
        region: 'dv',
        guideId: 'mesquite-dunes',
        desc: '15:10 进 Mesquite Flat 沙丘拍 16:32 日落沙脊线，16:50 撤离第一时间回 The Ranch 插 5 kW 慢充锁桩，晚饭后车不动步行看暗夜星空。',
        rating: '★★★★★',
        duration: '15:10-16:50 + 夜间观星',
        weather: '16:32 日落，夜间 5-9°C',
        photo: 'assets/mesquite-dunes.jpg',
        caption: '梅斯基特平沙丘 · 日落斜光下的沙脊线',
        mapQuery: 'Mesquite Flat Sand Dunes, Death Valley, CA',
        copyAddress: 'Mesquite Flat Sand Dunes, Death Valley, CA',
        brief: [
          ['拍沙脊线', '15:10-16:50 踩沙脊往深处走 15-20 分钟避开脚印，15:30-16:25 金光与 16:32 晚霞最立体。'],
          ['抢桩过夜充', '16:50 撤离、17:25 回 The Ranch 立刻插 5 kW 桩，限额拉 100% 并关哨兵，连充 15h 保明早 85%+ 出谷。'],
          ['步行看星空', '晚饭后车不拔桩，步行 5-10 分钟到绿洲外围暗处观星（18:03 全黑，23:09 月出）；或沙丘多留到 18:10 顺路看完再回。'],
        ],
        footLeft: 'Day 4 · 傍晚与夜间',
        footRight: '17:25 锁桩连充 15h'
      },
      {
        name: "丹特观景台与贝克返程 · Dante's View & Baker",
        kicker: '11.30 · 08:45-13:30',
        region: 'dv',
        guideId: 'dantes-view',
        desc: '满电爬坡 25 英里到 5,500 英尺顺光俯瞰恶水盐滩；下山动能回收，走 CA-127 S 到 Baker 超充吃午饭，不走回头路。',
        rating: '★★★★★',
        duration: '观景 1h + 开到 Baker 2h',
        weather: '山顶强风 5-8°C',
        photo: 'assets/dantes-view.jpg',
        caption: '丹特观景台（5,500 ft）· 上午顺光俯瞰恶水盐滩',
        mapQuery: 'Dantes View, Death Valley, CA',
        copyAddress: 'Dantes View, Death Valley, CA',
        brief: [
          ['山顶顺光与防风', "09:25-10:20 登顶 Dante's View（5,500 英尺），上午顺光看盐滩很通透，但风大体感 5°C-8°C。"],
          ['长下坡走环线', '10:20-12:20 下山长坡动能回收回电，走 CA-190 E 接 CA-127 S 共 114 英里到 Baker，不走回头路。'],
          ['Baker 补电', '12:20-13:30 在 Baker Supercharger 充到 85%-90%，吃午饭并打卡世界最高温度计，再走 I-15 S 回 LA。'],
        ],
        footLeft: 'Day 5 · 东南大环线',
        footRight: '5,500 ft · 超充 85%-90%'
      }
    ],
    transitNote: {
      label: '汇合与住宿节奏',
      html: '同行伙伴抵达 LAX 航站楼外汇合，返程日傍晚送至机场；自驾车辆白天从北加走 I-5 S 南下到 LAX 航站楼外汇合。洛杉矶住 LAX 机场附近（带夜间慢充），死亡谷住 Furnace Creek 园内绿洲区（带园区慢充）。'
    },
    highlightCard: {
      photo: 'assets/death-valley-night.jpg',
      alt: '死亡谷夜间星空',
      kicker: '补给与充电节奏',
      title: '先在 Nijiya 备好水粮，再按四站把电接上',
      body: '11.27 吃完 KOJIMA 直接下 1 楼 Nijiya Market，买 2 大箱矿泉水（48 瓶）、宝矿力水特和干粮，直接锁进 车辆后备箱。充电分四步走：在 LA 酒店夜间慢充，周六在 Coso Junction 超充到 90%-95% 再进谷，周日睡前把园区慢充限额调成 100%，周一登完观景台下山去 Baker 超充到 85%-90% 回 LA。',
      small: '周日晚上看星空前，记得顺手在特斯拉 App 里检查一下慢充是不是已经设成 100%。'
    },
    bookingReference: []
  },

  compare: {
    eyebrow: '02 / 切换视角',
    titleHtml: '同一份行程，<br><em>按各自出发地看。</em>',
    intro: '默认显示 5 天主线。点下面卡片可以切到 北加自驾视角（含湾区往返）、飞抵汇合视角，或者只看黑五洛杉矶城区路线，地图和下方时间表会一起变。',
    defaultPlan: 'v1',
    summaryNote: '不含充电、吃饭和拍照时间',
    warningLabel: '最容易出岔子的事',
    considerationsEyebrow: '关键提醒',
    considerationsTitle: '路上盯紧这四件事',
    droppedEyebrow: '主动避开的坑',
    droppedTitle: '不把时间耗在堵车和找车位上。',
    plans: [
      {
        id: 'v1',
        shortLabel: '5 日主计划',
        name: '5 日完整主计划',
        cardKicker: '默认视图 / 完整 5 天',
        cardTitle: '5 日完整主计划',
        cardLines: [
          'LAX 汇合 · 走东南环线回机场',
          '<b>主要内容</b> 洛杉矶 GTA 5 巡礼、KOJIMA 割烹、西线进死亡谷、盐滩沙丘星空、CA-127 不走回头路',
          '<b>避堵安排</b> 黑五上午补觉、走 Pershing Dr 绕 I-405、周六走 US-395 绕 I-15'
        ],
        cardAction: '当前选中 ↗',
        eyebrow: '04 / 每日安排 · 5 天 4 晚',
        titleHtml: 'LAX 汇合出发，<br><em>走环线逛完洛杉矶与死亡谷。</em>',
        miles: 'LA+死亡谷约 765 英里',
        hours: '纯驾驶约 15.5 小时',
        warning: '这趟最容易出岔子的两件事：一是死亡谷里大部分地方没手机信号，手机和车机必须提前下离线地图；二是 LA 酒店和死亡谷园区的慢充都是 J1772 接口，没带转接头晚上就充不上电。',
        days: MAIN_DAYS,
        dropped: ['黑五走 I-405 上午高峰', '圣莫尼卡市区多层窄车库', '周六走 I-15 出城堵车', '天黑后翻 Towne Pass', '走回头路返程', '进谷后靠在线导航'],
        droppedNote: '路线、车场和出门时间都按 大型纯电车车身尺寸、充电节奏和黑五路况避开了麻烦点。',
        considerations: [
          ['机场汇合与送机', '抵达日于 LAX 航站楼外汇合；返程日傍晚吃完告别晚饭，20:00 前送至 LAX 机场。'],
          ['四站把电接上', 'LA 酒店 Valet L2 充过夜 → Coso Junction 超充 90%-95% → The Ranch 园区 L2（周日睡前设 100%）→ 下山回电后 Baker 超充 85%-90%。'],
          ['预约和进谷水粮', '餐厅预约与酒店房单提前存手机离线查看；11.27 晚在 Nijiya 买 48 瓶水、宝矿力和干粮锁进后斗。'],
          ['无信号与山顶大风', "过 Lone Pine 后基本没信号，离线地图提前下好；清晨天文台、夜里看星和 5,500 英尺 Dante's View 都要穿防风保暖外套。"]
        ]
      },
      {
        id: 'sj_driver',
        shortLabel: '北加自驾',
        name: '北加自驾视角 · 含长途往返',
        cardKicker: '北加自驾视角',
        cardTitle: '含北加长途往返版',
        cardLines: [
          '北加 → I-5 S → LAX → 死亡谷 → 北返',
          '<b>多出的路段</b> 首日白天从北加开约 345 英里到 LAX 汇合（中途 Kettleman City 超充）',
          '<b>返程提醒</b> 11.30 当天已经开了 329 英里，送完机别连夜开北返，建议 LA 住一晚次日回'
        ],
        cardAction: '看车主完整路线 ↗',
        eyebrow: '04 / 每日安排 · 北加自驾视角',
        titleHtml: '从北加开车南下，<br><em>跑完洛杉矶与死亡谷。</em>',
        miles: '含北加往返约 1,455 英里',
        hours: '总计纯驾驶约 26.5 小时',
        warning: '北加到 LAX 单程约 345 英里（5.5 小时），周四白天开过去很从容。但周一从死亡谷回 LA 已经开了 329 英里，晚上送完机不要连夜硬开北返，在 LA 住一晚周二白天开回去更安全。',
        days: SJ_DRIVER_DAYS,
        dropped: ['返程送完机连夜长途北返', '忘带 J1772 转接头', '黑五开进市区窄地库'],
        droppedNote: 'I-5 往返优先停 Kettleman City 或 Tejon Ranch 大站超充，桩多且车位宽。',
        considerations: [
          ['周四南下时间', '建议 10:30 前满电出发，中途 Kettleman City 超充加午饭 40 分钟，傍晚前稳稳到 LAX。'],
          ['出门前摸一遍转接头', '出发前确认官方 J1772 → NACS 转接头在车里，后面四晚过夜慢充全靠它。'],
          ['后斗留出补给空间', '行李放好后，留出一块地方给周五晚 Nijiya 买的 2 大箱矿泉水和干粮。'],
          ['周一晚别硬撑夜车', '20:00 送完机可以在 LA 西区多住一晚，或者往北开 1.5 小时住 Bakersfield，次日白天轻松北返。']
        ]
      },
      {
        id: 'nyc_flight',
        shortLabel: '飞抵汇合',
        name: '飞抵汇合视角 · LAX 往返',
        cardKicker: '飞抵汇合视角',
        cardTitle: 'LAX 航班衔接版',
        cardLines: [
          'LAX 落地汇合 · 末日晚间返程',
          '<b>衔接点</b> 落地航站楼外直接上车不用租车；靠东岸时差早起看日出；末日 20:00 前到机场休整',
          '<b>打包建议</b> 换洗衣物放登机箱，方便在机场休整洗漱后再登机'
        ],
        cardAction: '看飞友视角 ↗',
        eyebrow: '04 / 每日安排 · 飞抵汇合视角',
        titleHtml: '飞抵洛杉矶，<br><em>落地直接上车出发。</em>',
        miles: '随车约 765 英里',
        hours: 'LAX 往返衔接',
        warning: '靠东西岸 3 小时时差，周五 05:45 起床看日出不会太难受，看完回酒店补 3 小时觉刚刚好。周一记得把换洗衣物放在手提箱里，晚上 8 点到 LAX 办托运并休整洗漱再登机。',
        days: NYC_FLIGHT_DAYS,
        dropped: ['落地排队租车还车', '满身沙尘直接坐红眼航班', '黑五上午困着堵在路上'],
        droppedNote: '在 LA 在 LA 住机场附近、在死亡谷住园内绿洲区，少折腾多休息。',
        considerations: [
          ['航班与接送时间', '抵达 LAX 后航站楼外直接汇合上车；返程日 20:00 前到 LAX 办理托运值机。'],
          ['机场洗漱休整', '走完盐滩和沙丘身上容易沾尘，20:00 进机场休息室洗漱换装后再登机舒服很多。'],
          ['带一件防风抓绒', '出发不用带过于厚重的大衣，一件轻便防风抓绒就能应付早晚和 5,500 英尺山顶大风。'],
          ['确认邮件存手机', '餐厅预约、酒店房单和航班信息提前截屏，进谷没信号也能查。']
        ]
      },
      {
        id: 'la_detail',
        shortLabel: '黑五 LA',
        name: 'Day 2 黑五洛杉矶避堵细化',
        cardKicker: '黑五当天细化',
        cardTitle: 'Day 2 洛杉矶避堵与停车',
        cardLines: [
          '11.27 全天 · 天文台 → 威尼斯 → 圣莫尼卡 → Sawtelle',
          '<b>停车原则</b> 大型纯电车车身较宽，全程只停露天或平地大车场，不进市区多层窄车库',
          '<b>地图放大</b> 自动切到西洛杉矶城区视图，方便对照停车点地址和落日时间'
        ],
        cardAction: '放大看 LA 城区 ↗',
        eyebrow: '04 / 每日安排 · 11.27 大洛杉矶城区',
        titleHtml: '避开黑五车流，<br><em>从日出逛到割烹。</em>',
        miles: '城区约 62 英里',
        hours: '分段短途，走平路为主',
        warning: '地图已经放大到西洛杉矶。黑五下午 I-405 和圣莫尼卡商圈最容易堵死，这天靠「上午补觉、走 Pershing Dr、全停露天或平地车场」三招绕开堵点，也不愁 纯电车 停不进地库。',
        days: LA_DETAIL_DAYS,
        dropped: ['黑五走 I-405 北上', '钻进圣莫尼卡室内多层车库', '大中午去海滩暴晒'],
        droppedNote: '点上方地图里的洛杉矶圆点，能直接看每个露天停车场的地址和时间。',
        considerations: [
          ['GTA 5 三个原型点', '清晨格里菲斯天文台（伽利略）→ 下午威尼斯运河（威斯普奇）→ 傍晚圣莫尼卡码头（佩罗码头）。'],
          ['三个宽敞车场', '威尼斯停 2100 Ocean Front Walk，圣莫尼卡停 Lot 4 South（2030 Ocean Ave），Sawtelle 停 Mississippi Ave 露天场。'],
          ['隧道车流机位', '17:15-18:30 天刚暗时站在码头引桥连接处，朝东俯拍加州 1 号公路弧形车灯冲进麦克卢尔隧道。'],
          ['晚饭顺手买补给', 'KOJIMA 吃完（21:45）直接下 1 楼 Nijiya Market 买 48 瓶水、宝矿力和干粮，锁进后斗回酒店。']
        ]
      }
    ]
  },

  map: {
    eyebrow: '03 / 路线地图',
    titleHtml: '看清环线方向，<br><em>还有每个超充站。</em>',
    intro: '支持拖拽平移和右下角缩放。橙点是当前视图要停的地方，蓝点是特斯拉超充站，灰点是其他视图的点。点任意圆点看备忘，下面卡片能直接打开 Google Maps 分段导航。',
    ariaLabel: '2026 感恩节洛杉矶与死亡谷路线地图',
    stopLegendLabel: '当前停留 / 观景点',
    hubLegendLabel: '特斯拉超充站',
    otherLegendLabel: '其他视图节点',
    hubPopupTag: '⚡ 特斯拉超充站',
    stopPopupTag: '★ 当前停留点',
    otherPopupTag: '其他视图节点',
    overlayHint: '可拖拽平移或点右下角按钮缩放；点圆点看备忘。',
    routeNote: '死亡谷内大部分路段无手机信号，下面链接适合出发前预览或有网时分段加载。',
    fullRouteLabel: '在 Google Maps 打开整条路线 ↗',
    detailPlanId: 'la_detail',
    denseClusterNodes: ['LAX 航站楼', 'LAX 机场附近住宿', 'Santa Monica Pier', 'Griffith Observatory', 'Sawtelle · KOJIMA'],
    coordinates: {
      '北加出发地': [37.3382, -121.8863],
      'Kettleman City SC': [35.9875, -119.9619],
      'LAX 航站楼': [33.9416, -118.4085],
      'LAX 机场附近住宿': [33.9462, -118.3961],
      'Griffith Observatory': [34.1184, -118.3004],
      'Venice Beach & Canals': [33.9845, -118.4695],
      'Santa Monica Pier': [34.0094, -118.4973],
      'Sawtelle · KOJIMA': [34.0398, -118.4426],
      'Coso Junction SC': [36.0457, -117.9465],
      'Lone Pine': [36.6060, -118.0629],
      'Towne Pass': [36.3853, -117.3676],
      'Mesquite Flat Sand Dunes': [36.6152, -117.1130],
      'The Ranch at Death Valley': [36.4583, -116.8669],
      'Zabriskie Point': [36.4201, -116.8110],
      'Badwater Basin': [36.2297, -116.7669],
      "Artist's Palette": [36.3627, -116.8035],
      "Dante's View": [36.2205, -116.7267],
      'Baker SC': [35.2651, -116.0744],
    },
    hubNodes: ['Kettleman City SC', 'Coso Junction SC', 'Baker SC'],
    shortNames: {
      'The Ranch at Death Valley': 'The Ranch 绿洲',
      'Mesquite Flat Sand Dunes': 'Mesquite 沙丘',
      'LAX 机场附近住宿': 'LAX 住宿',
      'Griffith Observatory': '格里菲斯天文台',
      'Venice Beach & Canals': '威尼斯运河',
      'Santa Monica Pier': '圣莫尼卡码头',
      'Sawtelle · KOJIMA': 'Sawtelle · KOJIMA',
      'Coso Junction SC': '⚡ Coso Junction 超充',
      'Baker SC': '⚡ Baker 超充',
      'Kettleman City SC': '⚡ Kettleman 超充',
      'Zabriskie Point': 'Zabriskie 日落点',
      'Badwater Basin': '恶水盆地 (-86m)',
      "Artist's Palette": '艺术家调色盘',
      "Dante's View": '丹特观景台 (5,500ft)',
    },
    popupNotes: {
      '北加出发地': '车主出发地 · 11.26 白天开 纯电车 走 I-5 S 到 LAX（约 345 英里）',
      'Kettleman City SC': 'I-5 超充大站 · 湾区南下中途补电吃午饭',
      'LAX 航站楼': '11.26 傍晚 LAX 抵达 接机 · 11.30 22:00+ LAX 返程 飞乘机返程',
      'LAX 机场附近住宿': 'LA 停留两晚 · 夜间 L2 慢充',
      'Griffith Observatory': '11.27 05:45-07:20 看日出 · GTA 5 伽利略天文台原型',
      'Venice Beach & Canals': '11.27 12:35-15:30 · 停 2100 Ocean Front Walk · Gjusta + 威斯普奇运河',
      'Santa Monica Pier': '11.27 15:45-18:30 · 停 Lot 4 South · 16:45 落日和麦克卢尔隧道',
      'Sawtelle · KOJIMA': 'Sawtelle 晚餐 + 1 楼 Nijiya 进谷采买',
      'Coso Junction SC': '11.28 11:45-12:45 充到 90%-95% 并吃午饭',
      'Lone Pine': '西线备选补给镇 · 进谷前最后有稳定信号的地方',
      'Towne Pass': '11.28 下午白天翻 4,956 英尺陡坡进谷',
      'Mesquite Flat Sand Dunes': '11.29 15:10-16:50 沙丘金光与 16:32 日落（16:50 撤离回绿洲抢桩）',
      'The Ranch at Death Valley': '谷内两晚 · 夜间 5 kW 慢充（限额 100%、关哨兵）',
      'Zabriskie Point': '11.28 16:00-17:00 看 16:38 日落',
      'Badwater Basin': '11.29 11:20-12:45 海拔 -86 米六边形盐壳（逛得快可顺路加石桥/盐峰）',
      "Artist's Palette": '11.29 12:45-14:30 单向艺术家大道午后最佳侧光彩岩 + 后斗野餐',
      "Dante's View": '11.30 09:25-10:20 5,500 英尺顺光俯瞰盐滩（5°C-8°C 强风）',
      'Baker SC': '11.30 12:20-13:30 充到 85%-90% · 吃午饭打卡最高温度计',
    },
    routeLegs: {
      v1: [
        ['LAX 航站楼', 'LAX 机场附近住宿', '约 10 分钟', '傍晚 LAX 汇合入住', 'Los+Angeles+International+Airport/Los+Angeles+International+Airport'],
        ['LAX 机场附近住宿', 'Griffith Observatory', '约 35 分钟', '11.27 05:45 清晨看日出', 'Los+Angeles+International+Airport/Griffith+Observatory,+Los+Angeles,+CA'],
        ['LAX 机场附近住宿', 'Santa Monica Pier', '约 35 分钟', '11.27 走 Pershing Dr、威尼斯运河到 Lot 4 South', 'Los+Angeles+International+Airport/2100+Ocean+Front+Walk,+Venice,+CA/2030+Ocean+Ave,+Santa+Monica,+CA'],
        ['Santa Monica Pier', 'Sawtelle · KOJIMA', '约 20 分钟', '11.27 KOJIMA 晚饭 + Nijiya 采买回酒店', '2030+Ocean+Ave,+Santa+Monica,+CA/2130+Sawtelle+Blvd,+Los+Angeles,+CA/Los+Angeles+International+Airport'],
        ['LAX 机场附近住宿', 'Coso Junction SC', '约 2.8 小时', '11.28 走 CA-14 N / US-395 N · 约 165 英里', 'Los+Angeles+International+Airport/Coso+Junction+Tesla+Supercharger,+CA'],
        ['Coso Junction SC', 'The Ranch at Death Valley', '约 2.2 小时', '11.28 翻 Towne Pass 4,956 ft · 约 114 英里', 'Coso+Junction+Tesla+Supercharger,+CA/Towne+Pass,+CA/The+Ranch+at+Death+Valley,+CA'],
        ['The Ranch at Death Valley', 'Mesquite Flat Sand Dunes', '约 2.2 小时', '11.29 恶水盆地 → 艺术家大道 → 沙丘日落', 'The+Ranch+at+Death+Valley,+CA/Badwater+Basin,+CA/Artists+Palette,+CA/Mesquite+Flat+Sand+Dunes,+CA'],
        ['The Ranch at Death Valley', 'Baker SC', '约 2.6 小时', "11.30 登 Dante's View → CA-127 S · 约 139 英里", 'The+Ranch+at+Death+Valley,+CA/Dantes+View,+CA/Baker+Tesla+Supercharger,+Baker,+CA'],
        ['Baker SC', 'LAX 航站楼', '约 3.25 小时', '11.30 走 I-15 S 回 LA 吃晚饭送机 · 约 190 英里', 'Baker+Tesla+Supercharger,+Baker,+CA/Los+Angeles+International+Airport'],
      ],
      sj_driver: [
        ['北加出发地', 'Kettleman City SC', '约 2.7 小时', '11.26 I-5 S 南下中途超充 · 约 175 英里', 'San+Jose,+CA/Tesla+Supercharger,+Kettleman+City,+CA'],
        ['Kettleman City SC', 'LAX 航站楼', '约 2.7 小时', '11.26 过 Grapevine 到机场接人 · 约 172 英里', 'Tesla+Supercharger,+Kettleman+City,+CA/Los+Angeles+International+Airport'],
        ['LAX 机场附近住宿', 'Coso Junction SC', '约 2.8 小时', '11.28 西线 US-395 进谷 · 约 165 英里', 'Los+Angeles+International+Airport/Coso+Junction+Tesla+Supercharger,+CA'],
        ['Coso Junction SC', 'The Ranch at Death Valley', '约 2.2 小时', '11.28 翻 Towne Pass 进谷 · 约 114 英里', 'Coso+Junction+Tesla+Supercharger,+CA/Towne+Pass,+CA/The+Ranch+at+Death+Valley,+CA'],
        ['The Ranch at Death Valley', 'Baker SC', '约 2.6 小时', "11.30 Dante's View + CA-127 S · 约 139 英里", 'The+Ranch+at+Death+Valley,+CA/Dantes+View,+CA/Baker+Tesla+Supercharger,+Baker,+CA'],
        ['Baker SC', 'LAX 航站楼', '约 3.25 小时', '11.30 I-15 S 回 LA 送机 · 约 190 英里', 'Baker+Tesla+Supercharger,+Baker,+CA/Los+Angeles+International+Airport'],
        ['LAX 航站楼', '北加出发地', '约 5.4 小时', '12.1 睡醒后走 I-5 N 北返 · 约 345 英里', 'Los+Angeles+International+Airport/Tesla+Supercharger,+Kettleman+City,+CA/San+Jose,+CA'],
      ],
      nyc_flight: [
        ['LAX 航站楼', 'LAX 机场附近住宿', '约 10 分钟', 'LAX 落地汇合', 'Los+Angeles+International+Airport/Los+Angeles+International+Airport'],
        ['LAX 机场附近住宿', 'Santa Monica Pier', '约 1 小时', '11.27 天文台 → 威尼斯运河 → 码头落日', 'Los+Angeles+International+Airport/Griffith+Observatory,+CA/Venice+Canals,+CA/2030+Ocean+Ave,+Santa+Monica,+CA'],
        ['LAX 机场附近住宿', 'The Ranch at Death Valley', '约 5 小时', '11.28 经 Coso Junction 超充和 Towne Pass', 'Los+Angeles+International+Airport/Coso+Junction+Tesla+Supercharger,+CA/The+Ranch+at+Death+Valley,+CA'],
        ['The Ranch at Death Valley', 'Mesquite Flat Sand Dunes', '约 2.2 小时', '11.29 恶水盆地 → 艺术家大道 → 沙丘星空', 'The+Ranch+at+Death+Valley,+CA/Badwater+Basin,+CA/Artists+Palette,+CA/Mesquite+Flat+Sand+Dunes,+CA'],
        ['The Ranch at Death Valley', 'LAX 航站楼', '约 5.9 小时', "11.30 Dante's View → Baker 超充 → 航站楼休息室 LAX 返程", 'The+Ranch+at+Death+Valley,+CA/Dantes+View,+CA/Baker+Tesla+Supercharger,+Baker,+CA/Los+Angeles+International+Airport'],
      ],
      la_detail: [
        ['LAX 机场附近住宿', 'Griffith Observatory', '约 30 分钟', '05:45-07:20 清晨空路看日出（约 22 英里）', 'Los+Angeles+International+Airport/Griffith+Observatory,+Los+Angeles,+CA'],
        ['LAX 机场附近住宿', 'Venice Beach & Canals', '约 25 分钟', '12:35 走 Pershing Dr 绕 I-405 到露天大车场', 'Los+Angeles+International+Airport/Pershing+Dr,+Los+Angeles,+CA/2100+Ocean+Front+Walk,+Venice,+CA'],
        ['Venice Beach & Canals', 'Santa Monica Pier', '约 8 分钟', '15:45 平路开到 Lot 4 South（2030 Ocean Ave）', '2100+Ocean+Front+Walk,+Venice,+CA/2030+Ocean+Ave,+Santa+Monica,+CA'],
        ['Santa Monica Pier', 'Sawtelle · KOJIMA', '约 20 分钟', '19:05 平路去 Mississippi Ave 露天场', '2030+Ocean+Ave,+Santa+Monica,+CA/2130+Sawtelle+Blvd,+Los+Angeles,+CA'],
        ['Sawtelle · KOJIMA', 'LAX 机场附近住宿', '约 15 分钟', '采购完回酒店夜间慢充', '2130+Sawtelle+Blvd,+Los+Angeles,+CA/Los+Angeles+International+Airport'],
      ]
    },
    routePaths: {
      v1: ['LAX 航站楼', 'LAX 机场附近住宿', 'Griffith Observatory', 'Santa Monica Pier', 'Venice Beach & Canals', 'Sawtelle · KOJIMA', 'LAX 机场附近住宿', 'Coso Junction SC', 'Towne Pass', 'Mesquite Flat Sand Dunes', 'The Ranch at Death Valley', 'Zabriskie Point', 'Badwater Basin', "Artist's Palette", 'The Ranch at Death Valley', "Dante's View", 'Baker SC', 'LAX 航站楼'],
      sj_driver: ['北加出发地', 'Kettleman City SC', 'LAX 航站楼', 'LAX 机场附近住宿', 'Coso Junction SC', 'Towne Pass', 'The Ranch at Death Valley', 'Zabriskie Point', 'Badwater Basin', "Dante's View", 'Baker SC', 'LAX 航站楼', 'Kettleman City SC', '北加出发地'],
      nyc_flight: ['LAX 航站楼', 'LAX 机场附近住宿', 'Santa Monica Pier', 'Coso Junction SC', 'Towne Pass', 'The Ranch at Death Valley', 'Zabriskie Point', 'Badwater Basin', "Artist's Palette", 'Mesquite Flat Sand Dunes', "Dante's View", 'Baker SC', 'LAX 航站楼'],
      la_detail: ['LAX 机场附近住宿', 'Griffith Observatory', 'LAX 机场附近住宿', 'Venice Beach & Canals', 'Santa Monica Pier', 'Sawtelle · KOJIMA', 'LAX 机场附近住宿'],
    },
    routeStops: {
      v1: ['LAX 航站楼', 'Griffith Observatory', 'Santa Monica Pier', 'Coso Junction SC', 'Towne Pass', 'Mesquite Flat Sand Dunes', 'The Ranch at Death Valley', 'Zabriskie Point', 'Badwater Basin', "Artist's Palette", "Dante's View", 'Baker SC'],
      sj_driver: ['北加出发地', 'Kettleman City SC', 'LAX 航站楼', 'Coso Junction SC', 'Towne Pass', 'The Ranch at Death Valley', 'Badwater Basin', "Dante's View", 'Baker SC'],
      nyc_flight: ['LAX 航站楼', 'Santa Monica Pier', 'Coso Junction SC', 'Towne Pass', 'The Ranch at Death Valley', 'Zabriskie Point', 'Badwater Basin', 'Mesquite Flat Sand Dunes', "Dante's View", 'Baker SC'],
      la_detail: ['LAX 机场附近住宿', 'Griffith Observatory', 'Venice Beach & Canals', 'Santa Monica Pier', 'Sawtelle · KOJIMA'],
    }
  },

  customBuilder: {
    enabled: true,
    kicker: '临时想改路线',
    title: '自定义路线微调',
    desc: '如果想顺路加 Lone Pine、换停靠顺序，或者改起点终点，点这里导入现有计划直接改，里程和导航链接会跟着更新。',
    editorTitle: '逐日修改停靠点',
    editorDesc: '先导入一套方案再增删停靠点最省事，改动会自动存在当前浏览器里。',
    startHint: '起点可选 LAX 或北加；终点可选 LAX 或北加。',
    estimateNote: '这里算的是纯驾驶粗估，没把充电、吃饭、拍照和黑五堵车算进去。',
    distanceUnit: '英里',
    defaultDayCharge: '酒店 Valet 慢充 / 沿途超充',
    defaultDayRisk: '死亡谷里没信号，离线地图提前下好',
    customWarningSuffix: '进出死亡谷建议保留 Coso Junction 和 Baker 两个超充站。',
    importButtons: [
      { id: 'v1', label: '导入 5 日主计划' },
      { id: 'sj_driver', label: '导入 北加自驾版' },
      { id: 'la_detail', label: '导入黑五 LA 细化版' }
    ],
    templateStarts: {
      v1: 'LAX 航站楼',
      sj_driver: '北加出发地',
      la_detail: 'LAX 机场附近住宿'
    },
    templates: {
      v1: [
        { stay: 'LAX 机场附近住宿', stops: [] },
        { stay: 'LAX 机场附近住宿', stops: ['Griffith Observatory', 'Venice Beach & Canals', 'Santa Monica Pier', 'Sawtelle · KOJIMA'] },
        { stay: 'The Ranch at Death Valley', stops: ['Coso Junction SC', 'Towne Pass', 'Zabriskie Point'] },
        { stay: 'The Ranch at Death Valley', stops: ['Badwater Basin', "Artist's Palette", 'Mesquite Flat Sand Dunes'] },
        { stay: 'LAX 航站楼', stops: ["Dante's View", 'Baker SC'] },
      ],
      sj_driver: [
        { stay: 'LAX 机场附近住宿', stops: ['Kettleman City SC', 'LAX 航站楼'] },
        { stay: 'LAX 机场附近住宿', stops: ['Griffith Observatory', 'Venice Beach & Canals', 'Santa Monica Pier', 'Sawtelle · KOJIMA'] },
        { stay: 'The Ranch at Death Valley', stops: ['Coso Junction SC', 'Towne Pass', 'Zabriskie Point'] },
        { stay: 'The Ranch at Death Valley', stops: ['Badwater Basin', "Artist's Palette", 'Mesquite Flat Sand Dunes'] },
        { stay: '北加出发地', stops: ["Dante's View", 'Baker SC', 'LAX 航站楼', 'Kettleman City SC'] },
      ],
      la_detail: [
        { stay: 'LAX 机场附近住宿', stops: ['Griffith Observatory', 'Venice Beach & Canals', 'Santa Monica Pier', 'Sawtelle · KOJIMA'] }
      ]
    },
    startPlaces: ['LAX 航站楼', '北加出发地', 'LAX 机场附近住宿', 'The Ranch at Death Valley'],
    lodgingPlaces: ['LAX 机场附近住宿', 'The Ranch at Death Valley', 'Lone Pine', 'Baker SC', 'Santa Monica Pier'],
    endPlaces: ['LAX 航站楼', '北加出发地', 'LAX 机场附近住宿'],
    attractionPlaces: ['Griffith Observatory', 'Venice Beach & Canals', 'Santa Monica Pier', 'Sawtelle · KOJIMA', 'Towne Pass', 'Zabriskie Point', 'Badwater Basin', "Artist's Palette", 'Mesquite Flat Sand Dunes', "Dante's View"],
    transitPlaces: ['Kettleman City SC', 'LAX 航站楼', 'Coso Junction SC', 'Lone Pine', 'Baker SC'],
    mapSearch: {
      '北加出发地': '北加, CA',
      'Kettleman City SC': 'Tesla Supercharger, Kettleman City, CA',
      'LAX 航站楼': 'Los Angeles International Airport, CA',
      'LAX 机场附近住宿': 'Los Angeles International Airport, CA',
      'Griffith Observatory': 'Griffith Observatory, Los Angeles, CA',
      'Venice Beach & Canals': '2100 Ocean Front Walk, Venice, CA',
      'Santa Monica Pier': '2030 Ocean Ave, Santa Monica, CA',
      'Sawtelle · KOJIMA': '2130 Sawtelle Blvd, Los Angeles, CA',
      'Coso Junction SC': 'Coso Junction Tesla Supercharger, CA',
      'Lone Pine': 'Lone Pine, CA',
      'Towne Pass': 'Towne Pass, CA-190, Death Valley, CA',
      'The Ranch at Death Valley': 'The Ranch at Death Valley, Furnace Creek, CA',
      'Zabriskie Point': 'Zabriskie Point, Death Valley, CA',
      'Badwater Basin': 'Badwater Basin, Death Valley, CA',
      "Artist's Palette": "Artist's Palette, Death Valley, CA",
      'Mesquite Flat Sand Dunes': 'Mesquite Flat Sand Dunes, Death Valley, CA',
      "Dante's View": "Dante's View, Death Valley, CA",
      'Baker SC': 'Baker Tesla Supercharger, Baker, CA',
    },
    roadEdges: [
      ['北加出发地', 'Kettleman City SC', 175, 2.7], ['Kettleman City SC', 'LAX 航站楼', 172, 2.7], ['北加出发地', 'LAX 航站楼', 345, 5.4],
      ['LAX 航站楼', 'LAX 机场附近住宿', 1.2, 0.1], ['LAX 机场附近住宿', 'Griffith Observatory', 22, 0.5],
      ['LAX 机场附近住宿', 'Venice Beach & Canals', 8, 0.3], ['Griffith Observatory', 'Venice Beach & Canals', 18, 0.6],
      ['Venice Beach & Canals', 'Santa Monica Pier', 3, 0.15], ['Santa Monica Pier', 'Sawtelle · KOJIMA', 5, 0.25],
      ['Sawtelle · KOJIMA', 'LAX 机场附近住宿', 10, 0.3], ['Sawtelle · KOJIMA', 'LAX 航站楼', 10, 0.3],
      ['LAX 机场附近住宿', 'Coso Junction SC', 165, 2.8], ['Coso Junction SC', 'Lone Pine', 36, 0.6],
      ['Coso Junction SC', 'Towne Pass', 70, 1.3], ['Lone Pine', 'Towne Pass', 52, 1.0], ['Towne Pass', 'Mesquite Flat Sand Dunes', 21, 0.4],
      ['Towne Pass', 'The Ranch at Death Valley', 44, 0.85], ['Mesquite Flat Sand Dunes', 'The Ranch at Death Valley', 24, 0.45],
      ['The Ranch at Death Valley', 'Zabriskie Point', 5, 0.15], ['The Ranch at Death Valley', 'Badwater Basin', 18, 0.35],
      ['Badwater Basin', "Artist's Palette", 14, 0.35], ["Artist's Palette", 'The Ranch at Death Valley', 12, 0.3],
      ["Artist's Palette", 'Mesquite Flat Sand Dunes', 34, 0.65], ['Zabriskie Point', "Dante's View", 20, 0.55],
      ['The Ranch at Death Valley', "Dante's View", 25, 0.65], ["Dante's View", 'Baker SC', 114, 2.0],
      ['The Ranch at Death Valley', 'Baker SC', 108, 1.9], ['Baker SC', 'LAX 航站楼', 190, 3.25], ['Baker SC', 'LAX 机场附近住宿', 190, 3.25],
    ]
  },

  checklist: {
    eyebrow: '05 / 出发前检查清单',
    titleHtml: '临出发前，<em>四件事逐项打钩。</em>',
    sub: '点一下卡片就能勾选，勾选结果会留在当前浏览器里。',
    items: [
      {
        id: 'offline-maps',
        title: '下载离线地图',
        desc: 'Google Maps 和特斯拉车机下满 Inyo County、Lone Pine、Death Valley、Baker。',
        html: '手机 Google Maps 和特斯拉车机都要提前下满 <strong>Inyo County、Lone Pine、Death Valley 和 Baker</strong> 的离线包。进谷之后大部分地方没信号。'
      },
      {
        id: 'j1772-adapter',
        title: '带 J1772 转接头',
        desc: 'LA 酒店 Valet 和 The Ranch 慢充桩都是 J1772 接口，没带充不上。',
        html: '确认车上放好了官方 <strong>J1772 转 NACS 转接头</strong>。LA 酒店 Valet 和 The Ranch 园区慢充都是 J1772 口，没带就充不上。'
      },
      {
        id: 'park-pass',
        title: '年卡和预约确认邮件',
        desc: 'America the Beautiful 年卡（省 $30），预约邮件与航班信息存截屏。',
        html: '带上 <strong>America the Beautiful 国家公园年卡</strong>（省 $30 门票）。把酒店房单、餐厅信息与航班电子登机牌提前截屏离线保存。'
      },
      {
        id: 'windproof-layers',
        title: '防风保暖外套',
        desc: "备好抓绒或防风外套，Dante's View 与夜里看星只有 5°C-8°C。",
        html: "三个人都要带抓绒或防风外套。清晨天文台、死亡谷晚上看星空，以及 5,500 英尺的 <strong>Dante's View 清晨体感只有 5°C-8°C</strong>，风吹着很冷。"
      }
    ],
    sourceBarLabel: '行前查路况与预订',
    sources: [
      { label: 'NPS 死亡谷路况 ↗', url: 'https://www.nps.gov/deva/planyourvisit/conditions.htm' },
      { label: 'California QuickMap ↗', url: 'https://quickmap.dot.ca.gov' },
      { label: 'Tesla 超充地图 ↗', url: 'https://www.tesla.com/findus' },
      { label: 'The Ranch 官网 ↗', url: 'https://www.oasisatdeathvalley.com/lodging/the-ranch-at-death-valley/' },
      { label: 'NPS 死亡谷国家公园官网 ↗', url: 'https://www.nps.gov/deva/index.htm' }
    ]
  },

  mobile: {
    regions: [
      { id: 'all', label: '全部 9 站' },
      { id: 'la', label: '洛杉矶 4 站' },
      { id: 'dv', label: '死亡谷 5 站' }
    ],
    vaultTitle: '常用公共地址速查',
    vaultHint: '仅列公共车场与充电/公园枢纽，点一下就能复制',
    vaultItems: [
      { label: 'LAX 机场附近区域', value: 'Los Angeles International Airport, CA', sub: '机场接送与过夜慢充区域', navQuery: 'Los Angeles International Airport, CA' },
      { label: '威尼斯露天大车场', value: '2100 Ocean Front Walk, Venice, CA', sub: '走 Pershing Dr 避开 I-405', navQuery: '2100 Ocean Front Walk, Venice, CA' },
      { label: '圣莫尼卡南侧平地车场', value: '2030 Ocean Ave, Santa Monica, CA', sub: 'Lot 4 South 避开商圈堵点', navQuery: 'Beach Parking Lot 4 South, 2030 Ocean Ave, Santa Monica, CA' },
      { label: 'Sawtelle 露天车场', value: 'Mississippi Ave & Sawtelle Blvd, Los Angeles, CA', sub: 'Sawtelle 晚餐 + Nijiya 采买', navQuery: 'Mississippi Ave & Sawtelle Blvd, Los Angeles, CA' },
      { label: 'Furnace Creek 绿洲区域', value: 'Highway 190, Furnace Creek, CA 92328', sub: '死亡谷园内住宿与 L2 慢充区', navQuery: 'Furnace Creek, Death Valley, CA' }
    ],
    progressTitle: '四站充电进度',
    progressHint: '充完点一下打钩',
    progressSteps: [
      { id: 'c1', name: 'LA 酒店 Valet 慢充', target: '11.26-27 每晚充过夜（带 J1772 转接头）' },
      { id: 'c2', name: 'Coso Junction 超充', target: '11.28 充到 90%-95% 再翻 Towne Pass' },
      { id: 'c3', name: 'The Ranch 园区慢充', target: '11.29 睡前在特斯拉 App 把限额调成 100%' },
      { id: 'c4', name: 'Baker 超充', target: '11.30 下山回电后充到 85%-90% 回 LA' }
    ],
    checklistTitle: '出发前 4 项检查',
    checklistHint: '与完整版同步',
    stepActionRules: [
      {
        match: 'KOJIMA',
        copy: '2130 Sawtelle Blvd, Los Angeles, CA',
        copyLabel: '复制地址',
        nav: '2130 Sawtelle Blvd, Los Angeles, CA',
        guideId: 'sawtelle-kojima'
      },
      {
        match: 'Nijiya Market',
        nav: '2130 Sawtelle Blvd #105, Los Angeles, CA',
        tips: [
          ['夜购安心', 'Sawtelle 店每天营业到 23:45，吃完 KOJIMA 下 1 楼采购时间很充裕。'],
          ['采购清单', '直接拿 2 箱矿泉水（48 瓶）、宝矿力水特、饭团和坚果能量棒，锁进 车辆后备箱，后天在谷里直接野餐。']
        ]
      },
      {
        match: '2100 Ocean Front Walk',
        copy: '2100 Ocean Front Walk, Venice, CA',
        copyLabel: '复制车场',
        nav: '2100 Ocean Front Walk, Venice, CA',
        tips: [
          ['绕开 I-405', '沿 Pershing Dr 沿海北上车流顺很多，直接进 2100 Ocean Front Walk 露天平地大车场，大型车也很好停。'],
          ['停车时长', '入场看清自助机缴费时段，留够 3 小时逛完 Abbot Kinney 和运河。']
        ]
      },
      {
        match: 'Gjusta',
        nav: '320 Sunset Ave, Venice, CA',
        guideId: 'abbot-kinney-gjusta'
      },
      {
        match: '威尼斯运河',
        nav: 'Venice Canals Walkway, Venice, CA',
        guideId: 'venice-canals'
      },
      {
        match: '2030 Ocean Ave',
        copy: '2030 Ocean Ave, Santa Monica, CA',
        copyLabel: '复制南场',
        nav: 'Beach Parking Lot 4 South, 2030 Ocean Ave, Santa Monica, CA',
        tips: [
          ['黑五避坑', '千万别开进圣莫尼卡市区多层窄车库，黑五下午经常排队半小时以上；Lot 4 South 是露天平地场，出车也快。'],
          ['步行路线', '停好车穿过沙滩木栈道往北走 8 分钟就是码头和最佳落日机位。']
        ]
      },
      {
        match: '太平洋落日',
        nav: 'Santa Monica State Beach, Santa Monica, CA',
        tips: [
          ['提前占位', '11 月底 16:45 日落，提前 15 分钟走到码头南侧开阔沙滩，可以把摩天轮与木桩剪影一起收进晚霞。'],
          ['蓝调时刻', '太阳沉入海面后 15-20 分钟天空会泛出粉紫色，顺手穿上防风外套再上码头。']
        ]
      },
      {
        match: '圣莫尼卡码头',
        nav: 'Santa Monica Pier, Santa Monica, CA',
        guideId: 'santa-monica-pier'
      },
      {
        match: 'Mississippi Ave',
        copy: 'Mississippi Ave & Sawtelle Blvd, Los Angeles, CA',
        copyLabel: '复制车场',
        nav: 'Mississippi Ave & Sawtelle Blvd, Los Angeles, CA',
        tips: [
          ['车位选择', '2130 大楼地下车库偏窄且转弯紧凑，停 Mississippi Ave 露天车场更省心，走到餐厅只要 2 分钟。']
        ]
      },
      {
        match: '格里菲斯天文台',
        nav: 'Griffith Observatory, Los Angeles, CA',
        guideId: 'griffith-observatory'
      },
      {
        match: '办理退房',
        tips: [
          ['提车前操作', '吃早饭时先办退房并提前通知拔枪备车，确认表显满电再走。'],
          ['进谷检查', '出发前把 J1772 转接头收回车内，国家公园年卡放扶手箱顺手位置。']
        ]
      },
      {
        match: '酒店用完早餐',
        tips: [
          ['吃饱补觉', '吃完早饭别急着出门逛街，黑五上午 9-12 点全城最堵，回房拉窗帘睡足 3 小时最划算。']
        ]
      },
      {
        match: '补觉',
        tips: [
          ['避峰策略', '利用上午补觉跳过黑五早高峰，同时让酒店 Valet 继续把车补满，12:35 精神饱满出发。']
        ]
      },
      {
        match: 'Kettleman City',
        nav: 'Tesla Supercharger, Kettleman City, CA',
        tips: [
          ['大站补电', 'Kettleman City 超充桩多车位宽，带休息区咖啡和卫生间；充到 85%-90% 再南下，后面爬 Grapevine 山口电耗会升高。']
        ]
      },
      {
        match: '北加出发地',
        nav: 'Tesla Supercharger, Kettleman City, CA',
        tips: [
          ['出发核对', '出发前确认随车官方 J1772 转接头、充电线和国家公园年卡都在车上，给后斗留出周五晚买 2 箱水的空间。']
        ]
      },
      {
        match: 'CA-14 N',
        nav: 'Coso Junction Tesla Supercharger, CA',
        tips: [
          ['避堵逻辑', '周六早上 I-15 往拉斯维加斯方向常年大堵，改走 CA-14 N 接 US-395 N 路况开阔，还能远眺东内华达雪山。'],
          ['离线缓存', '出城有网时最后确认一次 Google Maps 与车机都下好了 Inyo County、Death Valley 和 Baker 离线包。']
        ]
      },
      {
        match: 'Coso Junction',
        nav: 'Coso Junction Tesla Supercharger, CA',
        tips: [
          ['电量底线', '死亡谷内没有特斯拉超充，这里必须充到 90%-95% 再上山翻 Towne Pass。'],
          ['午饭预期', '场站旁以加油站便利店和简单快餐为主，口味较基础，刚好可以配昨天在 Nijiya 买的饭团零食一起吃。']
        ]
      },
      {
        match: 'Towne Pass',
        nav: 'Towne Pass, Death Valley, CA',
        guideId: 'towne-pass-ca190'
      },
      {
        match: 'The Ranch 吃早饭退房',
        tips: [
          ['满电确认', '退房拔枪前检查电量是否已到 100%，把防风最厚的一件外套放在副驾或后座顺手位置，40 分钟后上山顶很冷。']
        ]
      },
      {
        match: 'The Ranch at Death Valley',
        nav: 'The Ranch at Death Valley, Furnace Creek, CA',
        tips: [
          ['第一时间插桩', 'The Ranch 园区只有 4 个免费太阳能 J1772 慢充桩（7.2kW），15:30 办入住时立刻先去占位插上，需用随车 J1772 转接头。'],
          ['园区门票', '如进园未遇收费亭，可在 Furnace Creek 游客中心自助机核验年卡，顺手拿一份免费纸质地形图（无信号时好用）。']
        ]
      },
      {
        match: 'Zabriskie Point',
        nav: 'Zabriskie Point, Death Valley, CA',
        guideId: 'zabriskie-point'
      },
      {
        match: 'Last Kind Words',
        nav: 'The Last Kind Words Saloon, Death Valley, CA',
        tips: [
          ['早去排位', '这是 The Ranch 园区人气最高的西部风情牛排酒馆，感恩节周末饭点容易等位，看完日落 17:30 直接过来最稳。']
        ]
      },
      {
        match: 'Badwater Basin',
        nav: 'Badwater Basin, Death Valley, CA',
        guideId: 'badwater-basin'
      },
      {
        match: "Artist's Drive",
        nav: 'Artists Palette, Death Valley, CA',
        guideId: 'artists-palette'
      },
      {
        match: '直奔沙丘',
        nav: 'Mesquite Flat Sand Dunes, Death Valley, CA',
        tips: [
          ['省出半小时', '上午 11:20 出发前就把沙丘防风厚外套、水粮一次装上车，经过 Furnace Creek 直接往西开去沙丘，不回房间折返。'],
          ['有多余时间', '如果 14:15 前就出了艺术家大道，途经 The Ranch 北侧 1.5 英里的 Harmony Borax Works（百年硼砂厂与二十骡队遗址）可顺路停 10-15 分钟，全程柏油路零绕路。']
        ]
      },
      {
        match: 'Mesquite Flat',
        nav: 'Mesquite Flat Sand Dunes, Death Valley, CA',
        guideId: 'mesquite-dunes'
      },
      {
        match: '5 kW 慢充桩',
        nav: 'The Ranch at Death Valley, CA',
        tips: [
          ['抢桩与过夜算账', '当前桩约 5 kW（每小时约 4%），从 ~28% 充到明早 85%+ 需要连充 14-15 小时。17:25 趁晚饭高峰前第一时间插好桩，限额拉到 100% 并关掉 Sentry Mode（省约 3%-4% 电量）。'],
          ['满桩兜底方案', '万一绿洲 4 个免费桩全满，优先记下 Stovepipe Wells General Store 门口的 Blink J1772 桩；最坏情况明早低于 70% 时先往东开 43 英里去 Beatty 特斯拉超充快补 15 分钟。']
        ]
      },
      {
        match: '暗夜星空',
        nav: 'Harmony Borax Works, Death Valley, CA',
        guideId: 'death-valley-dark-sky'
      },
      {
        match: '黑山山脉',
        nav: 'Dantes View, Death Valley, CA',
        tips: [
          ['山路注意', '最后 13 英里 Dante\'s View Road 坡度逐渐变陡且弯急，限车长 25 英尺（一般家用车/皮卡均可通过）；旱厕在山顶前约 400 米弯道处。']
        ]
      },
      {
        match: "Dante's View",
        nav: 'Dantes View, Death Valley, CA',
        guideId: 'dantes-view'
      },
      {
        match: 'CA-127 S',
        nav: 'Baker Tesla Supercharger, Baker, CA',
        tips: [
          ['下坡回电', '从 5,475 英尺一路降回谷口，靠电车动能回收能白捡回可观续航；沿 CA-190 E 经 Shoshone 接 CA-127 S，环线闭合不走回头路。']
        ]
      },
      {
        match: 'Baker Supercharger',
        nav: 'Baker Tesla Supercharger, Baker, CA',
        guideId: 'baker-thermometer'
      },
      {
        match: 'I-15 S',
        nav: 'Los Angeles, CA',
        tips: [
          ['卡点离镇', '周一工作日 I-15 S 车流比周日返程潮少很多，但 13:30 仍建议准时离开 Baker，给进洛杉矶晚高峰留足余量。']
        ]
      },
      {
        match: '告别晚饭',
        tips: [
          ['行李整理', '吃饭前先把同行伙伴要进休息室洗澡换的衣服、洗漱包挪进随身登机箱，别误塞进托运大箱里。']
        ]
      },
      {
        match: '航站楼休息室',
        nav: 'Los Angeles International Airport Terminal 3, CA',
        tips: [
          ['红眼回血', '走完两天沙漠满身沙尘，办完托运如有休息室权限可先洗漱换装再登机。']
        ]
      },
      {
        match: 'LAX 抵达',
        nav: 'Los Angeles International Airport, CA',
        tips: [
          ['机场接人窍门', '感恩节傍晚 LAX 到达层极堵，接车前可先停 Cell Phone Waiting Lot，让朋友拿完行李上二楼出发层（Departures）报柱号接人快很多。']
        ]
      },
      {
        match: 'LAX 返程',
        tips: [
          ['登机提醒', '提前把护照/ID 与电子登机牌备好，留足安检与登机时间。']
        ]
      },
      {
        match: '办理入住，早点休息',
        tips: [
          ['时差优势', '东岸过来正好有 3 小时时差，今晚早睡不熬夜，明早 05:45 起床看格里菲斯日出反而很轻松。']
        ]
      },
      {
        match: 'LAX 机场附近住宿',
        
        copyLabel: '复制地址',
        nav: 'Los Angeles International Airport, CA',
        tips: [
          ['Valet 慢充', '把车交 Valet 时当面递出官方 J1772 转接头并说明插 Level 2 慢充过夜，回房后在特斯拉 App 扫一眼充电状态。']
        ]
      }
    ],
    offlineTip: {
      title: '死亡谷无信号提醒',
      body: '进谷前用手机浏览器打开过本页（或添加到主屏幕）后，时间表、随身攻略、专业导游讲解、照片和检查清单在没信号时也能照常看。',
      links: [
        { label: 'NPS 死亡谷路况 ↗', url: 'https://www.nps.gov/deva/planyourvisit/conditions.htm' },
        { label: '加州实时路况 ↗', url: 'https://quickmap.dot.ca.gov' },
        { label: 'Tesla 超充地图 ↗', url: 'https://www.tesla.com/findus' }
      ]
    }
  },

  guides: {
    'griffith-observatory': {
      id: 'griffith-observatory',
      title: '格里菲斯天文台',
      subtitle: 'Griffith Observatory',
      kicker: '洛杉矶 · 好莱坞山南坡 · 海拔 1,134 ft',
      photo: 'assets/griffith-sunrise.jpg',
      caption: '格里菲斯天文台 · 清晨俯瞰洛杉矶盆地与日出天际线',
      navQuery: 'Griffith Observatory, Los Angeles, CA',
      copyAddress: '2800 E Observatory Rd, Los Angeles, CA',
      summary: '建在好莱坞山南坡的装饰艺术派白穹顶建筑，是俯瞰整个洛杉矶盆地和好莱坞标志最经典的阳台，也是 GTA 5 里“伽利略天文台”的现实原型。',
      teaser: '免费停车时段、建筑历史与天文台冷知识',
      factsStrip: [
        ['清晨停车', '工作日 12 点前免费'],
        ['园区开放', '每日 05:00 - 22:30'],
        ['清晨体感', '9-12°C，山顶风大']
      ],
      quickTips: [
        ['清晨免费停', '公园车道 05:00 开放，周一至周五中午 12:00 前山顶车场不收停车费；06:15 前到车位随便挑。'],
        ['室外拍机位', '天文台展馆中午才开门，清晨重点在西侧露台拍好莱坞标志、南侧走廊拍洛杉矶盆地日出和 GTA 5 伽利略天文台同款角度。'],
        ['防风保暖', '海拔 1,134 英尺且迎风，天没亮时体感只有 9-12°C，外套直接穿身上再下车。']
      ],
      sections: [
        {
          tag: '建筑',
          heading: '为什么被称为洛杉矶的“车头立标”？',
          body: '格里菲斯天文台坐落在好莱坞山南坡最突出的一处山肩上，从大半个洛杉矶抬头都能看到它三座铜绿穹顶，当地人常叫它洛杉矶的“hood ornament（车头立标）”。1935 年落成时正值装饰艺术（Art Deco）盛期，外墙洁白利落，站上外围露台往南是一整片铺到太平洋的洛杉矶盆地，往西北转身就是山坡上的 Hollywood 标志。'
        },
        {
          tag: '历史',
          heading: '一份写进遗嘱的“永久免费”承诺',
          body: '这座天文台来自矿业富商 Griffith J. Griffith 的遗赠。他年轻时在威尔逊山天文台透过望远镜看过一次星空，当场震撼，感叹“如果全人类都能透过这台望远镜看一眼，世界都会改变”。于是他在遗嘱里专门捐款建了这座面向普通市民的天文台，并白纸黑字规定：建筑和场地必须永久免费向公众开放。'
        },
        {
          tag: '影视与游戏',
          heading: '从老电影到 GTA 5 的流行文化地标',
          body: '这里就是 GTA 5 里老麦、小富和老崔多次碰头的“伽利略天文台”（Galileo Observatory），连门前的方尖碑天文学家纪念柱、圆顶轮廓和山腰观景平台几乎一比一还原。影史里它更是常客，《无因的反叛》（1955）和《爱乐之城》（La La Land）都在这里拍过名场面。'
        }
      ],
      funFacts: [
        {
          tag: '天文',
          title: '全世界访问量最高的公共天文台，却并不适合科研观星',
          body: '因为洛杉矶城市光污染极强，它早就不承担前沿深空科研，而是专心做科普。屋顶那台 1935 年的 12 英寸蔡司折射望远镜至今每晚开放，透过它看过月亮和行星的普通人比世界上任何一台望远镜都多。'
        },
        {
          tag: '科学',
          title: '大门正中央藏着一台证明地球自转的傅科摆',
          body: '如果白天进到主圆厅，会看到一根 40 英尺长的钢丝吊着 240 磅铜球不停摆动。其实摆动平面没变，是地球在它脚下转动，每隔几小时铜球就会精准撞倒圆盘边缘的一根小木桩。'
        },
        {
          tag: '实用',
          title: '黑五清晨上山省的不只是堵车，还省了每小时 $10 停车费',
          body: '平日山顶车场下午极难抢位且收费不低，但官方收费时段从工作日中午 12 点才开始。05:45 上山看日出既包场又免费，拍完回酒店吃早餐补觉，正好避开黑五最堵的上午。'
        }
      ]
    },

    'abbot-kinney-gjusta': {
      id: 'abbot-kinney-gjusta',
      title: 'Abbot Kinney 与 Gjusta',
      subtitle: 'Abbot Kinney Blvd & Gjusta Bakery',
      kicker: '洛杉矶西区 · 威尼斯潮流街区与烘焙名店',
      photo: 'assets/venice-canals.jpg',
      caption: '威尼斯街区午后阳光与加州慢节奏',
      navQuery: '320 Sunset Ave, Venice, CA',
      copyAddress: '320 Sunset Ave, Venice, CA',
      summary: '这条约 1 英里长的林荫大道曾被 GQ 评为“全美最酷街区”，藏在支路工业风仓库里的 Gjusta 则是西洛杉矶本地人最常排队的烘焙熟食食堂。',
      teaser: 'Gjusta 取号点单窍门、招牌菜与街区背景',
      factsStrip: [
        ['Gjusta 营业', '每日 07:00 - 16:00'],
        ['点单方式', '进门撕号 / 外带快线'],
        ['步行衔接', '距运河步行约 10 分钟']
      ],
      quickTips: [
        ['撕号还是快线', 'Gjusta 堂食或点熟食三明治必须进门先撕红色号码纸等叫号；如果只想买咖啡、酸面包或可颂外带，直接走左侧 Express Line 省一半时间。'],
        ['口碑招牌', '烟熏鱼拼盘（Smoked Fish Plate）、巴克拉瓦可颂（Baklava Croissant）和 Prime Rib 三明治最受欢迎，三个人分着吃正好。'],
        ['现场规矩', '后院阳光露台按流动顺序入座，店家要求点完单再找位子，且店员不接受被拍摄录像。']
      ],
      sections: [
        {
          tag: '美食',
          heading: '没有招牌的“威尼斯秘密食堂”',
          body: 'Gjusta 坐落在 320 Sunset Ave 一栋不起眼的灰白工业风平房里，门外几乎没有显眼大招牌，第一次来很容易走过头。它是 Abbot Kinney 传奇餐厅 Gjelina 的姐妹店，把手工酸种面包房、自制烟熏鱼柜台、熟食肉铺和咖啡吧塞进同一间开放厨房里，推开门全是烤面包和咖啡香。'
        },
        {
          tag: '历史',
          heading: '为什么这条街叫 Abbot Kinney？',
          body: '街名来自 1905 年一手造出“美国威尼斯”的烟草大亨 Abbot Kinney。过去这里只是一条安静的社区老街，2000 年代末随着独立设计师店、买手店和精品咖啡馆扎堆入驻，慢慢长成西洛杉矶最松弛的逛街走廊，一路从主街拐进海边运河，城市气质切换得非常自然。'
        }
      ],
      funFacts: [
        {
          tag: '起源',
          title: 'Gjusta 原本只是给姐妹餐厅 Gjelina 供货的幕后面包房',
          body: '团队最初只想找个大厂房自己烤酸种面包和做烟熏火腿，结果做着做着顺手在前面开了柜台，没想到风头一度盖过正餐主店，成了洛杉矶早午餐绕不开的地标。'
        },
        {
          tag: '文化',
          title: '街口就是加州最魔幻的“天价有机超市”Erewhon',
          body: '如果不想排队，Abbot Kinney 街口就是网红有机超市 Erewhon 的威尼斯店。一杯联名奶昔卖到二十多美元却天天排长队，热餐台的烤花椰菜和韩式辣酱肉丸倒是意外地好吃。'
        },
        {
          tag: '街区',
          title: '威尼斯的步行小巷（Walk Streets）比主街更安静',
          body: '在 Abbot Kinney 和运河之间藏着许多不准通车的绿荫步行小巷，两旁全是爬满三角梅的设计师小屋，步行去运河时顺路穿过去特别有加州海滨社区的味道。'
        }
      ]
    },

    'venice-canals': {
      id: 'venice-canals',
      title: '威尼斯运河历史街区',
      subtitle: 'Venice Canal Historic District',
      kicker: '洛杉矶西区 · 1905 年水岸社区 · GTA 5 威斯普奇运河原型',
      photo: 'assets/venice-canals.jpg',
      caption: '威尼斯运河历史街区 · 拱形木栈桥与临水宅邸',
      navQuery: 'Venice Canals Walkway, Venice, CA',
      copyAddress: 'Venice Canals Walkway, Venice, CA',
      summary: '离喧闹的威尼斯海滩木板路只有几条街，拐进来瞬间安静得像换了座城市：6 条手工开凿的海水运河、白色拱形木桥和各具风格的水岸私宅，也是 GTA 5 威斯普奇运河的真实原型。',
      teaser: '1905 年造城史、1929 填河往事与生态冷知识',
      factsStrip: [
        ['保留水道', '现存 6 条海水运河'],
        ['逛完耗时', '悠闲环走 30-45 分钟'],
        ['GTA 5 原型', '威斯普奇运河 Vespucci']
      ],
      quickTips: [
        ['最佳环线', '从 Dell Ave 或 Carroll Canal 步入，沿水道两岸人行道画个 8 字穿过拱形木桥，30-40 分钟能把最精华的桥景走完。'],
        ['拍摄光线', '下午两点半到三点半阳光斜射水面，桥洞倒影和各色现代宅邸色彩最饱满，站在木桥中段拍纵深感最好。'],
        ['尊重居民', '两岸全是真实住家，请只走在公共步道上，不要踩上私家小码头或对着人家院子窗户怼脸拍。']
      ],
      sections: [
        {
          tag: '历史',
          heading: '一个烟草大亨的“美国威尼斯”狂想',
          body: '1905 年 7 月 4 日，热爱意大利文化的富商 Abbot Kinney 在一片南加州沿海沼泽里挖出长达数英里的运河网，引入太平洋海水，建起拱廊主街和游乐码头，甚至专门从意大利威尼斯请来贡多拉船夫撑船唱歌，取名“Venice of America”。开业头几年轰动全美，成了当时最时髦的海滨度假地。'
        },
        {
          tag: '城市史',
          heading: '1929 年“大填河”中侥幸活下来的 6 条水道',
          body: '好景不长，1920 年代末汽车普及，洛杉矶人不再想划船出门，反而嫌运河水体不流通又碍车行。威尼斯于 1926 年并入洛杉矶市，三年后市政府把绝大部分运河填土铺成了柏油马路（今天的 Venice Blvd 脚下当年就是河道）。现在看到的这 6 条水道只是因为当年规划官司和经济大萧条没钱填才侥幸逃过一劫，直到 1990 年代初才重修护岸，摇身变成寸土寸金的豪宅水岸。'
        }
      ],
      funFacts: [
        {
          tag: '生态',
          title: '这里其实是受保护的野生动物栖息地',
          body: '别看房子动辄几百万美元，这几条通着海水的运河同时还是鸟类保护区。散步时除了不怕人的绿头鸭，经常还能碰到白鹭、苍鹭和鹈鹕，偶尔甚至有海豹顺着潮闸游进来串门。'
        },
        {
          tag: '文化',
          title: '1960-70 年代这里曾是嬉皮士和艺术家的“波西米亚沼泽”',
          body: '在 1990 年代大翻修之前，运河岸墙坍塌、河水发绿，租金奇低，反而吸引了一大批摇滚乐手、画家和电影人住进来，成了洛杉矶反主流文化的大本营。'
        },
        {
          tag: '游戏',
          title: 'GTA 5 威斯普奇运河几乎一比一照搬了这里',
          body: '游戏里洛圣都的威斯普奇运河（Vespucci Canals）直接复刻了这里的纵横河道、白色木桥和两岸紧贴水面的度假小屋布局，连往北走几分钟就是佩罗码头（圣莫尼卡码头）的地理关系都分毫不差。'
        }
      ]
    },

    'santa-monica-pier': {
      id: 'santa-monica-pier',
      title: '圣莫尼卡码头与麦克卢尔隧道',
      subtitle: 'Santa Monica Pier & McClure Tunnel',
      kicker: '洛杉矶海滨 · 66 号公路终点 · GTA 5 佩罗码头原型',
      photo: 'assets/santa-monica-sunset.jpg',
      caption: '圣莫尼卡码头引桥视角 · 晚霞与加州 1 号公路隧道车流',
      navQuery: 'Santa Monica Pier, Santa Monica, CA',
      copyAddress: '200 Santa Monica Pier, Santa Monica, CA',
      summary: '伸入太平洋 1,651 英尺的百年木栈码头，既是传奇 66 号公路的西端终点，也是 GTA 5 佩罗码头的原型；旁边的码头引桥更是俯拍加州 1 号公路弯道车灯冲进麦克卢尔隧道的绝佳机位。',
      teaser: '双码头身世、太阳能摩天轮与隧道机位信息',
      factsStrip: [
        ['码头门票', '步行免费（游乐单付费）'],
        ['11.27 日落', '约 16:45 落海'],
        ['车流机位', '17:30 后站引桥东侧']
      ],
      quickTips: [
        ['绝佳车流机位', '17:15-18:30 天色进入深蓝调时，走到码头与 Ocean Ave 连接的引桥东侧栏杆处，朝东俯拍加州 1 号公路（PCH）红色尾灯弯道冲进麦克卢尔隧道，拿稳手机开夜景或长曝光最出片。'],
        ['别漏两个地标', '码头中段有“Route 66 End of the Trail”终点牌，入口旁是 1916 年国家历史地标旋转木马亭（Looff Hippodrome）。'],
        ['准时撤离', '海边天黑后风冷；19:05 准时走回 Lot 4 South（2030 Ocean Ave）取车去 Sawtelle，避免耽误晚间入座。']
      ],
      sections: [
        {
          tag: '历史',
          heading: '脚下其实踩着“两座拼在一起的码头”',
          body: '圣莫尼卡码头最初根本不是为了玩乐建的。1909 年开通的北侧市政码头（Municipal Pier）真正用途是把城市处理过的污水管一路架到碎浪区外排海，上面光秃秃什么游乐设施都没有。直到 7 年后的 1916 年，旋转木马大师 Charles Looff 在紧挨南侧建了游乐码头和木马大厅，两座风格迥异的码头并排共存，后来才融合成今天大家熟悉的圣莫尼卡码头。'
        },
        {
          tag: '城市史',
          heading: '差点被拆掉盖人工岛酒店的惊险往事',
          body: '1970 年代初码头年久失修，圣莫尼卡市议会甚至一度投票通过拆掉码头、在海上填出一座人工岛盖豪华酒店的方案。当地市民硬是靠抗议和签名保下了这座老木桥，1973 年市议会撤回拆除令。1983 年厄尔尼诺风暴冲毁了西侧三分之一桥身，重建之后才在 1996 年迎来了今天的 Pacific Park 游乐园。'
        }
      ],
      funFacts: [
        {
          tag: '工程',
          title: 'Pacific Wheel 是全世界第一座太阳能摩天轮',
          body: '码头上最显眼的摩天轮高超过 130 英尺，1998 年改成太阳能供电，轮辐上装了超过 174,000 颗 LED 灯，天黑后每晚都会亮起不断变换图案的灯光秀。'
        },
        {
          tag: '建筑与电影',
          title: '1916 年旋转木马厅是国家历史地标，坐一次只要几美元',
          body: 'Looff Hippodrome 建筑本身是美国国家历史地标，里面转动的则是 1922 年制造、拥有 44 匹手工雕花木马的古董旋转木马，1973 年奥斯卡最佳影片《骗中骗》（The Sting）就在里面取过景。'
        },
        {
          tag: '地理',
          title: '麦克卢尔隧道是 I-10 州际高速与加州 1 号公路的交汇口',
          body: '从引桥上俯拍的那座钻进黄土悬崖的隧道，一头连着横贯美国东西的 10 号州际公路终点，另一头冲出来直接拐上著名的太平洋海岸公路（PCH），几十年来出现在无数好莱坞电影和游戏开场画面里。'
        }
      ]
    },

    'sawtelle-kojima': {
      id: 'sawtelle-kojima',
      title: 'Sawtelle 小大阪与 KOJIMA 割烹',
      subtitle: 'Sawtelle Japantown & KOJIMA',
      kicker: '洛杉矶西区 · 2026 新晋米其林一星板前割烹',
      photo: 'assets/sawtelle-kappo.jpg',
      caption: 'KOJIMA 板前割烹 · 仅设 8 个吧台席位的当季料理',
      navQuery: '2130 Sawtelle Blvd, Los Angeles, CA',
      copyAddress: '2130 Sawtelle Blvd, Los Angeles, CA',
      summary: '藏在西洛杉矶 Sawtelle 日式商业楼二层的低调小店，2025 年 8 月开业不到一年就在 2026 年摘下米其林一星。吃完直接下 1 楼 Nijiya 超市一站补齐进死亡谷的水粮。',
      teaser: '割烹吃什么、主厨背景与“小大阪”街区史',
      factsStrip: [
        ['米其林星级', '2026 加州一星'],
        ['吧台席位', 'L 型木质板前 8 座'],
        ['楼下超市', 'Nijiya 开到 23:45']
      ],
      quickTips: [
        ['认准二楼入口', '地址是 2130 Sawtelle Blvd Suite 211，就在 Nijiya Market 正上方二楼；停车建议选旁边 Mississippi Ave 露天车场，大型车进出轻松。'],
        ['别当成寿司店', 'KOJIMA 做的是热烹与炭烤为主的“割烹（Kappo）”而非握寿司 Omakase，全程约 12-15 道每周随食材微调的当季菜品，几乎不出现生鱼握寿司。'],
        ['入座与买单', '板前准点开餐尽量提前 5-10 分钟到，避免浓重香水；账单已包含 15% 服务费，无需再额外计算小费。']
      ],
      sections: [
        {
          tag: '主厨背景',
          heading: '从东京西荻洼到洛杉矶二楼小店的摘星之路',
          body: '主厨 Hayato Kojima（小岛隼人）来洛杉矶前，在东京西荻洼经营了十年小馆 Nishi-Ogikubo Hayato，曾连拿 2018、2019 两年东京米其林必比登推介。2025 年 8 月他在 Sawtelle 开了这家同名割烹，把正式怀石的季节感与轻松自在的炭火居酒屋灵魂揉在一起，食材一边直飞日本丰洲和金泽渔市，一边取用南加州当季农产，不到一年就拿下 2026 加州米其林一星。'
        },
        {
          tag: '美食知识',
          heading: '什么是“割烹（Kappo）”？为什么坐吧台最好？',
          body: '“割”指刀工切配，“烹”指火候烹煮。和板起面孔的传统怀石不同，割烹最迷人的地方就是隔着一张 L 型实木吧台，近距离看着主厨在炭炉、汤锅和砧板之间行云流水地现做现上：上一道可能是冰凉清甜的玉米毛蟹茶碗蒸，下一道就是撒满山椒粉的炭烤鸡心、酥脆天妇罗，收尾的土锅焖饭还常常打包成饭团带走当宵夜。'
        }
      ],
      funFacts: [
        {
          tag: '历史',
          title: 'Sawtelle 外号“小大阪”，最早其实是花圃和苗圃之乡',
          body: '早在 20 世纪初，大批日裔移民就在西洛杉矶这片气候温和的土地上开起苗圃和园艺生意。后来街区慢慢聚集了拉面店、日超、甜品店和居酒屋，如今成了洛杉矶除了市中心小东京之外最具烟火气的日系美食街。'
        },
        {
          tag: '实用',
          title: '同一栋楼一楼就是南加州打烊最晚的日超之一',
          body: '别处 Nijiya 超市大多晚上 9 点或 10 点就关门，唯独 Sawtelle 这家每天营业到 23:45。吃完米其林一星下楼拎两箱矿泉水和宝矿力塞进后斗，时间绰绰有余。'
        },
        {
          tag: '趣闻',
          title: '不公布电话、每周换菜单的低调脾气',
          body: '餐厅连公开客服电话都不挂，全部靠 Tock 平台提前放位管理，菜单按周随食材更换，哪怕隔两周再去，整套十几道菜里可能只有三道和上次一样。'
        }
      ]
    },

    'towne-pass-ca190': {
      id: 'towne-pass-ca190',
      title: 'CA-190 西线、星战峡谷与 Towne Pass',
      subtitle: 'Father Crowley Vista Point & Towne Pass',
      kicker: '西线进谷 · 海拔 4,956 ft 山口 · 彩虹峡谷',
      photo: 'assets/us395-towne-pass.jpg',
      caption: 'CA-190 E · 翻越帕纳明特山脉直降死亡谷',
      navQuery: 'Father Crowley Overlook, CA-190, Death Valley, CA',
      copyAddress: 'Father Crowley Overlook, CA-190, Death Valley, CA',
      summary: '从 US-395 拐上 CA-190 E 进死亡谷，是整个美西视觉落差最震撼的公路之一：先掠过火山熔岩切出的“星战峡谷”，再一口气翻上 4,956 英尺的 Towne Pass，随后连续陡降直抵海平面以下的谷底。',
      teaser: '星战峡谷、电车下坡回电与“两水合流”历史',
      factsStrip: [
        ['山口海拔', '4,956 ft (1,511 m)'],
        ['顺路彩蛋', 'Father Crowley 观景台'],
        ['信号分界', '过 Lone Pine 基本断网']
      ],
      quickTips: [
        ['顺路停 10 分钟', '拐上 CA-190 E 开约 37 英里，左手边就是 Father Crowley Vista Point（带旱厕），下车走几步就能俯瞰火山红黑条纹交错的彩虹峡谷（星战峡谷）。'],
        ['电车爬坡与回电', '翻 Towne Pass 爬坡瞬时电耗高不必慌，过山口后是长达十多英里的 9% 陡下坡直降 Stovepipe Wells，电车单踏板动能回收会白捡回一大截电量。'],
        ['切离线地图', '离开 Coso Junction 或 Lone Pine 往东很快就会失去手机信号，务必提前在车机和手机里设好离线目的地。']
      ],
      sections: [
        {
          tag: '航空与地质',
          heading: '为什么彩虹峡谷又叫“星战峡谷”和“绝地通道”？',
          body: '从 Father Crowley 观景台往下望，是一条深达数百英尺、由古火山玄武岩和红粉沉积层切出的彩虹峡谷（Rainbow Canyon）。从二战时期直到 2019 年，美国海军和空军战机经常以超低空掠过峡谷谷底做地形规避训练，站在悬崖边甚至能俯视战斗机贴着脚下呼啸而过，航空迷因此管它叫“Star Wars Canyon”或“Jedi Transition（绝地通道）”。如今高风险低空俯冲已经暂停，但峡谷本身的火山岩层依然极具压迫感。'
        },
        {
          tag: '历史',
          heading: '“沙漠神父”与 1937 年的两水合流典礼',
          body: '观景台纪念的是 1930 年代在 Lone Pine 传教的 John Crowley 神父（外号“沙漠神父”）。当年为了帮贫困的欧文斯谷（Owens Valley）发展旅游，他大力推动修建翻山连接死亡谷的 CA-190 公路。1937 年 10 月公路通车时，他策划了一场著名的“Wedding of the Waters（两水合流）”仪式：让人从美国本土最高湖泊舀出一葫芦冰水，一路翻山接力送到北美最低点恶水盆地倾倒进去，一举把这条公路带火全美。'
        }
      ],
      funFacts: [
        {
          tag: '地理',
          title: '短短一小时车程里连续体验两次剧烈垂直落差',
          body: '从海拔 4,000 多英尺的彩虹峡谷陡降到 Panamint Valley 谷底，再一口气爬升到 4,956 英尺的 Towne Pass，接着又直接俯冲到接近海平面的 Stovepipe Wells，耳朵大概率会连续耳鸣两次。'
        },
        {
          tag: '景观',
          title: '白天翻 Towne Pass 不只是为了安全，进场画面极震撼',
          body: '这里没有路灯、没有护栏的路段不少，且下午两三点顺着西斜的阳光下坡冲进死亡谷，整个宽阔的谷底、远处的沙丘和帕纳明特山脊像展开的巨幅立体沙盘。'
        },
        {
          tag: '历史',
          title: 'Towne Pass 是一条真实的“淘金者逃生路”',
          body: '山口以 1849 年迷失在死亡谷里的淘金客 Captain Towne 命名。当年马车队被困谷底几乎断水绝粮，部分幸存者就是弃车徒步翻过这片荒凉山口才逃出生天。'
        }
      ]
    },

    'zabriskie-point': {
      id: 'zabriskie-point',
      title: '扎布里斯基角',
      subtitle: 'Zabriskie Point',
      kicker: '死亡谷国家公园 · 五百万年古湖泥岩恶地 · 日落名机位',
      photo: 'assets/zabriskie-sunset.jpg',
      caption: '扎布里斯基角 · 夕阳把层叠泥岩丘陵染成金黄色',
      navQuery: 'Zabriskie Point, Death Valley, CA',
      copyAddress: 'Zabriskie Point, Death Valley, CA',
      summary: '离 The Ranch 只有 8 分钟车程的标志性观景台。脚下层层翻涌的金黄、赭红与灰白波浪丘陵并非沙丘，而是五百万年前古湖泊干涸后被暴雨雕出来的泥岩恶地。',
      teaser: '泥岩地质成因、Manly Beacon 历史与电影音乐彩蛋',
      factsStrip: [
        ['步道长度', '铺装上坡 400 米'],
        ['11.28 日落', '约 16:38（山遮略早）'],
        ['距酒店', 'The Ranch 开车 8 分钟']
      ],
      quickTips: [
        ['提前 25 分钟到', '死亡谷西侧矗立着高耸的帕纳明特山脉，太阳实际落到山脊背后的时间比天文日落早 10-15 分钟，16:00 从酒店出发正好抢到最亮的金光和车位。'],
        ['认准视觉中心', '画面中央那座像金字塔尖一样挺立的黄色岩峰叫 Manly Beacon（海拔 823 英尺），太阳刚沉下去后的 15 分钟余晖会把山脊和天空映出粉橙渐变。'],
        ['设施与保暖', '只有停车场有旱厕，观景台无水无灯；太阳一掉下去风立刻转凉，带外套和手机手电方便走下坡。']
      ],
      sections: [
        {
          tag: '地质',
          heading: '干得滴雨难求的地方，为什么全是被水冲出来的沟壑？',
          body: '一眼看过去，扎布里斯基角像外星球上凝固的金黄色海浪。它其实是大约 500 万年前“炉溪湖（Furnace Creek Lake）”湖底沉积下来的泥沙、火山灰和硼砂矿物（地质学上叫 Furnace Creek Formation）。后来地壳抬升把湖底顶出地面，虽然死亡谷年降雨量极少，但一旦下起罕见暴雨，松软无植被的泥岩瞬间就被洪流切割出无数刀锋般的脊线与冲沟。'
        },
        {
          tag: '历史',
          heading: '一处观景台，纪念着两个改变死亡谷命运的人',
          body: '观景台的名字来自 Christian Zabriskie，他是 20 世纪初太平洋海岸硼砂公司（Pacific Coast Borax Company）的副总裁，正是这家公司把死亡谷从无人问津的荒漠打造成了早期工业和旅游目的地。而眼前最显眼的尖峰 Manly Beacon，纪念的则是 1849 年那位徒步走出死亡谷求援、又毅然折返把受困同伴带出绝境的淘金先驱 William Lewis Manly。'
        }
      ],
      funFacts: [
        {
          tag: '电影与音乐',
          title: '安东尼奥尼同名电影《扎布里斯基角》，配乐是 Pink Floyd',
          body: '1970 年，意大利电影大师米开朗基罗·安东尼奥尼干脆直接用《扎布里斯基角》（Zabriskie Point）当片名，还请来 Pink Floyd 创作原声音乐，把这片荒诞又迷幻的泥岩地貌定格进了影史。'
        },
        {
          tag: '流行文化',
          title: 'U2 乐队经典专辑《The Joshua Tree》内页大片也在这里拍过',
          body: '扎布里斯基角的超现实轮廓自带摇滚气质，1987 年 U2 乐队横扫格莱美的传奇专辑也把这片恶地收入了视觉摄影之中。'
        },
        {
          tag: '徒步',
          title: '脚下藏着可以直通黄金峡谷的徒步迷宫',
          body: '停车场旁就是 Badlands Loop 和 Golden Canyon 步道入口，走下这片金色泥岩峡谷仰望 Manly Beacon，和在观景台俯瞰完全是两种震撼。'
        }
      ]
    },

    'badwater-basin': {
      id: 'badwater-basin',
      title: '恶水盆地',
      subtitle: 'Badwater Basin',
      kicker: '死亡谷国家公园 · 北美最低点 · 海拔 -86 米',
      photo: 'assets/badwater-artists.jpg',
      caption: '恶水盆地 · 海拔 -86 米的六边形盐结晶硬壳',
      navQuery: 'Badwater Basin, Death Valley, CA',
      copyAddress: 'Badwater Basin, Death Valley, CA',
      summary: '北美大陆海拔最低点，低于海平面 282 英尺（86 米），铺展着近 200 平方英里的雪白盐滩。走过入口被踩脏的区域深入盐原，脚下会浮现出密密麻麻、棱角分明的天然六边形盐结晶。',
      teaser: '六边形盐壳地质成因、冰期大湖与骡子传说',
      factsStrip: [
        ['最低海拔', '-86 米 (-282 ft)'],
        ['弹性停留', '45-70 分钟（深入 1km）'],
        ['现场设施', '仅停车场有旱厕']
      ],
      quickTips: [
        ['别停在入口', '木栈道尽头前几百米被踩得发灰碎裂；顺着白色踩踏带笔直往里走 15-20 分钟（约 1 公里），人瞬间变少，脚下全是雪白隆起的完整六边形盐壳。'],
        ['抬头找牌与穿鞋', '下车先转身仰望东侧峭壁高处的“SEA LEVEL”标牌（头顶 282 英尺）；盐滩无遮阴无厕所，先在停车场旱厕解决，穿耐脏运动鞋、戴墨镜防强反光。'],
        ['有多余时间', '如果拍得起劲就多留 15 分钟；若 45 分钟逛完北上，可顺路加看 Natural Bridge（右转碎石路 1.5 英里、走 10m 看天然石桥，总共 +25m）或 Devil\'s Golf Course（左转 1.3 英里看锯齿盐峰、听盐晶噼啪声，+20m）。']
      ],
      sections: [
        {
          tag: '地质',
          heading: '规则的六边形盐壳是怎么“长”出来的？',
          body: '恶水盆地是一个只进不出的内陆封闭盆地，四周山脉冲刷下来的矿物质全积在谷底，烈日把水蒸发干后留下厚厚的食盐与硫酸盐硬壳。每次罕见降雨或地下水渗出时，盐壳溶解重结晶并发生热胀冷缩，盐晶互相挤压拱起一条条粗糙的盐脊，物理上最省能量的几何拼接方式正是多边形（以五边形和六边形为主），铺满整个谷底像极了外星地表。'
        },
        {
          tag: '地质史',
          heading: '两万年前这里曾是一片深达百米的冰期大湖',
          body: '很难想象今天酷热干涸的盐滩，在上一个冰河时期曾是一座长约 80 英里、最深超过 600 英尺的内陆湖泊，地质学家称它为“曼利湖（Lake Manly）”。更神奇的是，它并没有彻底消失：每逢冬季罕见暴雨（比如 2005 年、2023-2024 年飓风和大气河过后），恶水盆地会短暂蓄起几英寸到几英尺深的浅湖，甚至有人在这里划过皮划艇，把盐滩变成“天空之镜”。'
        }
      ],
      funFacts: [
        {
          tag: '传说',
          title: '“恶水（Badwater）”的名字来自一头拒绝喝水的骡子',
          body: '入口木栈道旁确实有一汪常年不干的泉水洼。传说早期测绘员牵着干渴的骡子走到水边，骡子闻了闻死活不肯喝，因为水里的盐度比海水还高几倍。测绘员顺手就在地图上标了“Badwater”，从此沿用至今。'
        },
        {
          tag: '地理',
          title: '离美国本土最高峰的直线距离只有 84.6 英里',
          body: '全美本土最低点恶水盆地（-282 ft）和最高峰惠特尼峰（Mt. Whitney，14,505 ft）竟然都在加州同一个县附近，直线距离不到 85 英里。极限耐力赛“Badwater 135”每年夏天让跑者从这里一口气跑到惠特尼山门，号称地表最虐超马。'
        },
        {
          tag: '生态',
          title: '那潭咸得发苦的水洼里，住着地球独一份的居民',
          body: '木栈道下的咸水洼里生活着一种体型只有几毫米的特有软体动物“恶水蜗牛（Badwater Snail）”，在极高盐度与烈日下顽强繁衍，全世界只有死亡谷这一带找得到。'
        }
      ]
    },

    'artists-palette': {
      id: 'artists-palette',
      title: '艺术家大道与调色盘',
      subtitle: "Artist's Drive & Artist's Palette",
      kicker: '死亡谷国家公园 · 9 英里单向景观道 · 矿物彩岩',
      photo: 'assets/badwater-artists.jpg',
      caption: "Artist's Drive · 火山矿物氧化绘出的红粉绿紫岩壁",
      navQuery: 'Artists Palette, Death Valley, CA',
      copyAddress: 'Artists Palette, Death Valley, CA',
      summary: '一条全长 9 英里、只能由南向北行驶的蜿蜒单向峡谷公路，紧贴在黑山山脉西麓起伏穿行；中段的“艺术家调色盘”像被人打翻颜料桶一样，把整片山坡染出粉红、薄荷绿、鹅黄和淡紫。',
      teaser: '矿物发色原理、顺路魔鬼高尔夫球场与星战彩蛋',
      factsStrip: [
        ['单向环道', '9 英里（纯开 25-30m）'],
        ['弹性总时长', '75-100 分钟（最晚 14:30 走）'],
        ['车辆限制', '限长 25 ft（CT 轻松过）']
      ],
      quickTips: [
        ['午后最佳侧光', '13:00-14:15 是调色盘色彩最饱和的黄金时段；别只在观景台拍两张，下车往彩色冲沟里走 5-10 分钟近距离看薄荷绿与淡紫岩壁纹理。'],
        ['后斗野餐与底线', '停车场几乎没有野餐桌，直接掀开 车辆后备箱吃水粮干粮最自在（垃圾全部带走）；最晚 14:30 发车直奔沙丘，守住 16:32 日落。'],
        ['有多余时间', '停车场北侧几十米就是星战 R2-D2 取景干沟（R2\'s Arroyo，+5m）；若 14:00 前就逛完出单向道，向北 2 英里右转 Golden Canyon（金色峡谷）入口浅走 15-20 分钟看高耸泥岩壁也很出片。']
      ],
      sections: [
        {
          tag: '地质与化学',
          heading: '绿色岩石不是铜！岩壁背后的天然“矿物色卡”',
          body: '这里绚丽的色彩全部来自数百万年前剧烈火山喷发留下的火山灰和凝灰岩，在高温热液和地下水长期氧化后“生锈”变色：铁元素氧化呈赤红、粉红与明黄；锰元素造就了梦幻的薰衣草紫；最让人意外的是那一片片抢眼的薄荷绿和青绿色，很多游客猜是铜矿，其实主要是分解中的云母和绿泥石（chlorite / mica）在发色。'
        },
        {
          tag: '地理与光线',
          heading: '为什么开完这 9 英里像在坐沙漠过山车？',
          body: '艺术家大道顺着黑山山脉冲积扇和古河道修建，路面忽上忽下、急弯贴着五彩岩壁切过，每过一个弯视野都会突然打开。调色盘山坡整体偏西朝向，上午和正午顶光容易把色彩晒平，下午侧斜光（12:30-15:00）一打上去，粉红、薄荷绿和淡紫的层次会立刻跳出来。'
        }
      ],
      funFacts: [
        {
          tag: '电影',
          title: '停车场北侧不起眼的小干沟，是《星球大战》R2-D2 被抓现场',
          body: '1977 年《星球大战：新希望》就在艺术家调色盘停车场紧挨北侧的一条无名干沟（影迷称为“R2\'s Arroyo”）取景。走进去几十米，就能还原当年爪哇人伏击电晕并抓走 R2-D2 的经典镜头。'
        },
        {
          tag: '顺路地貌',
          title: '隔壁“魔鬼高尔夫球场”的盐地真会发出声音',
          body: '就在恶水盆地和艺术家大道之间，Devil\'s Golf Course 的盐壳被风沙和雨水侵蚀成刀锋般的锯齿盐块，1934 年国家公园手册调侃“只有魔鬼才敢在这儿打高尔夫”。中午安静站着仔细听，真的能听到盐晶在热胀冷缩时发出的细微“噼啪”脆响。'
        },
        {
          tag: '光学',
          title: '调色盘的颜色每天随太阳角度和湿度都在“微调”',
          body: '正午强光偏粉白，午后暖光下橘红和淡紫会明显跳出来，薄云天气或日落前蓝调时刻甚至会泛出接近油画颜料的深饱和度。'
        }
      ]
    },

    'mesquite-dunes': {
      id: 'mesquite-dunes',
      title: '梅斯基特平沙丘',
      subtitle: 'Mesquite Flat Sand Dunes',
      kicker: '死亡谷国家公园 · 三形态沙丘场 · 16:32 日落沙脊线',
      photo: 'assets/mesquite-dunes.jpg',
      caption: '梅斯基特平沙丘 · 日落低角度斜光切出的沙脊明暗线',
      navQuery: 'Mesquite Flat Sand Dunes, Death Valley, CA',
      copyAddress: 'Mesquite Flat Sand Dunes, Death Valley, CA',
      summary: '死亡谷七大沙丘群中最经典、最容易到达的一片。没有固定步道，推开车门就是连绵起伏的金色沙海，日落前斜光把沙脊一刀切出明暗两面，随手就能拍出极简沙漠大片。',
      teaser: '沙丘成因、沙漠足迹密码与星战塔图因彩蛋',
      factsStrip: [
        ['11.29 日落', '16:32（山遮约 16:15）'],
        ['弹性停留', '90-100 分钟（15:10 到）'],
        ['最高沙丘', '约 100 ft（往返 3 km）']
      ],
      quickTips: [
        ['踩脊不踩谷', '松沙里走路非常费腿，15:10 进场往深处走 15-20 分钟避开前排密集脚印时，尽量顺着高处的沙脊线走，比陷在沙坑里省一半力气；傍晚光线暗时避开灌木根部防响尾蛇。'],
        ['金光与撤离时间', '11.29 官方日落 16:32，西侧高山 16:15-16:20 就会挡住直射光，15:30-16:25 是最立体黄金光；16:50 准时撤离可在 17:25 抢先回 The Ranch 锁住慢充桩（带头灯/满电手机照明返程）。'],
        ['有多余时间', '如果提前到或意犹未尽：往西开 2 英里（4 分钟）就是 Stovepipe Wells General Store，可顺路买热饮并瞄一眼门口 Blink EV 充电桩；若想看纯黑旷野星空且晚间不想挪车，也可多留到 18:10（18:03 天全黑）顺路看完再回酒店插桩。']
      ],
      sections: [
        {
          tag: '地质',
          heading: '沙子从哪来？为什么几千年吹不走？',
          body: '造出一片沙漠沙丘需要三个苛刻条件：沙源、风和挡风墙。这里北侧棉木山脉（Cottonwood Mountains）不断风化剥落的石英岩和花岗岩颗粒被洪水和北风吹进谷底，却被南侧和东侧高耸的群山死死拦住去路，沙粒只能在这里来回堆积盘旋。由于风向随季节变化，这片不算巨大的沙场里同时长出了新月形、线形和星形三种沙丘地貌。'
        },
        {
          tag: '生态',
          heading: '沙海底下藏着龟裂的古湖床与顽强的豆科灌木',
          body: '穿行在沙丘边缘时，会看到一块块像拼图一样干裂的灰白色硬泥地，那是远古湖底的黏土层。扎根在沙堆上的扭曲灌木叫蜂蜜豆科灌木（Honey Mesquite），它们的根系能往地下钻几十英尺去够地下水，枝干为了不被流沙活埋不断向上挣扎生长，顺便为蜥蜴、更格卢鼠和沙漠狐狸撑起了阴凉庇护所。'
        }
      ],
      funFacts: [
        {
          tag: '电影',
          title: '星战影迷必打卡的“塔图因机器人沙丘”',
          body: '1977 年《星球大战：新希望》里，R2-D2 和 C-3PO 逃生舱坠落塔图因星球后吵架分道扬镳、在茫茫沙海里踽踽独行的经典戏份，就是在这里拍的。往沙丘走到中段朝东北方向回望，背景山脉轮廓和电影几乎一模一样。'
        },
        {
          tag: '自然',
          title: '低头看沙面，能读懂一整晚的“沙漠动物晚报”',
          body: '死亡谷多数动物昼伏夜出。在干净的沙坡上能看到奇特的脚印：两条平行拖尾加小跳印是更格卢鼠（Kangaroo Rat），像字母 J 一样斜着横移的波浪压痕则是角响尾蛇（Sidewinder）的独门绝技。'
        },
        {
          tag: '地理',
          title: '这里只是死亡谷“颜值最高”，全加州最高沙丘也在这座公园',
          body: '梅斯基特主沙丘高约 100 英尺，已经很考验腿力；公园西北角的尤里卡沙丘（Eureka Dunes）高达 680 英尺，是全加州最高的沙丘，狂风吹过时甚至会发出像低音大提琴一样的“鸣沙”嗡鸣声。'
        }
      ]
    },

    'death-valley-dark-sky': {
      id: 'death-valley-dark-sky',
      title: '死亡谷暗夜星空与硼砂遗址',
      subtitle: 'Gold Tier International Dark Sky Park',
      kicker: '国际暗夜协会金级保护区 · 11.29 无月光黄金窗口',
      photo: 'assets/death-valley-night.jpg',
      caption: '死亡谷暗夜保护区 · 远离城镇灯光的纯净星空',
      navQuery: 'Harmony Borax Works, Death Valley, CA',
      copyAddress: 'Harmony Borax Works, Death Valley, CA',
      summary: '死亡谷拥有全美最大的国际暗夜公园之一，评级达到最高“金级（Gold Tier）”。2026 年 11 月 29 日月亮要到 23:09 才升起，晚饭后的 18:30 至 22:30 整整四小时是零月光干扰的绝佳观星窗口。',
      teaser: '11.29 月出时间、冬季星座看点与二十骡队历史',
      factsStrip: [
        ['暗夜评级', 'IDA 最高金级保护区'],
        ['11.29 月出', '23:09（前半夜全黑）'],
        ['推荐方式', '车插桩不动 · 步行避光']
      ],
      quickTips: [
        ['保桩步行观星（推荐）', '今晚 5 kW 慢充插上后尽量别二次拔桩（连充 15h 才稳到明早 85%+）；19:30 饭后直接从 The Ranch 步行 5-10 分钟走到园区暗处或高尔夫球场外围避开建筑灯光，肉眼就能看清漫天繁星。'],
        ['护眼与防寒', '11.29 18:03 全黑、23:09 月亮才升起；人眼需 20-30 分钟适应黑暗，看手机调最暗切忌开白光大灯；入夜很快掉到 5-9°C，羽绒/防风外套和帽子都带上。'],
        ['有多余电量/想拍废墟前景', '如果当晚确认充电余量充足且不怕丢桩，往北仅 1.5 英里（车程 5 分钟）的 Harmony Borax Works 停车场视野更黑更开阔，还能拿百年硼砂厂废墟拍星空前景，快拍 30 分钟立刻回桩。']
      ],
      sections: [
        {
          tag: '天文',
          heading: '11 月底抬头能看到什么？（不止银河）',
          body: '深秋初冬的死亡谷夜空通透得惊人。天文暮光结束后，夏季银河核心刚落向西南地平线，但紧接着横跨天顶的是璀璨的冬季银河弧线，以及一年里最亮眼的一批星座：东边升起的猎户座（腰带三星下方肉眼就能看出猎户座大星云的微雾）、像迷你北斗一样的昴宿星团（七姊妹星团），头顶偏北方向甚至能用肉眼直接看到 250 万光年外的仙女座大星系（M31），那是人类不借助望远镜能看到的最遥远天体。'
        },
        {
          tag: '历史',
          heading: '脚下的 Harmony Borax Works 与传奇“二十骡队”',
          body: '停车观星的这片土坯遗址，就是 1883 年建成的和谐硼砂厂（Harmony Borax Works）。当年工人在谷底铲起像白雪一样的“棉球硼砂（Cottonball Borax）”提纯后，装进重达 10 吨的巨型木轮货车，由 18 头骡子和 2 匹马组成“二十骡队（Twenty Mule Team）”，顶着烈日跋涉 165 英里横穿荒漠运往 Mojave 火车站。虽然只运转了短短 6 年，却成了全美家喻户晓的西部商业传奇。'
        }
      ],
      funFacts: [
        {
          tag: '天文',
          title: '全美本土 80% 的人这辈子在自家门口都没见过银河',
          body: '而在占地 340 万英亩（接近整个康涅狄格州大小）的死亡谷里，四周被层层高山挡住了拉斯维加斯和加州城市群的灯光，夜空暗度达到波特尔 1-2 级，满天繁星密集到一开始甚至认不出平时熟悉的星座。'
        },
        {
          tag: '暗夜保护',
          title: '国家公园的“黑夜一半也属于公园”理念',
          body: '国家公园管理局有句名言“Half the Park is After Dark”。死亡谷全年 24 小时不闭园，连 The Ranch 度假村的室外路灯都特意改成向下遮光的暖黄暗夜灯具，尽量把抬头那片天留给星星。'
        },
        {
          tag: '趣闻',
          title: '美国超市货架上的经典洗衣粉，标志至今还是二十骡队',
          body: '当年硼砂公司靠“20 Mule Team Borax”打响全美，一百四十多年过去，今天走进美国任何一家超市，依然能买到印着二十骡队货车剪影的硼砂清洁粉。'
        }
      ]
    },

    'dantes-view': {
      id: 'dantes-view',
      title: '丹特观景台',
      subtitle: "Dante's View",
      kicker: '死亡谷国家公园 · 黑山之巅 · 海拔 5,475 ft',
      photo: 'assets/dantes-view.jpg',
      caption: '丹特观景台 · 上午顺光垂直俯瞰 5,700 英尺下的恶水盐滩',
      navQuery: 'Dantes View, Death Valley, CA',
      copyAddress: 'Dantes View, Death Valley, CA',
      summary: '立在黑山山脉悬崖边缘的 5,475 英尺高空阳台，脚下正对着前一天走过的恶水盆地，对面耸立着海拔 11,049 英尺的望远镜峰，一眼同时望见北美最低点与两英里高的雪顶山脊。',
      teaser: '11,331 英尺垂直落差、命名典故与星战取景地',
      factsStrip: [
        ['观景台海拔', '5,475 ft (1,669 m)'],
        ['山顶体感', '5-8°C 强风（比谷底冷）'],
        ['垂直落差', '对望 11,331 ft 极差']
      ],
      quickTips: [
        ['下车前穿最厚', '每升高 1,000 英尺降温约 2°C，这里常年比谷底冷 12-15°C 且崖边毫无遮挡，风一吹体感只有 5-8°C，羽绒或防风抓绒一定要在车里穿好再开门。'],
        ['往北多走 5 分钟', '别只挤在停车场正面栏杆，顺着北侧土路山脊（Dante\'s Ridge）往前散步 5-10 分钟，视野更宽、角度更立体，而且几乎没人入镜。'],
        ['厕所与车长', '旱厕在抵达山顶前约 400 米的一个急弯小停车带，山顶本身没有洗手间；最后一段山路限长 25 英尺，普通乘用车均可顺利上山，下坡记得用强动能回收回电。']
      ],
      sections: [
        {
          tag: '地理',
          heading: '一个镜头里装下全美最极端的“高低差”',
          body: '丹特观景台的震撼在于空间尺度彻底失真：垂直低头看，恶水盆地盐滩变成了一条细细的白丝带，Badwater Road 上行驶的汽车小得像蚂蚁；平视正前方，帕纳明特山脉主峰望远镜峰（Telescope Peak）从 -282 英尺的谷底拔地而起直插 11,049 英尺云端，11 月底山顶常常已覆薄雪。高达 11,331 英尺（超过 3.4 公里）的纯垂直高差，放眼全球大陆罕有对手。'
        },
        {
          tag: '光线',
          heading: '为什么选上午顺光来，而不是下午？',
          body: '丹特观景台朝正西俯瞰死亡谷。下午太阳西斜时会直刺镜头造成严重逆光雾蒙蒙；而上午九十点钟太阳在身后偏东，把脚下雪白盐滩和对面帕纳明特山脉的每一道皱褶照得通透锐利，照片质感截然不同。'
        }
      ],
      funFacts: [
        {
          tag: '文学与命名',
          title: '名字出自但丁《神曲》：仿佛站在炼狱边缘俯瞰地狱',
          body: '1926 年硼砂公司开发旅游线路时，考察队原本选了另一座山头，后来当地向导带他们爬上这块绝壁，大家看着脚下焦灼荒凉的深谷，脱口而出但丁《神曲》里的地狱景象，于是顺理成章定名为“Dante\'s View”。'
        },
        {
          tag: '电影',
          title: '《星球大战》名台词“莫斯艾斯利太空港”俯瞰镜头在这里拍',
          body: '《星球大战：新希望》里，欧比旺带着卢克站在悬崖高处俯瞰太空走私小镇莫斯艾斯利、说出名台词“你再也找不到比这更卑劣的恶棍窝了”，那个辽阔的谷底全景正是在丹特观景台拍摄后合成的。'
        },
        {
          tag: '地理',
          title: '极晴的冬日清晨，站北侧山脊能隐约望见惠特尼峰雪线',
          body: '在空气极度干爽通透的冬日清晨，不仅脚下是美国本土最低点恶水盆地，沿着望远镜峰后方极目远眺，隐约还能望见 80 多英里外高耸的内华达山脉与美国本土最高峰惠特尼峰。'
        }
      ]
    },

    'baker-thermometer': {
      id: 'baker-thermometer',
      title: '贝克镇与世界最高温度计',
      subtitle: "Baker & World's Tallest Thermometer",
      kicker: '莫哈韦沙漠门户 · 134 英尺地标 · 巨型超充枢纽',
      photo: 'assets/us395-towne-pass.jpg',
      caption: '离开死亡谷走 CA-127 S 抵达莫哈韦沙漠交通枢纽贝克镇',
      navQuery: 'Baker Tesla Supercharger, Baker, CA',
      copyAddress: '72157 Baker Blvd, Baker, CA 92309',
      summary: '夹在洛杉矶与拉斯维加斯之间的莫哈韦沙漠小镇，既是死亡谷东南环线出谷后的关键补电午饭站，也藏着莫哈韦最出名的公路奇观：134 英尺高的世界最高温度计、外星人牛肉干店和 24 小时希腊餐厅。',
      teaser: '134 英尺气候纪录、吃什么与公路奇观冷知识',
      factsStrip: [
        ['充电目标', '超充至 85%-90%'],
        ['温度计高度', '134 英尺（纪念 134°F）'],
        ['离镇底线', '13:30 准时上 I-15 S']
      ],
      quickTips: [
        ['巨无霸超充', 'Baker 拥有全美规模最大的特斯拉超充站之一，车位极多基本不排队；充到 85%-90% 足以轻松跑完最后 190 英里回 LA。'],
        ['午饭吃什么', '不想啃连锁快餐的话，镇口蓝白希腊风的 Mad Greek Cafe 最有名，烤肉卷（Gyro）和草莓/巴克拉瓦奶昔是跑 15 号公路老司机的必停项目。'],
        ['顺手打卡与卡点', '世界最高温度计和猎奇的 Alien Fresh Jerky（外星人牛肉干店）离超充只有几分钟；拍照买伴手礼别太磨蹭，13:30 准时出发确保 20:00 前从容到 LAX。']
      ],
      sections: [
        {
          tag: '气候纪录',
          heading: '134 英尺不是随便定的，它纪念着地球有记录以来的最高温',
          body: '矗立在贝克镇主街旁、重达 76,812 磅的巨型三面电子温度计，高度精确到 134 英尺（约 41 米）。这个数字是为了纪念 1913 年 7 月 10 日在附近死亡谷炉溪绿洲录得的 134°F（56.7°C），这也是世界气象组织至今认证的地球表面最高可靠气温纪录。'
        },
        {
          tag: '公路文化',
          heading: '从荒漠驿站到美西电动化时代的“超级补能城”',
          body: '贝克镇常住人口只有几百人，全镇甚至就一两个红绿灯，却因为卡在洛杉矶通往拉斯维加斯与死亡谷的 I-15 / CA-127 咽喉要道上，每天迎来送往成千上万自驾客。随着加州电车普及，这里摇身一变成了全美桩数最多、功率最猛的超级充电枢纽之一，传统美式公路奇观和未来感十足的 纯电车 同框格外带感。'
        }
      ],
      funFacts: [
        {
          tag: '历史',
          title: '温度计最高显示锁在 134°F，建好不久曾被大风吹断',
          body: '1991 年当地商人花 70 万美元竖起这座温度计，结果刚立起来没多久就被莫哈韦狂风拦腰吹折，只好用 125 立方码混凝土重新灌注加固，后来还因为电费太贵熄灯过一阵，2014 年被原建造者家族买回改成节能 LED 才重新点亮。'
        },
        {
          tag: '猎奇',
          title: '镇上的“外星人牛肉干（Alien Fresh Jerky）”脑洞大开',
          body: '就在温度计附近，门口停着飞碟雕塑，店里卖几十种脑洞口味的牛肉干、辣椒酱和外星人周边，老板甚至在旁边盖了座科幻主题酒店，是美西公路旅行最经典的猎奇伴手礼站。'
        },
        {
          tag: '路线',
          title: '走 CA-127 S 出谷闭合大环线，全程不走回头路',
          body: '大多数赶时间的游客会原路往返，而周六从西线 US-395 进、周一从东南线 CA-127 出到贝克，刚好把死亡谷南北西东四大门户地形完整串成一圈。'
        }
      ]
    }
  },

  footer: {
    brand: 'LA & DEATH VALLEY',
    tagline: '洛杉矶与死亡谷纯电 5 日大环线攻略。',
    defaultRouteHtml: 'LAX 汇合 · 洛杉矶与死亡谷 → 死亡谷<br>5 天 4 晚大环线',
    routeByPlan: {
      sj_driver: '北加 → LAX → 死亡谷 → 北返<br>5 天大环线'
    },
    topLabel: '回到顶部 ↑'
  }
};
