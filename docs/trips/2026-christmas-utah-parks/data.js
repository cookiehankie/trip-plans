// 2026 Christmas Utah & Las Vegas Road Trip (Public sanitized guide)
// NOTE: Public repo: flights, specific hotels/addresses, personal reservations, and party details are omitted.

const UTAH_CORE_DAYS = [
  {
    date: '12.25',
    weekday: '周五 · 圣诞节 · 第 1 天',
    title: 'Las Vegas 取车 → 开去 Moab（长途日）',
    body: '全程最累的纯赶路日：约 472 英里、纯开车 6.5-7 小时，加上取车、沿途休整和进犹他快 1 小时时差，建议按取车时间尽早出发，途中每 1.5-2 小时下车活动，在 Salina 务必加满油再进 I-70 无人区。',
    steps: [
      ['上午 · 机场取车', '在 <b>LAS 机场租车中心</b>取四驱全尺寸 SUV（如能比预约时间略早取车更宽裕），核对四驱、胎纹和玻璃水尽快出发。', true],
      ['上午 · 直接上高速', '前一晚备好水和干粮，不在 Vegas 超市耗时间，满油直接走 <b>I-15 N</b> 上高速。'],
      ['午后 · St. George / Salina 补给', '穿过 Virgin River Gorge 后在 <b>St. George 或 Cedar City</b> 简休 15-20 分钟（进犹他<b>时钟快 1 小时</b>）；转上 I-70 前务必在 <b>Salina 加满油</b>（往东到 Green River 约 104 英里无沿线补给，并查 UDOT 中部山区降雪/结冰实况）。'],
      ['傍晚 · 抵达 Moab', '抵达 Moab 镇中心办理入住并用餐休整（Moab 当天 17:02 日落，末段高速注意控速；圣诞节部分餐馆可能歇业，提前确认营业）。', true],
    ],
    drive: '约 472 英里 · 纯开车约 6.5-7 小时（时区 +1 小时）',
    stay: 'Moab 镇中心住宿 · 第 1 晚',
    charge: 'Salina 必加满油（往东到 Green River 104 英里无补给）',
    risk: '圣诞午后至傍晚北/中犹他山区可能有轻雪或暗冰，Salina 前查 UDOT 实况；不要为赶路牺牲前一晚睡眠'
  },
  {
    date: '12.26',
    weekday: '周六 · 第 2 天',
    title: '拱门国家公园（上午 3.5h · 🚫 禁带狗）+ 死马点日落（下午 1.5h · 🐾 可带狗）',
    body: '按 10:00 出发重新排时间：10:00 前吃顿扎实的早午饭，把 3.5 小时留给拱门核心区（重点 The Windows 与 Double Arch），午间压缩到 50 分钟快餐或车上简餐，14:50 出发死马点刚好赶上 17:03 日落。',
    steps: [
      ['10:00 - 13:45', '<b>【🚫 步道与观景台禁带狗 · 今日主力 3.5h】</b>10:00 从 Moab 出发进<b>拱门国家公园（Arches NP）</b>，先在游客中心（08:30-16:30）看步道实拍雪况，重点给足时间看 <b>The Windows（35-45m）与 Double Arch（30-40m）</b>，顺路停 <b>Park Avenue（15m）、Balanced Rock（15-20m）、Sand Dune Arch（25-30m）</b>；最北端 Skyline Arch 与 Delicate Arch Lower Viewpoint 视时间选停，不走结冰陡坡。', true],
      ['13:55 - 14:45', '回 Moab 镇上吃热午饭简餐（控制在 50 分钟内，或在车上吃自带三明治直接往 UT-313 开，别耗满 1.5 小时）。'],
      ['14:50 - 17:00', '<b>【🐾 户外与步道可带狗 · 现场 75-85m】</b>开 40 分钟去<b>死马点州立公园（Dead Horse Point State Park）</b>，约 15:35 抵达。主观景台距车场仅约 60 米，牵绳沿两侧崖顶短走、看科罗拉多河大回弯和 17:03 日落光线；若阴天无夕阳或台地风冷，不必硬撑到天黑。', true],
      ['17:35 · 回镇晚饭', '天黑后开 40 分钟回 Moab 吃晚饭休息。'],
    ],
    drive: '当天约 115 英里 · 全程柏油路',
    stay: 'Moab 镇中心住宿 · 第 2 晚',
    charge: '死马点门票 $20/车（不通用国家公园年卡）',
    risk: '10:00 出发距离日落只有 7 小时，中午快吃不磨蹭才能从容看死马点日落；拱门内步道口无饮水（每人至少带 2 升水）'
  },
  {
    date: '12.27',
    weekday: '周日 · 第 3 天',
    title: 'Moab 轻度恢复日（🐾 全线可带狗）· UT-279 前段 + UT-128 河谷',
    body: '刻意安排成恢复日，10:00 从容出门：上午精简 UT-279 只看前 6 英里精华，下午把时间放在更开阔的 UT-128 与 Fisher Towers，16:00 前趁天亮回镇补给加油休息。',
    steps: [
      ['10:00 - 11:45', '<b>【🐾 全线可带狗 · 精选前段】</b>10:00 从容出门开 <b>UT-279 Potash Road</b> 前段：路边停看<b>原住民岩画（10-15m）</b>，6 英里处 <b>Poison Spider</b> 短走看<b>恐龙脚印（约 20m，路滑可跳过）</b>；有兴致可开到 13.5 英里看路边 Jug Handle Arch 后掉头，不必硬开到柏油尽头。', true],
      ['12:00 - 13:30', '回 Moab 镇上吃午饭休整（精力特别充沛且愿意轮流看狗的话，上午也可用 Canyonlands Island in the Sky 柏油观景台替代 UT-279，但非必选）。'],
      ['13:30 - 16:00', '<b>【🐾 全线可带狗 · 今日重点】</b>下午回暖后开 <b>UT-128 上科罗拉多河公路</b>，路过 <b>Castle Valley</b>；干天可拐进 2 英里碎石路去 <b>Fisher Towers 停车区</b>，湿滑则直接在 UT-128 公路 25 英里标远拍（不走带铁梯的 4.4 mi 完整步道），趁天亮返程（后段无路灯）。', true],
      ['16:00 · 补给早休', '回 Moab 镇上买齐明天路上的午饭干粮和水、加满油，早点休息准备明天 10:00 准时退房出发。'],
    ],
    drive: '当天约 75-85 英里 · 河谷公路',
    stay: 'Moab 镇中心住宿 · 第 3 晚',
    charge: 'Moab 镇上先加满油并买好次日干粮（UT-279 无信号无补给）',
    risk: '不进 UT-279 末段 Shafer 越野土路、不走 Corona Arch；若前一天死马点阴天没看成日落，也可改到今天下午补看'
  },
  {
    date: '12.28',
    weekday: '周一 · 第 4 天',
    title: 'Moab → 哥布林谷（严控 60m）→ Kanab（长途转移日）',
    body: '10:00 出发最需要卡准纪律的一天：走哥布林谷回 I-70 → Salina → US-89 实测约 392 英里 / 纯开车 6.5 小时。10:00 准时出发且哥布林谷严控 60 分钟（车上吃午饭），约 17:45-18:00 到 Kanab（日落 17:21，末段刚天黑）；若拖到 10:30 后才走或遇雪，果断跳过哥布林谷直达 Kanab。',
    steps: [
      ['10:00 准时出发', '从 Moab 退房出发沿 US-191 N → I-70 W 西行（提前备好车上午饭干粮和水，查 UDOT 雪况）。<b>止损线：若 10:30 后才上路或 I-70 有积雪，直接取消哥布林谷走 I-70/Salina/US-89 直达（319 mi / 5h，约 15:45 天亮到 Kanab）</b>。'],
      ['11:45 - 12:45', '<b>【方案 A 主推 · 🐾 户外与谷底可带狗 · 严控 60m】</b>到<b>哥布林谷州立公园（Goblin Valley State Park）</b>，走约 50 级台阶下到 Valley 1 蘑菇石柱群近距离穿行拍照（正午比上午暖和些约 0°C，但 <b>12:45 必须上路</b>，午饭车上解决，留意石缝结冰水洼别伤狗爪）。', true],
      ['12:45 - 17:50', '<b>主干道南下 Kanab</b>：返回 <b>I-70 W → Salina（快加油休整 15m）→ US-89 S</b>（约 291 mi / 4.7h），约 17:45-18:00 到 Kanab（17:21 日落，最后 20-30 分钟天黑留意 US-89 路边鹿群）；若改选<b>穹顶礁（Capitol Reef NP）</b>，<b>【🐾 无围栏果园/车场/柏油道可带狗 · 🚫 步道禁带狗】</b>，务必跳过哥布林谷直奔 UT-24（总计约 330 mi / 5.5h，约 17:15-17:30 到）。', true],
      ['17:50 · 抵达 Kanab', '抵达 <b>Kanab 镇中心</b>办理入住，镇上吃热晚饭休整。', true],
    ],
    drive: '选哥布林谷约 392 英里 / 纯开车 6.5 小时；选穹顶礁约 330 英里 / 5.5 小时；直达约 319 英里 / 5 小时',
    stay: 'Kanab 镇中心住宿 · 第 1 晚',
    charge: '哥布林谷门票 $20/车（2 天有效）；Green River 与 Salina 可加油',
    risk: '10:00 出发走哥布林谷几乎没有多余时间，必须 12:45 前撤离且午饭在车上吃；拖到 10:30 后直接跳过保天亮到达，绝不走 9,600 ft 的 Boulder Mountain（UT-12）'
  },
  {
    date: '12.29',
    weekday: '周二 · 第 5 天',
    title: '红峡谷短停（15m）+ 布莱斯峡谷（🐾 柏油边道 3h）',
    body: '10:00 出发反而刚好避开早间 -10°C 严寒：红峡谷仅短停 15 分钟看红岩隧道，正午最暖时段进布莱斯峡谷玩 2.5-3 小时（重点 Sunset ↔ Sunrise + Bryce Point 两视角），门外 Ruby\'s Inn 吃热饭后 15:45 前下山避开暗冰。',
    steps: [
      ['10:00 - 11:45', '<b>【🐾 免费 · 仅短停 15m】</b>Kanab 吃完早饭 10:00 出发，沿 US-89 N → UT-12 E 穿过<b>红峡谷（Red Canyon）</b>红岩隧道（海拔约 7,100 ft，留意背阴暗冰），路边拍几张照即可，不走步道耗精力（游客中心和洗手间冬季关闭）。', true],
      ['11:45 - 14:45', '<b>【🐾 Sunset↔Sunrise 柏油 Rim 与观景台可带狗 · 🚫 下谷步道禁带狗 · 约 2.5-3h】</b>正午最暖时段（2-6°C）进<b>布莱斯峡谷国家公园（Bryce Canyon NP）</b>，抓两大视角：近看走 <b>Sunset ↔ Sunrise 柏油边道（45-60m）</b>，全景开车看 <b>Bryce Point（25-35m）</b>；Inspiration Point（15-20m，背阴易结冰）视结冰和兴致决定，不往南跑 Natural Bridge。', true],
      ['14:45 - 15:45', '园内 Lodge 与餐厅冬季关闭，在公园门外 <b>Ruby\'s Inn</b> 吃热饭（忘带冰爪也能在这儿租）。最晚 <b>15:45 下山</b>避开傍晚高原暗冰（Belly of the Dragon 默认跳过）。'],
      ['17:15 · 回到 Kanab', '约日落前后回 Kanab 吃晚饭。布莱斯高海拔严寒，穿最厚羽绒服 + 帽子手套暖宝宝 + 防水防滑鞋/简易冰爪。'],
    ],
    drive: '往返约 165 英里 · 含高海拔山路',
    stay: 'Kanab 镇中心住宿 · 第 2 晚',
    charge: '布莱斯门票 $35/车（或用国家公园年卡，详见行前费用说明）',
    risk: 'Navajo Loop（Wall Street 段冬季常封）很滑且禁带狗，不下谷底；若 12/29 布莱斯大雾或降雪看不清石林，直接与 12/30 整天对调'
  },
  {
    date: '12.30',
    weekday: '周三 · 第 6 天',
    title: '珊瑚粉红沙丘 + 蘑菇石林（🐾 全天可带狗 · 默认跳过马蹄湾）',
    body: '10:00 出发最从容的一天：默认跳过马蹄湾省下 63 英里和夜路，上午玩辨识度极高的粉红沙丘（55-65m），回镇吃午饭，下午轻松走蘑菇石林（75-90m），16:15 前回 Kanab 休息迎接跨年。',
    steps: [
      ['10:00 - 11:30', '<b>【🐾 户外与沙丘可带狗 · 现场 55-65m】</b>10:00 出发开 25 分钟去<b>珊瑚粉红沙丘州立公园（Coral Pink Sand Dunes State Park）</b>，木栈道观景 + 走进沙丘拍照玩沙（沙地行走费腿，不滑沙/不租 ATV 玩 1 小时左右最舒服；大风天缩短停留，留意冻硬沙壳伤狗爪）。', true],
      ['11:55 - 13:15', '回 Kanab 镇上吃午饭休息。'],
      ['13:30 - 16:15', '<b>【🐾 全程可带狗 · 现场 75-90m】</b>沿 US-89 E 开 45 分钟到 <b>Toadstool Hoodoos（蘑菇石林）</b>：免费停车、往返约 1.5-1.6 英里干河床缓坡，15:30 左右返程，<b>16:15 前回到 Kanab 休息</b>（距 17:22 日落还有 1 小时，无夜间驾驶）。', true],
      ['灵活备选', '如果连续看石柱有点审美疲劳，或蘑菇石林雨雪后泥泞，可直接取消下午景点回镇休息；或改在中午顺路去 Page 看格伦峡谷大坝 / 白天马蹄湾（不等日落，天黑前返回）。'],
    ],
    drive: '当天约 131 英里 · 16:15 前回住宿，无夜路',
    stay: 'Kanab 镇中心住宿 · 第 3 晚',
    charge: '粉红沙丘 $15/车；蘑菇石林免费（可选备选马蹄湾停车 $10 须实体卡/现金）',
    risk: '沙丘遇大风避免深入；蘑菇石林雨雪后红泥易滑脏鞋，泥泞直接跳过'
  },
  {
    date: '12.31',
    weekday: '周四 · 跨年夜 · 第 7 天',
    title: 'Kanab → 锡安东线隧道（Pa\'rus 看车位运气）→ Las Vegas 休整跨年',
    body: '10:00 出发依然完全来得及跨年午休（回内华达时钟慢回 1 小时！），唯一取舍是：圣诞周锡安游客中心车位 09:00 左右就满，11:20 抵达时把 UT-9 东线与穿山隧道当保底主力，游客中心绕一圈碰碰离场空位运气，停到就走 Pa\'rus 35-45m，满了直接回 Vegas。',
    steps: [
      ['10:00 - 11:20', '10:00 从 Kanab 退房出发（前一晚先查 NPS 路况通告），走 US-89 → UT-9 从东门进<b>锡安国家公园（Zion NP）</b>；<b>棋盘山（Checkerboard Mesa）</b>有空位停 10m，东线沿途留意<b>沙漠大角羊</b>，穿过 1.1 英里<b>锡安-卡梅尔穿山隧道</b>下到谷底（今日 100% 保底主力风景）。'],
      ['11:20 - 12:15', '<b>【🐾 Pa\'rus Trail 可带狗（牵绳 ≤ 6 ft / 1.8m）· 🚫 假日接驳车与主峡谷其余步道禁带狗】</b>11:20 到游客中心绕一圈看有无早起游客离场空位：有位就沿维京河轻松走 <b>Pa\'rus 35-45 分钟</b>；若车位已满<b>绝不排队反复绕圈</b>，直接继续返程。', true],
      ['12:00 - 13:45 (PST)', '最迟 12:15-12:30 (MST) 从 Springdale 出园走 I-15 S 回 Vegas（纯开车约 2.5 小时，过内华达州界<b>时钟慢回 1 小时</b>，约 13:30-14:00 PST 到市区，不再追加其他景点）。'],
      ['14:15 - 17:00 · 午休回血', '抵达 <b>Las Vegas Strip 附近住宿</b>停好车入住并留出 2 小时午睡洗澡休整（赶在傍晚 Strip 封路前落位）；晚间跨年活动避开自驾，优先乘 Monorail 并预留出站步行和安检时间。', true],
    ],
    drive: '约 205 英里 · 开车 3.5-4 小时（时区 -1 小时）',
    stay: 'Las Vegas 住宿 · 第 1 晚',
    charge: '锡安门票 $35/车（或用国家公园年卡，详见行前费用说明）',
    risk: '10:00 出发到锡安游客中心约 11:20，圣诞周大概率满位，心态放平把 UT-9 东线穿山隧道当主力、Pa\'rus 当加分项，满位果断离开保住 Vegas 跨年午休'
  }
];

