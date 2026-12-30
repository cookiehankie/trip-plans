// 2026 Christmas Utah & Las Vegas Road Trip (Public sanitized guide)
// NOTE: Public repo: flights, specific hotels/addresses, personal reservations, origin/destination cities, and party details are omitted.

const UTAH_CORE_DAYS = [
  {
    date: '12.25',
    weekday: '周五 · 圣诞节 · 第 1 天',
    title: 'Las Vegas → Moab（长途日）',
    body: '全程最长的一天赶路：约 472 英里、纯开车 6.5-7 小时，含中途休整与进犹他快 1 小时时差约 7.5-8.5 小时。建议上午尽早出发，每 1.5-2 小时下车活动，在 Salina 务必加满油再进 I-70 无人区。',
    steps: [
      ['上午 · 出发北上', '在 Las Vegas 集合/取四驱全尺寸 SUV，核对四驱、胎纹和防冻玻璃水后直接走 <b>I-15 N</b> 上高速（前一晚备好水粮不在市区耗时间）。', true],
      ['午后 · St. George / Salina 补给', '穿过 Virgin River Gorge 后在 <b>St. George 或 Cedar City</b> 简休 15-20 分钟（进犹他<b>时钟快 1 小时</b>）；转上 I-70 前务必在 <b>Salina 加满油</b>（往东到 Green River 约 104 英里无沿线补给，并查 UDOT 中部山区降雪/结冰实况）。'],
      ['傍晚 · 抵达 Moab', '抵达 <b>Moab 镇中心</b>办理入住并用餐休整（Moab 当天 17:02 日落，末段高速注意控速；圣诞节部分餐馆可能歇业，提前确认营业）。', true],
    ],
    drive: '约 472 英里 · 含休整与时差约 7.5-8.5 小时（时区 +1 小时）',
    stay: 'Moab 镇中心住宿 · 第 1 晚',
    charge: 'Salina 必加满油（往东到 Green River 104 英里无补给）',
    risk: '圣诞午后至傍晚北/中犹他山区可能有轻雪或暗冰，Salina 前查 UDOT 实况；不要为赶路牺牲前一晚睡眠'
  },
  {
    date: '12.26',
    weekday: '周六 · 第 2 天',
    title: '拱门国家公园 · 核心区 + 精致拱门下午徒步（🚫 步道禁带狗）',
    body: '全天专心玩拱门：10:00 带好车上午饭简餐出发（中午不回镇浪费 1 小时），上午轻逛 Park Avenue / Balanced Rock / Windows / Double Arch；只要游客中心确认路面干爽不结冰，14:00 起步徒步 Delicate Arch（3 mi / +480 ft），拍完下午顺光 16:30 天黑前下撤（结冰则改 Lower Viewpoint 远观）。',
    steps: [
      ['10:00 - 10:30', '<b>【🚫 步道与观景台禁带狗 · 出发查雪冰】</b>10:00 带齐三明治简餐、每人 2L 饮水、防风外套、墨镜防晒与头灯/手电出发，进<b>拱门国家公园（Arches NP）</b>游客中心（08:30-16:30）看 <b>Delicate Arch 步道实拍结冰照片</b>并灌满水。', true],
      ['10:40 - 13:15', '<b>上午核心短步道 + 车上简餐</b>：依次停 <b>Park Avenue（15m）→ Balanced Rock（15m）→ The Windows + Turret Arch（45m）→ Double Arch（30m）</b>；12:45-13:15 在车上吃自带简餐休息。时间充裕可加 <b>Sand Dune Arch（13:15-13:50）</b>，上午偏慢则直接跳过保精致拱门。'],
      ['14:00 - 16:30', '<b>【路面干爽主线 · 下午顺光不摸黑】</b>开至 Wolfe Ranch 起步走 <b>Delicate Arch Trail（往返约 3-3.2 mi / 爬升约 480 ft / 预留 2.5h）</b>：在裸岩段紧跟路边小石堆（cairns）防走偏，约 15:00 抵达拍顺光，<b>16:30 左右趁 17:03 日落前下撤回车</b>（不硬等日落摸黑下裸岩）。<b>结冰/轻度备选</b>：若末段约 183m 窄岩架结冰且未穿抓地鞋/冰爪，果断改停 <b>Lower Viewpoint</b> 平走 100 码远观，下午早回镇或带狗开一段 <b>UT-128 河谷（🐾）</b>。', true],
      ['17:15 - 17:45', '返回 <b>Moab 镇中心</b>吃顿好的热晚饭休息（全天步行约 8-10 km，含园内驾驶约 1.5-2h）。'],
    ],
    drive: '约 50-58 英里 · 含园内驾驶约 1.5-2 小时（入口到精致拱门起点单程约 30-35m）',
    stay: 'Moab 镇中心住宿 · 第 2 晚',
    charge: '园内无餐饮无加油站，自带午饭与每人 2L 饮水（游客中心 08:30-16:30 可灌水）',
    risk: 'Delicate Arch 末段约 183m 窄岩架冬季可能结冰，平底鞋无冰爪遇冰果断放弃改远观；步道路标靠小石堆（cairns），务必天黑前下山并随身带头灯/手电'
  },
  {
    date: '12.27',
    weekday: '周日 · 第 3 天',
    title: '峡谷地 Island in the Sky（含 Upheaval Dome · 🚫 禁带狗）+ 死马点日落（🐾 可带狗）',
    body: '全天先给峡谷地约 4.5 小时（10:40-15:05）：依次看 Shafer Trail Viewpoint、Mesa Arch、加一条差异化短徒步 Upheaval Dome（起点野餐区吃自带午饭）、Green River 与 Grand View Point（+ 短走边沿步道）；15:05 准时撤离，开 45-55 分钟到死马点（🐾 可带狗）轻松留 75 分钟看 17:04 日落。',
    steps: [
      ['10:00 - 10:55', 'Moab 早餐后带好随车午饭干粮与每人 2L 饮水（峡谷地园内无餐饮、无加油站），走 US-191 N → UT-313 W 开 40 分钟到<b>峡谷地国家公园（Canyonlands NP · Island in the Sky）</b>游客中心（09:00-16:00，园内唯一补水点）查雪冰实况、上厕所（🚫 全园步道与观景台禁带狗）。'],
      ['11:00 - 13:35', '<b>【🚫 步道与观景台禁带狗 · 上午观景 + 地质短徒步 + 起点野餐】</b>依次停 <b>Shafer Trail Viewpoint（10-15m，游客中心往里 0.9 mi 俯瞰悬崖发卡弯，绝不开下去）→ Mesa Arch（0.6 mi 环线，35m，无需 05:30 赶日出）→ Upheaval Dome 第一观景台（0.6 mi / +100 ft，35-50m 看巨型环形地质坑，留意背阴石阶薄冰）</b>，随后 13:10-13:35 在 Upheaval Dome 起点野餐区吃自带简餐休息。', true],
      ['13:50 - 15:05', '开车看 <b>Green River Overlook（15m）→ Grand View Point（35-40m，主观景台看百英里全景 + 沿平缓边沿步道短走一段；Buck Canyon 仅顺路选停）</b>。<b>务必 15:05-15:15 准时动身</b>（从峡谷地深处开回 UT-313 进死马点主观景台需 45-55 分钟 / 26.7 mi）。'],
      ['15:55 - 17:10 (同路日落)', '<b>【🐾 户外与步道可带狗 · 现场约 75m】</b>拐进<b>死马点州立公园（Dead Horse Point State Park，$20/车）</b>，走 60 米平路到主观景台看科罗拉多河 2,000 英尺大回弯、沿崖顶散步并等 <b>17:04 日落</b>（若累了或阴天也可跳过直接回镇）。', true],
      ['17:10 - 18:00 · 回镇补给', '返回 Moab 吃晚饭、加满油并买好明天路上的零食干粮，准备明天从容转场 Kanab。'],
    ],
    drive: '含死马点约 117 英里 · 全天坐车约 3-3.5 小时（仅峡谷地约 101 英里）',
    stay: 'Moab 镇中心住宿 · 第 3 晚',
    charge: '园内无餐饮无加油站，自带午饭与 2L/人水；死马点为州立公园 $20/车',
    risk: '台地海拔约 1,800 米风大偏冷，带防风层、帽子手套；Upheaval Dome 背阴石阶与 Mesa Arch 留意薄冰；绝不开下 Shafer Trail 土路；台地封路则改低海拔 UT-128 河谷（🐾）'
  },
  {
    date: '12.28',
    weekday: '周一 · 第 4 天',
    title: 'Moab → Kanab（纯转场日 · 清雪主干道直达）',
    body: '不绕哥布林谷，纯转场最稳最省心：10:00-11:00 退房从容出发，走 I-70 W → Salina → US-89 S 清雪主干道（约 319 英里 / 纯开车 5 小时，含加油吃饭约 5.75-6.5 小时），16:30-17:00 日落（17:21）前轻松安全到 Kanab。',
    steps: [
      ['10:00 - 11:00', '从 Moab 退房出发沿 <b>US-191 N → I-70 W</b> 西行（出发前查 UDOT 实时雪况，备好饮水和零食）。'],
      ['午后 · Salina 加油吃饭', '沿清雪优先级最高的 <b>I-70 W</b> 到 <b>Salina</b> 加满油、吃午饭并下车活动（I-70 过 Emigrant Pass 海拔约 7,886 ft，注意路面结冰），随后转 <b>US-89 S</b> 南下（绝不抄 9,600 ft 的 Boulder Mountain UT-12）。', true],
      ['16:30 - 17:00', '日落（17:21）前轻松抵达 <b>Kanab 镇中心</b>办理入住，镇上吃热晚饭休整，为后面两天锡安和布莱斯蓄力。', true],
    ],
    drive: '约 319 英里 · 纯开车约 5 小时（含休整约 5.75-6.5 小时）',
    stay: 'Kanab 镇中心住宿 · 第 1 晚',
    charge: 'Green River、Salina 与 Richfield 沿途均可加油补给',
    risk: '不绕哥布林谷可彻底避免天黑开乡村路；晴天若想顺路看景，也仅限干爽时走 UT-24 穿穹顶礁（330 mi，仍绕开 UT-12 高段）'
  },
  {
    date: '12.29',
    weekday: '周二 · 第 5 天',
    title: '锡安国家公园 · Scout Lookout 俯瞰 + Riverside Walk 谷底（不带狗）',
    body: '锁定 09:00 准时出发（不拖过 09:15），留足 75 分钟给圣诞周停车和接驳车排队：上午先爬 Scout Lookout 俯瞰大峡谷（免抽签，山顶啃干粮），下午平走 Riverside Walk 放松，回程按离开 9 号站的时间动态决定是否加停 Big Bend 或 Weeping Rock，傍晚开夜路回 Kanab。',
    steps: [
      ['09:00 - 10:15', '<b>09:00 准时出发</b>（带齐三明治/能量棒与每人 2L 水，不专门坐下吃午饭），走 US-89 → UT-9 东门进<b>锡安国家公园（Zion NP）</b>：<b>棋盘山（Checkerboard Mesa）</b>停 10m 拍照，东线岩壁留意沙漠大角羊，穿过 1.1 英里<b>穿山隧道</b>下到谷底。'],
      ['10:15 - 11:30', '<b>停车 + 换乘接驳车（预留 75m）</b>：圣诞周上午为排队高峰，路边电子牌若已显示游客中心满位，直接跳过别绕圈，开 5 分钟停 <b>Springdale 付费车位（Zone A $25 / Zone B $20）</b>，坐免费橙线到南门转园内免费绿线（<b>1 号站 → 6 号站 The Grotto</b>）。'],
      ['11:30 - 14:45', '<b>【今日主菜 · 俯瞰大峡谷】</b>从 6 号站过桥走 West Rim Trail 爬 <b>Scout Lookout（往返约 6-7 km / 爬升 305 m / 约 3-3.25h，免抽签）</b>：经 Refrigerator Canyon 与 21 连弯 Walter\'s Wiggles 登顶，山顶边休息啃干粮边看全景与加州神鹫，<b>到顶原路折返（不进抽签铁链段）</b>。', true],
      ['15:05 - 16:20', '<b>【谷底仰望绝壁 · 弹性平路】</b>坐绿线 <b>6 号站 → 9 号站 Temple of Sinawava（约 20m）</b>，平走柏油的 <b>Riverside Walk（往返 3.5 km / 75m）</b>直抵 The Narrows 入口折返（若上午排队耗时多，可按剩余时间适当缩短折返）。', true],
      ['16:20 - 18:45', '<b>动态加停 Big Bend + 赶末班出谷回 Kanab</b>：按走完 Riverside Walk 回到 9 号站的时间灵活加点（<b>15:30 前</b>可停 8 号站 Big Bend + 7 号站 Weeping Rock；<b>15:30-16:20</b> 优先停 <b>Big Bend</b> 仰望刚爬过的 Angels Landing；<b>16:25 后</b>直出不加点，确保稳赶 17:45 绿线与 18:00 橙线末班）。取车后在 Springdale 吃热饭或直接穿隧道开夜路回 <b>Kanab 镇中心</b>。'],
    ],
    drive: '往返自驾约 85 英里（2.25-2.5h）+ 园内接驳车约 1.5h',
    stay: 'Kanab 镇中心住宿 · 第 2 晚',
    charge: '绿线末班出谷 17:45 · Springdale 橙线末班 18:00（镇上停车 Zone A $25 / B $20）',
    risk: 'Walter\'s Wiggles 21 连弯背阴处冬季易有残冰，遇连续冰面无冰爪果断折返；若不想爬 305m 陡坡，上午进园改走隧道东口 Canyon Overlook（1.6 km / 1h）+ 下午 Riverside Walk + Big Bend',
    routePoster: {
      src: 'assets/zion-route-poster.jpg',
      title: '12.29 锡安主峡谷徒步与接驳总览图',
      caption: '含 Scout Lookout 21 连弯爬升、Riverside Walk 平路、Big Bend 返程仰望点与海拔节奏示意（点击打开高清大图可双指缩放）'
    }
  },
  {
    date: '12.30',
    weekday: '周三 · 第 6 天',
    title: '布莱斯南线先行 + 核心冰坡午后看 + 红峡谷（🐾 全程带狗 · 09:30 出发）',
    body: '实拍确认 Bryce Point 与 Inspiration 已有镜面冰且全天多云难融，今天把顺序调成最稳版：09:30 出发先逛红峡谷，门外 Ruby\'s Inn 租 $10 冰爪 + 游客中心买纪念品和狗彩蛋，12:00 先走完整 18 英里南线，把最滑的 Bryce/Inspiration 留到 14:00 全天最暖时段，15:15 走 Sunset↔Sunrise（按路面与冰爪决定是否轮流短下谷），18:00 前还冰爪吃晚饭回 Kanab。',
    steps: [
      ['09:30 - 11:15', '<b>【🐾 红峡谷 · 可带狗进石林】</b>出发前可先顺脚问 Kanab 镇上 <b>Willow Canyon Outdoor（07:00 开）</b>或 <b>Heritage Ace Hardware（08:00 开）</b>有无基础冰爪；09:30 准时出发走 US-89 → UT-12，约 10:45 抵<b>红峡谷（Red Canyon）</b>，牵 6 ft 绳走免费 <b>Hoodoo + Pink Ledges（0.8 km / 25-30m）</b>钻进石林脚下再穿红岩隧道（泥泞或未清雪改路边短停）。', true],
      ['11:30 - 12:00', '<b>【租 $10 冰爪 + 游客中心纪念品 & 狗彩蛋】</b>进园前 3 分钟先停门外 <b>Ruby\'s Inn Winter Activity Center（Ebenezer\'s 建筑内，09:00-18:00）</b>租 Yaktrax 防滑鞋套（$10/双，13:00 后 $7，用完 18:00 前还）；随即停进园口 <b>Bryce Canyon Visitor Center（08:00-16:30）</b>上厕所、买纪念品、领官方 <b>B.A.R.K. Ranger</b> 狗狗彩蛋（狗在门外等）并车上吃简餐。', true],
      ['12:00 - 14:00', '<b>【🐾 先走完整 18 英里南线 · 2,778m 大阶梯】</b>趁南线观景台路平，直开 18 英里南端再<b>由南向北回停右手边</b>：<b>Rainbow Point + Yovimpa Point（12:40-13:10，2,778m 公园最高点俯瞰跨越 3 亿年地层的 Grand Staircase；带狗仅限铺装台不进 Bristlecone Loop）→ Agua Canyon（可选 10m）→ Natural Bridge（13:35-13:50，车场走 16m 即达，高处俯拍橙红拱门配雪松）</b>，跳过禁狗的 Piracy Point。', true],
      ['14:00 - 15:10', '<b>【🐾 全天最暖时段看双全景台 · 防镜面冰】</b>气温升至 1°C-2°C 时再看最易结冰的两处：<b>Bryce Point（14:00-14:35，广角拍完整圆形剧场；最后 78m 为 11.3% 冰坡，无合适冰爪停第一层平缓平台不硬闯）→ Inspiration Point（14:45-15:10，中焦拍三层石林；带狗仅限下方铺装平路，不上斜坡高台）</b>。', true],
      ['15:15 - 17:20', '<b>【🐾 下午主力 Sunset ↔ Sunrise + 弹性短下谷与傍晚光线】</b>停 <b>Sunset Point</b> 看雷神之锤与寂静之城，牵 6 ft 绳慢走柏油 <b>Rim Trail 往返 Sunrise Point（1.6 km）</b>。若同伴愿意在上面陪狗，且现场步道干爽/抓地装备到位，其他人可从 Sunrise Point 沿 <b>Queen\'s Garden 下走 15-25 分钟体验石林原路折返（遇连续硬冰打滑或仅普通鞋+弹簧套则果断放弃）</b>；16:45 后视云层缺口决定是否拍到 17:19 日落。', true],
      ['17:25 - 19:30', '<b>18:00 前还冰爪 + Canyon Diner 外带热晚饭 + 返 Kanab</b>：先在 <b>17:45 前</b>去门外 Ruby\'s Inn（Ebenezer\'s 建筑，18:00 关门）归还租借冰爪，随后在旁边 <b>Canyon Diner（11:30-19:00，支持线上下单）</b>外带热汉堡/披萨当晚饭，约 18:10 启程开 76 mi（约 1.5h）约 19:30 回 <b>Kanab 镇中心</b>（夜路背阴弯道留意融雪暗冰）。'],
    ],
    drive: '往返含南线约 200 英里 · 全天车程约 4.5-5 小时',
    stay: 'Kanab 镇中心住宿 · 第 3 晚',
    charge: 'Ruby\'s Inn 租 Yaktrax $10/双（09:00-18:00 务必 17:45 前还）· Canyon Diner 11:30-19:00 外带热晚饭',
    risk: '12/29 实拍 Bryce Point 与 Inspiration 已有镜面硬冰，牵狗遇狗猛冲极易滑倒，冰爪/防滑鞋套强烈建议必配；明早起床花 1 分钟看 NPS 确认南线开放，晚间返 Kanab 留意暗冰',
    routePoster: {
      src: 'assets/bryce-route-poster.jpg',
      title: '12.30 布莱斯防冰优化版一图流（南线先行 + 午后核心台）',
      caption: '含 11:30 租冰爪与游客中心、12:00 先走完整南线、14:00 午后看结冰双台、Sunset↔Sunrise 柏油道及 18:00 前还冰爪节奏（点击可放大）'
    }
  },
  {
    date: '12.31',
    weekday: '周四 · 跨年夜 · 第 7 天',
    title: 'Kanab → Las Vegas（轻松返程 · 可选顺路粉红沙丘）',
    body: '前面两天已经逛完锡安和布莱斯，今天不用进公园抢车位！10:00 退房走南线平路直回 Vegas，加上回内华达时钟慢回 1 小时，中午 13:00 左右就能到酒店午睡回血迎接跨年夜；有兴致还可顺路玩 1 小时珊瑚粉红沙丘（🐾）。',
    steps: [
      ['10:00 · Kanab 退房出发', '10:00 (MST) 从 Kanab 退房走低海拔南线 <b>US-89A / AZ-389 → UT-59 → Hurricane → I-15 S</b> 返回 Las Vegas（约 200 mi / 纯开车 3.5h，避开锡安假日车流）。'],
      ['10:25 - 11:25 (可选顺路)', '<b>【🐾 户外与沙丘可带狗 · 仅多绕约 15-20m】</b>如果想在返程加一个小亮点，Kanab 西南 25 分钟就是<b>珊瑚粉红沙丘州立公园（Coral Pink Sand Dunes State Park，$15/车）</b>，玩 50-60 分钟再接 AZ-389 回 Vegas，依然 14:00 (PST) 前到市区。', true],
      ['13:00 - 17:00 (PST) · 午休回血', '过内华达州界<b>时钟慢回 1 小时</b>，中午至早下午抵达 <b>Las Vegas Strip 附近住宿</b>停好车入住并午睡洗澡休整（赶在傍晚 Strip 封路前落位）；晚间跨年活动避开自驾，优先乘 Monorail 并预留出站步行与安检时间。', true],
    ],
    drive: '直达约 200 英里 / 3.5 小时（加粉红沙丘约 215 英里 · 时区 -1 小时）',
    stay: 'Las Vegas 住宿 · 第 1 晚',
    charge: 'Hurricane / St. George 可加油；可选粉红沙丘门票 $15/车',
    risk: '跨年夜 Strip 傍晚起封路限行，15:00 前停好车最稳妥；跨年夜常熬到凌晨，下午务必留出午休'
  }
];