const FULL_10D_DAYS = [
  {
    date: '12.24',
    weekday: '周四 · 抵达日',
    title: '抵达 Las Vegas · 机场附近休整',
    body: '晚上抵达 Las Vegas，先在机场附近住一晚，顺手买好明天路上喝的水和干粮，第二天取车就能直接上高速。',
    steps: [
      ['晚间 · 抵达 LAS', '飞抵 <b>Las Vegas (LAS)</b>，前往机场附近住宿办理入住。', true],
      ['行前采购', '顺路买好次日长途所需的饮用水和干粮，早点休息保证司机睡眠。'],
    ],
    drive: '机场到住宿约 10 分钟',
    stay: 'Las Vegas 机场附近住宿 · 1 晚',
    charge: '次日上午前往 LAS 租车中心取车',
    risk: '提前备好饮用水和干粮，次日取完车直接上高速更省时间'
  },
  ...UTAH_CORE_DAYS,
  {
    date: '01.01',
    weekday: '周五 · 元旦 · Las Vegas',
    title: 'Las Vegas 市内休整',
    body: '跑完 7 天公路加跨年熬夜，在 Vegas 完整休息一天，自由安排吃饭、逛街或晚间活动。',
    steps: [
      ['全天 · 休整', '睡到自然醒、吃饭、逛街或按个人安排看晚间演出（Strip 沿线可优先乘 Monorail）。'],
    ],
    drive: '市内短途或乘 Monorail',
    stay: 'Las Vegas 住宿 · 第 2 晚',
    charge: '休整日',
    risk: '元旦假期 Strip 人流车流较大，外出留足交通余量'
  },
  {
    date: '01.02',
    weekday: '周六 · 返程日',
    title: '退房还车 → 从 LAS 返程',
    body: '上午退房吃午饭，下午提前去机场租车中心还车并坐接驳巴士去航站楼返程。',
    steps: [
      ['上午 · 退房补油', '退房用午餐，并在距机场 3 英里内加满油。'],
      ['下午 · 机场还车', '前往 <b>LAS Rental Car Center 还车</b>，乘免费接驳巴士前往对应航站楼办值机安检。', true],
    ],
    drive: '市区到还车中心约 20 分钟',
    stay: '返程',
    charge: '还车前加满油、检查车内物品',
    risk: '还车中心到航站楼坐接驳车需 10-15 分钟，建议至少提前 2.5 小时到还车中心'
  }
];

const SNOW_FALLBACK_DAYS = [
  {
    date: '12.26 ↔ 27',
    weekday: 'Moab 遇雪 / 阴天对调',
    title: '拱门与河谷公路互换 · 全柏油不进土路',
    body: '若 12/26 拱门因雪临时关闭或下午阴天无日落，直接与 12/27 河谷公路对调；遇雨雪全部改走 100% 柏油路观景。',
    steps: [
      ['拱门遇雪对调', '<b>【🚫 步道禁带狗】Arches Scenic Drive</b> 遇临时清雪可把拱门挪到 12/27；开放后只走柏油主路和停车区观景。', true],
      ['河谷公路与日落挪移', '<b>【🐾 全线可带狗】</b>先开低海拔（约 1,200m）的 <b>UT-128 / UT-279</b> 柏油主路（比台地暖和约 5°C）；死马点日落也可挪到晴朗的 12/27 下午。', true],
    ],
    drive: '全程 100% 柏油路',
    stay: 'Moab 镇中心住宿',
    charge: '出发前用 UDOT Traffic App 看路面颜色',
    risk: '下雨下雪不要拐进任何土路，犹他红粘土沾水很滑，四驱也容易陷车'
  },
  {
    date: '12.28',
    weekday: '转移日下雪或晚出发备选',
    title: '积雪或 10:30 后出发直接取消哥布林谷 · I-70 → US-89 直达 Kanab',
    body: '如果 I-70 有明显积雪，或者退房拖到 10:30 后才上路，直接放弃哥布林谷和 UT-24/UT-12，走清雪主干道直达 Kanab，保住天亮抵达（I-70 过 Emigrant Pass 海拔仍达 7,886 ft，只是清雪优先级最高、路宽好开）。',
    steps: [
      ['清雪主干道直达', '从 Moab 走 <b>US-191 N → I-70 W → Salina → US-89 S</b>，约 319 英里 / 5 小时直达 Kanab（10:00-10:30 出发约 15:45-16:15 天亮到达）。', true],
      ['取舍底线', '仅在路面干且 10:00 准时出发时，哥布林谷【🐾 户外可带狗】严控 60 分钟（12:45 前离开）；晚于 10:30 或遇雪直接跳过。'],
    ],
    drive: '约 319 英里 · 纯开车约 5 小时（清雪主干道）',
    stay: 'Kanab 镇中心住宿',
    charge: 'Green River、Salina 和 Richfield 可加油补给',
    risk: 'I-70 最高点近 7,900 ft，雪天依然注意路面结冰；切勿跟 Google Maps 抄 UT-143 / UT-14 冬季封闭山路'
  },
  {
    date: '12.29 ↔ 30',
    weekday: 'Kanab 遇雪 / 大雾对调',
    title: '布莱斯大雾或封路 → 与 12/30 整天对调，或改低海拔 Page 线',
    body: '布莱斯海拔 2,400-2,770m，遇大雾或降雪看不见石林时，先看次日天气能否与 12/30 粉红沙丘日整天对调；两天都封路则南下去低海拔干燥的 Page 线。',
    steps: [
      ['优先两日对调', '12/29 大雾/降雪而 12/30 转晴时，直接把 12/30 粉红沙丘挪到 12/29，晴天再去布莱斯。'],
      ['低海拔替代', '<b>【🐾 全线可带狗】</b>若高海拔持续封路，改去海拔约 1,200m 的 <b>Page 格伦峡谷大坝观景台（Glen Canyon Dam Overlook）+ 白天马蹄湾（Horseshoe Bend）</b>，比布莱斯暖和约 10°C（大风避开深入沙丘，泥泞跳过蘑菇石林）。', true],
    ],
    drive: '约 150 英里 · 低海拔公路',
    stay: 'Kanab 镇中心住宿',
    charge: 'Page 镇超市和加油站很多',
    risk: '雪后走观景点穿防水防滑鞋；车上备一把铲雪刷和防风手套'
  },
  {
    date: '12.31',
    weekday: '返程下雪备选',
    title: 'UT-9 锡安东线封路或停车爆满 → 绕开公园直接回 Vegas',
    body: '如果 12/31 早上锡安东门盘山路结冰封路，从 Kanab 走海拔较低的 AZ-389 → UT-59 → Hurricane → I-15 S 约 3.5 小时直接回 Vegas，留足下午休息。',
    steps: [
      ['南线平路返程', '走 <b>US-89A / AZ-389 → UT-59 → Hurricane → I-15 S</b>，绕开锡安东门弯道，顺路在 Hurricane 或 St. George 吃午饭。', true],
      ['下午休整', '提前回到 Las Vegas 午休回血。'],
    ],
    drive: '约 200 英里 · 约 3.5 小时（时区 -1 小时）',
    stay: 'Las Vegas 住宿',
    charge: 'St. George 加油',
    risk: '跨年夜 Strip 下午起封路限行，尽量 15:00 前到市区停好车'
  }
];