const FULL_10D_DAYS = [
  {
    date: '12.24',
    weekday: '周四 · 抵达日',
    title: '抵达 Las Vegas · 汇合休整',
    body: '晚上抵达 Las Vegas 汇合入住，顺手买好明天长途路上喝的水和干粮，保证司机睡眠。',
    steps: [
      ['晚间 · 抵达 Las Vegas', '抵达 <b>Las Vegas</b> 汇合并办理首晚住宿入住。', true],
      ['行前采购', '顺路买好次日去 Moab 长途所需的饮用水和干粮，早点休息。'],
    ],
    drive: '抵达休整',
    stay: 'Las Vegas 住宿 · 1 晚',
    charge: '次日上午出发前往 Moab',
    risk: '提前备好饮用水和干粮，次日直接上 I-15 N 更省时间'
  },
  ...UTAH_CORE_DAYS,
  {
    date: '01.01',
    weekday: '周五 · 元旦 · Las Vegas',
    title: 'Las Vegas 市内休整',
    body: '跑完 7 天公路加跨年熬夜，在 Vegas 完整休息一天，自由安排吃饭、逛街或晚间活动。',
    steps: [
      ['全天 · 休整', '睡到自然醒、吃饭、逛街或按个人安排看晚间活动（Strip 沿线可优先乘 Monorail）。'],
    ],
    drive: '市内短途或乘 Monorail',
    stay: 'Las Vegas 住宿 · 第 2 晚',
    charge: '休整日',
    risk: '元旦假期 Strip 人流车流较大，外出留足交通余量'
  },
  {
    date: '01.02',
    weekday: '周六 · 返程日',
    title: 'Las Vegas 退房 → 返程',
    body: '上午 11:00 前退房吃午饭，下午按各自航班或自驾计划返程。',
    steps: [
      ['上午 · 退房补油', '退房用午餐；租车用户请在距机场租车中心 3 英里内加满油。'],
      ['下午 · 返程出发', '前往 <b>LAS Rental Car Center 还车</b>乘接驳巴士去航站楼，或自驾启程返家。', true],
    ],
    drive: '按各自返程方式安排',
    stay: '返程',
    charge: '还车前加满油、检查车内物品',
    risk: '机场还车中心到航站楼坐接驳车需 10-15 分钟，建议至少提前 2.5 小时到达'
  }
];

const SNOW_FALLBACK_DAYS = [
  {
    date: '12.26 ↔ 27',
    weekday: 'Moab 遇雪 / 阴天对调',
    title: '拱门与峡谷地互换 · 高台地封路改走低海拔 UT-128 河谷',
    body: '若 12/26 拱门遇雪临时清路，可与 12/27 对调；若 1,800m 高台地（峡谷地/死马点）降雪结冰，直接改走低海拔 1,200m 且全线柏油的 UT-128 / UT-279 河谷公路。',
    steps: [
      ['拱门与峡谷地对调', '<b>【🚫 步道禁带狗】Arches</b> 与 <b>Canyonlands Island in the Sky</b> 均以柏油主路观景为主，看当天 UDOT 与 NPS 清雪通告灵活安排先后。', true],
      ['低海拔河谷备选', '<b>【🐾 全线可带狗】</b>高台地结冰时改开低海拔 <b>UT-128 / UT-279</b> 柏油主路（比台地暖和约 5°C），绝不进任何湿滑红土路。', true],
    ],
    drive: '全程 100% 柏油路',
    stay: 'Moab 镇中心住宿',
    charge: '出发前用 UDOT Traffic App 看路面颜色',
    risk: '下雨下雪不要拐进任何土路，犹他红粘土沾水很滑，四驱也容易陷车'
  },
  {
    date: '12.28',
    weekday: '转移日下雪备选',
    title: '坚持走 I-70 → Salina → US-89 清雪主干道直达 Kanab',
    body: '主计划本身就是清雪优先级最高的主干道直达（319 mi / 5h），遇雪放慢车速、预留多 1 小时即可（I-70 过 Emigrant Pass 海拔仍达 7,886 ft，注意暗冰）。',
    steps: [
      ['清雪主干道直达', '从 Moab 走 <b>US-191 N → I-70 W → Salina → US-89 S</b>，约 319 英里 / 5-6 小时直达 Kanab。', true],
      ['禁行山路提醒', '遇雪绝不绕行穹顶礁或 UT-12（Boulder Mountain 9,600 ft），也切勿跟导航抄 UT-143 / UT-14 冬季封闭山路。'],
    ],
    drive: '约 319 英里 · 清雪主干道',
    stay: 'Kanab 镇中心住宿',
    charge: 'Green River、Salina 和 Richfield 可加油补给',
    risk: 'I-70 最高点近 7,900 ft，雪天放慢车速并备好刮雪刷'
  },
  {
    date: '12.29 ↔ 30',
    weekday: '锡安与布莱斯对调 / Page 备选',
    title: '布莱斯大雾或降雪 → 与 12/29 锡安整天对调，或改低海拔 Page 线',
    body: '布莱斯海拔 2,400-2,770m，遇大雾或降雪看不见石林时，先看能否与低海拔的 12/29 锡安整天对调；若两天都封路，则南下去低海拔干燥的 Page 线。',
    steps: [
      ['优先两日对调', '12/29 晴朗而 12/30 预报大雾/降雪时，直接把布莱斯提前到 12/29，12/30 再去锡安。'],
      ['低海拔 Page 替代', '<b>【🐾 全线可带狗】</b>若高海拔持续封路，改去海拔约 1,200m 的 <b>Page 格伦峡谷大坝观景台 + 白天马蹄湾（Horseshoe Bend）</b>，比布莱斯暖和约 10°C（马蹄湾停车 $10 须实体卡/现金）。', true],
    ],
    drive: '约 150 英里 · 低海拔公路',
    stay: 'Kanab 镇中心住宿',
    charge: 'Page 镇超市和加油站很多',
    risk: '雪后走观景点穿防水防滑鞋；车上备一把铲雪刷和防风手套'
  },
  {
    date: '12.31',
    weekday: '返程防雪路线',
    title: '走 AZ-389 低海拔南线直接回 Las Vegas',
    body: '主线本身就是海拔较低的 AZ-389 → UT-59 → Hurricane → I-15 S（约 200 mi / 3.5h），彻底绕开锡安东门盘山弯道与假日拥堵。',
    steps: [
      ['南线平路返程', '走 <b>US-89A / AZ-389 → UT-59 → Hurricane → I-15 S</b> 直接回 Las Vegas，顺路在 Hurricane 或 St. George 补给。', true],
      ['下午休整', '借 -1h 时差中午到 Las Vegas 午休回血。'],
    ],
    drive: '约 200 英里 · 约 3.5 小时（时区 -1 小时）',
    stay: 'Las Vegas 住宿',
    charge: 'St. George 加油',
    risk: '跨年夜 Strip 傍晚起封路限行，尽量 15:00 前到市区停好车'
  }
];