window.TRIP_DATA = {
  slug: '2026-christmas-utah-parks',
  sortDate: '2026-12-24',

  meta: {
    title: 'Winter Utah & Las Vegas Road Trip',
    shortTitle: 'Utah Vegas',
    portalTitle: 'Winter Utah & Las Vegas Road Trip',
    description: '冬季 Las Vegas 与犹他国家公园带宠自驾路线：Moab 3 晚 + Kanab 3 晚，开车为主、不走险路，张弛有度，全线标明宠物权限与天气对调方案。',
    dates: '7-10 天冬季环线',
    routeSummary: 'Las Vegas → Moab (拱门/死马点/河谷) → 哥布林谷 → Kanab (布莱斯/粉沙丘/蘑菇石林/锡安) → Las Vegas',
    coverImage: 'assets/arches-winter.jpg',
    coverAlt: '冬季犹他拱门国家公园与远处雪山',
    tags: ['冬季犹他环线', '带宠自驾友好', '开车为主 · 不走险路', '支持离线查看'],
    themeColor: '#122437',
    brandTitle: 'UTAH PARKS',
    brandSubtitle: 'LAS VEGAS LOOP',
    brandYear: 'WINTER',
    ctaLabel: '每日行程',
    navLabels: {
      climate: '路况与带狗',
      places: '沿途景点',
      compare: '切换视图',
      map: '路线地图',
      plan: '每日行程',
      verify: '出发检查',
    }
  },

  hero: {
    eyebrow: 'WINTER UTAH & LAS VEGAS · ROAD TRIP',
    tag: '带宠自驾 · 四驱 SUV · Moab 3 晚 + Kanab 3 晚',
    titleHtml: 'Winter Utah <br><em>Las Vegas</em>',
    intro: '路线原则：开车为主、只走轻松平路、不碰结冰陡坡和危险攀爬（如 Angels Landing）；把时间集中给拱门和布莱斯两个核心公园，穿插轻度恢复日，默认跳过马蹄湾避开夜路。全线标明 🐾 可带狗 / 🚫 不可带狗。',
    pills: ['犹他 7 天环线', '全线带宠标注', 'Moab 3 晚 + Kanab 3 晚', '张弛有度 · 不走险路'],
    ctaLabel: '切换行程视图',
    bottomLabel: 'Winter Utah & Las Vegas Road Trip',
    scrollLabel: '向下滚动',
    artCaption: 'LAS VEGAS · MOAB · KANAB',
    artPreset: 'mountain'
  },

  climate: {
    eyebrow: '00 / 冬季路况与带狗权限',
    titleHtml: '天气、鞋服与<br><em>各公园带狗权限</em>',
    paragraphs: [
      '12 月底犹他偏干冷，但海拔温差大：Moab 和 Kanab 白天约 3°C-10°C（早晚零下），布莱斯海拔 2,400-2,770 米，早晚可达 -10°C、白天常在零下到 6°C 且路面易结冰。不用买专业重装登山靴，一双防水防滑徒步鞋 + 简易橡胶冰爪鞋套（Yaktrax / Microspikes）就够走完所有平路观景台。',
      '全线按“核心公园给足时间 + 中途穿插恢复日”排节奏，7 天含转场、停车和沿途补给实际在车与转场上的时间约 30-31 小时，长途日每开 1.5-2 小时下车活动一次，避免疲劳累积。'
    ],
    cards: [
      { icon: '🐾', num: '01 / 🐾 可带狗站点', title: '州立公园户外 + 指定步道', body: '死马点（户外/步道）、UT-279/UT-128 河谷、哥布林谷（户外/谷底）、穹顶礁无围栏果园/车场/柏油道、红峡谷、布莱斯 Sunset↔Sunrise 柏油边道、珊瑚粉红沙丘（户外/沙丘）、蘑菇石林、锡安 Pa\'rus Trail（及备选马蹄湾）。', chip: '牵绳 ≤ 6 ft (1.8m)' },
      { icon: '🚫', num: '02 / 🚫 不可带狗区域', title: '国家公园步道与接驳车', body: '拱门（全部步道与观景台）、峡谷地（全部步道与观景台）、穹顶礁 Goosenecks/Sunset/Hickman 步道、布莱斯下谷步道、锡安假日接驳车及主峡谷其余步道、Page 羚羊谷。', chip: '注意区分权限' },
      { icon: '❄', num: '03 / 冬季路况与对调', title: '防滑鞋 · 暗冰 · 天气互换', body: 'Moab 17:02 / Kanab 17:21 日落；遇雪或大雾可把 12/26↔27、12/29↔30 灵活对调；I-70 有雪直接跳过哥布林谷，绝不走 9,600 ft 的 Boulder Mountain（UT-12）。', chip: '防水鞋 + 简易冰爪' }
    ],
    notice: {
      label: '10:00 出发节奏与假日车位提醒',
      html: '<b>全线按每天 10:00 从容出发排程</b>：12/28 走哥布林谷须 10:00 准时出门并严控 60 分钟（拖到 10:30 后或遇雪直接跳过直奔 Kanab）；<b>12/26-1/2 为锡安圣诞接驳车期</b>，游客中心车位常在 09:00 左右就满，12/31 10:00 出发约 11:20 抵达时把 UT-9 东线穿山隧道当主力，游客中心绕一圈碰空位运气，满了直接走不硬等。'
    }
  },

  places: {
    eyebrow: '01 / 沿途景点',
    titleHtml: '8 个主要停靠点<span class="period">.</span>',
    intro: '按自驾顺序排列，标明 🐾 可带狗 / 🚫 不可带狗、建议停留时间和轻松走法。点卡片可看现场要点或详细讲解。',
    stops: [
      {
        name: '拱门国家公园 · Arches NP',
        kicker: '12.26 · 10:00-13:45 (3.5h) · 🚫 步道禁带狗',
        region: 'moab',
        guideId: 'arches-np',
        desc: '全程主力核心公园之一，10:00 出发给足 3.5 小时：18 英里柏油主路重点逛 The Windows 与 Double Arch，顺路停 Park Avenue、平衡石与 Sand Dune Arch。',
        rating: '★★★★★',
        duration: '10:00-13:45 (约 3.5h)',
        weather: '干冷 3-8°C，偶有薄雪',
        photo: 'assets/arches-winter.jpg',
        caption: '拱门国家公园 · 冬季红岩与远处雪山',
        mapQuery: 'Arches National Park Visitor Center, Moab, UT',
        copyAddress: 'Arches National Park, Moab, UT 84532',
        brief: [
          ['宠物权限', '🚫 不可带狗（仅限公路与停车场，全部步道和观景台均禁止宠物）。'],
          ['主力停靠顺序', '游客中心（08:30-16:30）看步道雪况 → Park Avenue（15m）→ Balanced Rock（15-20m）→ 重点停一次车逛 The Windows（35-45m）+ Double Arch（30-40m）→ Sand Dune Arch（25-30m）。'],
          ['压缩午饭不赶日落', '步道口无饮水（每人至少带 2 升水）；10:00 前吃扎实早午饭，13:45 出园后快餐或车上简餐，14:50 出发死马点刚好赶日落。']
        ],
        footLeft: 'Day 2 · 上午主力 · Moab',
        footRight: '🚫 步道与观景台禁带狗'
      },
      {
        name: '死马点州立公园 · Dead Horse Point',
        kicker: '12.26 · 15:35-17:00 (75-85m)',
        region: 'moab',
        guideId: 'dead-horse-point',
        desc: '户外与步道允许牵绳带狗（建筑内除外）；主观景台距车场仅 60 米，15:35 左右抵达看 75-85 分钟科罗拉多河大回弯和日落光线最舒服。',
        rating: '★★★★★',
        duration: '现场 75-85m (17:03 日落)',
        weather: '台地风冷 1-6°C，日落降温快',
        photo: 'assets/dead-horse-point.jpg',
        caption: '死马点州立公园 · 科罗拉多河大回弯',
        mapQuery: 'Dead Horse Point State Park, Moab, UT',
        copyAddress: 'Dead Horse Point State Park, UT-313, Moab, UT 84532',
        brief: [
          ['🐾 户外与步道可带狗', '步道和悬崖观景台均允许牵 6 英尺绳带狗（游客中心建筑内与部分露营帐篷除外）。'],
          ['节奏不拖沓', '14:50 从 Moab 出发约 15:35 到：走 60 米柏油平路到主观景台 + 两侧崖顶短走 + 日落光线变化，总共 75-85 分钟正好；阴天无夕阳不必硬吹冷风。'],
          ['门票与天气对调', '门票 $20/车（2 天有效，不通用国家公园年卡）；若 12/26 下午阴天，可改到 12/27 下午补看日落。']
        ],
        footLeft: 'Day 2 · 下午日落 · Moab',
        footRight: '🐾 户外与步道可带狗'
      },
      {
        name: '科罗拉多河两条公路 · UT-279 & UT-128',
        kicker: '12.27 · 10:00-16:00 (轻度恢复日)',
        region: 'moab',
        guideId: 'moab-river-byways',
        desc: '刻意放慢的恢复日，10:00 从容出门、全线可带狗：上午精选 UT-279 前 6 英里看岩画和恐龙脚印，下午主力开 UT-128 看河谷峭壁和 Fisher Towers。',
        rating: '★★★★☆',
        duration: '分段约 4h · 16:00 回镇',
        weather: '河谷相对温和 4-9°C',
        photo: 'assets/ut128-colorado-river.jpg',
        caption: 'UT-128 科罗拉多河公路',
        mapQuery: 'Fisher Towers Trailhead, UT-128, Moab, UT',
        copyAddress: 'UT-128 Scenic Byway, Moab, UT 84532',
        brief: [
          ['上午 UT-279（只看前段精华）', '10:00 出发，岩画看 10-15m、6 英里处 Poison Spider 恐龙脚印约 20m（路滑可跳过）；有兴致可开到 13.5 mi 看路边 Jug Handle Arch 后折返，不必硬开到尽头。'],
          ['下午 UT-128 与 Fisher Towers', '下午回暖后往东北开过 Castle Valley；干天拐 2 mi 碎石支路进停车区，湿滑则在 UT-128 25 英里标远拍，16:00 前回镇补给加油早休。'],
          ['可选升级', '精力充沛且愿意轮流看狗时，上午可用 Canyonlands（Island in the Sky 柏油观景台，🚫 步道禁狗）替换 UT-279；但不必强求，保留恢复日为明天长途蓄力。']
        ],
        footLeft: 'Day 3 · 恢复日 · Moab',
        footRight: '🐾 全线可带狗'
      },
      {
        name: '哥布林谷 · Goblin Valley (转移日主推)',
        kicker: '12.28 · 11:45-12:45 (严控 60m)',
        region: 'transit',
        guideId: 'goblin-valley',
        desc: '10:00 准时出发时的唯一停靠：正午下谷在蘑菇石柱间近距离穿行 60 分钟（车上吃午饭），12:45 准时上路，约 17:45-18:00 到 Kanab。',
        rating: '★★★★★',
        duration: '11:45-12:45 (严控 60m)',
        weather: '正午干冷约 0°C',
        photo: 'assets/goblin-valley.jpg',
        caption: '哥布林谷州立公园 · 蘑菇形红砂岩柱',
        mapQuery: 'Goblin Valley State Park, Green River, UT',
        copyAddress: 'Goblin Valley Rd, Green River, UT 84525',
        brief: [
          ['哥布林谷 🐾', '门票 $20/车（2 天有效），户外与谷底可带狗；走约 50 级台阶下到 Valley 1 石柱群里逛 60 分钟（12:45 必走，午饭车上吃），留意石缝结冰水洼，园内无餐饮。'],
          ['10:00 出发里程账', '经哥布林谷回 I-70/Salina/US-89 实测约 392 mi / 6.5h，10:00 出发约 17:45-18:00 到 Kanab（日落 17:21，末段刚天黑留意鹿群）；选穹顶礁约 330 mi / 5.5h（须跳过哥布林谷）。'],
          ['10:30 / 雪天止损线', '若退房拖到 10:30 后才出门，或 I-70 有明显积雪，果断取消哥布林谷直达 Kanab（319 mi / 5h，约 15:45-16:15 天亮到达），绝不走 Boulder Mountain（UT-12）。']
        ],
        footLeft: 'Day 4 · 转移日主推',
        footRight: '🐾 户外与谷底可带狗'
      },
      {
        name: '布莱斯峡谷与红峡谷 · Bryce & Red Canyon',
        kicker: '12.29 · 10:00-15:45 (山上 2.5-3h)',
        region: 'kanab',
        guideId: 'bryce-canyon',
        desc: '10:00 出发避开早间严寒：红峡谷短停 15 分钟看红岩隧道，正午最暖时段玩布莱斯峡谷（抓 Sunset ↔ Sunrise 柏油边道 + Bryce Point 两视角）。',
        rating: '★★★★★',
        duration: '11:45-14:45 (布莱斯 3h)',
        weather: '高海拔严寒 -10°C 到 6°C · 常有雪',
        photo: 'assets/bryce-snow-hoodoos.jpg',
        caption: '布莱斯峡谷国家公园 · 冬季雪中石林',
        mapQuery: 'Sunset Point, Bryce Canyon National Park, UT',
        copyAddress: 'Bryce Canyon National Park, UT 84764',
        brief: [
          ['🐾 两大主力视角', '近看走 Sunset ↔ Sunrise 柏油 Rim Trail（45-60m，🐾 可带狗），全景开车停 Bryce Point（25-35m）；Inspiration Point（15-20m，背阴易冰）视状态选停，不往南绕 Natural Bridge。'],
          ['冰爪、热食与精简', '下谷 Navajo Loop 禁狗且极滑不走；园内 Lodge 冬季关闭，门外 Ruby\'s Inn 有热饭也可租冰爪；最晚 15:45 下山避暗冰，Belly of the Dragon 默认跳过。'],
          ['天气对调规则', '若 12/29 布莱斯大雾或降雪看不清石林，直接与 12/30 粉红沙丘日整天对调。']
        ],
        footLeft: 'Day 5 · 核心主力 · Kanab 北线',
        footRight: '🐾 Rim 柏油道可带狗'
      },
      {
        name: '珊瑚粉红沙丘 · Coral Pink Sand Dunes',
        kicker: '12.30 · 10:00-11:30 (55-65m)',
        region: 'kanab',
        guideId: 'coral-pink-dunes',
        desc: '全程视觉反差最独特的粉红色沙漠，有效打破连看红岩的审美疲劳；10:00 出发，户外与沙丘可带狗，不滑沙玩 1 小时左右最舒服。',
        rating: '★★★★☆',
        duration: '现场 55-65m',
        weather: '海拔 1,800m · 晴冷 2-8°C',
        photo: 'assets/coral-pink-dunes.jpg',
        caption: '珊瑚粉红沙丘州立公园',
        mapQuery: 'Coral Pink Sand Dunes State Park, Kanab, UT',
        copyAddress: '12500 Sand Dune Rd, Kanab, UT 84741',
        brief: [
          ['🐾 户外与沙丘可带狗', '允许 6 英尺牵绳宠物（建筑内除外），门票 $15/车（不通用国家公园年卡）；早晨沙面可能冻硬结壳，留意保护狗爪。'],
          ['节奏刚好', '木栈道观景（5-10m）+ 走进沙丘拍照玩沙（35-45m）+ 清鞋（10m），总共 55-65 分钟足够尽兴，沙地走路较费腿不必硬待两小时。'],
          ['大风调整', '遇大风天缩短停留、避免深入沙丘腹地；结束后回 Kanab 吃午饭。']
        ],
        footLeft: 'Day 6 · 上午 · Kanab',
        footRight: '🐾 户外与沙丘可带狗'
      },
      {
        name: '蘑菇石林 · Toadstool Hoodoos（马蹄湾默认跳过）',
        kicker: '12.30 · 13:30-16:15 (跳过马蹄湾)',
        region: 'kanab',
        guideId: 'toadstool-hoodoos',
        desc: '下午轻松走往返 1.5 英里的蘑菇石林（75-90m），16:15 前回 Kanab 休息。马蹄湾因与死马点景观重复且增加夜路与疲劳，默认跳过（仅留作可选备选）。',
        rating: '★★★★☆',
        duration: '现场 75-90m · 16:15 回镇',
        weather: '低海拔 0-10°C',
        photo: 'assets/horseshoe-bend.jpg',
        caption: 'US-89 东线（默认仅走蘑菇石林，马蹄湾留作备选）',
        mapQuery: 'Toadstool Hoodoos Trailhead, US-89, Kanab, UT',
        copyAddress: 'Toadstool Hoodoos Trailhead, US-89, Kanab, UT 84741',
        brief: [
          ['🐾 蘑菇石林（默认）', '距 Kanab 45 分钟，免费停车，往返约 1.5-1.6 mi 干河床缓坡，现场 75-90 分钟，16:15 前回 Kanab 无夜间驾驶。'],
          ['为何默认跳过马蹄湾', '死马点已看过科罗拉多河大回弯；专门去马蹄湾会多开约 63 mi + 步行 2.4 km + 拖到 19:00 天黑返程，省下来给跨年前一晚充分休整更划算。'],
          ['灵活替代', '若连看石柱有点审美疲劳或蘑菇石林泥泞，可直接回 Kanab 休整；或改在中午顺路去 Page 看格伦峡谷大坝 / 白天马蹄湾（不等日落，停车 $10 须实体卡/现金）。']
        ],
        footLeft: 'Day 6 · 下午 · 轻松减负',
        footRight: '🐾 可带狗 · 马蹄湾可选'
      },
      {
        name: '锡安东线隧道与 Pa\'rus 步道 · Zion NP',
        kicker: '12.31 · 10:00 出发 · 东线为主 + 碰车位运气',
        region: 'kanab',
        guideId: 'zion-np',
        desc: '10:00 从 Kanab 出发把 UT-9 东线与 1.1 英里穿山隧道当保底主力，11:20 到游客中心绕一圈碰碰离场空位运气走 Pa\'rus（满位直接走），借 -1h 时差依然 14:00 前到 Vegas 午休。',
        rating: '★★★★★',
        duration: '东线穿行 + 可选 Pa\'rus 35-45m',
        weather: '谷底相对温和 6-12°C',
        photo: 'assets/zion-winter-canyon.jpg',
        caption: '锡安国家公园 · 维京河与冬季峡谷',
        mapQuery: 'Zion Canyon Visitor Center, Springdale, UT',
        copyAddress: '1 Zion Park Blvd, Springdale, UT 84767',
        brief: [
          ['11:20 抵达看车位运气', '12/26-1/2 为假日接驳车期（禁宠）且游客中心车位常在 09:00 左右满位；10:00 出发约 11:20 到游客中心，绕一圈看有无早起游客离场空位，满了不排队直接出园。'],
          ['🐾 东线隧道是 100% 保底风景', '棋盘山有空位停 10m，UT-9 东线与 1.1 英里穿山隧道不下车就很震撼；如停到车位再牵狗（≤ 6 ft）沿 Pa\'rus Trail 走 35-45 分钟。'],
          ['靠 -1h 时差保住跨年午休', '最迟 12:15-12:30 (MST) 离开 Springdale，开 2.5h 过州界时钟慢回 1 小时，约 13:30-14:00 (PST) 到 Vegas 仍能午睡 2 小时；Angels Landing / Scout Lookout / Narrows 均不走。']
        ],
        footLeft: 'Day 7 · 回 Vegas 顺路',
        footRight: '🐾 Pa\'rus 柏油步道可带狗'
      }
    ],
    transitNote: {
      label: '车辆、时区与 10:00 出发节奏',
      html: '建议选<b>四驱全尺寸 SUV</b>，全程按每天 <b>10:00 出发</b>的真实作息排程。进犹他后<b>比 Vegas 快 1 小时（MST）</b>，返回内华达<b>慢回 1 小时（PST）</b>。住宿以 <b>Moab（3 晚）→ Kanab（3 晚）→ Las Vegas（首尾）</b>为基地；把主力给<b>拱门 + 布莱斯</b>，穿插 12/27 与 12/30 两个轻松下午。'
    },
    highlightCard: {
      photo: 'assets/bryce-snow-hoodoos.jpg',
      alt: '冬季布莱斯峡谷雪景与鞋服提示',
      kicker: '鞋服与 2026 年卡新规',
      title: '防水防滑鞋 + 简易冰爪够用；注意 2026 年卡居民/非居民差价',
      body: '这趟不爬险山，主要防的是布莱斯观景台的薄冰和融雪红泥。备一双耐脏的防水防滑徒步鞋（如 Merrell/Salomon/Hoka 防水款），加一副 $20 左右的简易橡胶冰爪鞋套（套鞋底 10 秒穿脱）就能走完全部观景台。',
      small: '2026 NPS 门票新规：America the Beautiful 年卡分美国居民 $80（凭美国驾照/州ID/绿卡/美国护照）和非居民 $250；Bryce 与 Zion 对 16+ 非居民另收 $100/人（Arches 不收）。只要车上有 1 位美国居民买 $80 年卡，整车乘客的门票和非居民附加费全免；若全车均为非居民，买 $250 非居民年卡包整车也比逐园交费划算得多（死马点、哥布林谷、粉红沙丘为州立公园，另行购票）。'
    },
    bookingReference: []
  },

  compare: {
    eyebrow: '02 / 切换视图',
    titleHtml: '切换查看视角',
    intro: '默认显示“犹他公路 7 天”，也可切到“完整 10 天（含 Vegas 首尾）”或“下雪/天气对调备选”。',
    defaultPlan: 'v1',
    summaryNote: '每天按 10:00 出发排程 · 7 天纯驾驶约 24-25h，含园内转场补给约 30-31h',
    warningLabel: '主要注意点',
    considerationsEyebrow: '实用提醒与天气对调',
    considerationsTitle: '10:00 出发取舍与天气互换规则',
    droppedEyebrow: '本次不去的景点',
    droppedTitle: '高危、结冰、重复或低性价比项目直接跳过',
    plans: [
      {
        id: 'v1',
        shortLabel: '犹他公路 7 天',
        name: '犹他公路段（7 天环线）',
        cardKicker: '默认视图 / 10:00 出发环线',
        cardTitle: '犹他公路 7 天',
        cardLines: [
          '全线按每天 <b>10:00 出发</b>排程（默认跳过马蹄湾）',
          '<b>重点倾斜</b> S 级主力给拱门（3.5h）和布莱斯（3h），12/27 与 12/30 留恢复余量',
          '<b>带狗标注</b> 全线标明 🐾 可带狗 / 🚫 不可带狗'
        ],
        cardAction: '当前选中 ↗',
        eyebrow: '04 / 每日行程 · 犹他公路 7 天',
        titleHtml: '犹他公路 7 天环线',
        miles: '犹他环线约 1,480 英里',
        hours: '纯开车约 24-25h（含转场补给约 30-31h）',
        warning: '按 10:00 出发有两个硬锚点：12/28 走哥布林谷必须 10:00 准时走且严控 60 分钟（拖到 10:30 后或遇雪直接跳过）；12/31 到锡安游客中心约 11:20 大概率满位，以东线穿山隧道为主、满位不硬等',
        days: UTAH_CORE_DAYS,
        dropped: [
          '马蹄湾 Horseshoe Bend（默认跳过：与死马点河弯重复，省 63 mi + 2.4 km 步行与天黑夜路，仅留作备选）',
          'Belly of the Dragon 与布莱斯南段 Natural Bridge（土路/绕路折腾，边际收益低）',
          '锡安 Angels Landing / Scout Lookout / The Narrows（高危结冰涉水 + 🚫 禁带狗）',
          '拱门 Delicate Arch 长坡步道（末段窄岩架易结冰 + 🚫 禁带狗）',
          '布莱斯 Navajo Loop 下谷步道（Wall Street 段冬季常封 + 极滑 + 🚫 禁带狗）',
          'Moab Corona Arch 与 Fisher Towers 完整 4.4 mi 步道（均含铁梯）',
          'Page 羚羊谷（纳瓦霍保留地 🚫 严禁带狗）',
          '下雪时的 Scenic Byway 12（Boulder Mountain 海拔 9,600 ft 易积雪封路）'
        ],
        droppedNote: '按 10:00 起步的真实作息做减法，避开连续红岩疲劳与高危结冰路段，把主力留给拱门、布莱斯、死马点、粉红沙丘和锡安东线。',
        considerations: [
          ['天气变化怎么对调', '12/26 拱门遇雪或死马点阴天 ↔ 与 12/27 河谷公路对调；12/28 高速积雪或 10:30 后才出发 → 直接取消哥布林谷直奔 Kanab；12/29 布莱斯大雾/下雪 ↔ 与 12/30 整天对调；12/30 蘑菇石林泥泞 → 直接回镇休整或改白天 Page；12/31 锡安东线封路 → 走 AZ-389 南绕回 Vegas。'],
          ['宠物权限速查', '🐾 可带狗：死马点（户外/步道）、UT-279/UT-128、哥布林谷（户外/谷底）、穹顶礁无围栏果园/车场/柏油道、红峡谷、布莱斯 Rim 柏油道、珊瑚粉红沙丘（户外/沙丘）、蘑菇石林、锡安 Pa\'rus Trail（及备选马蹄湾）；🚫 不可带狗：拱门步道、峡谷地步道、穹顶礁深山步道、布莱斯下谷、锡安接驳车、羚羊谷。'],
          ['驾驶精力与补给', '7 天含转场停靠实际在路约 30-31 小时，长途日每开 1.5-2 小时下车活动；12/25 进 I-70 无人区前在 Salina 必加满油（104 mi 无沿线补给）；Moab 17:02 / Kanab 17:21 日落。'],
          ['2026 NPS 门票新规', '年卡分美国居民 $80（凭美国驾照/州ID/绿卡/美国护照）和非居民 $250；Bryce 与 Zion 对 16+ 非居民另收 $100/人（Arches 不收）。车上有 1 位美国居民买 $80 年卡即可免整车人门票及附加费；全车非居民买 $250 年卡包整车也最划算。']
        ]
      },
      {
        id: 'v2',
        shortLabel: '完整 10 天',
        name: '完整 10 天行程（含 Vegas 首尾）',
        cardKicker: '全周期 / 含首尾休整',
        cardTitle: '完整 10 天（含 Vegas 首尾）',
        cardLines: [
          'LAS 抵达休整 → 犹他 7 天 → Vegas 休整 → LAS 返程',
          '<b>包含</b> 抵达首晚 + 犹他 7 天 + Vegas 休整 + 机场还车',
          '<b>节奏</b> 12/30 下午提前回镇、12/31 留午休、1/1 整天休整'
        ],
        cardAction: '切换到全程 ↗',
        eyebrow: '04 / 每日行程 · 完整 10 天',
        titleHtml: '完整 10 天（含 Vegas 首尾）',
        miles: '全程开车约 1,510 英里',
        hours: '含首尾抵达与 Vegas 休整',
        warning: '跨年夜 Strip 会封路限行，12/31 下午务必留出午休时间；返程日预留至少 2.5 小时还车并坐接驳巴士去航站楼',
        days: FULL_10D_DAYS,
        dropped: ['跨年夜傍晚开车挤 Las Vegas Blvd（优先乘 Monorail 或步行）'],
        droppedNote: '返程日下午留足还车、加油和坐接驳巴士去航站楼的时间。',
        considerations: [
          ['抵达首晚采购', '落地首晚顺手买好次日长途所需的饮用水和干粮，第二天取完车直接上高速更省时间，并保证司机睡眠。'],
          ['跨年夜交通与午休', '12/31 下午 14:30-17:00 在酒店午休回血；跨年夜 Strip 封路、Monorail 连续运营，晚间出行预留出站步行与安检时间。'],
          ['机场还车节奏', '还车前在机场外 3 英里内加满油，还车中心到航站楼坐免费接驳巴士需 10-15 分钟，建议提前 2.5 小时到还车中心。']
        ]
      },
      {
        id: 'v3',
        shortLabel: '天气对调 / 雪天',
        name: '下雪 / 大雾 / 封路对调备选',
        cardKicker: '天气备选 / 遇雪对调',
        cardTitle: '天气对调与雪天备选',
        cardLines: [
          '支持 12/26↔27、12/29↔30 整天对调，遇雪或大雾灵活切',
          '<b>原则</b> 不走土路、避开 9,600 ft 的 Boulder Mountain，全走清雪主干道',
          '<b>止损</b> I-70 积雪直弃哥布林谷；锡安东线封路直走 AZ-389 回 Vegas'
        ],
        cardAction: '查看备选 ↗',
        eyebrow: '04 / 天气对调与雪天备选',
        titleHtml: '天气对调与雪天备选',
        miles: '全程清雪主干道',
        hours: '按当天 UDOT / NPS 路况切换',
        warning: '犹他红砂岩土路遇雨雪会变成很滑的粘泥，四驱也容易打滑；下雨下雪一律不上土路，只走柏油路',
        days: SNOW_FALLBACK_DAYS,
        dropped: ['所有非铺装土路与 9,000 英尺以上高山垭口（Boulder Mountain / Scenic Byway 12 高段）'],
        droppedNote: '每天早上出发前看一眼 UDOT Traffic 与各公园官网实况再决定是否对调。',
        considerations: [
          ['每日查路况', 'UDOT Traffic App 看犹他公路清雪和摄像头；NPS App 看 Arches / Bryce / Zion 实时封路通告。'],
          ['车上备小件', '在 Vegas 买一把 $10 车窗刮雪刷、防风手套和一桶防冻玻璃水放后备箱。']
        ]
      }
    ]
  },

  map: {
    dailyRouteMap: {
      dataSrc: 'assets/daily-route-map.json',
      showHeader: false,
      showMapLink: true
    },
    eyebrow: '03 / 路线地图',
    titleHtml: '每天怎么走',
    intro: '按日期切换查看全程路线、每日往返方向、雨雪备选方案，以及点击地图点位或下方站点查看详情与 Google Maps 定位。',
    ariaLabel: '冬季犹他与 Las Vegas 路线地图',
    stopLegendLabel: '主要景点',
    hubLegendLabel: '住宿 / 补给点',
    otherLegendLabel: '顺路可选',
    overlayHint: '可拖动缩放；点击圆点看当天安排。',
    routeNote: '点下方分段卡片可以直接在 Google Maps 打开导航。',
    fullRouteLabel: '在 Google Maps 打开整条环线 ↗',
    coordinates: {
      'Las Vegas (LAS)': [36.0840, -115.1537],
      'St. George': [37.0965, -113.5684],
      'Moab': [38.5733, -109.5498],
      'Arches NP': [38.6166, -109.6199],
      'Dead Horse Point': [38.4699, -109.7407],
      'UT-128 Fisher Towers': [38.7253, -109.3082],
      'Goblin Valley SP': [38.5736, -110.7071],
      'Capitol Reef NP': [38.2916, -111.2615],
      'Bryce Canyon NP': [37.6283, -112.1677],
      'Kanab': [37.0475, -112.5263],
      'Coral Pink Dunes': [37.0378, -112.7199],
      'Toadstool Hoodoos': [37.1011, -111.8726],
      'Horseshoe Bend': [36.8791, -111.5104],
      'Zion NP (Pa\'rus)': [37.2001, -112.9872]
    },
    hubNodes: ['Las Vegas (LAS)', 'St. George', 'Moab', 'Kanab'],
    shortNames: {
      'Las Vegas (LAS)': 'Vegas LAS',
      'St. George': 'St. George 加油',
      'Moab': 'Moab 3 晚',
      'Arches NP': '拱门 🚫',
      'Dead Horse Point': '死马点 🐾',
      'UT-128 Fisher Towers': 'UT-128 🐾',
      'Goblin Valley SP': '哥布林谷 🐾',
      'Capitol Reef NP': '穹顶礁(果园🐾)',
      'Bryce Canyon NP': '布莱斯Rim 🐾',
      'Kanab': 'Kanab 3 晚',
      'Coral Pink Dunes': '粉红沙丘 🐾',
      'Toadstool Hoodoos': '蘑菇石林 🐾',
      'Horseshoe Bend': '马蹄湾 🐾',
      'Zion NP (Pa\'rus)': '锡安Pa\'rus 🐾'
    },
    popupNotes: {
      'Las Vegas (LAS)': '起终点 · 机场租车中心取还车',
      'St. George': '去程快速加油休整（过州界时钟快 1 小时，Salina 务必加满油）',
      'Moab': '连住 3 晚基地 · 游玩拱门、死马点与两条河谷公路',
      'Arches NP': '🚫 步道与观景台禁带狗 · 10:00 出发主力 3.5h，重点 The Windows 与 Double Arch',
      'Dead Horse Point': '🐾 户外与步道可带狗 · 下午 75-85m 看科罗拉多河回弯与 17:03 日落',
      'UT-128 Fisher Towers': '🐾 全线可带狗 · 轻度恢复日：10:00 出发 UT-279 前 6 mi + 下午 UT-128 河谷',
      'Goblin Valley SP': '🐾 户外与谷底可带狗 · 10:00 准时出发停 60m（12:45 必走；晚于 10:30 跳过）',
      'Capitol Reef NP': '12/28 晴天二选一 · 🐾 无围栏果园/车场/柏油道可带狗（🚫 深山步道禁带狗）',
      'Bryce Canyon NP': '🐾 Sunset↔Sunrise 柏油 Rim 与 Bryce Point 两大视角（🚫 下谷步道禁带狗）',
      'Kanab': '连住 3 晚基地 · 游玩布莱斯、粉红沙丘与蘑菇石林',
      'Coral Pink Dunes': '🐾 户外与沙丘可带狗 · 10:00 出发现场玩 55-65 分钟',
      'Toadstool Hoodoos': '🐾 全程可带狗 · 免费 1.6 英里干河床缓坡，16:15 前回 Kanab',
      'Horseshoe Bend': '可选备选（默认跳过）· 🐾 全程可带狗 · 停车 $10 须实体卡/现金',
      'Zion NP (Pa\'rus)': '🐾 UT-9 东线隧道保底 + 11:20 碰车位运气走 Pa\'rus 35-45m（满位不硬等）'
    },
    routeLegs: {
      v1: [
        ['Las Vegas (LAS)', 'Moab', '约 6.5-7h · 472 mi', '取车开去 Moab（时区 +1h · Salina 必加满油）', 'Harry+Reid+International+Airport,+Las+Vegas,+NV/St.+George,+UT/Salina,+UT/Moab,+UT'],
        ['Moab', 'Arches NP', '约 10m · 5 mi', '10:00-13:45 🚫 拱门主力 3.5h', 'Moab,+UT/Arches+National+Park+Visitor+Center,+UT/Balanced+Rock,+Arches+National+Park,+UT'],
        ['Moab', 'Dead Horse Point', '约 40m · 32 mi', '14:50-17:00 🐾 死马点 75-85m 看日落', 'Moab,+UT/Dead+Horse+Point+State+Park,+Moab,+UT'],
        ['Moab', 'UT-128 Fisher Towers', '约 35m · 21 mi', '10:00 出发恢复日：UT-279 前段 + UT-128 河谷', 'Moab,+UT/Fisher+Towers+Trailhead,+UT'],
        ['Moab', 'Goblin Valley SP', '约 1.7h · 101 mi', '10:00 准时出发去 🐾 哥布林谷（严控 60m）', 'Moab,+UT/Goblin+Valley+State+Park,+UT'],
        ['Goblin Valley SP', 'Kanab', '约 4.7h · 291 mi', '12:45 离开经 I-70/Salina/US-89 到 Kanab（全天 392 mi）', 'Goblin+Valley+State+Park,+UT/Salina,+UT/Kanab,+UT'],
        ['Kanab', 'Bryce Canyon NP', '约 1.5h · 78 mi', '10:00 出发红峡谷短停 15m → 🐾 布莱斯 Rim 3h', 'Kanab,+UT/Red+Canyon+Visitor+Center,+UT/Sunset+Point,+Bryce+Canyon+National+Park,+UT'],
        ['Kanab', 'Coral Pink Dunes', '约 25m · 20 mi', '10:00 出发 🐾 珊瑚粉红沙丘（55-65m）', 'Kanab,+UT/Coral+Pink+Sand+Dunes+State+Park,+UT'],
        ['Kanab', 'Toadstool Hoodoos', '约 45m · 45 mi', '下午 🐾 蘑菇石林（默认跳过马蹄湾 · 16:15 前回镇）', 'Kanab,+UT/Toadstool+Hoodoos+Trailhead,+UT'],
        ['Kanab', 'Las Vegas (LAS)', '约 3.8h · 205 mi', '10:00 出发穿 🐾 锡安东线隧道（Pa\'rus 碰车位运气）回 Vegas', 'Kanab,+UT/Zion+Canyon+Visitor+Center,+UT/Las+Vegas,+NV']
      ],
      v2: [
        ['Las Vegas (LAS)', 'Moab', '约 6.5-7h · 472 mi', '取车开去 Moab（Salina 必加满油）', 'Harry+Reid+International+Airport,+Las+Vegas,+NV/Salina,+UT/Moab,+UT'],
        ['Moab', 'Goblin Valley SP', '约 1.7h · 101 mi', '10:00 准时出发经哥布林谷转场（拖到 10:30 跳过）', 'Moab,+UT/Goblin+Valley+State+Park,+UT'],
        ['Goblin Valley SP', 'Kanab', '约 4.7h · 291 mi', '傍晚到 Kanab 住 3 晚（全天约 392 mi）', 'Goblin+Valley+State+Park,+UT/Salina,+UT/Kanab,+UT'],
        ['Kanab', 'Bryce Canyon NP', '约 1.5h · 78 mi', '10:00 出发红峡谷短停 + 布莱斯往返', 'Kanab,+UT/Sunset+Point,+Bryce+Canyon+National+Park,+UT'],
        ['Kanab', 'Toadstool Hoodoos', '约 45m · 45 mi', '粉红沙丘 + 蘑菇石林（默认跳过马蹄湾）', 'Kanab,+UT/Toadstool+Hoodoos+Trailhead,+UT'],
        ['Kanab', 'Las Vegas (LAS)', '约 3.8h · 205 mi', '10:00 出发经锡安东线回 Vegas 午休', 'Kanab,+UT/Zion+Canyon+Visitor+Center,+UT/Las+Vegas,+NV']
      ],
      v3: [
        ['Las Vegas (LAS)', 'Moab', '约 6.5-7h · 472 mi', 'I-15 → I-70 全程州际高速', 'Harry+Reid+International+Airport,+Las+Vegas,+NV/Salina,+UT/Moab,+UT'],
        ['Moab', 'Kanab', '约 5h · 319 mi', '遇雪或 10:30 后出发直走 I-70 W → Salina → US-89 S', 'Moab,+UT/Salina,+UT/Kanab,+UT'],
        ['Kanab', 'Horseshoe Bend', '约 1.25h · 76 mi', '布莱斯封路可先与 12/30 对调或改低海拔 Page 线', 'Kanab,+UT/Horseshoe+Bend,+Page,+AZ'],
        ['Kanab', 'Las Vegas (LAS)', '约 3.5h · 200 mi', '锡安东线结冰改走 AZ-389 回 Vegas', 'Kanab,+UT/Colorado+City,+AZ/Las+Vegas,+NV']
      ]
    },
    routePaths: {
      v1: ['Las Vegas (LAS)', 'St. George', 'Moab', 'Arches NP', 'Dead Horse Point', 'UT-128 Fisher Towers', 'Goblin Valley SP', 'Kanab', 'Bryce Canyon NP', 'Coral Pink Dunes', 'Toadstool Hoodoos', 'Zion NP (Pa\'rus)', 'Las Vegas (LAS)'],
      v2: ['Las Vegas (LAS)', 'St. George', 'Moab', 'Goblin Valley SP', 'Kanab', 'Bryce Canyon NP', 'Toadstool Hoodoos', 'Zion NP (Pa\'rus)', 'Las Vegas (LAS)'],
      v3: ['Las Vegas (LAS)', 'St. George', 'Moab', 'UT-128 Fisher Towers', 'Kanab', 'Horseshoe Bend', 'Las Vegas (LAS)']
    },
    routeStops: {
      v1: ['Las Vegas (LAS)', 'Moab', 'Arches NP', 'Dead Horse Point', 'UT-128 Fisher Towers', 'Goblin Valley SP', 'Bryce Canyon NP', 'Kanab', 'Coral Pink Dunes', 'Toadstool Hoodoos', 'Zion NP (Pa\'rus)'],
      v2: ['Las Vegas (LAS)', 'Moab', 'Goblin Valley SP', 'Kanab', 'Bryce Canyon NP', 'Toadstool Hoodoos', 'Zion NP (Pa\'rus)'],
      v3: ['Las Vegas (LAS)', 'Moab', 'UT-128 Fisher Towers', 'Kanab', 'Horseshoe Bend']
    }
  },

  customBuilder: {
    enabled: false
  },

  checklist: {
    eyebrow: '05 / 出发前检查清单',
    titleHtml: '出发前检查清单',
    sub: '点击卡片可以打钩，勾选状态保存在当前浏览器里。',
    items: [
      { id: 'shoes-spikes', title: '准备防水防滑徒步鞋 + 简易冰爪鞋套', desc: '不用重装登山靴，防水鞋 + $20 橡胶冰爪应付布莱斯薄冰（忘带可在门外 Ruby\'s Inn 租）。', html: '准备<b>防水防滑徒步鞋</b>（耐脏）+ <b>简易冰爪鞋套（Yaktrax/Microspikes）</b>应付布莱斯观景台薄冰；忘带的话，布莱斯门外 <b>Ruby\'s Inn</b> 可租冰爪、游客中心也有卖。' },
      { id: 'np-pass', title: '核对 2026 NPS 居民/非居民年卡并带实体卡现金', desc: '美国居民买 $80 年卡可免整车人在 Bryce/Zion 的 $100/人非居民附加费；州立公园与备选马蹄湾备好实体卡。', html: '2026 年起 NPS 年卡分美国居民 <b>$80</b>（凭美国驾照/州ID/绿卡/美国护照）和非居民 <b>$250</b>；车上有 1 位美国居民买 $80 年卡即可免整车门票及 Bryce/Zion 非居民 $100/人附加费。另带<b>实体信用卡和少量现金</b>（如临时去马蹄湾，停车 $10 不支持手机感应支付）。' },
      { id: 'offline-apps', title: '下载离线地图 + UDOT Traffic + NPS App', desc: '哥布林谷、红峡谷和公园里很多地方没信号，每天出发前查 UDOT 与 NPS 实时路况。', html: 'Google Maps 提前下好 <b>Southern Utah + Moab + Page</b> 离线地图，装好 <b>UDOT Traffic</b>（查雪况与摄像头）和 <b>NPS App</b>（查拱门/布莱斯/锡安实时通告）。' },
      { id: 'xmas-food', title: '备好随车干粮、充足饮用水与加油节点', desc: 'Salina 往东 104 英里无加油站；12/26 简餐与 12/28 车上午饭提前备齐最省时间。', html: '出发前买好路上干粮和饮用水（每人至少 2 升/天）：I-70 <b>Salina 到 Green River 有 104 英里无沿线补给</b>，12/28 走哥布林谷车上吃午饭、拱门步道口无饮水，提前备齐最省心。' }
    ],
    sourceBarLabel: '实时查路况与公园规则',
    sources: [
      { label: 'UDOT 犹他实时路况与摄像头 ↗', url: 'https://www.udottraffic.utah.gov/' },
      { label: 'NPS 拱门实时通告 ↗', url: 'https://www.nps.gov/arch/planyourvisit/conditions.htm' },
      { label: 'NPS 布莱斯冬季路况与宠物规则 ↗', url: 'https://www.nps.gov/brca/planyourvisit/pets.htm' },
      { label: 'NPS 锡安圣诞接驳车与宠物规则 ↗', url: 'https://www.nps.gov/zion/planyourvisit/pets.htm' }
    ]
  },

  mobile: {
    regions: [
      { id: 'all', label: '全部景点' },
      { id: 'moab', label: 'Moab 段' },
      { id: 'transit', label: '转移日' },
      { id: 'kanab', label: 'Kanab 段' }
    ],
    vaultTitle: '常用公共地址速查',
    vaultHint: '仅列公园与公共枢纽，点一下复制或导航',
    vaultItems: [
      { label: 'LAS 机场租车中心', value: 'Harry Reid Rent-A-Car Center, Las Vegas, NV', sub: '取/还车公共枢纽 · 乘免费接驳巴士往返航站楼', navQuery: 'Harry Reid Rent-A-Car Center, Las Vegas, NV' },
      { label: 'Moab 镇中心主街', value: 'Main St, Moab, UT 84532', sub: '距拱门南门 10 分钟 · 餐饮、超市与加油站集中区', navQuery: 'Downtown Moab, Main St, Moab, UT' },
      { label: '拱门国家公园游客中心', value: 'Arches National Park Visitor Center, Moab, UT', sub: '🚫 步道与观景台禁带狗 · 10:00 出发主力 3.5h', navQuery: 'Arches National Park Visitor Center, Moab, UT' },
      { label: 'Kanab 镇中心', value: 'Center St, Kanab, UT 84741', sub: '布莱斯 / 沙丘 / 蘑菇石林 / 锡安中转基地', navQuery: 'Downtown Kanab, Center St, Kanab, UT' },
      { label: '布莱斯 Sunset Point', value: 'Sunset Point, Bryce Canyon National Park, UT', sub: '🐾 柏油 Rim 边道可带狗 · 门外 Ruby\'s Inn 有热食与租冰爪', navQuery: 'Sunset Point, Bryce Canyon National Park, UT' },
      { label: '锡安国家公园游客中心', value: '1 Zion Park Blvd, Springdale, UT 84767', sub: '🐾 旁侧 Pa\'rus 可带狗 · 11:20 抵达碰空位运气，满位直接走', navQuery: 'Zion Canyon Visitor Center, Springdale, UT' }
    ],
    progressTitle: '行程进度',
    progressHint: '完成一项点一下打钩',
    progressSteps: [
      { id: 'u2', name: 'Las Vegas 取车 → Salina 加油 → Moab', target: 'Day 1 · 472 mi' },
      { id: 'u3', name: '10:00 出发拱门 3.5h（🚫）+ 死马点日落（🐾）', target: 'Day 2 · Moab' },
      { id: 'u4', name: '10:00 恢复日：UT-279 前段 + UT-128（🐾）', target: 'Day 3 · Moab' },
      { id: 'u5', name: '10:00 准时走哥布林谷 60m（🐾）→ Kanab', target: 'Day 4 · 392 mi' },
      { id: 'u6', name: '10:00 红峡谷短停 + 布莱斯 Rim 3h（🐾）', target: 'Day 5 · Kanab' },
      { id: 'u7', name: '10:00 粉红沙丘 + 蘑菇石林（🐾 · 跳过马蹄湾）', target: 'Day 6 · 131 mi' },
      { id: 'u8', name: '10:00 锡安东线隧道（Pa\'rus 看车位）回 Vegas', target: 'Day 7 · 返程' }
    ],
    checklistTitle: '出发检查',
    checklistHint: '与桌面版同步',
    stepActionRules: [
      {
        match: '飞抵',
        nav: 'Harry Reid International Airport, Las Vegas, NV',
        tips: [
          ['抵达休整', '落地后顺手在超市备好次日长途饮用水和干粮，早点休息保证司机睡眠。']
        ]
      },
      {
        match: '行前采购',
        nav: "Smith's Food and Drug, Las Vegas, NV",
        tips: [
          ['提前买好水粮', '前一天晚上把水、零食和次日午餐干粮买齐，第二天取完车就能直接上 I-15。']
        ]
      },
      {
        match: 'LAS 机场租车中心',
        nav: 'Harry Reid Rent-A-Car Center, Las Vegas, NV',
        tips: [
          ['取车检查', '核对四驱、胎纹、防冻玻璃水与备胎后尽快出发；今天 472 英里加 1 小时时差，每 1.5-2 小时下车活动一下。']
        ]
      },
      {
        match: 'I-15 N',
        nav: 'St. George, UT',
        tips: [
          ['直接上高速', '满油直接北上 I-15，不在 Vegas 超市耗时间；Salina 之前记得先查一次 UDOT 中部山区降雪实况。']
        ]
      },
      {
        match: 'Virgin River Gorge',
        nav: 'Salina, UT',
        tips: [
          ['时区与 Salina 必加油', '进犹他时钟快 1 小时；St. George 或 Cedar City 休整 15-20 分钟。转上 I-70 前务必在 Salina 加满油（往东到 Green River 约 104 英里无沿线补给）。']
        ]
      },
      {
        match: '从 Moab 退房出发',
        nav: 'Goblin Valley State Park, UT',
        tips: [
          ['10:00 准时出发与 10:30 止损线', '走哥布林谷实测约 392 mi / 6.5h，10:00 准时出门且严控 60 分钟（车上吃午饭），约 17:45-18:00 到 Kanab；若拖到 10:30 后或 I-70 积雪，直接取消哥布林谷走主干道直达（约 15:45 天亮到）。']
        ]
      },
      {
        match: '抵达 Moab 镇中心',
        nav: 'Downtown Moab, Main St, Moab, UT',
        tips: [
          ['假日餐饮提醒', 'Moab 12/25 日落 17:02，末段高速注意控速；圣诞节不少餐馆可能歇业或提前打烊，提前确认晚饭去处。']
        ]
      },
      {
        match: 'Arches NP',
        nav: 'Arches National Park Visitor Center, Moab, UT',
        guideId: 'arches-np'
      },
      {
        match: '回 Moab 镇上吃热午饭',
        nav: 'Downtown Moab, Main St, Moab, UT',
        tips: [
          ['午间快吃不磨蹭', '10:00 出发时间紧凑，午饭控制在 50 分钟内（或直接车上吃三明治往 UT-313 开），14:50 出发死马点刚好 15:35 到现场看日落。']
        ]
      },
      {
        match: 'Dead Horse Point',
        nav: 'Dead Horse Point State Park, Moab, UT',
        guideId: 'dead-horse-point'
      },
      {
        match: 'UT-279 Potash Road',
        nav: 'Potash Road Petroglyphs, UT-279, Moab, UT',
        guideId: 'moab-river-byways'
      },
      {
        match: '回 Moab 镇上吃午饭休整',
        nav: 'Downtown Moab, Main St, Moab, UT',
        tips: [
          ['轻度恢复日', '10:00 出发看完 UT-279 前 6 英里精华即可回镇吃午饭，等 13:30 下午回暖再去今天的重点 UT-128 河谷。']
        ]
      },
      {
        match: 'UT-128 上科罗拉多河公路',
        nav: 'Fisher Towers Trailhead, UT-128, Moab, UT',
        guideId: 'moab-river-byways'
      },
      {
        match: '16:00 · 补给早休',
        nav: 'Downtown Moab, Main St, Moab, UT',
        tips: [
          ['加满油备干粮', '趁天亮回镇加满油、买齐明天车上午饭干粮和水，保证明天 10:00 准时退房出发。']
        ]
      },
      {
        match: 'Goblin Valley',
        nav: 'Goblin Valley State Park, UT',
        guideId: 'goblin-valley'
      },
      {
        match: 'Capitol Reef NP',
        nav: 'Capitol Reef National Park Visitor Center, Torrey, UT',
        guideId: 'capitol-reef'
      },
      {
        match: 'Kanab 镇中心',
        nav: 'Downtown Kanab, Center St, Kanab, UT',
        tips: [
          ['镇上补给方便', 'Kanab 镇中心餐馆和超市都很集中，未来 3 晚以这里为基地，不用每天换住宿。']
        ]
      },
      {
        match: 'Red Canyon',
        nav: 'Red Canyon Visitor Center, UT-12, Panguitch, UT',
        tips: [
          ['🐾 免费 · 仅短停 15m', '在去布莱斯的 UT-12 公路上（海拔约 7,100 ft），穿红岩隧道并在路边拍几张照即可，不走步道耗精力，把体力留给布莱斯。'],
          ['冬季路况与洗手间', '红岩隧道内外温差大，背阴路面常有暗冰注意控速；游客中心和洗手间冬季关闭。']
        ]
      },
      {
        match: 'Bryce Canyon NP',
        nav: 'Sunset Point, Bryce Canyon National Park, UT',
        guideId: 'bryce-canyon'
      },
      {
        match: "Ruby's Inn",
        nav: "Best Western Plus Ruby's Inn, Bryce Canyon City, UT",
        tips: [
          ['热饭与租冰爪', '园内 Bryce Canyon Lodge 冬季关闭，公园门外 Ruby\'s Inn 有热饭，旁边的 Winter Adventure Center 也可租冰爪。'],
          ['15:45 前下山', '高原日落后融雪易结暗冰，最晚 15:45 下山直接回 Kanab（Belly of the Dragon 与 Natural Bridge 默认跳过）。']
        ]
      },
      {
        match: 'Coral Pink Sand Dunes',
        nav: 'Coral Pink Sand Dunes State Park, Kanab, UT',
        guideId: 'coral-pink-dunes'
      },
      {
        match: '回 Kanab 镇上吃午饭',
        nav: 'Downtown Kanab, Center St, Kanab, UT',
        tips: [
          ['从容节奏', '今天默认跳过马蹄湾，午饭吃完 13:30 向东去蘑菇石林即可，16:15 前就能回 Kanab 休息。']
        ]
      },
      {
        match: 'Toadstool Hoodoos',
        nav: 'Toadstool Hoodoos Trailhead, US-89, Kanab, UT',
        guideId: 'toadstool-hoodoos'
      },
      {
        match: '灵活备选',
        nav: 'Horseshoe Bend Parking, 1001 Page Pkwy, Page, AZ',
        guideId: 'horseshoe-bend'
      },
      {
        match: 'Horseshoe Bend',
        nav: 'Horseshoe Bend Parking, 1001 Page Pkwy, Page, AZ',
        guideId: 'horseshoe-bend'
      },
      {
        match: 'Checkerboard Mesa',
        nav: 'Checkerboard Mesa, Zion National Park, UT',
        guideId: 'zion-np'
      },
      {
        match: "Pa'rus Trail",
        nav: 'Zion Canyon Visitor Center, Springdale, UT',
        guideId: 'zion-np'
      },
      {
        match: 'Las Vegas Strip 附近住宿',
        nav: 'Las Vegas Strip, Las Vegas, NV',
        tips: [
          ['午休与跨年夜交通', '先留 2 小时午睡洗澡回血再出门；跨年夜 Strip 傍晚起封路限行，晚间出行优先乘 Monorail（连续运营）并预留出站步行和安检时间。']
        ]
      },
      {
        match: '全天 · 休整',
        nav: 'Las Vegas Strip, Las Vegas, NV',
        tips: [
          ['轻松休整日', '跑完 7 天公路加跨年熬夜，睡到自然醒自由安排，Strip 出行优先乘 Monorail。']
        ]
      },
      {
        match: '上午 · 退房补油',
        nav: 'Harry Reid Rent-A-Car Center, Las Vegas, NV',
        tips: [
          ['还车前加满油', '退房吃完午饭，在距租车中心 3 英里内把油加满，检查行李和车内物品不遗漏。']
        ]
      },
      {
        match: 'LAS Rental Car Center',
        nav: 'Harry Reid Rent-A-Car Center, Las Vegas, NV',
        tips: [
          ['提前还车', '还车后要坐 10-15 分钟接驳巴士回航站楼再办值机安检，建议至少提前 2.5 小时到达。']
        ]
      },
      {
        match: '回 Moab 吃',
        nav: 'Downtown Moab, Main St, Moab, UT',
        tips: [
          ['镇上吃饭', 'Moab 主街餐馆多（Moab Brewery、Pasta Jay\'s 等），吃完早点回住宿休息。']
        ]
      },
      {
        match: '回 Kanab 吃',
        nav: 'Downtown Kanab, Center St, Kanab, UT',
        tips: [
          ['镇上吃热饭', '布莱斯山上冷，回 Kanab 镇上 Rocking V Cafe、Sego、Wild Thyme 等餐馆吃顿热饭。']
        ]
      },
      {
        match: 'Springdale',
        nav: 'Las Vegas, NV',
        tips: [
          ['时区慢回 1 小时', '最迟 12:15-12:30 MST 从 Springdale 出园走 UT-9 → I-15 S 回 Vegas（纯开车约 2.5 小时，过州界时钟慢回 1 小时，约 13:30-14:00 PST 抵达，仍够午休）。']
        ]
      }
    ],
    offlineTip: {
      title: '进无信号区前先加载一次',
      body: 'Moab 河谷、哥布林谷、布莱斯和锡安内很多地方没信号。出发前在 Wi-Fi 下打开一次本页（或添加到主屏幕），没网也能看行程、带狗标注和景点说明。',
      links: [
        { label: 'UDOT 实时雪况 ↗', url: 'https://www.udottraffic.utah.gov/' },
        { label: 'NPS 公园通告 ↗', url: 'https://www.nps.gov/state/ut/index.htm' }
      ]
    }
  },

  guides: {
    'arches-np': {
      id: 'arches-np',
      title: '拱门国家公园',
      subtitle: 'Arches National Park',
      kicker: '🚫 步道与观景台禁带狗 · 2,000+ 座天然石拱 · 18 英里柏油主路',
      photo: 'assets/arches-winter.jpg',
      caption: '拱门国家公园 · 冬季红砂岩与远处 La Sal 雪山',
      navQuery: 'Arches National Park Visitor Center, Moab, UT',
      copyAddress: 'Arches National Park, Moab, UT 84532',
      summary: '全世界天然砂岩拱门最密集的公园，18 英里柏油主路串起了 Park Avenue、平衡石、窗户区、双拱门、Sand Dune Arch 和天际线拱门。12 月不用预约入园时段，游客比旺季少很多。',
      teaser: '平路打卡顺序、冬季水与雪况提醒、盐床成因',
      factsStrip: [
        ['宠物权限', '🚫 不可带狗（仅公路/车场）'],
        ['游客中心', '12/25 闭馆 · 12/26 8:30-16:30'],
        ['门票与时长', '$30或年卡 · 建议 3.5h (10:00-13:45)']
      ],
      quickTips: [
        ['🚫 宠物权限', '全园所有步道与观景台均禁止带狗（即使柏油短道也不允许，仅限柏油公路和停车场内）。'],
        ['入园先看雪况并备水', '游客中心 12/25 圣诞节闭馆、12/26 08:30-16:30 开放。先停游客中心看当天步道实拍雪况照片再决定走哪条，同时灌满水（园内步道口均无饮用水，每人至少带 2 升水）。'],
        ['10:00 出发的优先级分配', '宁可舍弃最北端小点，也要把核心时间给到巨型拱门：主力看 The Windows（35-45m）+ Double Arch（30-40m，同停车区），沿路顺停 Park Avenue（15m）、Balanced Rock（15-20m）、Sand Dune Arch（25-30m）；13:45 出园后快吃简餐，14:50 出发死马点刚好赶日落。'],
        ['精致拱门避坑', 'Delicate Arch 步道（往返 3 mi/+538 ft）末段窄岩架冬季常结冰、雪后易盖住路标，本次不走；若 12/26 遇雪清路或天气不好，可直接与 12/27 河谷公路对调。']
      ],
      sections: [
        {
          tag: '地质',
          heading: '两千多座天然石拱是怎么形成的？',
          body: '三亿年前这里是浅海，干涸后留下数千英尺厚的地下盐层，上面压着厚红色砂岩。底层盐床受压缓慢向上拱起，把表层砂岩撑裂成一排排平行薄岩墙（Fins）。经过几百万年冬季冻融循环，雨水钻进岩缝结冰膨胀，把薄岩墙中间一块块撑塌，就留下这些天然石拱。'
        },
        {
          tag: '路线',
          heading: '为什么 The Windows 和 Double Arch 性价比最高？',
          body: 'The Windows Section 是园内拱门最集中的区域：同一个停车场出发，一边是平缓环线串起 North Window、South Window 和 Turret Arch，马路对面平走 10 分钟就是两座巨型石拱共用底座的 Double Arch，全程没陡坡。'
        }
      ],
      funFacts: [
        {
          tag: '地理',
          title: '官方计入名录的拱门，洞口必须宽过 3 英尺',
          body: '园内目前已登记超过 2,000 座拱门，而且一直在缓慢风化：2008 年 Wall Arch 在夜里自然坍塌，2024 年鲍威尔湖的双拱门也塌了。'
        },
        {
          tag: '电影',
          title: '《夺宝奇兵 3》开场骑马戏在这里实拍',
          body: '1989 年《印第安纳·琼斯与圣战奇兵》开头少年琼斯在双拱门（Double Arch）下骑马逃跑的镜头就在这里拍的。'
        },
        {
          tag: '门票',
          title: '2026 免分时预约，但注意居民/非居民年卡新规',
          body: '2026 年全年免分时入园预约；同时 2026 年起年卡分美国居民 $80 与非居民 $250，车上有 1 位美国居民买 $80 年卡就能覆盖整车人，并免掉后面 Bryce 和 Zion 的 $100/人非居民附加费（Arches 本身不收附加费）。'
        }
      ]
    },

    'dead-horse-point': {
      id: 'dead-horse-point',
      title: '死马点州立公园',
      subtitle: 'Dead Horse Point State Park',
      kicker: '犹他州立公园 · 🐾 户外与步道可带狗 · 科罗拉多河大回弯',
      photo: 'assets/dead-horse-point.jpg',
      caption: '死马点 · 2,000 英尺高台看科罗拉多河回弯',
      navQuery: 'Dead Horse Point State Park, Moab, UT',
      copyAddress: 'Dead Horse Point State Park, UT-313, Moab, UT 84532',
      summary: '离拱门 40 分钟、就在峡谷地国家公园旁边的州立公园。视野不输大峡谷，所有步道和悬崖观景台都允许牵绳带狗（建筑内除外），很适合下午来看 75-85 分钟峡谷和 17:03 日落。',
      teaser: '2,000 英尺河弯、75-85m 节奏与峡谷底蓝绿色盐池',
      factsStrip: [
        ['宠物权限', '🐾 户外与步道可带（6 ft 绳）'],
        ['门票费用', '$20/车（2 天有效 · 州立公园）'],
        ['建议停留', '现场 75-85m · 17:03 日落']
      ],
      quickTips: [
        ['🐾 带狗走法与停留时长', '14:50 从 Moab 出发，约 15:35 抵达终点 Dead Horse Point Overlook 停车场：走约 200 英尺（60 米）柏油无障碍平路就是带护栏的主观景台，看河弯拍照 + 沿两侧崖顶短走 + 等日落光线，现场 75-85 分钟正好不枯坐（游客中心建筑内不可带宠入内）。'],
        ['防风保暖与阴天取舍', '台地海拔近 1,800 米且无遮挡，下午 3 点约 7°C、5 点降到 3°C，带齐帽子、防风羽绒服和手套；如果云层遮挡没有夕阳或风太冷，不必硬撑到 17:03（也可挪到晴朗的 12/27 下午补看）。'],
        ['无人机与避坑', '11-2 月园内允许飞无人机但需买 $10/天许可，且主观景台全年禁飞；从观景台往下能看到悬崖盘山土路 Shafer Trail（在隔壁峡谷地界内），冬季易结冰打滑，绝不开下去。']
      ],
      sections: [
        {
          tag: '传说',
          heading: '为什么叫“死马点”？',
          body: '这座高台像伸入峡谷的半岛，最窄处（The Neck）只有大约 30 码宽，三面是两千英尺垂直悬崖。19 世纪牛仔把这里当天然围栏，赶野马进来后用树枝堵住窄口。传说有一次牛仔挑完好马后忘了拆围栏，留下的野马被困在没水的台地上渴死，地名由此而来。'
        },
        {
          tag: '地理',
          heading: '河谷底下蓝绿色的方格池子是什么？',
          body: '往东南方向看，峡谷底有一片亮蓝绿色方格。那不是湖，是 Intrepid Potash 的钾盐蒸发池：工厂把地下含钾盐水抽到地表，染成蓝色吸收更多太阳热量加速蒸发，用来提取钾肥。'
        }
      ],
      funFacts: [
        {
          tag: '电影',
          title: '《末路狂花》结局和《西部世界》都在这附近取景',
          body: '《末路狂花》最后飞车坠崖镜头（剧情设定在大峡谷）、《碟中谍 2》开头攀岩戏和美剧《西部世界》不少高台镜头都在死马点周边拍的。'
        },
        {
          tag: '宠物',
          title: '犹他州立公园户外大多允许带狗',
          body: '不像国家公园步道普遍禁宠，犹他州多数州立公园（死马点、哥布林谷、珊瑚粉红沙丘等）的户外和步道都允许 6 英尺牵绳宠物进入。'
        }
      ]
    },

    'moab-river-byways': {
      id: 'moab-river-byways',
      title: '科罗拉多河两条公路',
      subtitle: 'UT-279 Potash Road & UT-128 Riverway',
      kicker: '12/27 轻度恢复日 · 🐾 全线可带狗 · UT-279 前段 + UT-128 河谷',
      photo: 'assets/ut128-colorado-river.jpg',
      caption: 'UT-128 科罗拉多河公路与 Fisher Towers',
      navQuery: 'Fisher Towers Trailhead, UT-128, Moab, UT',
      copyAddress: 'UT-128 Scenic Byway, Moab, UT 84532',
      summary: '作为 Moab 轻度恢复日：10:00 从容出门，上午精选 UT-279 前 6 英里看原住民岩画和恐龙脚印，下午把重点放在更开阔的 UT-128 和 Fisher Towers，免费、全线可带狗，16:00 前回镇补给休息。',
      teaser: '前 6 mi 精华、Fisher Towers 路况与 Canyonlands 可选升级',
      factsStrip: [
        ['宠物权限', '🐾 全线河岸与停靠点可带狗'],
        ['门票费用', '免费（BLM 公共土地与公路）'],
        ['节奏安排', '10:00 出门 · 16:00 前回镇休整']
      ],
      quickTips: [
        ['上午 UT-279（精选前 6 英里，共 1.5-1.75h）', '10:00 从容出门，UT-279 精华集中在前 6 英里：先停路边看岩画（10-15m），再到 6 英里处 Poison Spider 停车场短走 0.2 mi 小土坡看恐龙脚印（约 20m，路滑可跳过）；有兴致再开到 13.5 英里看路边 Jug Handle Arch 即可掉头，不必硬开到 17 英里铺装尽头，绝不进后段 Shafer 越野土路。全线无信号无补给，带好水。'],
        ['下午 UT-128 与 Fisher Towers（今日重点 2-2.5h）', '下午回暖后走 UT-128 往东北开（左侧河水、右侧红岩绝壁），路过 Castle Valley。21 英里处拐进 Fisher Towers 停车区有 2 英里搓板碎石路且带陡坡：干天可开进去在停车场平地拍（不走含铁梯且冬季易结冰的 4.4 mi 完整步道）；雨雪湿滑则留在 UT-128 柏油路上，到 25 英里标观景点远拍。'],
        ['趁天亮返程与可选升级', 'UT-128 后半段无路灯，建议 16:00 前回 Moab 加满油、买齐明天车上的午饭干粮并早休；如果前两天精力特别充沛且愿意轮流看狗，上午也可用 Canyonlands Island in the Sky 柏油观景台替代 UT-279（但非必选，留出恢复日更利于后半程）。']
      ],
      sections: [
        {
          tag: '历史',
          heading: 'UT-279 岩壁上的岩画和恐龙脚印',
          body: '岩壁上的大角羊、熊爪和人形图案，是约 1,000 至 2,000 年前古普韦布洛人和弗里蒙特原住民用硬石凿出来的。6 英里处 Poison Spider 停车场旁的巨石表面，还有约 1.9 亿年前侏罗纪早期食肉恐龙留在古河滩泥地里的三趾脚印化石。'
        },
        {
          tag: '地质',
          heading: 'UT-128 与 Fisher Towers',
          body: '科罗拉多河切穿了数百米厚的 Wingate 砂岩层，让公路一侧贴河水、一侧贴垂直红岩壁。远处的 Fisher Towers 是泥岩和砂岩交错风化出的细长石塔，表面盖着深褐红色泥浆硬壳，颜色比拱门更深。'
        }
      ],
      funFacts: [
        {
          tag: '电影',
          title: '西部片老取景地',
          body: '从 1950 年代约翰·韦恩的《Rio Grande》到近代《独行侠》和《西部世界》，Castle Valley 和 UT-128 河岸反复出现在好莱坞镜头里。'
        },
        {
          tag: '冬季路况',
          title: '下雪天最稳的 Moab 备选',
          body: '因为海拔只有约 1,200 米且沿河走，周边高台地下雪结冰时，UT-128 和 UT-279 的柏油主路通常依然干爽好开。'
        }
      ]
    },

    'goblin-valley': {
      id: 'goblin-valley',
      title: '哥布林谷州立公园',
      subtitle: 'Goblin Valley State Park',
      kicker: '12/28 转移日主推 · 🐾 户外与谷底可带狗 · 蘑菇石柱沙谷',
      photo: 'assets/goblin-valley.jpg',
      caption: '哥布林谷 · 天然蘑菇形红砂岩柱',
      navQuery: 'Goblin Valley State Park, UT',
      copyAddress: 'Goblin Valley Rd, Green River, UT 84525',
      summary: '在 I-70 南侧荒漠里的州立公园：冬天人极少，没有固定栏杆，从观景台走约 50 级台阶下到沙谷，就能牵狗在几千根蘑菇形红砂岩柱间近距离穿行拍照。',
      teaser: '10:00 准时出发严控 60m、392 mi 里程余量与 10:30 止损线',
      factsStrip: [
        ['宠物权限', '🐾 户外与谷底可带狗（6 ft 绳）'],
        ['门票费用', '$20/车（2 天有效 · 州立公园）'],
        ['建议停留', '严控 60 分钟（12:45 必撤离）']
      ],
      quickTips: [
        ['下谷台阶与 60 分钟玩法', '停主停车场 Observation Point 后一定要走约 50 级台阶下到 Valley 1 蘑菇石柱群间近距离穿行互动（只在上面俯瞰反而浪费了这个景点），11:45-12:45 集中逛 60 分钟，12:45 准时上路；谷底沙石略有起伏，穿防滑鞋。'],
        ['狗爪与车上午饭', '石头缝隙背阴处可能有结冰小水洼，小心薄冰渣划伤狗爪；园内无餐饮，出发前在 Moab 买好午饭干粮和水，直接在车上吃不浪费时间。深处的 Goblin\'s Lair 洞穴需要爬碎石坡，跳过即可。'],
        ['12/28 实际里程与 10:30 止损线', 'Moab 到哥布林谷约 101 mi / 1.7h，玩完回 I-70 → Salina → US-89 到 Kanab 约 291 mi / 4.7h，全天实测约 392 mi / 纯开车 6.5h。10:00 准时出发约 17:45-18:00 到 Kanab（日落 17:21，最后 20-30 分钟天黑留意鹿群）；若拖到 10:30 后出门或 I-70 积雪，直接跳过哥布林谷走主干道直达（约 15:45 天亮到）。']
      ],
      sections: [
        {
          tag: '地质',
          heading: '石头为什么都长成蘑菇状？',
          body: '大约 1.7 亿年前侏罗纪时期这里是潮汐泥滩，堆积出软硬交替的 Entrada 砂岩层。顶部的硬砂岩像帽子一样保护下面松软的粉砂岩底座；风沙和雨水不断掏空底部，留下圆润顶部，就形成了上万个石蘑菇（Hoodoos）。'
        },
        {
          tag: '历史',
          heading: '当年是牛仔找牛时偶然发现的',
          body: '1920 年代末当地牧场主 Arthur Chaffin 找走失的牛群时翻过山脊看到满谷怪石，最初叫它“蘑菇谷（Mushroom Valley）”。1949 年公开照片后出名，1964 年设为犹他州立公园。'
        }
      ],
      funFacts: [
        {
          tag: '电影',
          title: '科幻片外星球取景地',
          body: '1999 年科幻喜剧《银河追缉令（Galaxy Quest）》的外星石头怪兽戏在这里实拍；火星学会（Mars Society）的模拟火星基地也建在附近的 Hanksville 荒漠。'
        },
        {
          tag: '提醒',
          title: '谷底没信号且长得差不多，注意盯住停车亭方向',
          body: '走进石林深处四面都是相似岩柱，手机没信号，边拍边回头确认一下西侧高台上的观景凉亭位置。'
        }
      ]
    },

    'capitol-reef': {
      id: 'capitol-reef',
      title: '穹顶礁国家公园（12/28 二选一）',
      subtitle: 'Capitol Reef National Park',
      kicker: '12/28 晴天二选一 · 🐾 无围栏果园/车场/柏油道可带狗',
      photo: 'assets/ut128-colorado-river.jpg',
      caption: '犹他红岩峡谷与河谷公路',
      navQuery: 'Capitol Reef National Park Visitor Center, Torrey, UT',
      copyAddress: '52 W Headquarters Dr, Torrey, UT 84775',
      summary: '犹他五大国家公园里冬天人最少的一座。12/28 如选穹顶礁，跳过哥布林谷从 Moab 10:00 直奔 UT-24（总计约 330 英里 / 纯开车 5.5 小时），比哥布林谷少开约 62 英里，约 17:15-17:30 到 Kanab。',
      teaser: '路边停靠点、严格禁宠步道清单与 Torrey 冬季餐饮提醒',
      factsStrip: [
        ['宠物权限', '🐾 无围栏果园/车场/柏油道'],
        ['禁宠步道', '🚫 Goosenecks/Sunset/Hickman'],
        ['餐饮提醒', 'Torrey 冬季歇业多 · 带干粮']
      ],
      quickTips: [
        ['🐾 可带狗的顺路点', '沿 UT-24 免费穿行核心区可顺路停：Chimney Rock、Panorama Point（停车场边直接看大景，🐾 可带狗）、Petroglyphs Panels（1,000 年前岩画，带长焦拍细节）；无围栏且未上锁的 Fruita 果园、游客中心到营地小径与柏油公路 50 英尺内均允许牵 6 ft 绳带狗。'],
        ['Scenic Drive 冬季路况', '从游客中心右转刷年卡可开 8 英里柏油 Scenic Drive（看 Fremont River 河谷红壁）；冬季 Capitol Gorge / Grand Wash 等非铺装支线常因雪泥封闭，看到封路牌直接折返。'],
        ['🚫 禁带狗短步道', '网评较多的 Goosenecks Overlook、Sunset Point 和 Hickman Bridge Trail 均严禁带狗（且去 Goosenecks/Sunset 的 1 英里支路为土路，雨雪泥泞时别开进去）。'],
        ['吃饭与出园路线', '圣诞期间 Gifford House 派店和 Torrey 镇上绝大多数餐馆都歇业（常只剩加油站快餐），务必在 Moab 退房前买好午饭干粮；出园后若 Boulder Mountain（UT-12）有雪，直接沿 UT-24 → UT-62 → US-89 S 平路去 Kanab。']
      ],
      sections: [
        {
          tag: '地质',
          heading: '名字里的“穹顶”和“暗礁”指什么？',
          body: '“Capitol”指公园里圆顶白色的纳瓦霍砂岩山峰，外形像美国国会大厦穹顶；“Reef”是早期拓荒者的叫法：绵延近 100 英里的地壳褶皱（水袋褶皱 Waterpocket Fold）像海底暗礁一样挡住马车去路，所以叫“陆地暗礁”。'
        },
        {
          tag: '历史',
          heading: 'Fruita 百年果园',
          body: '1880 年代十户摩门教拓荒家庭在弗里蒙特河谷种下苹果、桃子、梨和核桃树。现在住户已搬走，但公园保留了这些果园。'
        }
      ],
      funFacts: [
        {
          tag: '提醒',
          title: 'Gifford House 水果派冬天不开门',
          body: '攻略里常提的 Gifford House 手工派每年 11 月底至次年 3 月季节性关闭，12 月底路过看看房子就行。'
        }
      ]
    },

    'bryce-canyon': {
      id: 'bryce-canyon',
      title: '布莱斯峡谷国家公园',
      subtitle: 'Bryce Canyon National Park',
      kicker: '海拔 2,400-2,770m · 🐾 Sunset↔Sunrise 柏油道可带狗',
      photo: 'assets/bryce-snow-hoodoos.jpg',
      caption: '布莱斯峡谷 · 冬季白雪和橘红色石林',
      navQuery: 'Sunset Point, Bryce Canyon National Park, UT',
      copyAddress: 'Bryce Canyon National Park, UT 84764',
      summary: '全世界石柱（Hoodoos）最密集的公园，12 月白雪配橘红岩柱和蓝天对比度很高，比夏天更特别。10:00 出发刚好避开早间严寒，正午最暖时段玩 2.5-3 小时，抓两大视角即可。',
      teaser: '两大视角路线、Ruby\'s Inn 租冰爪与热食、防寒与天气对调',
      factsStrip: [
        ['宠物权限', '🐾 日落↔日出点柏油道'],
        ['12 月气温', '早晚 -10°C · 正午约 2-6°C'],
        ['冰爪与热食', '门外 Ruby\'s Inn 可租可吃']
      ],
      quickTips: [
        ['🐾 两大视角最不重复（约 2.5-3h）', '上午 10:00 从 Kanab 出发、红峡谷短停 15 分钟后，11:45 进园抓两个最不同的视角：先停 Sunset Point 牵狗走 Sunset ↔ Sunrise 柏油 Rim Trail（往返 1 英里，45-60m 近看石柱细节），再开车去 Bryce Point（25-35m 俯瞰整个露天剧场大尺度）。Inspiration Point（15-20m，背阴易结冰）视结冰和兴致决定，不往南跑 Natural Bridge。'],
        ['冰爪、结冰段与洗手间', '海拔 2,400-2,770 米，背阴处常有踩实的冰雪（尤其 Inspiration Point 洗手间冬季关闭且有一段背阴冰路，先在游客中心或 Sunset Point 上厕所）。穿防水防滑鞋 + 备冰爪；忘带的话，公园门外 Ruby\'s Inn Winter Adventure Center 可租冰爪，游客中心也卖简易防滑鞋套。'],
        ['保暖、吃饭与不下谷', '早晚常到 -10°C、正午约 2-6°C，羽绒服、帽子、手套、暖宝宝带齐。园内 Bryce Canyon Lodge 与餐厅冬季关闭（General Store 营业不保证），最稳妥是自带干粮或出园去门外 Ruby\'s Inn 吃热饭。下谷步道 Navajo Loop（其中 Wall Street 段冬季常因落石积雪封路）既滑又 🚫 禁带狗，本次不走。'],
        ['下山时间与大雾对调', '太阳落山后高原路面融雪很快结暗冰，建议最晚 15:45 下山直接回 Kanab（Belly of the Dragon 默认跳过）；如果 12/29 遇大雾或降雪看不见石林，直接与 12/30 粉红沙丘整天对调。']
      ],
      sections: [
        {
          tag: '地质',
          heading: '布莱斯不是河冲出来的峡谷，是冻出来的石林',
          body: '布莱斯没有大河，是高原边缘靠“冻融作用（Frost Wedging）”形成的。这里海拔 2,400-2,770 米，一年超过 170 天白天零上融雪、夜里零下结冰：雪水渗进石灰岩裂缝后结冰体积膨胀 9%，一点点把岩壁撑裂成竖直石柱（Hoodoos）。'
        },
        {
          tag: '传说',
          heading: '派尤特原住民的石林传说',
          body: '当地派尤特（Paiute）原住民传说，远古时期这里住着一群贪婪的“传说生物（To-when-an-ung-wa）”，郊狼神发怒把他们全部变成了石头，成了今天的石林。'
        }
      ],
      funFacts: [
        {
          tag: '历史',
          title: '布莱斯老爷子对这里的评价',
          body: '公园以 1875 年在此放牛的苏格兰拓荒者 Ebenezer Bryce 命名。他对这片石林最出名的评价是一句吐槽：“在这地方丢了一头牛，找起来真要命（It\'s a hell of a place to lose a cow）。”'
        },
        {
          tag: '宠物',
          title: '游客中心可以问 Bark Ranger 狗狗护林员徽章',
          body: '布莱斯官方有 B.A.R.K. Ranger 项目（人进游客中心问就行，狗在门外等），遵守 6 英尺牵引绳、清理粪便、不离柏油区就能合规带狗逛。'
        }
      ]
    },

    'coral-pink-dunes': {
      id: 'coral-pink-dunes',
      title: '珊瑚粉红沙丘州立公园',
      subtitle: 'Coral Pink Sand Dunes State Park',
      kicker: 'Kanab 西南 25 分钟 · 🐾 户外与沙丘可带狗 · 橙粉色沙丘',
      photo: 'assets/coral-pink-dunes.jpg',
      caption: '珊瑚粉红沙丘 · 冬季沙丘与远山',
      navQuery: 'Coral Pink Sand Dunes State Park, Kanab, UT',
      copyAddress: '12500 Sand Dune Rd, Kanab, UT 84741',
      summary: '科罗拉多高原上唯一一片大型活沙丘，和前后红岩峡谷完全不同、辨识度极高。离 Kanab 25 分钟柏油路，户外与沙丘允许牵绳带狗（建筑内除外），冬天沙子凉爽不烫脚。',
      teaser: '55-65m 玩法节奏、粉红沙成因与特有虎甲虫',
      factsStrip: [
        ['宠物权限', '🐾 户外与沙丘可带狗（6 ft 绳）'],
        ['门票费用', '$15/车（州立公园）'],
        ['建议停留', '55 - 65 分钟（距 Kanab 25m）']
      ],
      quickTips: [
        ['🐾 带狗走法与 1 小时节奏', '10:00 从 Kanab 出发，如果不滑沙也不租 ATV，现场 55-65 分钟最舒服：木栈道观景（5-10m）→ 往右侧非 ATV 徒步保护区走进沙丘拍照玩沙（35-45m，沙地走路偏费腿，随时折返）→ 返回清理鞋子（10m）；建筑内禁宠。冬天早晨沙面可能冻硬结壳且边缘较锐，注意保护狗爪。'],
        ['防风防沙', '海拔约 6,000 英尺（1,800 米），遇大风天缩短停留避免深入沙丘，穿防风外套、手机相机注意防细沙。'],
        ['轻松衔接下午', '11:30 离开回 Kanab 吃午饭休息，13:30 从容向东去 Toadstool Hoodoos（今天默认跳过马蹄湾，16:15 前回镇休整）。']
      ],
      sections: [
        {
          tag: '地质',
          heading: '粉红沙丘是怎么堆出来的？',
          body: '沙粒来自 1.9 亿年前的纳瓦霍红砂岩风化。西南风穿过附近两座山之间的狭窄山口时风速加快（文丘里效应），卷起红砂冲进盆地；出山口后风速骤降，沙粒沉降，经过 1 万到 1.5 万年堆出了 3,730 英亩的橙粉色沙丘。'
        },
        {
          tag: '生态',
          heading: '沙丘里独有的珊瑚粉虎甲虫',
          body: '这里生活着地球上仅此一处的物种“珊瑚粉沙丘虎甲虫（Coral Pink Tiger Beetle）”，公园专门划出了禁止沙滩车（ATV）进入的保护区，适合安静散步。'
        }
      ],
      funFacts: [
        {
          tag: '季节',
          title: '冬天来比夏天舒服得多',
          body: '夏天正午沙面温度能超过 60°C，狗狗根本没法下爪；12 月底气温凉爽、人少，刚下过小雪时还能看到雪和粉红沙混在一起。'
        }
      ]
    },

    'toadstool-hoodoos': {
      id: 'toadstool-hoodoos',
      title: '蘑菇石林',
      subtitle: 'Toadstool Hoodoos · Grand Staircase-Escalante',
      kicker: 'US-89 东线 · 🐾 免费可带狗 · 干河床缓坡看红顶白柱蘑菇石',
      photo: 'assets/goblin-valley.jpg',
      caption: '大阶梯国家纪念区 · 蘑菇形砂岩柱',
      navQuery: 'Toadstool Hoodoos Trailhead, US-89, Kanab, UT',
      copyAddress: 'US-89 Milepost 19, Kanab, UT 84741',
      summary: 'Kanab 东侧 45 分钟车程的免费小景点：往返 1.5-1.6 英里沿干河床缓坡、允许牵绳带狗，12 月人极少，现场 75-90 分钟轻松逛完，16:15 前回到 Kanab 休息。',
      teaser: '75-90m 节奏、松散砂岩防泥防滑与地质成因',
      factsStrip: [
        ['宠物权限', '🐾 全程可牵绳带狗'],
        ['难度与耗时', '缓坡 1.5-1.6 mi 往返 · 75-90m'],
        ['时间节点', '13:30 出发 · 16:15 前回 Kanab']
      ],
      quickTips: [
        ['🐾 看准入口与节奏', '在 US-89 上距 Kanab 东侧约 45 分钟，停车场入口较小、开到眼前才看清牌子，提前开离线 Google Maps 盯住转弯口。13:30 从 Kanab 出发，14:15-15:30 逛完原路返回，16:15 前回镇休整，彻底避开夜路。'],
        ['雨雪后防滑防泥与取舍', '沿干河床走约 20-25 分钟有轻微起伏，路面是松散砂岩碎石，雨雪后容易湿滑粘泥，穿耐脏防水防滑鞋；如果泥太深，或者前两天已经看腻了石柱，可以直接跳过回镇休息，或改在中午去 Page 看大坝/白天马蹄湾。'],
        ['有多余时间', '走到主蘑菇石后往左手边白色岩壁多走 5 分钟，后面还有一片白红岩柱群，通常没人。']
      ],
      sections: [
        {
          tag: '地质',
          heading: '为什么顶上是深红帽子、底下是白柱子？',
          body: '顶部深棕红色巨石是 1 亿年前的白垩纪达科他砂岩（Dakota Sandstone），质地很硬；下面白色柱身是松软的侏罗纪砂岩。几百万年雨水冲走了周围软岩，只有被硬石帽罩住正下方的白岩柱留了下来，形成头重脚轻的蘑菇形状。'
        }
      ],
      funFacts: [
        {
          tag: '实用',
          title: '免费免预约，只有简易旱厕',
          body: '这里属于大阶梯-埃斯卡兰特国家纪念区（BLM），没有售票亭，入口只有两个简易旱厕，但路程短、好停车。'
        }
      ]
    },

    'horseshoe-bend': {
      id: 'horseshoe-bend',
      title: '马蹄湾（可选备选 · 默认跳过）',
      subtitle: 'Horseshoe Bend · Page, Arizona',
      kicker: '12/30 默认跳过 · 🐾 全程可带狗 · 仅作布莱斯封路或蘑菇石泥泞备选',
      photo: 'assets/horseshoe-bend.jpg',
      caption: '马蹄湾 · 科罗拉多河回弯',
      navQuery: 'Horseshoe Bend Parking, Page, AZ',
      copyAddress: '1001 Page Pkwy, Page, AZ 86040',
      summary: '12/26 死马点已看过科罗拉多河峡谷大回弯，为省去 63 英里往返、2.4 km 步行和天黑返程，12/30 默认跳过马蹄湾。保留本页方便 12/29 布莱斯封路或 12/30 蘑菇石林泥泞时改走白天 Page 备选。',
      teaser: '默认跳过原因、白天备选建议、实体卡缴费与河水变绿原因',
      factsStrip: [
        ['行程状态', '默认跳过 · 仅作灵活备选'],
        ['宠物权限', '🐾 步道与观景台可带狗（6 ft 绳）'],
        ['停车缴费', '$10/车（实体卡/现金 · 往返 1.5 mi）']
      ],
      quickTips: [
        ['什么时候启用这个备选', '如果 12/29 布莱斯持续封路，或者 12/30 大家看腻了石柱、蘑菇石林泥泞，可以上午逛完粉红沙丘后直接开去 Page 看白天马蹄湾（不等日落），天黑前返回 Kanab，避免夜间驾驶。'],
        ['缴费与关门规则', '停车场由 Page 市政府管理，不通用国家公园年卡，收费 $10/车（须实体卡或现金，不支持手机感应支付，且严禁在 US-89 路边违停）。如临时想看日落，12/30 日落约 17:18 MST、日落后约 20 分钟关门，须 16:00 前进场并带手电。'],
        ['安全与拍照', '只有停车场有洗手间、步道沿途无厕所也无路灯；主观景平台有护栏，两侧无护栏处垂直落差 1,000 英尺，带狗收短牵引绳远离崖边，全程禁飞无人机；拍照切 0.5x 超广角才装得下整个河弯。']
      ],
      sections: [
        {
          tag: '地质',
          heading: '河水为什么是绿色的，而不是泥黄色？',
          body: '科罗拉多河原本夹带大量红泥沙呈土黄色。但上游 5 英里处建了格伦峡谷大坝（Glen Canyon Dam），泥沙沉淀在鲍威尔湖底，大坝深水放出来的清水干净冰冷，看起来就呈深绿色。'
        },
        {
          tag: '地理',
          heading: '1,000 英尺深的河弯怎么形成的？',
          body: '五百万年前科罗拉多河在平坦高原上蜿蜒流淌；后来高原缓慢抬升，河流一边保持原有的弯曲轨迹，一边不断向下切割砂岩，最后切出千尺深的曲流峡谷（Entrenched Meander）。'
        }
      ],
      funFacts: [
        {
          tag: '宠物',
          title: 'Page 两个主要景点：马蹄湾可带狗，羚羊谷禁带狗',
          body: '隔壁上下羚羊谷由纳瓦霍部族管理，参团一律禁止带宠物。'
        },
        {
          tag: '对比',
          title: '为什么这趟优先留死马点、跳过马蹄湾',
          body: 'Moab 的死马点离车场仅 60 米、视野更宽（2,000 英尺）；马蹄湾需要额外往返 63 英里和步行 2.4 公里，跳过可让 12/30 提前 3 小时回镇休整。'
        }
      ]
    },

    'zion-np': {
      id: 'zion-np',
      title: '锡安国家公园',
      subtitle: 'Zion National Park · 东线隧道与 Pa\'rus 步道',
      kicker: '12.31 回 Vegas 顺路 · 🐾 UT-9 东线保底 + Pa\'rus 碰车位运气',
      photo: 'assets/zion-winter-canyon.jpg',
      caption: '锡安国家公园 · 维京河与冬季峡谷',
      navQuery: 'Zion Canyon Visitor Center, Springdale, UT',
      copyAddress: '1 Zion Park Blvd, Springdale, UT 84767',
      summary: '和布莱斯往下看相反，锡安是把车开进峡谷底抬头看两千英尺绝壁。12/31 按 10:00 从 Kanab 出发：把 UT-9 东线和 1.1 英里穿山隧道当保底主力，11:20 到游客中心碰一次离场空位运气走 Pa\'rus，12:15-12:30 撤离依然 14:00 前到 Vegas 午休。',
      teaser: '11:20 车位现实、UT-9 隧道历史与 -1h 时差红利',
      factsStrip: [
        ['宠物权限', '🐾 仅 Pa\'rus (绳 ≤ 6ft/1.8m)'],
        ['圣诞接驳车', '12/26-1/2 运行 · 本次不坐'],
        ['时间锚点', '10:00 出发 · 11:20 碰空位 · 12:30 前撤']
      ],
      quickTips: [
        ['东线 UT-9 隧道是 100% 保底主力', '10:00 从 Kanab 出发走东门进园，棋盘山（Checkerboard Mesa）有空位停 10m，东线岩壁坡上常偶遇沙漠大角羊；接着穿过 1930 年凿出的 1.1 英里穿山隧道与峡谷盘山路下到谷底（普通全尺寸 SUV 宽高达标，不用申请隧道护送），这段不下车就非常值。'],
        ['11:20 抵达看车位运气，绝不硬等', '12/26-1/2 为圣诞元旦繁忙周，锡安游客中心停车场通常 09:00 左右就满，且接驳车与主峡谷其余步道均 🚫 禁带狗。11:20 抵达时绕一圈看有无早起游客离场空位：停到就牵狗（≤ 6 ft / 1.8m）走 Pa\'rus Trail 35-45 分钟；满了就直接开出公园不排队绕圈。'],
        ['靠 -1h 时差保住跨年午休', '出发前一晚查 NPS Alerts 确认无落石或冰雪临时封路；最迟 12:15-12:30 (MST) 离开 Springdale 走 I-15 S 回 Vegas（纯开车约 2.5 小时，过内华达州界时钟慢回 1 小时，约 13:30-14:00 PST 到市区，依然有完整 2.5 小时午休回血）。']
      ],
      sections: [
        {
          tag: '安全说明',
          heading: '为什么不走 Angels Landing、Scout Lookout 和 The Narrows？',
          body: 'Angels Landing 最后半英里是两侧千尺悬崖的窄山脊，全年要抽签且抓铁链攀爬，冬季结冰很危险；它前段的 Scout Lookout 要坐接驳车进谷后再爬 3.6 英里、+1,110 英尺连续 21 道之字陡坡（冬季结冰且耗时 2.5-3.5 小时），不适合 12/31 上午赶路；The Narrows 是冬季冰河涉水。这三条全 🚫 禁带狗，全部跳过。'
        },
        {
          tag: '工程',
          heading: '1930 年通车的 1.1 英里穿山隧道',
          body: 'Zion-Mount Carmel Tunnel 耗时三年在实心纳瓦霍砂岩山体里打通，当年建成时是全美非城市区域最长的公路隧道。隧道每隔一段在崖壁上凿有采光窗（Gallery Windows），开车经过时能透过窗口看到外面峡谷。'
        }
      ],
      funFacts: [
        {
          tag: '地理',
          title: '棋盘山（Checkerboard Mesa）的格子纹是自然形成的',
          body: '东门路边满是方格纹的奶油色岩峰叫棋盘山：横纹是 1.9 亿年前古沙丘沉积层理，竖纹是无数个冬天冻融循环拉出来的垂直裂纹，交错成了棋盘格。'
        },
        {
          tag: '时区',
          title: '返回 Vegas 会多出 1 小时',
          body: '犹他用山地时间（MST），内华达用太平洋时间（PST）。哪怕 12:30 才从 Springdale 出发，开 2.5 小时到 Las Vegas 才 14:00 PST，下午午休时间照样宽裕。'
        }
      ]
    }
  },

  footer: {
    brand: 'UTAH PARKS · LAS VEGAS',
    tagline: '冬季犹他国家公园带宠自驾路线',
    defaultRouteHtml: 'Las Vegas → Moab → 哥布林谷 → Kanab → 布莱斯/粉沙丘/蘑菇石林/锡安 → Las Vegas',
    planRoutes: {
      v1: 'Las Vegas → Moab (3 晚) → 哥布林谷 → Kanab (3 晚) → 锡安 → Las Vegas<br>犹他公路 7 天环线',
      v2: 'LAS 抵达 → 犹他 7 天环线 → Las Vegas 休整 → LAS 返程<br>完整 10 天路线',
      v3: '下雪备选：12/26↔27 对调 · 12/28 直走 I-70/US-89 · 12/29↔30 对调或 Page · AZ-389 回 Vegas<br>全程柏油主干道'
    },
    topLabel: '回到顶部 ↑'
  }
};