window.TRIP_DATA = {
  slug: '2026-christmas-utah-parks',
  sortDate: '2026-12-24',

  meta: {
    title: 'Winter Utah & Las Vegas Road Trip',
    shortTitle: 'Utah Vegas',
    portalTitle: 'Winter Utah & Las Vegas Road Trip',
    description: '冬季 Las Vegas 与犹他四大国家公园自驾路线：Moab 3 晚（拱门 + 峡谷地）+ Kanab 3 晚（锡安 + 布莱斯），10:00 从容出发、开车为主不走险路，全线标明宠物权限与天气对调方案。',
    dates: '7-10 天冬季环线',
    routeSummary: 'Las Vegas → Moab（拱门 / 峡谷地）→ Kanab（锡安 / 布莱斯）→ Las Vegas',
    coverImage: 'assets/arches-winter.jpg',
    coverAlt: '冬季犹他拱门国家公园与远处雪山',
    tags: ['犹他四大国家公园', '全线带宠标注', 'Moab 3 晚 + Kanab 3 晚', '支持离线查看'],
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
    tag: '犹他四大国家公园 · 每日 10:00 出发 · Moab 3 晚 + Kanab 3 晚',
    titleHtml: 'Winter Utah <br><em>Las Vegas</em>',
    intro: '路线围绕犹他四大国家公园展开：Moab 玩拱门与峡谷地（顺路死马点），12/28 主干道直达 Kanab（不绕哥布林谷），再玩锡安与布莱斯后轻松返 Vegas 跨年。开车为主、不走结冰险路，全线标明 🐾 可带狗 / 🚫 不可带狗。',
    pills: ['拱门 · 峡谷地 · 锡安 · 布莱斯', '每日 10:00 出发', '全线带宠标注', '开车为主 · 不走险路'],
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
      '12 月底犹他偏干冷，海拔温差大：Moab 与 Kanab 白天约 3°C-10°C（早晚零下），峡谷地与死马点台地约 1,800 米风大偏冷，布莱斯海拔 2,400-2,770 米早晚可达 -10°C、白天约 -2°C 到 1°C（风寒更低）且路面易结冰。不用买专业重装登山靴，防水防滑徒步鞋 + 简易橡胶冰爪鞋套（Yaktrax / Microspikes）就够走完所有平路观景台。',
      '全线按每天 10:00 从容出发排程，7 天约 1,410 英里（纯开车约 24 小时），12/28 纯转场不绕远路、12/31 早下午即到 Vegas 午休，节奏宽松不赶夜路。'
    ],
    cards: [
      { icon: '🐾', num: '01 / 🐾 可带狗区域', title: '指定步道与顺路州立公园', body: '死马点（户外/步道，12/27 与峡谷地同路）、锡安 Pa\'rus Trail 柏油步道、红峡谷（国家森林可走 Hoodoo/Pink Ledges 进石林）、布莱斯四大铺装观景台与 Sunset↔Sunrise 柏油边道、珊瑚粉红沙丘（户外/沙丘，12/31 顺路）、Moab UT-128 河谷公路。', chip: '牵绳 ≤ 6 ft (1.8m)' },
      { icon: '🚫', num: '02 / 🚫 不可带狗区域', title: '国家公园步道、观景台与接驳车', body: '拱门（全部步道与观景台）、峡谷地 Island in the Sky（全部步道与观景台）、锡安假日接驳车及主峡谷其余步道、布莱斯下谷土路步道（Navajo Loop / Queen\'s Garden 等）与建筑内。', chip: '提前做好安置' },
      { icon: '❄', num: '03 / 冬季路况与对调', title: '防滑鞋 · 暗冰 · 天气互换', body: 'Moab 17:02 / Kanab 17:21 日落；遇雪或大雾可把 12/26↔27、12/29↔30 整天对调；12/28 走 I-70/Salina/US-89 清雪主干道，绝不走 9,600 ft 的 Boulder Mountain（UT-12）。', chip: '防水鞋 + 简易冰爪' }
    ],
    notice: {
      label: '锡安圣诞接驳车与停车提醒',
      html: '<b>12/26-1/2 为锡安圣诞假日接驳车期</b>：私家车禁入主峡谷，游客中心车位常在 09:00 就满。12/29 锡安不带狗，09:00-09:15 从 Kanab 出发先绕游客中心找空位，满位直接停 Springdale（Zone A $25 / Zone B $20）坐免费橙线转绿线；绿线末班出谷 <b>17:45</b>，橙线回镇末班 <b>18:00</b>。'
    }
  },

  places: {
    eyebrow: '01 / 沿途景点',
    titleHtml: '6 个核心停靠点<span class="period">.</span>',
    intro: '四大国家公园 + 两个同路顺路的带狗州立公园，标明 🐾 可带狗 / 🚫 不可带狗与轻松走法。点卡片可看详细讲解。',
    stops: [
      {
        name: '拱门国家公园 · Arches NP',
        kicker: '12.26 · 10:00-17:00 · 🚫 步道禁带狗',
        region: 'moab',
        guideId: 'arches-np',
        desc: '12/26 全天专心玩拱门：上午轻逛 Park Avenue / Balanced Rock / Windows / Double Arch，车上吃简餐不回镇，只要路面干爽不结冰，14:00 起步徒步标志性的 Delicate Arch 拍下午顺光。',
        rating: '★★★★★',
        duration: '10:00-17:00 (约 6-7h)',
        weather: '多晴干冷 2-7°C，背阴偶有薄冰',
        photo: 'assets/arches-winter.jpg',
        caption: '拱门国家公园 · 冬季红岩与远处雪山',
        mapQuery: 'Arches National Park Visitor Center, Moab, UT',
        copyAddress: 'Arches National Park, Moab, UT 84532',
        brief: [
          ['宠物权限', '🚫 不可带狗（仅限公路与停车场，全部步道和观景台均禁止宠物）。'],
          ['上午轻逛 + 车上简餐', '10:15 游客中心看步道结冰实拍并灌水 → Park Ave（15m）→ Balanced Rock（15m）→ Windows + Turret（45m）→ Double Arch（30m），12:45 车上吃简餐，时间宽裕加 Sand Dune Arch。'],
          ['下午主力 Delicate Arch（结冰改远观）', '14:00 从 Wolfe Ranch 起步爬 3 mi / +480 ft，跟小石堆防走偏，15:00 拍顺光、16:30 天黑前下撤回车；若末段 183m 窄岩架结冰且无冰爪，改 Lower Viewpoint 远观。']
        ],
        footLeft: 'Day 2 · Moab 全天主力',
        footRight: '🚫 步道与观景台禁带狗'
      },
      {
        name: '峡谷地国家公园 · Canyonlands (Island in the Sky)',
        kicker: '12.27 · 10:00-15:05 · 🚫 步道禁带狗',
        region: 'moab',
        guideId: 'canyonlands-np',
        desc: '12/27 主力目的地，给足约 4.5 小时：站在 1,800 米天空之岛高台，串起 Shafer 盘山公路、Mesa Arch、差异化地质徒步 Upheaval Dome（起点野餐午饭）、Green River 与 Grand View Point。',
        rating: '★★★★★',
        duration: '10:40-15:05 (约 4h25m)',
        weather: '高台风冷 -1°C 到 7°C，背阴偶有薄冰',
        photo: 'assets/canyonlands-winter.jpg',
        caption: '峡谷地 Island in the Sky · Mesa Arch 与远方 La Sal 雪山',
        mapQuery: 'Island in the Sky Visitor Center, Canyonlands National Park, UT',
        copyAddress: 'Grand View Point Rd, Moab, UT 84532',
        brief: [
          ['宠物权限', '🚫 不可带狗（全部步道、观景台与荒野区禁宠，仅限柏油公路与车场）。'],
          ['观景 + 两条短徒步', '游客中心（09:00-16:00 唯一补水）→ Shafer Trail Viewpoint（0.9 mi 看发卡弯）→ Mesa Arch（0.6 mi，无需赶日出）→ Upheaval Dome 第一观景台（0.6 mi 地质坑 + 起点野餐午饭）→ Green River → Grand View Point（+ 短走边沿步道）。'],
          ['冬季取舍与撤离时间', '跳过重复度高的 White Rim、需攀爬的 Aztec Butte 及易滑裸岩 Whale Rock；15:05 准时撤离（去死马点观景台需 45-55m）。']
        ],
        footLeft: 'Day 3 · Moab 往返',
        footRight: '🚫 步道与观景台禁带狗'
      },
      {
        name: '死马点州立公园 · Dead Horse Point（12/27 同路日落）',
        kicker: '12.27 · 15:55-17:10 · 🐾 户外可带狗',
        region: 'moab',
        guideId: 'dead-horse-point',
        desc: '与峡谷地同走 UT-313：从峡谷地深处 Grand View Point 开回 UT-313 进死马点主观景台约 45-55 分钟（26.7 mi），户外与步道可带狗，主观景台距车场仅 60 米，现场留 75 分钟看 17:04 日落正好。',
        rating: '★★★★★',
        duration: '现场约 75m (17:04 日落)',
        weather: '台地风冷 2-5°C，日落降温快',
        photo: 'assets/dead-horse-point.jpg',
        caption: '死马点州立公园 · 科罗拉多河 2,000 英尺大回弯',
        mapQuery: 'Dead Horse Point State Park, Moab, UT',
        copyAddress: 'Dead Horse Point State Park, UT-313, Moab, UT 84532',
        brief: [
          ['🐾 户外与步道可带狗', '步道和悬崖观景台均允许牵 6 英尺绳带狗（游客中心建筑内除外）。'],
          ['与峡谷地时间衔接', '从峡谷地游客中心到死马点约 20m，但从最深处 Grand View Point 开过来需要 45-55 分钟；务必 15:05 前离开 Grand View，15:55 到场轻松留 75 分钟看 17:04 日落。'],
          ['州立公园与阴天取舍', '死马点属犹他州立公园（$20/车，2 天有效）；台地风冷备防风外套与帽子，累了或阴天也可直接回 Moab。']
        ],
        footLeft: 'Day 3 · UT-313 同路日落',
        footRight: '🐾 户外与步道可带狗'
      },
      {
        name: '锡安国家公园 · Zion NP',
        kicker: '12.29 · 09:00-18:45 · 接驳车入谷 · 不带狗',
        region: 'kanab',
        guideId: 'zion-np',
        desc: '12/29 不带狗整天深入锡安：锁定 09:00 出发并给停车换乘留足 75 分钟，先爬 Scout Lookout 俯瞰大峡谷，下午平走 Riverside Walk，返程按时间动态加停 Big Bend（仰望刚爬过的山）或 Weeping Rock。',
        rating: '★★★★★',
        duration: '09:00 出发 · 园内约 6h',
        weather: '晴朗少云 · 谷底 7-14°C，早晚偏凉',
        photo: 'assets/zion-winter-canyon.jpg',
        caption: '锡安国家公园 · 维京河与冬季峡谷',
        mapQuery: 'Zion Canyon Visitor Center, Springdale, UT',
        copyAddress: '1 Zion Park Blvd, Springdale, UT 84767',
        brief: [
          ['停车与 75 分钟换乘缓冲', '路边电子牌若显示游客中心满位，直接停 Springdale（Zone A $25 / Zone B $20）坐免费橙线转绿线；绿线末班出谷 17:45，橙线回镇末班 18:00。'],
          ['两条主力 + 动态加点', '6 号站先爬 Scout Lookout（11:30-14:45，免抽签），9 号站再平走 Riverside Walk（弹性折返）。回程 15:30 前可停 Big Bend + Weeping Rock，15:30-16:20 优先停 8 号站 Big Bend 拍全景，16:25 后直出。'],
          ['结冰或轻松替代方案', '若 Walter\'s Wiggles 连续结冰或不想爬陡坡，上午进园先停隧道东口走 Canyon Overlook（1.6 km / +50m / 1h），再进谷走 Riverside Walk + Big Bend。']
        ],
        footLeft: 'Day 5 · Kanab 往返',
        footRight: 'Scout Lookout + Riverside Walk'
      },
      {
        name: '布莱斯国家公园与红峡谷 · Bryce & Red Canyon',
        kicker: '12.30 · 09:30 出发 · 🐾 南线先行 + 午后核心冰坡',
        region: 'kanab',
        guideId: 'bryce-canyon',
        desc: '12/29 实拍 Bryce Point 与 Inspiration 已有镜面冰，把行程调成最稳顺序：上午红峡谷进石林 → 11:30 Ruby\'s Inn 租 $10 冰爪 + 游客中心纪念品/狗彩蛋 → 12:00 先走完整南线 → 14:00 午后最暖时段看 Bryce/Inspiration → 15:15 逛 Sunset↔Sunrise（按路面与装备决定是否轮流短下谷），18:00 前还冰爪吃晚饭。',
        rating: '★★★★★',
        duration: '10:45-17:20 (园内约 5.5h)',
        weather: '多云温和 · 降水 10%-18% · 观景台有镜面冰',
        photo: 'assets/bryce-snow-hoodoos.jpg',
        caption: '布莱斯峡谷国家公园 · 冬季雪中石林',
        mapQuery: 'Bryce Canyon Visitor Center, UT-63, Bryce Canyon, UT',
        copyAddress: 'Bryce Canyon National Park, UT 84764',
        brief: [
          ['防滑冰爪最优方案（租 $10 / 买 $15-25）', '优先在进园前 3 分钟的 Ruby\'s Inn Winter Activity Center（Ebenezer\'s 建筑，09:00-18:00）租 Yaktrax（$10/双，13:00 后 $7，用完 17:45 前还）；出发前也可顺路问 Kanab 镇上 Willow Canyon Outdoor（07:00 开）或 Heritage Ace Hardware（08:00 开）。'],
          ['南线先行 + 午后看冰坡双台', '12:00 先开 18 英里南端 Rainbow/Yovimpa（2,778m 看 Grand Staircase）回停右手边 Natural Bridge；14:00 升到 1-2°C 时再看 Bryce Point（遇 11% 镜面冰坡停第一层）与 Inspiration Point（仅下方铺装台）。'],
          ['Sunset↔Sunrise 与有条件短下谷', '15:15 牵狗慢走柏油 Rim 1.6 km；若有人在 Rim 陪狗且现场抓地装备到位、非镜面硬冰，其他人可沿 Queen\'s Garden 下走 15-25 分钟体验石林再折返。17:45 前还冰爪再去 Canyon Diner 外带热晚饭。']
        ],
        footLeft: 'Day 6 · Kanab 往返',
        footRight: '🐾 南线先行 · 冰爪必配'
      },
      {
        name: '珊瑚粉红沙丘 · Coral Pink Sand Dunes（12/31 可选顺路）',
        kicker: '12.31 · 返 Vegas 顺路 · 🐾 户外可带狗',
        region: 'kanab',
        guideId: 'coral-pink-dunes',
        desc: '12/31 从 Kanab 回 Vegas 的可选顺路小亮点：就在去 AZ-389 的西行方向上（仅多绕 15-20 分钟），橙粉色沙丘视觉反差独特，玩 1 小时依然 14:00 前到 Vegas 午休。',
        rating: '★★★★☆',
        duration: '可选顺路 50-60m',
        weather: '海拔 1,800m · 晴冷 2-8°C',
        photo: 'assets/coral-pink-dunes.jpg',
        caption: '珊瑚粉红沙丘州立公园 · 冬季沙丘',
        mapQuery: 'Coral Pink Sand Dunes State Park, Kanab, UT',
        copyAddress: '12500 Sand Dune Rd, Kanab, UT 84741',
        brief: [
          ['🐾 户外与沙丘可带狗', '允许 6 英尺牵绳宠物（建筑内除外），州立公园 $15/车；早晨沙面可能冻硬结壳，留意狗爪。'],
          ['顺路不耽误跨年午休', '10:00 Kanab 退房先逛 50-60 分钟（木栈道 + 走进沙丘拍照），再走 AZ-389 → UT-59 → I-15 S，靠 -1h 时差 14:00 PST 前照样到 Vegas。'],
          ['想更轻松可直接跳过', '如果只想直接早点回 Vegas 休息，10:00 走 AZ-389 直达，12:30-13:00 PST 就能到酒店。']
        ],
        footLeft: 'Day 7 · 返程可选顺路',
        footRight: '🐾 户外与沙丘可带狗'
      }
    ],
    transitNote: {
      label: '车辆、时区与 10:00 出发节奏',
      html: '建议选<b>四驱全尺寸 SUV</b>，全程按每天 <b>10:00 出发</b>排程。进犹他后<b>比 Vegas 快 1 小时（MST）</b>，返回内华达<b>慢回 1 小时（PST）</b>。以 <b>Moab（3 晚：拱门 + 峡谷地）→ 12/28 主干道直达 → Kanab（3 晚：锡安 + 布莱斯）→ Vegas</b> 为主线，不绕远路、不赶夜路。'
    },
    highlightCard: {
      photo: 'assets/bryce-snow-hoodoos.jpg',
      alt: '冬季布莱斯峡谷雪景与鞋服提示',
      kicker: '鞋服与防滑准备',
      title: '防水防滑徒步鞋 + 简易冰爪鞋套就够用',
      body: '这趟四个国家公园都以柏油公路和平缓观景台为主，不爬险山，主要防的是布莱斯、峡谷地和 Delicate Arch 背阴薄冰与融雪泥。备一双抓地力好的防水徒步鞋 + 一副 $20 左右的简易橡胶冰爪鞋套即可。',
      small: '早晚高海拔温差大（Moab/峡谷地约 -1°C 到 7°C，布莱斯早晚可达 -10°C），按内层速干 + 抓绒 + 防风羽绒服分层穿，再带齐帽子、手套、墨镜和头灯/手电（布莱斯忘带冰爪可在门外 Ruby\'s Inn 租）。'
    },
    bookingReference: []
  },

  compare: {
    eyebrow: '02 / 切换视图',
    titleHtml: '切换查看视角',
    intro: '默认显示“犹他公路 7 天”，也可切到“完整 10 天（含 Vegas 首尾）”或“下雪/天气对调备选”。',
    defaultPlan: 'v1',
    summaryNote: '每天按 10:00 出发排程 · 犹他 7 天约 1,410 英里（纯开车约 24h），节奏轻松无夜路',
    warningLabel: '主要注意点',
    considerationsEyebrow: '实用提醒与天气对调',
    considerationsTitle: '宠物权限与天气互换规则',
    droppedEyebrow: '本次不去的景点',
    droppedTitle: '高危、结冰、绕远或低性价比项目直接跳过',
    plans: [
      {
        id: 'v1',
        shortLabel: '犹他公路 7 天',
        name: '犹他四大国家公园（7 天环线）',
        cardKicker: '默认视图 / 10:00 出发环线',
        cardTitle: '犹他公路 7 天',
        cardLines: [
          '<b>Moab 段</b> 12/26 拱门 · 12/27 峡谷地（含 Upheaval Dome + 死马点日落）',
          '<b>转场与 Kanab</b> 12/28 主干道直达（不绕哥布林谷）· 12/29 锡安 · 12/30 布莱斯',
          '<b>带狗标注</b> 全线标明 🐾 可带狗 / 🚫 不可带狗'
        ],
        cardAction: '当前选中 ↗',
        eyebrow: '04 / 每日行程 · 犹他公路 7 天',
        titleHtml: '犹他四大国家公园 7 天环线',
        miles: '犹他环线约 1,410 英里',
        hours: '纯开车约 24h（含转场休整约 29-30h）',
        warning: '12/25（472 mi）Salina 务必加满油；12/26 拱门与 12/27 峡谷地步道均禁带狗（死马点 🐾 可带狗看日落，15:05 前离开 Grand View）；12/29 锡安圣诞周车位 09:00 易满，满位停 Springdale',
        days: UTAH_CORE_DAYS,
        dropped: [
          '哥布林谷 Goblin Valley（12/28 改为纯转场直达 Kanab，省 73 英里与夜路压力）',
          '马蹄湾 Horseshoe Bend 与蘑菇石林（不绕 Page，仅留作布莱斯封路备选）',
          '峡谷地 Shafer Trail / White Rim 悬崖土路，以及 Aztec Butte / White Rim Overlook / 结冰 Whale Rock（冬季易滑、攀爬或重复，优先留给 Upheaval Dome）',
          '锡安 Angels Landing 铁链段（需抽签）、The Narrows 冬季冰河涉水（需干式防水服）与 Watchman Trail（近期封闭）',
          '拱门 Devils Garden 深段 Double O Arch（冬季陡坡与窄岩脊易滑，额外耗时耗力；Delicate Arch 路面干爽则下午走）',
          '布莱斯下谷长环线 Navajo Loop / Peekaboo（Wall Street 与 Bryce Point 连接段冬季封闭 + 🚫 禁带狗；想体验石林可轮流陪狗短走 20m Queen\'s Garden）',
          '布莱斯南线非核心停靠点（Swamp Canyon / Black Birch / Ponderosa / 禁狗的 Piracy Point）与 Belly of the Dragon',
          '下雪时的 Scenic Byway 12（Boulder Mountain 海拔 9,600 ft 易积雪封路）'
        ],
        droppedNote: '紧扣四大国家公园主线，每天 10:00 从容出发、不绕远路不赶夜路，顺路串联两个同方向可带狗州立公园。',
        considerations: [
          ['天气变化怎么对调', '12/26 拱门与 12/27 峡谷地可互换，高台地结冰改走低海拔 UT-128 河谷（🐾）；12/28 走 I-70/Salina/US-89 清雪主干道直达；12/29 锡安与 12/30 布莱斯可整天对调（优先把晴天留给高海拔布莱斯）；布莱斯封路则改低海拔 Page 线。'],
          ['宠物权限速查', '🐾 可带狗：死马点（户外/步道）、UT-128/UT-279 河谷、红峡谷（国家森林可走 Hoodoo/Pink Ledges 进石林）、布莱斯除 Piracy Point 外的全部铺装观景台（含南线 Rainbow/Yovimpa/Natural Bridge）与 Sunset↔Sunrise 柏油道、珊瑚粉红沙丘（户外/沙丘）；🚫 不可带狗：拱门与峡谷地全部步道/观景台、锡安假日接驳车及主峡谷其余步道、布莱斯所有未铺装土路与建筑内。'],
          ['加油与车内补给', '12/25 进 I-70 前在 Salina 必加满油（往东 104 mi 无沿线补给）；拱门步道口与峡谷地观景台均无饮水无餐饮（峡谷地仅游客中心 9:00-16:00 有水），随车常备干粮和每人 2 升水。']
        ]
      },
      {
        id: 'v2',
        shortLabel: '完整 10 天',
        name: '完整 10 天行程（含 Vegas 首尾）',
        cardKicker: '全周期 / 含首尾休整',
        cardTitle: '完整 10 天（含 Vegas 首尾）',
        cardLines: [
          '12/24 Vegas 汇合 → 犹他 7 天四大公园 → Vegas 跨年休整 → 1/2 返程',
          '<b>包含</b> 首晚汇合 + 犹他 7 天 + 元旦休整 + 1/2 退房返程',
          '<b>节奏</b> 12/28 直达转场、12/31 中午即到 Vegas 午休、1/1 整天休整'
        ],
        cardAction: '切换到全程 ↗',
        eyebrow: '04 / 每日行程 · 完整 10 天',
        titleHtml: '完整 10 天（含 Vegas 首尾）',
        miles: '犹他环线约 1,410 英里（另加各自首尾往返）',
        hours: '含首尾抵达与 Vegas 休整',
        warning: '跨年夜 Strip 傍晚起封路限行，12/31 下午早到停好车并留午休；1/2 机场还车请预留至少 2.5 小时',
        days: FULL_10D_DAYS,
        dropped: ['跨年夜傍晚开车挤 Las Vegas Blvd（优先乘 Monorail 或步行）'],
        droppedNote: '1/2 退房后留足加油、还车与机场接驳或自驾返程余量。',
        considerations: [
          ['抵达首晚采购', '12/24 晚顺手买好次日去 Moab 长途所需的饮用水和干粮，12/25 直接上高速更省时间并保证司机睡眠。'],
          ['跨年夜交通与午休', '12/31 走南线 13:00 左右即可到 Vegas 午休回血；跨年夜 Strip 封路、Monorail 连续运营，晚间出行预留出站步行与安检时间。'],
          ['1/2 返程节奏', '租车用户在机场外 3 英里内加满油，还车中心到航站楼坐免费接驳巴士需 10-15 分钟，建议提前 2.5 小时到达。']
        ]
      },
      {
        id: 'v3',
        shortLabel: '天气对调 / 雪天',
        name: '下雪 / 大雾 / 封路对调备选',
        cardKicker: '天气备选 / 遇雪对调',
        cardTitle: '天气对调与雪天备选',
        cardLines: [
          '支持 12/26↔27（拱门/峡谷地）、12/29↔30（锡安/布莱斯）整天对调',
          '<b>原则</b> 不走土路、避开 9,600 ft 的 Boulder Mountain，全走清雪主干道',
          '<b>替代</b> 高台地结冰改 UT-128 河谷；布莱斯封路改低海拔 Page 线'
        ],
        cardAction: '查看备选 ↗',
        eyebrow: '04 / 天气对调与雪天备选',
        titleHtml: '天气对调与雪天备选',
        miles: '全程清雪主干道',
        hours: '按当天 UDOT / NPS 路况切换',
        warning: '犹他红砂岩土路遇雨雪会变成很滑的粘泥，四驱也容易打滑；下雨下雪一律不上土路，只走柏油路',
        days: SNOW_FALLBACK_DAYS,
        dropped: ['所有非铺装土路（含 Shafer Trail）与 9,000 英尺以上高山垭口（Boulder Mountain / Scenic Byway 12 高段）'],
        droppedNote: '每天早上出发前看一眼 UDOT Traffic 与各公园官网实况再决定是否对调。',
        considerations: [
          ['每日查路况', 'UDOT Traffic App 看犹他公路清雪和摄像头；NPS App 看 Arches / Canyonlands / Zion / Bryce 实时封路通告。'],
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
    intro: '按日期切换查看全程路线、每日往返方向与雨雪备选方案，点击地图点位或下方站点查看详情与 Google Maps 定位。',
    ariaLabel: '冬季犹他四大国家公园与 Las Vegas 路线地图',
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
      'Canyonlands NP': [38.4600, -109.8207],
      'Dead Horse Point': [38.4699, -109.7407],
      'Kanab': [37.0475, -112.5263],
      'Zion NP': [37.2001, -112.9872],
      'Bryce Canyon NP': [37.6283, -112.1677],
      'Coral Pink Dunes': [37.0378, -112.7199]
    },
    hubNodes: ['Las Vegas (LAS)', 'St. George', 'Moab', 'Kanab'],
    shortNames: {
      'Las Vegas (LAS)': 'Vegas',
      'St. George': 'St. George',
      'Moab': 'Moab 3 晚',
      'Arches NP': '拱门 🚫',
      'Canyonlands NP': '峡谷地 🚫',
      'Dead Horse Point': '死马点 🐾',
      'Kanab': 'Kanab 3 晚',
      'Zion NP': '锡安峡谷',
      'Bryce Canyon NP': '布莱斯Rim 🐾',
      'Coral Pink Dunes': '粉红沙丘 🐾'
    },
    popupNotes: {
      'Las Vegas (LAS)': '起终点 · 首尾休整',
      'St. George': '去程休整点（过州界时钟快 1 小时，Salina 务必加满油）',
      'Moab': '连住 3 晚基地 · 12/26 拱门、12/27 峡谷地 + 顺路死马点',
      'Arches NP': '12/26 · 🚫 步道与观景台禁带狗 · 上午轻逛核心区 + 14:00 徒步 Delicate Arch',
      'Canyonlands NP': '12/27 · 🚫 步道与观景台禁带狗 · Island in the Sky + Upheaval Dome 短徒步',
      'Dead Horse Point': '12/27 同路日落 · 🐾 户外与步道可带狗 · 15:55-17:10 (17:04 日落)',
      'Kanab': '连住 3 晚基地 · 12/29 锡安往返、12/30 布莱斯往返',
      'Zion NP': '12/29 不带狗 · 09:00 出发 · 接驳车入谷走 Scout Lookout + Riverside Walk',
      'Bryce Canyon NP': '12/30 · 🐾 09:30 出发锁定完整南线：红峡谷进石林 + 游客中心纪念品/狗彩蛋 + 四大观景台 + 18 英里南线精选',
      'Coral Pink Dunes': '12/31 返程可选顺路 · 🐾 户外与沙丘可带狗（仅多绕 15-20m）'
    },
    routeLegs: {
      v1: [
        ['Las Vegas (LAS)', 'Moab', '约 7.5-8.5h · 472 mi', '12/25 北上去 Moab（时区 +1h · Salina 必加满油）', 'Las+Vegas,+NV/St.+George,+UT/Salina,+UT/Moab,+UT'],
        ['Moab', 'Arches NP', '含园内 1.5-2h · 58 mi', '12/26 全天 🚫 拱门核心区 + 14:00 徒步 Delicate Arch', 'Moab,+UT/Arches+National+Park+Visitor+Center,+UT/The+Windows+Trailhead,+UT/Delicate+Arch+Trailhead,+UT'],
        ['Moab', 'Canyonlands NP', '坐车 3-3.5h · 117 mi', '12/27 🚫 峡谷地（含 Upheaval Dome）+ 同路 🐾 死马点日落', 'Moab,+UT/Island+in+the+Sky+Visitor+Center,+UT/Upheaval+Dome+Trailhead,+UT/Grand+View+Point+Overlook,+UT/Dead+Horse+Point+State+Park,+Moab,+UT'],
        ['Moab', 'Kanab', '约 5.75-6.5h · 319 mi', '12/28 11:00 前退房走 I-70/Salina/US-89 直达（不绕哥布林谷）', 'Moab,+UT/Salina,+UT/Kanab,+UT'],
        ['Kanab', 'Zion NP', '往返 2.25-2.5h · 85 mi', '12/29 锡安不带狗：东线隧道 + Scout Lookout + Riverside Walk', 'Kanab,+UT/Checkerboard+Mesa,+UT/Zion+Canyon+Visitor+Center,+UT'],
        ['Kanab', 'Bryce Canyon NP', '含南线约 4.5-5h · 200 mi', '12/30 🐾 红峡谷 + 布莱斯核心观景台 + 18 英里南线精选 + Canyon Diner 晚饭', 'Kanab,+UT/Red+Canyon+Visitor+Center,+UT/Bryce+Canyon+Visitor+Center,+UT/Rainbow+Point,+Bryce+Canyon+National+Park,+UT/Sunset+Point,+Bryce+Canyon+National+Park,+UT'],
        ['Kanab', 'Las Vegas (LAS)', '约 3.5h · 200 mi', '12/31 走 AZ-389 回 Vegas 午休跨年（可选顺路 🐾 粉红沙丘）', 'Kanab,+UT/Colorado+City,+AZ/Las+Vegas,+NV']
      ],
      v2: [
        ['Las Vegas (LAS)', 'Moab', '约 7.5-8.5h · 472 mi', '12/25 去 Moab（Salina 必加满油）', 'Las+Vegas,+NV/Salina,+UT/Moab,+UT'],
        ['Moab', 'Kanab', '约 5.75-6.5h · 319 mi', '12/28 主干道直达 Kanab 住 3 晚', 'Moab,+UT/Salina,+UT/Kanab,+UT'],
        ['Kanab', 'Zion NP', '往返 2.25-2.5h · 85 mi', '12/29 锡安国家公园往返', 'Kanab,+UT/Zion+Canyon+Visitor+Center,+UT'],
        ['Kanab', 'Bryce Canyon NP', '往返 3.25-3.75h · 165 mi', '12/30 布莱斯国家公园往返', 'Kanab,+UT/Sunset+Point,+Bryce+Canyon+National+Park,+UT'],
        ['Kanab', 'Las Vegas (LAS)', '约 3.5h · 200 mi', '12/31 回 Vegas 跨年休整', 'Kanab,+UT/Colorado+City,+AZ/Las+Vegas,+NV']
      ],
      v3: [
        ['Las Vegas (LAS)', 'Moab', '约 7.5-8.5h · 472 mi', 'I-15 → I-70 全程州际高速', 'Las+Vegas,+NV/Salina,+UT/Moab,+UT'],
        ['Moab', 'Kanab', '约 5-6h · 319 mi', '遇雪走 I-70 W → Salina → US-89 S 清雪主干道', 'Moab,+UT/Salina,+UT/Kanab,+UT'],
        ['Kanab', 'Las Vegas (LAS)', '约 3.5h · 200 mi', '走低海拔 AZ-389 → UT-59 → I-15 回 Vegas', 'Kanab,+UT/Colorado+City,+AZ/Las+Vegas,+NV']
      ]
    },
    routePaths: {
      v1: ['Las Vegas (LAS)', 'St. George', 'Moab', 'Arches NP', 'Canyonlands NP', 'Dead Horse Point', 'Kanab', 'Zion NP', 'Bryce Canyon NP', 'Las Vegas (LAS)'],
      v2: ['Las Vegas (LAS)', 'St. George', 'Moab', 'Kanab', 'Zion NP', 'Bryce Canyon NP', 'Las Vegas (LAS)'],
      v3: ['Las Vegas (LAS)', 'St. George', 'Moab', 'Kanab', 'Las Vegas (LAS)']
    },
    routeStops: {
      v1: ['Las Vegas (LAS)', 'Moab', 'Arches NP', 'Canyonlands NP', 'Dead Horse Point', 'Kanab', 'Zion NP', 'Bryce Canyon NP'],
      v2: ['Las Vegas (LAS)', 'Moab', 'Kanab', 'Zion NP', 'Bryce Canyon NP'],
      v3: ['Las Vegas (LAS)', 'Moab', 'Kanab']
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
      { id: 'shoes-spikes', title: '准备抓地防水鞋 + 简易冰爪 + 头灯墨镜', desc: '防滑鞋与 $20 橡胶冰爪应付布莱斯、Mesa Arch 和精致拱门背阴薄冰；带头灯/手电和防晒墨镜。', html: '准备<b>抓地力好的防水徒步鞋</b> + <b>简易冰爪鞋套（Yaktrax/Microspikes）</b>应付布莱斯、Mesa Arch 与 Delicate Arch 末段背阴薄冰（忘带可在布莱斯门外 <b>Ruby\'s Inn</b> 租）；随身带<b>头灯/手电、墨镜与防晒霜</b>。' },
      { id: 'winter-kit', title: '带齐分层保暖衣物、车窗刮雪刷与实体卡现金', desc: '高台与布莱斯早晚严寒；备实体卡和少量现金用于州立公园与 Springdale 停车。', html: '备好<b>防风羽绒服、抓绒、帽子、手套和暖宝宝</b>应对高台与布莱斯低温，车上放一把<b>刮雪刷</b>；带<b>实体信用卡和少量现金</b>应付州立公园入园和 Springdale 停车。' },
      { id: 'offline-apps', title: '下载离线地图 + UDOT Traffic + NPS App', desc: '拱门、峡谷地、布莱斯和锡安很多地方没信号，每天出发前查 UDOT 与 NPS 实时路况。', html: 'Google Maps 提前下好 <b>Southern Utah + Moab + Page</b> 离线地图，装好 <b>UDOT Traffic</b>（查雪况与摄像头）和 <b>NPS App</b>（查拱门/峡谷地/锡安/布莱斯实时通告）。' },
      { id: 'xmas-food', title: '备好随车午饭干粮、充足饮用水与加油节点', desc: 'Salina 往东 104 英里无加油站；拱门与峡谷地园内无餐饮，自带三明治可省下中午回镇 1 小时。', html: '出发前买好路上干粮和饮用水（每人至少 2 升/天）：I-70 <b>Salina 到 Green River 有 104 英里无沿线补给</b>，12/26 拱门与 12/27 峡谷地园内均无餐饮，自带三明治简餐可省下中午往返 Moab 的时间。' }
    ],
    sourceBarLabel: '实时查路况与公园规则',
    sources: [
      { label: 'UDOT 犹他实时路况与摄像头 ↗', url: 'https://www.udottraffic.utah.gov/' },
      { label: 'NPS 拱门与峡谷地实时通告 ↗', url: 'https://www.nps.gov/cany/planyourvisit/conditions.htm' },
      { label: 'NPS 锡安圣诞接驳车与宠物规则 ↗', url: 'https://www.nps.gov/zion/planyourvisit/pets.htm' },
      { label: 'NPS 布莱斯冬季路况与宠物规则 ↗', url: 'https://www.nps.gov/brca/planyourvisit/pets.htm' }
    ]
  },

  mobile: {
    regions: [
      { id: 'all', label: '全部景点' },
      { id: 'moab', label: 'Moab 段' },
      { id: 'kanab', label: 'Kanab 段' }
    ],
    vaultTitle: '常用公共地址速查',
    vaultHint: '仅列公园与公共枢纽，点一下复制或导航',
    vaultItems: [
      { label: 'Moab 镇中心主街', value: 'Main St, Moab, UT 84532', sub: '距拱门南门 10 分钟 · 餐饮、超市与加油站集中区', navQuery: 'Downtown Moab, Main St, Moab, UT' },
      { label: '拱门国家公园游客中心', value: 'Arches National Park Visitor Center, Moab, UT', sub: '12/26 · 🚫 步道与观景台禁带狗 · 先查 Delicate Arch 结冰实拍', navQuery: 'Arches National Park Visitor Center, Moab, UT' },
      { label: '峡谷地 Island in the Sky 游客中心', value: 'Island in the Sky Visitor Center, Moab, UT', sub: '12/27 · 🚫 步道与观景台禁带狗 · 9:00-16:00 唯一补水点', navQuery: 'Island in the Sky Visitor Center, Canyonlands National Park, UT' },
      { label: 'Kanab 镇中心', value: 'Center St, Kanab, UT 84741', sub: '12/29 锡安与 12/30 布莱斯中转基地', navQuery: 'Downtown Kanab, Center St, Kanab, UT' },
      { label: '锡安国家公园游客中心', value: '1 Zion Park Blvd, Springdale, UT 84767', sub: '12/29 不带狗 · 满位停 Springdale 坐橙线转绿线 · 末班出谷 17:45', navQuery: 'Zion Canyon Visitor Center, Springdale, UT' },
      { label: '布莱斯游客中心 / 南线入口', value: 'Bryce Canyon Visitor Center, UT-63, UT 84764', sub: '12/30 · 冬季 08:00-16:30 · 买纪念品、领 B.A.R.K. 狗彩蛋与上厕所，门外 Canyon Diner 外带晚饭', navQuery: 'Bryce Canyon Visitor Center, UT-63, Bryce Canyon, UT' }
    ],
    progressTitle: '行程进度',
    progressHint: '完成一项点一下打钩',
    progressSteps: [
      { id: 'u2', name: 'Las Vegas → Salina 加油 → Moab', target: '12/25 · 472 mi' },
      { id: 'u3', name: '拱门核心区 + 精致拱门下午徒步（🚫）', target: '12/26 · Moab' },
      { id: 'u4', name: '峡谷地（🚫）+ 同路死马点日落（🐾）', target: '12/27 · Moab' },
      { id: 'u5', name: 'Moab → I-70/US-89 直达 Kanab', target: '12/28 · 319 mi' },
      { id: 'u6', name: '锡安主峡谷（Scout Lookout + Riverside Walk）', target: '12/29 · Kanab' },
      { id: 'u7', name: '红峡谷 + 布莱斯核心观景台与南线精选（🐾 全程带狗）', target: '12/30 · Kanab' },
      { id: 'u8', name: 'Kanab → Las Vegas（可选顺路粉红沙丘 🐾）', target: '12/31 · 200 mi' }
    ],
    checklistTitle: '出发检查',
    checklistHint: '与桌面版同步',
    stepActionRules: [
      {
        match: '晚间 · 抵达 Las Vegas',
        nav: 'Las Vegas, NV',
        tips: []
      },
      {
        match: '行前采购',
        nav: "Smith's Food and Drug, Las Vegas, NV",
        tips: []
      },
      {
        match: 'I-15 N',
        nav: 'St. George, UT',
        tips: [
          ['出发前查路况', '上高速前在 UDOT 看一眼犹他中部 I-70 山区实时降雪预警。']
        ]
      },
      {
        match: 'Virgin River Gorge',
        nav: 'Salina, UT',
        tips: [
          ['中途活动', '每开 1.5-2 小时下车活动 10-15 分钟，缓解长途驾驶疲劳。']
        ]
      },
      {
        match: '抵达 <b>Moab 镇中心</b>',
        nav: 'Downtown Moab, Main St, Moab, UT',
        tips: []
      },
      {
        match: 'Arches NP',
        nav: 'Arches National Park Visitor Center, Moab, UT',
        guideId: 'arches-np',
        tips: [
          ['🚫 宠物与补给', '全园所有步道与观景台禁带狗（仅限公路与停车场）；园内无餐饮无加油站，自带午饭不回镇可直接省 1 小时。']
        ]
      },
      {
        match: 'The Windows + Turret Arch',
        nav: 'The Windows Trailhead, Arches National Park, UT',
        tips: [
          ['省时顺路', 'The Windows 与 Double Arch 停同一片区一次走完；如果上午走得偏慢，直接跳过 Sand Dune Arch 留体力给下午精致拱门。']
        ]
      },
      {
        match: 'Delicate Arch Trail',
        nav: 'Delicate Arch Trailhead, Wolfe Ranch, Arches National Park, UT',
        tips: [
          ['寻路与结冰止损', '从南门入口开到 Wolfe Ranch 单程 30-35m；裸岩段紧跟小石堆（cairns）并带头灯，末段 183m 窄岩架结冰且无冰爪直接改 Lower Viewpoint 远观（跳过 Devils Garden 深段 Double O Arch）。']
        ]
      },
      {
        match: '返回 <b>Moab 镇中心</b>',
        nav: 'Downtown Moab, Main St, Moab, UT',
        tips: [
          ['镇上晚饭参考', 'Moab 主街餐馆集中（Moab Brewery、Pasta Jay\'s 等），今天步行约 8-10 km 好好吃顿热饭休息。']
        ]
      },
      {
        match: 'UT-128 上科罗拉多河公路',
        nav: 'UT-128 Scenic Byway, Moab, UT',
        guideId: 'moab-river-byways'
      },
      {
        match: 'Canyonlands NP',
        nav: 'Island in the Sky Visitor Center, Canyonlands National Park, UT',
        guideId: 'canyonlands-np',
        tips: [
          ['高台保暖', '台地海拔约 1,800m 无遮挡且风冷（-1°C 到 7°C），下车前穿好防风外套、帽子和手套。']
        ]
      },
      {
        match: 'Shafer Trail Viewpoint',
        nav: 'Upheaval Dome Trailhead, Canyonlands National Park, UT',
        tips: [
          ['避坑与野餐点', 'Shafer 在游客中心往里 0.9 mi，绝不开下结冰盘山土路；Upheaval Dome 背阴石阶防薄冰、止步第一观景台不爬第二观景台，起点自带野餐桌和洗手间。']
        ]
      },
      {
        match: 'Grand View Point',
        nav: 'Grand View Point Overlook, Canyonlands National Park, UT',
        tips: [
          ['步道取舍与撤离', 'Buck Canyon 仅顺路选停，跳过 White Rim Overlook / Aztec Butte / 结冰 Whale Rock；Grand View 边沿步道走 10-15m 折返即可，15:05-15:15 准时动身防错过死马点日落。']
        ]
      },
      {
        match: 'Dead Horse Point',
        nav: 'Dead Horse Point State Park, Moab, UT',
        guideId: 'dead-horse-point',
        tips: [
          ['州立公园与降温', '州立公园 $20/车（2 天有效），牵 6 ft 绳可走全部户外步道（游客中心建筑内禁宠）；16:30 后高台风冷降温快记得加衣。']
        ]
      },
      {
        match: '返回 Moab 吃晚饭、加满油',
        nav: 'Downtown Moab, Main St, Moab, UT',
        tips: []
      },
      {
        match: '从 Moab 退房出发',
        nav: 'Salina, UT',
        tips: []
      },
      {
        match: 'Salina 加油吃饭',
        nav: 'Salina, UT',
        tips: [
          ['冬季绕行提醒', 'Emigrant Pass 约 7,886 ft 留意暗冰；切勿跟导航抄 UT-143 / UT-14 冬季封闭山路。']
        ]
      },
      {
        match: '抵达 <b>Kanab 镇中心</b>',
        nav: 'Downtown Kanab, Center St, Kanab, UT',
        tips: []
      },
      {
        match: 'Checkerboard Mesa',
        nav: 'Checkerboard Mesa, Zion National Park, UT',
        guideId: 'zion-np',
        tips: [
          ['隧道与轻松备选', '普通全尺寸 SUV 过穿山隧道无需申请护送，进东门后大片无信号先下离线地图；若今天不想爬 305m 陡坡，可先停隧道东口走 Canyon Overlook（1.6 km / 1h，小车场满停东边 1/4 mi 厕所旁车位）。']
        ]
      },
      {
        match: 'Springdale 付费车位',
        nav: 'Zion Canyon Visitor Center, Springdale, UT',
        tips: [
          ['省时换乘', '进南门前留意路边“Parking Full”电子牌，已满就别进游客中心绕圈，直接停 Springdale（Zone A $25 / B $20 / C $15）坐免费橙线（10-15m 一班）到南门转绿线。']
        ]
      },
      {
        match: 'Scout Lookout',
        nav: 'The Grotto Shuttle Stop, Zion National Park, UT',
        tips: [
          ['发卡弯防滑与折返线', '11:30-14:45 正值全天最暖时段（8-14°C），但 Walter\'s Wiggles 背阴处仍可能有残冰，遇连续冰面无冰爪果断折返；若 13:15 还没到顶，按体力决定是否提前下撤。6 号站起点有洗手间和补水点。']
        ]
      },
      {
        match: '动态加停 Big Bend',
        nav: 'Downtown Kanab, Center St, Kanab, UT',
        tips: [
          ['Big Bend 机位与晚饭', '8 号站 Big Bend 仅下山方向停靠，可从谷底同时拍到刚爬过的 Angels Landing、Great White Throne 与维京河；穿山隧道普通小车 24 小时开放，饿了可先在 Springdale 吃热饭（Wild Thyme Bistro、Spotted Dog）再回 Kanab。']
        ]
      },
      {
        match: 'Riverside Walk',
        nav: 'Temple of Sinawava, Zion National Park, UT',
        tips: [
          ['弹性控制时间', '全程平坦柏油原路往返，如果上午换乘排队耗时偏长，可按剩余时间走 25-35 分钟即折返，保住返程的 Big Bend 观景与末班车余量。']
        ]
      },
      {
        match: 'Red Canyon',
        nav: 'Red Canyon Visitor Center, UT-12, Panguitch, UT',
        tips: [
          ['Kanab 备选买冰爪 & 红峡谷暗冰', '出发前可顺路问 Kanab 镇上 Willow Canyon Outdoor（263 S 100 E，07:00 开）或 Heritage Ace Hardware（850 S Hwy 89A，08:00 开，基础款约 $15-25）；红峡谷游客中心冬季关闭，泥泞或未清雪直接改路边短停。']
        ]
      },
      {
        match: 'Bryce Canyon Visitor Center',
        nav: 'Ruby\'s Inn Winter Adventure Center, 110 E Center St, Bryce Canyon City, UT',
        guideId: 'bryce-canyon',
        tips: [
          ['租 $10 冰爪最划算', 'Ruby\'s Inn Winter Activity Center（Ebenezer\'s 建筑内，09:00-18:00）租 Yaktrax 仅 $10（13:00 后 $7），用完 17:45 前顺路还掉；若需买鞋套也可看 Ruby\'s Inn General Store 或游客中心书店，随后进游客中心买纪念品与领 B.A.R.K. 狗彩蛋。']
        ]
      },
      {
        match: 'Rainbow Point',
        nav: 'Rainbow Point, Bryce Canyon National Park, UT',
        tips: [
          ['先南线再核心台', '12:00 先走南线避开中午较硬的 Bryce/Inspiration 冰坡；先开到 18 英里南端再往北回停右手边，Natural Bridge 距车场仅 16m；铺装观景台均可牵狗（跳过禁狗的 Piracy Point 与 Bristlecone Loop）。']
        ]
      },
      {
        match: '防镜面冰',
        nav: 'Bryce Point, Bryce Canyon National Park, UT',
        tips: [
          ['实拍冰坡止损红线', '12/29 实拍 Bryce Point 11.3% 斜坡与 Inspiration 已有镜面冰；牵狗绝不照搬无冰爪扶栏杆硬蹭，由戴冰爪的人牵狗、别边牵狗边举相机；无合适冰爪时 Bryce Point 停第一层平台，Inspiration 仅走下方平路（洗手间冬季关闭）。']
        ]
      },
      {
        match: 'Sunset Point',
        nav: 'Sunset Point, Bryce Canyon National Park, UT',
        tips: [
          ['有条件短下谷 & 傍晚光线', 'Queen\'s Garden 均坡 11%（最大 25%），只建议在路面非镜面冰且具备可靠抓地鞋爪时轮流陪狗下走 15-25 分钟折返（普通平底鞋配弹簧套遇冰坡果断放弃）；16:45 后云层开缝再留拍 17:19 日落。']
        ]
      },
      {
        match: 'Canyon Diner',
        nav: 'Canyon Diner, 25 North Main Street, Bryce Canyon City, UT',
        tips: [
          ['18:00 关门前先还冰爪', 'Ruby\'s Inn 租赁处（Ebenezer\'s 建筑）18:00 关门，务必 17:45 前先还冰爪，再去对面 Canyon Diner（11:30-19:00，支持线上下单外带）买热晚饭；18:10 返 Kanab 夜路背阴弯道留意融雪暗冰。']
        ]
      },
      {
        match: 'Kanab 退房出发',
        nav: 'Las Vegas, NV',
        tips: []
      },
      {
        match: 'Coral Pink Sand Dunes',
        nav: 'Coral Pink Sand Dunes State Park, Kanab, UT',
        guideId: 'coral-pink-dunes',
        tips: [
          ['🐾 州立公园与沙面', '州立公园 $15/车，牵 6 ft 绳可进户外与沙丘（建筑内禁宠）；木栈道观景后往右侧非 ATV 区走，早晨沙面冻硬注意护狗爪。']
        ]
      },
      {
        match: 'Las Vegas Strip 附近住宿',
        nav: 'Las Vegas Strip, Las Vegas, NV',
        tips: [
          ['跨年夜交通', '先午睡 2 小时回血再出门；Strip 傍晚起封路限行、Monorail 连续运营，晚间出行预留出站步行与安检时间。']
        ]
      },
      {
        match: '全天 · 休整',
        nav: 'Las Vegas Strip, Las Vegas, NV',
        tips: []
      },
      {
        match: '上午 · 退房补油',
        nav: 'Harry Reid Rent-A-Car Center, Las Vegas, NV',
        tips: []
      },
      {
        match: 'LAS Rental Car Center',
        nav: 'Harry Reid Rent-A-Car Center, Las Vegas, NV',
        tips: [
          ['预留接驳时间', '还车中心到航站楼坐免费接驳巴士需 10-15 分钟，建议至少提前 2.5 小时到达。']
        ]
      }
    ],
    offlineTip: {
      title: '进无信号区前先加载一次',
      body: '拱门、峡谷地、布莱斯和锡安内很多地方没信号。出发前在 Wi-Fi 下打开一次本页（或添加到主屏幕），没网也能看行程、带狗标注和景点说明。',
      links: [
        { label: 'UDOT 实时雪况 ↗', url: 'https://www.udottraffic.utah.gov/' },
        { label: 'NPS 犹他公园通告 ↗', url: 'https://www.nps.gov/state/ut/index.htm' }
      ]
    }
  },

  guides: {
    'arches-np': {
      id: 'arches-np',
      title: '拱门国家公园',
      subtitle: 'Arches National Park',
      kicker: '12/26 全天主力 · 🚫 步道与观景台禁带狗 · 上午轻逛 + 下午精致拱门',
      photo: 'assets/arches-winter.jpg',
      caption: '拱门国家公园 · 冬季红砂岩与远处 La Sal 雪山',
      navQuery: 'Arches National Park Visitor Center, Moab, UT',
      copyAddress: 'Arches National Park, Moab, UT 84532',
      summary: '全世界天然砂岩拱门最密集的公园。12/26 留了完整一天给拱门：上午沿 18 英里柏油主路轻逛核心拱门，车上吃简餐不回镇，路面干爽时 14:00 起步徒步标志性的 Delicate Arch，拍下午顺光并在天黑前下撤。',
      teaser: '两千座石拱成因、《夺宝奇兵 3》取景地与园内实用背景',
      factsStrip: [
        ['宠物权限', '🚫 不可带狗（仅公路/车场）'],
        ['游客中心', '12/25 闭馆 · 12/26 8:30-16:30'],
        ['建议时长', '10:00-17:00 (约 6-7h)']
      ],
      quickTips: [
        ['🚫 宠物权限', '全园所有步道与观景台均禁止带狗（即使柏油短道也不允许，仅限柏油公路和停车场内）。'],
        ['上午时间轴与车上简餐', '10:00 带齐三明治简餐和每人 2L 饮水出发（中午不回 Moab 省 1 小时），10:15 先停游客中心看 Delicate Arch 步道实拍雪冰照片并灌水 → Park Avenue（15m）→ Balanced Rock（15m）→ The Windows + Turret Arch（45m）→ Double Arch（30m）→ 12:45 车上吃简餐；时间充裕可加 Sand Dune Arch（13:15-13:50），上午偏慢直接删掉保精致拱门。'],
        ['Delicate Arch 下午主线（14:00-16:30）', '从入口开到 Wolfe Ranch 起点单程约 30-35 分钟。步道往返约 3-3.2 英里（4.8-5.15 km）、爬升约 480 ft（146 m，AllTrails 约 164-193 m），预留 2.5 小时：14:00 起步、15:00 抵达拍下午顺光、16:30 趁 17:03 日落前下撤回车（不硬等日落摸黑下裸岩，但仍备头灯/手电、墨镜防晒和防风外套）。裸岩段紧跟路边小石堆（cairns）防止走偏。'],
        ['结冰止损线与取舍', '抵达拱门前最后约 200 码（183 m）是贴崖窄岩架，冬季常结冰；若路面结冰且穿平底防滑较弱的鞋又没带冰爪，果断放弃上山，改停 Delicate Arch Lower Viewpoint 平走 100 码远观。Devils Garden 的 Landscape Arch（1.9 mi 往返）仅作可选、优先级低于精致拱门；Double O Arch 冬季陡坡窄脊直接跳过。']
      ],
      sections: [
        {
          tag: '地质',
          heading: '两千多座天然石拱是怎么形成的？',
          body: '三亿年前这里是浅海，干涸后留下数千英尺厚的地下盐层，上面压着厚红色砂岩。底层盐床受压缓慢向上拱起，把表层砂岩撑裂成一排排平行薄岩墙（Fins）。经过几百万年冬季冻融循环，雨水钻进岩缝结冰膨胀，把薄岩墙中间一块块撑塌，就留下这些天然石拱。'
        },
        {
          tag: '路线',
          heading: '为什么把 Delicate Arch 排在 14:00 而不是等到 17:03 日落？',
          body: '精致拱门上午背光、下午顺光最出片，且 14:00-15:00 是 Moab 冬季一天中最暖的时段。14:00 起步、15:00 拍照、16:30 回到停车场，既享受柔和顺光，又彻底避开天黑后在整块倾斜裸岩上摸黑找小石堆下山的风险（次日还有死马点看日落）。'
        }
      ],
      funFacts: [
        {
          tag: '地标',
          title: '犹他州车牌上的拱门就是 Delicate Arch',
          body: 'Delicate Arch 高约 52 英尺、跨度 32 英尺，独立立在像露天剧场一样的砂岩碗边缘，转过最后一道岩架弯角时才会突然出现在眼前。'
        },
        {
          tag: '电影',
          title: '《夺宝奇兵 3》开场骑马戏在这里实拍',
          body: '1989 年《印第安纳·琼斯与圣战奇兵》开头少年琼斯在双拱门（Double Arch）下骑马逃跑的镜头就在这里拍的。'
        },
        {
          tag: '入园',
          title: '2026 全年免分时入园预约',
          body: '2026 年取消了此前的分时段入园预约（Timed Entry），12 月底直接开车进园即可，且冬季人流比旺季少得多。'
        }
      ]
    },

    'canyonlands-np': {
      id: 'canyonlands-np',
      title: '峡谷地国家公园 · Island in the Sky',
      subtitle: 'Canyonlands National Park',
      kicker: '12/27 主力 · 🚫 步道与观景台禁带狗 · 1,800m 天空之岛高台',
      photo: 'assets/canyonlands-winter.jpg',
      caption: '峡谷地 Island in the Sky · Mesa Arch 与远处雪山',
      navQuery: 'Island in the Sky Visitor Center, Canyonlands National Park, UT',
      copyAddress: 'Grand View Point Rd, Moab, UT 84532',
      summary: '离 Moab 约 40 分钟车程的 Island in the Sky（天空之岛）是峡谷地最适合一日游的区域：与前一天近看拱门不同，这里主打百英里宏大峡谷全景，穿插 Mesa Arch 与 Upheaval Dome 两条短徒步（并在起点野餐区吃午饭），下午顺路去死马点看日落。',
      teaser: '天空之岛地质、Upheaval Dome 陨石坑与发卡弯历史',
      factsStrip: [
        ['宠物权限', '🚫 不可带狗（仅公路/车场）'],
        ['游客中心', '冬季 09:00-16:00（唯一补水）'],
        ['建议时长', '10:40-15:05 (约 4h25m)']
      ],
      quickTips: [
        ['🚫 宠物权限', '与拱门一样，全园所有步道、观景台与荒野区严禁带狗（仅限柏油公路与停车场内）。想带狗看同款大峡谷，下午原路出园走 UT-313 进死马点州立公园（🐾 户外与步道可带狗）。'],
        ['推荐串联顺序与节奏（10:40-15:05）', '10:40 游客中心（09:00-16:00，查雪冰与补水）→ 11:00 Shafer Trail Viewpoint（游客中心往里约 0.9 mi，比 Shafer Canyon Overlook 更直接俯瞰悬崖发卡弯，10-15m，绝不开下去）→ 11:25 Mesa Arch（0.6 mi / 1 km 环线，35m，无需 05:30 冒 -8°C 赶 07:34 日出）→ 12:15 Upheaval Dome 第一观景台（0.6 mi / +100 ft，35-50m，随后 13:10-13:35 在起点野餐区吃自带午饭并上厕所）→ 13:50 Green River Overlook（15-20m）→ 14:25 Grand View Point（35-45m，主观景台 + 沿平缓边沿步道短走一段）。'],
        ['为什么加 Upheaval Dome、跳过哪些步道？', '连看五六个峡谷观景台容易审美疲劳，Upheaval Dome 的巨型环形地质坑视觉反差很大，起点还自带野餐桌和洗手间（注意背阴石阶薄冰，平底鞋或遇冰止步第一观景台，不爬更陡的第二观景台）。Buck Canyon 顺路选停 5-10m；White Rim Overlook（1.8 mi）与 Grand View 景观重复跳过；Aztec Butte（1.4 mi）需手脚攀爬跳过；Whale Rock（0.8 mi）是大斜坡光滑裸岩且有落差，冬季优先度低跳过。'],
        ['15:05 撤离死线与保暖补给', '园内无餐饮无加油站，自带午饭与 2L/人水；天空之岛主路往返就有 34 英里，从最深处 Grand View Point 开到死马点主观景台需 45-55 分钟（26.7 mi），务必 15:05-15:15 动身。高台海拔约 1,800 米风冷（-1°C 到 7°C），分层穿防风外套、帽子手套，车上备多一件保暖层。']
      ],
      sections: [
        {
          tag: '地质',
          heading: 'Upheaval Dome：6,000 万年前陨石坑还是地下盐丘？',
          body: '周围全是平展的红色峡谷岩层，唯有 Upheaval Dome 中央岩层剧烈隆起、扭曲成直径约 3 英里的巨型环形构造，颜色也偏绿灰。学界主要有“地下盐层隆起”与“约 6,000 万年前陨石撞击”两种假说，2008 年在附近发现受冲击石英后，较新研究更倾向陨石撞击，但具体机制仍有讨论空间。'
        },
        {
          tag: '地理',
          heading: '为什么只去 Island in the Sky，不去另外三个区？',
          body: '官方把峡谷地划分为四个互不直通的区域：Island in the Sky（天空之岛）、The Needles（针峰区，距 Moab 约 1.5 小时且冬季游客中心关闭、主打长距离徒步）、The Maze（迷宫区，极偏远硬核越野）以及 The Rivers（河流区，漂流划艇）。跨区转场需 2-6 小时，一日游专玩天空之岛最合理。'
        }
      ],
      funFacts: [
        {
          tag: '地标',
          title: 'Mesa Arch 不用赶日出也很震撼',
          body: 'Mesa Arch 挂在千尺悬崖边缘，透过拱门洞口刚好框住远处的 Washer Woman 岩塔和白雪覆盖的 La Sal 山脉；冬季日出在 07:34（-8°C），11:30 顺路走 0.6 mi 环线光线依然漂亮且舒服得多。'
        },
        {
          tag: '历史',
          title: '悬崖下那条发卡弯土路最早是运铀矿的',
          body: '在 Shafer Trail Viewpoint 俯瞰的连续发卡弯最早是牧民赶牛的栈道，1950 年代铀矿热时被拓宽成运矿卡车道，直落 1,500 英尺到谷底（冬季易结冰，千万只在上面看，不要开下去）。'
        }
      ]
    },

    'dead-horse-point': {
      id: 'dead-horse-point',
      title: '死马点州立公园',
      subtitle: 'Dead Horse Point State Park',
      kicker: '12/27 与峡谷地同路日落 · 🐾 户外与步道可带狗 · 科罗拉多河大回弯',
      photo: 'assets/dead-horse-point.jpg',
      caption: '死马点 · 2,000 英尺高台看科罗拉多河回弯',
      navQuery: 'Dead Horse Point State Park, Moab, UT',
      copyAddress: 'Dead Horse Point State Park, UT-313, Moab, UT 84532',
      summary: '与峡谷地同走 UT-313 公路，户外与步道允许牵绳带狗，主观景台距车场仅 60 米柏油平路，12/27 下午从峡谷地出来正好留 75 分钟（15:55-17:10）看 17:04 科罗拉多河日落，且完全不用摸黑徒步。',
      teaser: '死马点传说、峡谷底蓝绿色盐池与经典电影取景地',
      factsStrip: [
        ['宠物权限', '🐾 户外与步道可带（6 ft 绳）'],
        ['门票费用', '$20/车（2 天有效 · 州立公园）'],
        ['建议停留', '15:55-17:10 (75m · 17:04 日落)']
      ],
      quickTips: [
        ['🐾 带狗走法与真实转场车程', '从峡谷地游客中心拐进死马点约 20 分钟，但从峡谷地最深处 Grand View Point 开回 UT-313 再进死马点主观景台实测约 26.7 英里 / 45-55 分钟，务必 15:05 前离开 Grand View Point。到车场后走 60 米柏油无障碍平路就是带护栏的主观景台，牵狗沿两侧崖顶散步并等 17:04 日落，75 分钟刚刚好（游客中心建筑内禁宠）。'],
        ['防风保暖与阴天取舍', '台地海拔近 1,800 米无遮挡，16:00 后降温明显（约 2-5°C 且有风），站着等日落记得加保暖层、戴帽子手套；如果当天阴云无夕阳或大家已经累了，也可以直接跳过回 Moab 吃热饭。'],
        ['无人机与避坑', '11-2 月园内允许飞无人机但需买 $10/天许可，且主观景台全年禁飞；观景台下方就是 Shafer Trail 悬崖土路，冬季易结冰打滑绝不开下去。']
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
          body: '不像国家公园步道普遍禁宠，犹他州多数州立公园（死马点、珊瑚粉红沙丘等）的户外和步道都允许 6 英尺牵绳宠物进入。'
        }
      ]
    },

    'moab-river-byways': {
      id: 'moab-river-byways',
      title: 'UT-128 科罗拉多河公路（可选 / 雪天备选）',
      subtitle: 'UT-128 Scenic Byway & Fisher Towers',
      kicker: 'Moab 河谷 · 🐾 全线可带狗 · 12/26 下午可选或高台地结冰备选',
      photo: 'assets/ut128-colorado-river.jpg',
      caption: 'UT-128 科罗拉多河公路与 Fisher Towers',
      navQuery: 'UT-128 Scenic Byway, Moab, UT',
      copyAddress: 'UT-128 Scenic Byway, Moab, UT 84532',
      summary: '从 Moab 往东北沿科罗拉多河开的免费景观公路，左侧河水、右侧红岩绝壁、全线可带狗。适合 12/26 逛完拱门下午想带狗透气，或高台地下雪封路时作 100% 柏油低海拔备选。',
      teaser: '低海拔柏油优势、天黑前折返与 Fisher Towers 远拍',
      factsStrip: [
        ['宠物权限', '🐾 全线河岸与停靠点可带狗'],
        ['门票费用', '免费（BLM 公共土地与公路）'],
        ['路况注意', '低海拔 1,200m · 后段无路灯']
      ],
      quickTips: [
        ['轻松开一段随时折返', '沿 UT-128 往东北开 20-30 分钟就能看到极壮观的河谷红岩和 Castle Valley，随时掉头回 Moab，赶在 17:03 日落前返回（后段无路灯）。'],
        ['Fisher Towers 路况', '21 英里处拐进 Fisher Towers 停车区有 2 英里碎石陡坡，雨雪湿滑直接留在 UT-128 柏油路上，到 25 英里标远拍同样清楚（不走含铁梯的 4.4 mi 完整步道）。']
      ],
      sections: [
        {
          tag: '地质',
          heading: '下雪天最稳的 Moab 备选',
          body: '因为海拔只有约 1,200 米且沿河走，周边 1,800 米高台地（峡谷地/死马点）下雪结冰时，UT-128 的柏油主路通常依然干爽好开。'
        }
      ],
      funFacts: [
        {
          tag: '电影',
          title: '西部片老取景地',
          body: 'Castle Valley 和 UT-128 河岸反复出现在《独行侠》和《西部世界》等影视镜头里。'
        }
      ]
    },

    'zion-np': {
      id: 'zion-np',
      title: '锡安国家公园',
      subtitle: 'Zion National Park · Scout Lookout 与主峡谷',
      kicker: '12/29 Kanab 往返主力 · 接驳车入谷 · 不带狗',
      photo: 'assets/zion-winter-canyon.jpg',
      caption: '锡安国家公园 · 维京河与冬季峡谷',
      navQuery: 'Zion Canyon Visitor Center, Springdale, UT',
      copyAddress: '1 Zion Park Blvd, Springdale, UT 84767',
      summary: '和布莱斯往下看相反，锡安最精彩的是坐接驳车深入峡谷底，上午亲自爬上 Scout Lookout 俯瞰千尺绝壁，下午沿维京河平走 Riverside Walk 仰望两岸高墙，体验一高一低两种完全不同的尺度。',
      teaser: '1930 年穿山隧道工程、Walter\'s Wiggles 与加州神鹫生态',
      routePoster: {
        src: 'assets/zion-route-poster.jpg',
        title: '12.29 锡安主峡谷徒步与接驳总览图',
        caption: '点击图片打开高清大图，手机端支持双指放大查看各站点与海拔细节'
      },
      factsStrip: [
        ['圣诞接驳车', '绿线 08:00-17:45 · 橙线至 18:00'],
        ['主力组合', 'Scout Lookout + Riverside Walk'],
        ['轻松备选', 'Canyon Overlook + 谷底短步道']
      ],
      quickTips: [
        ['09:00 准时出发 + 预留 75m 换乘', '锁定 09:00 从 Kanab 出发（别拖过 09:15），顺停棋盘山 10m 穿隧道到谷底。圣诞周 08:00-12:00 为排队高峰，路边电子牌若已显示游客中心满位直接停 Springdale（Zone A $25 / B $20 / C $15）坐免费橙线转绿线，整套停车+排队+坐车到 6 号站预留 75 分钟（10:15-11:30）。'],
        ['主菜：6 号站 Scout Lookout（11:30-14:45）', '往返约 6-7 km、爬升约 305 m（免抽签，3-3.25h）：经清凉的 Refrigerator Canyon 与 21 道发卡弯 Walter\'s Wiggles 登顶，山顶边休息啃干粮边看峡谷全景，到顶原路折返不进需抽签的铁链段。背阴弯道冬季易有残冰，遇连续冰面无冰爪果断折返。'],
        ['副菜：9 号站 Riverside Walk（15:05-16:20）', '坐绿线从 6 号站到 9 号站（约 20m），平走 3.5 km 柏油河畔道直抵 The Narrows 涉水入口折返（冬季不下水；若上午排队偏久，可灵活提前折返）。'],
        ['9 号站动态加点表与末班车红线', '按回到 9 号站的时间决定返程：15:30 前可停 8 号站 Big Bend（从谷底仰望刚爬过的 Angels Landing 与 Great White Throne，仅下山停靠）+ 7 号站 Weeping Rock（2025 年 9 月重开，0.4 mi 陡坡，无冰再走）；15:30-16:20 优先停 Big Bend 拍 10-15 分钟；16:25 后直接出谷，确保稳赶 17:45 绿线与 18:00 Springdale 橙线末班。']
      ],
      sections: [
        {
          tag: '徒步取舍',
          heading: '为什么走 Scout Lookout，跳过 Angels Landing 铁链段与 The Narrows？',
          body: 'Scout Lookout 是 Angels Landing 的必经观景台，既能完整体验最经典的 21 连弯爬升和俯瞰主峡谷的视角，又不需要抽签（Permit）也不用抓铁链走两侧千尺悬崖的窄山脊。The Narrows 冬季河水刺骨必须租干式防水服与涉水鞋，Watchman Trail 近期处于封闭状态，因此集中精力走 Scout Lookout + Riverside Walk 性价比最高。'
        },
        {
          tag: '工程',
          heading: '1930 年通车的 1.1 英里穿山隧道',
          body: 'Zion-Mount Carmel Tunnel 耗时三年在实心纳瓦霍砂岩山体里打通，当年建成时是全美非城市区域最长的公路隧道。隧道每隔一段在崖壁上凿有采光窗（Gallery Windows），开车经过时能透过窗口看到外面峡谷，普通小车和全尺寸 SUV 24 小时可正常通行。'
        }
      ],
      funFacts: [
        {
          tag: '生态',
          title: '在 Scout Lookout 抬头留意极度濒危的加州神鹫',
          body: '加州神鹫（California Condor）翼展接近 3 米，是北美最大的陆地飞鸟。它们常借 Scout Lookout 与 Angels Landing 悬崖边的上升气流滑翔，运气好能看到带编号翼标的个体从头顶掠过。'
        },
        {
          tag: '地理',
          title: '棋盘山（Checkerboard Mesa）的格子纹是自然形成的',
          body: '东门路边满是方格纹的奶油色岩峰叫棋盘山：横纹是 1.9 亿年前古沙丘沉积层理，竖纹是无数个冬天冻融循环拉出来的垂直裂纹，交错成了棋盘格。'
        }
      ]
    },

    'bryce-canyon': {
      id: 'bryce-canyon',
      title: '布莱斯国家公园与红峡谷',
      subtitle: 'Bryce Canyon NP & Red Canyon · 🐾 南线先行防冰版',
      kicker: '12/30 Kanab 往返 · 09:30 出发 · 租 $10 冰爪 + 先南后北',
      photo: 'assets/bryce-snow-hoodoos.jpg',
      caption: '布莱斯峡谷 · 冬季白雪和橘红色石林',
      navQuery: 'Bryce Canyon Visitor Center, UT-63, Bryce Canyon, UT',
      copyAddress: 'Bryce Canyon National Park, UT 84764',
      summary: '全世界石柱（Hoodoos）最密集的公园。结合 12/29 实拍 Bryce Point 与 Inspiration 已有镜面冰，12/30 优化为先拿防滑装备、12:00 先走完整 18 英里南线、14:00 最暖时段看结冰双台、15:15 走 Sunset↔Sunrise（按鞋爪和路面决定是否轮流短下谷），18:00 前还冰爪吃热晚饭。',
      teaser: '石林冻融成因、大阶梯（Grand Staircase）3 亿年地层与防滑冰爪租买攻略',
      routePoster: {
        src: 'assets/bryce-route-poster.jpg',
        title: '12.30 布莱斯防冰优化版一图流（南线先行 + 午后核心台）',
        caption: '点击图片打开高清大图，手机端支持双指放大查看 11:30 租冰爪、12:00 先南线、14:00 午后双台与海拔节奏'
      },
      factsStrip: [
        ['冰爪租买', 'Ruby\'s 租 $10 (09-18) · Kanab 可先看'],
        ['防冰顺序', '12:00 先南线 → 14:00 午后看双冰坡'],
        ['宠物权限', '🐾 红峡谷进石林 · 布莱斯铺装面']
      ],
      quickTips: [
        ['防滑鞋套怎么搞定最划算（租 $10 / 买 $15-25）', '12/29 实拍 Bryce Point 与 Inspiration 已有镜面硬冰，牵狗务必配防滑鞋套。最划算且零浪费是进园前 3 分钟在门外 Ruby\'s Inn Winter Activity Center（Ebenezer\'s 建筑内，09:00-18:00）租 Yaktrax（$10/双，13:00 后 $7，用完 17:45 前还）；出发前也可先顺脚问 Kanab 镇上 Willow Canyon Outdoor（263 S 100 E，07:00 开）或 Heritage Ace Hardware（850 S Hwy 89A，08:00 开，基础款约 $15-25）。门外 Ruby\'s Inn General Store 与游客中心书店亦可兜底。'],
        ['12:00 先走完整南线，14:00 最暖时段再看双冰坡', '10:45 红峡谷进石林 → 11:30 租冰爪 + 游客中心买纪念品与领 B.A.R.K. 狗彩蛋 → 12:00 直开 18 英里南端 Rainbow/Yovimpa（2,778m 看 Grand Staircase）并由南向北右手边回停 Natural Bridge（距车场仅 16m）。14:00 升到 1-2°C 时再看最滑的 Bryce Point（最后 78m 为 11.3% 坡，无合适冰爪停第一层）和 Inspiration Point（带狗仅限下方铺装台，洗手间冬季关闭）。'],
        ['🐾 Sunset↔Sunrise 与有条件短下谷（15:15-17:20）', '停 Sunset Point 牵 6 ft 绳慢走柏油 Rim 往返 Sunrise Point（1.6 km）。若同伴愿意在 Rim 陪狗，且具备可靠防滑鞋爪、步道入口非连续镜面硬冰，其他人可沿 Queen\'s Garden（均坡 11%，最大 25%）下走 15-25 分钟体验石林再原路折返；若仅穿普通平底鞋配弹簧套且冰滑则直接放弃。16:45 后视云层缺口决定是否留拍 17:19 日落。'],
        ['17:45 前先还冰爪 + Canyon Diner 晚饭与夜路防冰', 'Ruby\'s Inn 租赁处（Ebenezer\'s 建筑）18:00 关门，务必 17:45 前先还冰爪，再去对面 Canyon Diner（冬季 11:30-19:00，支持线上下单）外带热汉堡/披萨当晚饭。约 18:10 启程开 76 mi（约 1.5h）回 Kanab，日落后气温跌回零下，UT-12 与 US-89 背阴弯道留意融雪暗冰。']
      ],
      sections: [
        {
          tag: '地质',
          heading: '站在 Yovimpa Point 看懂“大阶梯（Grand Staircase）”',
          body: '美国西南部的几大公园在地质上是上下叠在一起的阶梯：布莱斯在最顶层（最年轻的粉红悬崖），前一天刚逛完的锡安在中间层，更深处则是大峡谷的古老岩层。站在 2,778 米的 Yovimpa Point 向南眺望，晴朗时视野可超过 160 公里，一眼串起跨越约 3 亿年的地质层序。'
        },
        {
          tag: '地质',
          heading: '布莱斯不是河冲出来的峡谷，是冻出来的石林',
          body: '布莱斯没有大河，是高原边缘靠“冻融作用（Frost Wedging）”形成的。这里海拔 2,400-2,778 米，一年超过 170 天白天零上融雪、夜里零下结冰：雪水渗进石灰岩裂缝后结冰体积膨胀 9%，一点点把岩壁撑裂成竖直石柱（Hoodoos）。'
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
          tag: '冷知识',
          title: 'Natural Bridge 其实是天然拱门，而且能从高处俯拍',
          body: '位于南线 12.25 英里的 Natural Bridge 在地质学上属于雨水侵蚀形成的天然拱门（Arch）而非河流冲出的天然桥；和拱门国家公园大多仰拍不同，这里能从高处俯拍橙红拱门与背后的深绿松林和白雪，反差很特别。'
        },
        {
          tag: '宠物',
          title: '游客中心可以领官方 B.A.R.K. Ranger 彩蛋',
          body: '布莱斯官方有 B.A.R.K. Ranger 狗狗护林员项目（同伴进游客中心前台询问即可，狗在门外等），宣读宠物守则能给狗狗领小零食，也能顺手买一枚官方徽章留纪念。'
        }
      ]
    },

    'coral-pink-dunes': {
      id: 'coral-pink-dunes',
      title: '珊瑚粉红沙丘州立公园（12/31 可选顺路）',
      subtitle: 'Coral Pink Sand Dunes State Park',
      kicker: 'Kanab 西南 25 分钟 · 🐾 户外与沙丘可带狗 · 返 Vegas 仅多绕 15-20m',
      photo: 'assets/coral-pink-dunes.jpg',
      caption: '珊瑚粉红沙丘 · 冬季沙丘与远山',
      navQuery: 'Coral Pink Sand Dunes State Park, Kanab, UT',
      copyAddress: '12500 Sand Dune Rd, Kanab, UT 84741',
      summary: '科罗拉多高原上唯一一片大型活沙丘，和前面四个红岩公园视觉反差很大。就在 12/31 从 Kanab 走 AZ-389 回 Las Vegas 的西行方向上，仅多绕 15-20 分钟，户外与沙丘允许牵绳带狗。',
      teaser: '粉红沙丘风力成因与当地特有虎甲虫生态',
      factsStrip: [
        ['宠物权限', '🐾 户外与沙丘可带狗（6 ft 绳）'],
        ['门票费用', '$15/车（州立公园）'],
        ['顺路耗时', '50 - 60 分钟（不影响 Vegas 午休）']
      ],
      quickTips: [
        ['🐾 带狗走法与顺路节奏', '12/31 10:00 Kanab 退房先逛 50-60 分钟：木栈道观景（5-10m）→ 往右侧非 ATV 徒步保护区走进沙丘拍照玩沙（35-45m）→ 清鞋（10m）；建筑内禁宠。早晨沙面可能冻硬结壳，注意保护狗爪。'],
        ['接 AZ-389 回 Vegas', '玩完顺着沙丘路直接接 AZ-389 → UT-59 → Hurricane → I-15 S 回 Vegas，靠 -1h 时差 14:00 PST 前照样到酒店午休迎接跨年；遇大风或想早回 Vegas 可直接跳过。']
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
    }
  },

  footer: {
    brand: 'UTAH PARKS · LAS VEGAS',
    tagline: '冬季犹他四大国家公园自驾路线',
    defaultRouteHtml: 'Las Vegas → Moab（拱门 / 峡谷地）→ Kanab（锡安 / 布莱斯）→ Las Vegas',
    planRoutes: {
      v1: 'Las Vegas → Moab (3 晚：拱门 + 峡谷地) → Kanab (3 晚：锡安 + 布莱斯) → Las Vegas<br>犹他四大国家公园 7 天环线',
      v2: 'Vegas 汇合 → 犹他 7 天四大公园 → Vegas 跨年休整 → 返程<br>完整 10 天路线',
      v3: '下雪备选：12/26↔27 或 UT-128 · 12/28 直走 I-70/US-89 · 12/29↔30 对调或 Page · AZ-389 回 Vegas<br>全程柏油主干道'
    },
    topLabel: '回到顶部 ↑'
  }
};
