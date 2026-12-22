// 2026 Christmas Utah & Las Vegas Road Trip (Public sanitized guide)
// NOTE: Public repo: flights, specific hotels/addresses, personal reservations, and party details are omitted.

const UTAH_CORE_DAYS = [
  {
    date: '12.25',
    weekday: '周五 · 圣诞节 · 第 1 天',
    title: 'Las Vegas 取车 → 开去 Moab',
    body: '今天主要是赶路：上午在 LAS 机场租车中心取四驱 SUV，走 I-15 和 I-70 去 Moab（约 468 英里、纯开车约 6.5 小时，犹他比 Vegas 快 1 小时），傍晚到达 Moab 镇上休整。',
    steps: [
      ['上午 · 机场取车', '在 <b>LAS 机场租车中心</b>取四驱全尺寸 SUV，核对四驱、胎纹和玻璃水尽快出发。', true],
      ['上午 · 顺路上路', '尽量前一晚备好水和干粮，不在 Vegas 超市耗太久，满油直接走 <b>I-15 N</b> 上高速。'],
      ['午后 (UT +1h)', '穿过 Virgin River Gorge，在 <b>St. George 或 Cedar City</b> 快速加油、上厕所休整 15-20 分钟（进犹他后<b>时钟快 1 小时</b>；进 I-70 无人区前留足油）。'],
      ['傍晚 · 抵达 Moab', '抵达 Moab 镇中心办理入住并用餐休整（圣诞节当天部分餐馆可能歇业，提前确认营业情况）。', true],
    ],
    drive: '约 468 英里 · 纯开车约 6.5 小时（时区 +1 小时）',
    stay: 'Moab 镇中心住宿 · 第 1 晚',
    charge: '进 I-70 无人区前加满油',
    risk: '长途 468 英里加 1 小时时差，建议上午尽早出发并控制沿途停留时间，避开夜路'
  },
  {
    date: '12.26',
    weekday: '周六 · 第 2 天',
    title: '拱门国家公园（🚫 禁带狗）+ 死马点（🐾 户外可带狗）',
    body: '上午开拱门国家公园 18 英里柏油主路，只走平缓短步道；下午去户外与步道允许带狗的死马点州立公园看峡谷河弯和 17:03 日落。',
    steps: [
      ['09:30 - 12:30', '<b>【🚫 步道与观景台禁带狗】</b>进<b>拱门国家公园（Arches NP）</b>，先去游客中心（12/26 08:30-16:30 开放）看当天步道实拍雪况，再开 18 英里柏油主路停靠 <b>Park Avenue、Balanced Rock、The Windows、Double Arch、Sand Dune Arch 和 Skyline Arch</b>（不走结冰陡坡）。', true],
      ['12:30 - 14:00', '回 Moab 镇上吃午饭休息。'],
      ['14:15 - 17:15', '<b>【🐾 户外与步道可带狗】</b>沿 UT-313 去<b>死马点州立公园（Dead Horse Point State Park）</b>，牵绳走有护栏的平缓悬崖边道（East/West Rim），看 2,000 英尺下的科罗拉多河弯和 17:03 日落。', true],
      ['17:45 · 回镇晚饭', '天黑后开 40 分钟回 Moab 吃晚饭休息。'],
    ],
    drive: '当天约 115 英里 · 全程柏油路',
    stay: 'Moab 镇中心住宿 · 第 2 晚',
    charge: '死马点门票 $20/车（不通用国家公园年卡）',
    risk: '拱门内步道口没有饮用水，每人至少带 2 升水；死马点台地日落风冷，注意保暖'
  },
  {
    date: '12.27',
    weekday: '周日 · 第 3 天',
    title: 'Moab 两条河谷公路（🐾 全线可带狗）· UT-279 & UT-128',
    body: '以柏油河谷公路为主、全线可带狗：上午开 UT-279 柏油段看岩画和恐龙脚印，下午开 UT-128 看科罗拉多河谷和 Fisher Towers。',
    steps: [
      ['09:30 - 11:30', '<b>【🐾 全线可带狗】</b>开 <b>UT-279 Potash Road</b>（前 17 英里全柏油，铺装尽头前掉头，不走后段 Shafer 越野土路）：路边停看<b>原住民岩画（Petroglyphs）</b>，再去 6 英里处 <b>Poison Spider</b> 短走 0.2 英里小坡看<b>恐龙脚印</b>。', true],
      ['12:00 - 13:30', '回 Moab 吃午饭休息。'],
      ['13:45 - 16:45', '<b>【🐾 全线可带狗】</b>开 <b>UT-128 上科罗拉多河公路</b>，路过 <b>Castle Valley</b>；干天可拐进 2 英里碎石路去 <b>Fisher Towers 停车区</b>，雨雪湿滑则直接在 UT-128 公路 25 英里标观景点远拍（不走带铁梯的 4.4 mi 完整步道），17:03 天黑前返回（后段无路灯）。', true],
      ['17:15 · 晚间整理', '回 Moab 吃晚饭、加满油，准备明天 09:00 前退房去 Kanab。'],
    ],
    drive: '当天约 85 英里 · 河谷公路',
    stay: 'Moab 镇中心住宿 · 第 3 晚',
    charge: 'Moab 镇上先加满油再跑明天长途（UT-279 沿线无信号无补给）',
    risk: 'UT-279 铺装尽头后的越野土路和 Corona Arch（带铁梯钢索）不走；UT-128 天黑后无路灯，16:45 前返程'
  },
  {
    date: '12.28',
    weekday: '周一 · 第 4 天',
    title: 'Moab → 哥布林谷 / 穹顶礁（二选一）→ Kanab',
    body: '长途转移日：从 Moab 到 Kanab 经哥布林谷纯开车约 365 英里 / 6 小时，经哥布林谷再绕穹顶礁约 355 英里 / 6.3 小时且容易天黑开山路。建议 09:00 前出发，哥布林谷和穹顶礁二选一，赶在 17:20 日落前到 Kanab。',
    steps: [
      ['08:45 - 09:00', '从 Moab 退房出发沿 US-191 N → I-70 W 西行。出发前买好午饭干粮和水（哥布林谷无餐饮、冬季 Torrey 餐馆极少），查 UDOT 实时雪况。'],
      ['10:45 - 12:15', '<b>【方案 A 主推 · 🐾 户外与谷底可带狗】</b>去<b>哥布林谷州立公园（Goblin Valley State Park）</b>，从观景台走约 50 级台阶下到沙谷（地面略有起伏），在 Valley 1-2 蘑菇石柱间散步（留意石缝结冰水洼别伤狗爪）。', true],
      ['12:15 - 17:00', '<b>二选一南下 Kanab</b>：玩完哥布林谷直接走 <b>I-70 W → Salina → US-89 S</b>（约 265 mi / 4.3h，清雪主干道）日落前到 Kanab；若更想去<b>穹顶礁（Capitol Reef NP）</b>，<b>【🐾 无围栏果园/车场/柏油道可带狗 · 🚫 Goosenecks/Sunset/Hickman 步道禁带狗】</b>，建议跳过哥布林谷直奔 UT-24（总计约 310 mi / 5.2h），避免天黑开山路。', true],
      ['17:00 - 17:30', '抵达 <b>Kanab 镇中心</b>办理入住，镇上用晚餐休整。', true],
    ],
    drive: '选哥布林谷约 365 英里 / 纯开车 6 小时；选穹顶礁约 310 英里 / 5.2 小时',
    stay: 'Kanab 镇中心住宿 · 第 1 晚',
    charge: '哥布林谷门票 $20/车（2 天有效）；Green River 或 Salina 加油',
    risk: '哥布林谷和穹顶礁都逛时间排不下（17:20 日落）；I-70（最高 7,886 ft）与 US-89 虽为优先清雪主干道但海拔不低，有雪注意控速，绝不走 9,600 ft 的 Boulder Mountain（UT-12）'
  },
  {
    date: '12.29',
    weekday: '周二 · 第 5 天',
    title: '红峡谷 + 布莱斯峡谷（🐾 柏油边道可带狗）',
    body: '上午路过全线可带狗的红峡谷隧道，之后去布莱斯峡谷走允许带狗的 Sunset ↔ Sunrise 柏油悬崖边道，不下结冰谷底；顺路 US-89 还有可选短停 Belly of the Dragon。',
    steps: [
      ['09:30 - 11:00', '<b>【🐾 全步道可带狗 · 免费】</b>在 Kanab 吃完早饭出发，沿 US-89 N → UT-12 E 穿过<b>红峡谷（Red Canyon）</b>两个红岩隧道（海拔约 7,100 ft，留意隧道口背阴暗冰），停靠走短平的 Photo Trail（游客中心和洗手间冬季关闭）。', true],
      ['11:00 - 14:30', '<b>【🐾 Sunset↔Sunrise 柏油 Rim 与观景台可带狗 · 🚫 下谷步道禁带狗】</b>进<b>布莱斯峡谷国家公园（Bryce Canyon NP）</b>，牵绳走平缓柏油边道（单程 0.5 英里 / 往返 1 英里）看雷神之锤和石林，再开车停靠 <b>Inspiration Point（背阴段易结冰、洗手间冬季关闭）和 Bryce Point</b>。', true],
      ['14:30 - 16:30', '园内 Lodge 与餐厅冬季关闭（General Store 冬季营业不保证），建议自带干粮或在公园门外 <b>Ruby\'s Inn</b> 吃热饭（忘带冰爪也能在这儿租）。最晚 15:30 下山避开暗冰；回程 US-89 距 Kanab 北 16 英里处顺路可停 <b>Belly of the Dragon【🐾 可带狗】</b>（短土路，干天再去）。'],
      ['17:00 · 回到 Kanab', '回 Kanab 吃晚饭。布莱斯早晚可达 -10°C、白天常在零下至 3°C，今天穿最厚羽绒服 + 帽子手套暖宝宝 + 防水防滑鞋/冰爪。'],
    ],
    drive: '往返约 165 英里 · 含高海拔山路',
    stay: 'Kanab 镇中心住宿 · 第 2 晚',
    charge: '布莱斯门票 $35/车（或用国家公园年卡，详见行前费用说明）',
    risk: 'Navajo Loop（Wall Street 段冬季常因落石积雪封路）很滑且禁带狗，不下谷底；只走上方柏油边道，备好冰爪鞋套'
  },
  {
    date: '12.30',
    weekday: '周三 · 第 6 天',
    title: '珊瑚粉红沙丘 + 蘑菇石林 / 马蹄湾（🐾 全天可带狗）',
    body: '全天都是轻松路线、户外可带狗：上午去珊瑚粉红沙丘，中午回 Kanab 吃饭，13:30 准时出发走 US-89 东线看蘑菇石林，16:00-16:15 到 Page 看马蹄湾 17:18 日落。',
    steps: [
      ['09:30 - 11:30', '<b>【🐾 户外与沙丘可带狗】</b>开车 25 分钟去<b>珊瑚粉红沙丘州立公园（Coral Pink Sand Dunes State Park）</b>，走过木栈道就是橙粉色沙坡（冬天沙不烫脚，但早晨冻硬的沙壳边缘较硬，留意狗爪）。', true],
      ['11:50 - 13:20', '回 Kanab 镇上吃午饭休息，13:30 准时往东出发，给下午两处景点留足日落前余量。'],
      ['14:15 - 15:20', '<b>【🐾 全程可带狗】</b>沿 US-89 E 开 45 分钟到 <b>Toadstool Hoodoos（蘑菇石林）</b>：免费停车、往返 1.6 英里沿干河床缓坡（松散砂岩雨雪后易滑），最晚 15:25 动身去 Page。', true],
      ['16:00 - 17:35', '<b>【🐾 全程可带狗】</b>继续往东 35-40 分钟到亚利桑那 Page 看<b>马蹄湾（Horseshoe Bend）</b>，日落前（17:18 MST）进停车场（日落后约 20 分钟关门），走往返约 1.5 英里压实沙土路到护栏平台，日落后立刻带手机手电返回（隔壁羚羊谷 🚫 禁带狗本次不去）。', true],
    ],
    drive: '含马蹄湾约 195 英里 · 不去马蹄湾约 135 英里',
    stay: 'Kanab 镇中心住宿 · 第 3 晚',
    charge: '粉红沙丘 $15/车；马蹄湾停车 $10（须实体卡或现金）',
    risk: '马蹄湾只有主平台有护栏且步道无路灯/无洗手间，日落后立刻返程并备防风厚外套；蘑菇石林雨雪后泥路易脏鞋'
  },
  {
    date: '12.31',
    weekday: '周四 · 跨年夜 · 第 7 天',
    title: 'Kanab → 锡安隧道与 Pa\'rus 步道（🐾 可带狗）→ 返回 Las Vegas',
    body: '返程顺路穿行锡安东线红岩隧道，在唯一允许带狗的 Pa\'rus Trail 沿河散步；下午过州界时钟慢回 1 小时回到 Las Vegas 休整。',
    steps: [
      ['08:30 - 09:30', 'Kanab 吃早饭退房（前一晚先查 NPS 路况通告），走 US-89 → UT-9 从东门进<b>锡安国家公园（Zion NP）</b>，停靠<b>棋盘山（Checkerboard Mesa）</b>，东线岩壁上常能看到<b>沙漠大角羊</b>。'],
      ['09:30 - 11:30', '穿过 1.1 英里<b>锡安-卡梅尔穿山隧道</b>下到谷底；<b>【🐾 Pa\'rus Trail 可带狗（牵绳 ≤ 6 ft / 1.8m）· 🚫 假日接驳车与主峡谷其余步道禁带狗】</b>（12/26-1/2 接驳车排队很久，不坐接驳车，09:30 左右停游客中心走柏油平路 <b>Pa\'rus Trail</b>）。', true],
      ['11:30 - 13:30 (PST)', '从 Springdale 出园走 I-15 S 回 Vegas（纯开车约 2.5 小时，过内华达州界<b>时钟慢回 1 小时</b>，避开 16:30 天黑）。'],
      ['下午 · 返回 Vegas', '抵达 <b>Las Vegas Strip 附近住宿</b>休整，晚间跨年活动尽量避开 Strip 自驾（可优先乘 Monorail 或步行，预留安检和人流时间）。', true],
    ],
    drive: '约 205 英里 · 开车 3.5-4 小时（时区 -1 小时）',
    stay: 'Las Vegas 住宿 · 第 1 晚',
    charge: '锡安门票 $35/车（或用国家公园年卡，详见行前费用说明）',
    risk: '12/31 锡安游客中心车位紧，尽量 09:30 前到；跨年夜 Strip 会封路限行，下午尽量早点停好车'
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
      ['行前采购', '顺路买好次日长途所需的饮用水和干粮，早点休息。'],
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
    body: '跑完 7 天公路在 Vegas 休息一天，自由安排吃饭、逛街或晚间演出。',
    steps: [
      ['全天 · 休整', '睡懒觉、吃饭、逛街或按个人安排看晚间演出（Strip 沿线可优先乘 Monorail）。'],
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
    date: '12.26 - 27',
    weekday: 'Moab 下雪/泥泞备选',
    title: '全柏油路线 · 不走土路、不走结冰步道',
    body: '如果 Moab 下雨下雪导致土路变泥，全部改成 100% 柏油路观景。',
    steps: [
      ['上午 · 拱门主路', '<b>【🚫 步道禁带狗】Arches Scenic Drive</b> 全程柏油优先清雪，开完 18 英里在柏油停车区看雪中拱门。', true],
      ['下午 · 河谷公路', '<b>【🐾 全线可带狗】</b>开海拔较低（约 1,200m）的 <b>UT-128</b> 和 <b>UT-279</b> 柏油主路，河谷比台地暖和约 5°C，不易积雪。', true],
    ],
    drive: '全程 100% 柏油路',
    stay: 'Moab 镇中心住宿',
    charge: '出发前用 UDOT Traffic App 看路面颜色',
    risk: '下雨下雪不要拐进任何土路，犹他红粘土沾水很滑，四驱也容易陷车'
  },
  {
    date: '12.28',
    weekday: '转移日下雪备选',
    title: '放弃 UT-24 / UT-12，走 I-70 W → US-89 S 优先清雪主干道',
    body: '有降雪预报就直接避开 9,600 英尺的 Boulder Mountain 急弯，走州际高速和国道主干道去 Kanab（注：I-70 过 Emigrant Pass 海拔仍达 7,886 ft，只是清雪优先级最高、路宽好开）。',
    steps: [
      ['清雪主干道直达', '从 Moab 走 <b>US-191 N → I-70 W → Salina → US-89 S</b>，清雪保障最好，约 319 英里 / 5 小时到 Kanab。', true],
      ['顺路取舍', '<b>【🐾 户外可带狗】</b>哥布林谷如果路面干且 09:00 前出发可停 1 小时；下雪能见度低就直接跳过。'],
    ],
    drive: '约 319 英里 · 纯开车约 5 小时（清雪主干道）',
    stay: 'Kanab 镇中心住宿',
    charge: 'Green River 和 Richfield 可以加油补给',
    risk: 'I-70 最高点近 7,900 ft，雪天依然注意路面结冰；切勿跟 Google Maps 抄 UT-143 / UT-14 冬季封闭山路'
  },
  {
    date: '12.29 - 30',
    weekday: 'Kanab 下雪备选',
    title: '布莱斯封路备选 → 改去低海拔 Page 线（🐾 全线可带狗）',
    body: '布莱斯海拔 2,400-2,770m，下大雪可能封路。封路的话直接南下去低海拔干燥的 Page 看马蹄湾和格伦峡谷大坝。',
    steps: [
      ['上午 · 查路况', '出发前看 NPS Bryce 实时通告；如果主路 3 英里后封路，只看前段 <b>Sunrise / Sunset Point【🐾 柏油边道可带狗】</b>，或者直接走南线。'],
      ['低海拔替代', '<b>【🐾 全线可带狗】</b>去海拔约 1,200m 的 <b>Page 马蹄湾（Horseshoe Bend）+ 格伦峡谷大坝观景台（Glen Canyon Dam Overlook）+ Toadstool Hoodoos</b>，比布莱斯暖和约 10°C。', true],
    ],
    drive: '约 150 英里 · 低海拔公路',
    stay: 'Kanab 镇中心住宿',
    charge: 'Page 镇超市和加油站很多',
    risk: '雪后走观景点穿防水防滑鞋；车上备一把铲雪刷和防风手套'
  },
  {
    date: '12.31',
    weekday: '返程下雪备选',
    title: 'UT-9 锡安东线结冰 → 走 AZ-389 南绕回 Vegas',
    body: '如果 12/31 早上锡安东门盘山路结冰封路，从 Kanab 走海拔较低的 AZ-389 → UT-59 → Hurricane → I-15 S 同样约 3.5 小时回 Vegas。',
    steps: [
      ['南线平路返程', '走 <b>US-89A / AZ-389 → UT-59 → Hurricane → I-15 S</b>，绕开锡安东门弯道，顺路在 Hurricane 或 St. George 吃午饭。', true],
      ['下午到 Vegas', '下午抵达 Las Vegas 休整。'],
    ],
    drive: '约 200 英里 · 约 3.5 小时（时区 -1 小时）',
    stay: 'Las Vegas 住宿',
    charge: 'St. George 加油',
    risk: '跨年夜 Strip 很堵，尽量 15:00 前到市区停好车'
  }
];

window.TRIP_DATA = {
  slug: '2026-christmas-utah-parks',
  sortDate: '2026-12-24',

  meta: {
    title: 'Winter Utah & Las Vegas Road Trip',
    shortTitle: 'Utah Vegas',
    portalTitle: 'Winter Utah & Las Vegas Road Trip',
    description: '冬季 Las Vegas 与犹他国家公园带宠自驾路线：Moab 3 晚 + Kanab 3 晚，开车为主、不走险路，全线标明宠物权限与雨雪备选。',
    dates: '7-10 天冬季环线',
    routeSummary: 'Las Vegas → Moab (拱门/死马点/河谷) → 哥布林谷 → Kanab (布莱斯/粉沙丘/马蹄湾/锡安) → Las Vegas',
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
    intro: '路线原则：开车为主、只走轻松平路、不碰结冰陡坡和危险攀爬（如 Angels Landing）。所有站点都标明了 🐾 可带狗 / 🚫 不可带狗，方便每天直接照着走。',
    pills: ['犹他 7 天环线', '全线带宠标注', 'Moab 3 晚 + Kanab 3 晚', '不走险路'],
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
      '12 月底犹他偏干冷，但海拔温差大：Moab 和 Kanab 白天约 3°C-10°C（早晚零下），布莱斯海拔 2,400-2,770 米，早晚可达 -10°C、白天常在零下到 3°C 且路面易结冰。不用买专业重装登山靴，一双防水防滑徒步鞋 + 简易橡胶冰爪鞋套（Yaktrax / Microspikes）就够走完所有平路观景台。',
      '下面把全线 🐾 可带狗 和 🚫 不可带狗 的站点分开列清，可带狗的地方都排好了最平缓顺路的走法。'
    ],
    cards: [
      { icon: '🐾', num: '01 / 🐾 可带狗站点', title: '州立公园户外 + 指定步道', body: '死马点（户外/步道）、UT-279/UT-128 河谷、哥布林谷（户外/谷底）、穹顶礁无围栏果园/车场/柏油道、红峡谷、布莱斯 Sunset↔Sunrise 柏油边道、珊瑚粉红沙丘（户外/沙丘）、Belly of the Dragon、蘑菇石林、马蹄湾、锡安 Pa\'rus Trail。', chip: '牵绳 ≤ 6 ft (1.8m)' },
      { icon: '🚫', num: '02 / 🚫 不可带狗区域', title: '国家公园步道与接驳车', body: '拱门（全部步道与观景台）、峡谷地（全部步道与观景台）、穹顶礁 Goosenecks/Sunset/Hickman 步道、布莱斯下谷步道、锡安假日接驳车及主峡谷其余步道、Page 羚羊谷。', chip: '注意区分权限' },
      { icon: '❄', num: '03 / 冬季路况与装备', title: '防滑鞋 · 暗冰 · 早天黑', body: 'Moab 17:03 / Kanab 17:20 日落；布莱斯背阴路面易结冰（防水鞋 + 简易冰爪）；遇雪不走 9,600 ft 的 Boulder Mountain（UT-12），改走清雪主干道 I-70 / US-89。', chip: '防水鞋 + 简易冰爪' }
    ],
    notice: {
      label: '圣诞档期提醒',
      html: '<b>12/26 - 1/2 为锡安国家公园圣诞假日接驳车期</b>：私家车禁入主峡谷，接驳车排队很久且禁带宠物。我们 12/31 不坐接驳车，直接开 <b>UT-9 东线穿山隧道</b>，约 09:30 停游客中心走 <b>Pa\'rus Trail</b>。'
    }
  },

  places: {
    eyebrow: '01 / 沿途景点',
    titleHtml: '8 个主要停靠点<span class="period">.</span>',
    intro: '按自驾顺序排列，标明 🐾 可带狗 / 🚫 不可带狗、建议停留时间和轻松走法。点卡片可看现场要点或详细讲解。',
    stops: [
      {
        name: '拱门国家公园 · Arches NP',
        kicker: '12.26 · 09:30-12:30 · 🚫 步道禁带狗',
        region: 'moab',
        guideId: 'arches-np',
        desc: '18 英里柏油主路串起平衡石、窗户区、双拱门、Sand Dune Arch 等，挑最平缓的短步道走，跳过结冰陡坡。',
        rating: '★★★★★',
        duration: '09:30-12:30 (约 3h)',
        weather: '干冷 3-8°C，偶有薄雪',
        photo: 'assets/arches-winter.jpg',
        caption: '拱门国家公园 · 冬季红岩与远处雪山',
        mapQuery: 'Arches National Park Visitor Center, Moab, UT',
        copyAddress: 'Arches National Park, Moab, UT 84532',
        brief: [
          ['宠物权限', '🚫 不可带狗（仅限公路与停车场，全部步道和观景台均禁止宠物）。'],
          ['平路路线', '先在游客中心（12/26 08:30-16:30 开放）看当天实拍雪况；依次停 Park Avenue → La Sal 雪山观景点 → Balanced Rock → The Windows 与 Double Arch → Sand Dune Arch（0.3 mi 沙地平路）→ Skyline Arch。'],
          ['补水与备选', '步道口没有饮用水，每人至少带 2 升水；想远看精致拱门可停 Delicate Arch Lower Viewpoint（上午略背光，下午顺光）。']
        ],
        footLeft: 'Day 2 · 上午 · Moab',
        footRight: '🚫 步道与观景台禁带狗'
      },
      {
        name: '死马点州立公园 · Dead Horse Point',
        kicker: '12.26 · 14:15-17:15',
        region: 'moab',
        guideId: 'dead-horse-point',
        desc: '户外与步道允许牵绳带狗（建筑内除外），沿平缓护栏悬崖边道看 2,000 英尺下的科罗拉多河大回弯和 17:03 日落。',
        rating: '★★★★★',
        duration: '14:15-17:15 (含 17:03 日落)',
        weather: '台地风冷 1-6°C，日落降温快',
        photo: 'assets/dead-horse-point.jpg',
        caption: '死马点州立公园 · 科罗拉多河大回弯',
        mapQuery: 'Dead Horse Point State Park, Moab, UT',
        copyAddress: 'Dead Horse Point State Park, UT-313, Moab, UT 84532',
        brief: [
          ['🐾 户外与步道可带狗', '步道和悬崖观景台均允许牵 6 英尺绳带狗（游客中心建筑内与部分露营帐篷除外）。'],
          ['平缓好走', '车直接开到终点 Dead Horse Point Overlook 停车场，走约 200 英尺（60 米）柏油平路即到护栏观景台；想多走可沿 East/West Rim 散步。'],
          ['门票与规定', '门票 $20/车（2 天有效，不通用国家公园年卡）；冬季部分露营区关闭但日间游览照常（22:00 闭园）；无人机 11-2 月需 $10/天许可且主观景台全年禁飞。']
        ],
        footLeft: 'Day 2 · 下午日落 · Moab',
        footRight: '🐾 户外与步道可带狗'
      },
      {
        name: '科罗拉多河两条公路 · UT-279 & UT-128',
        kicker: '12.27 · 09:30-16:45',
        region: 'moab',
        guideId: 'moab-river-byways',
        desc: '两条低海拔河谷路，全线可带狗：上午 UT-279 柏油段看岩画和恐龙脚印，下午 UT-128 看河谷峭壁和 Fisher Towers。',
        rating: '★★★★★',
        duration: '全天分段开车',
        weather: '河谷相对温和 4-9°C',
        photo: 'assets/ut128-colorado-river.jpg',
        caption: 'UT-128 科罗拉多河公路',
        mapQuery: 'Fisher Towers Trailhead, UT-128, Moab, UT',
        copyAddress: 'UT-128 Scenic Byway, Moab, UT 84532',
        brief: [
          ['上午 UT-279（前 17 mi 全柏油）', '路边直接看原住民岩画；6 英里处 Poison Spider 停车场走 0.2 mi 小坡看恐龙脚印；铺装尽头前掉头，不进后段 Shafer 越野土路。'],
          ['下午 UT-128 与 Fisher Towers', '沿河往东北开过 Castle Valley；干天可开 2 mi 碎石支路进 Fisher Towers 停车区，湿滑时直接在 UT-128 25 英里标远拍（17:03 天黑前返程，后段无路灯）。'],
          ['跳过项目', 'Corona Arch 步道与 Fisher Towers 完整 4.4 mi 步道都带铁梯，本次不走。']
        ],
        footLeft: 'Day 3 · Moab 河谷',
        footRight: '🐾 全线可带狗'
      },
      {
        name: '哥布林谷与穹顶礁 · Goblin Valley & Capitol Reef',
        kicker: '12.28 · 10:45-12:15 (二选一)',
        region: 'transit',
        guideId: 'goblin-valley',
        desc: 'Moab 去 Kanab 转移日二选一：主推户外可带狗的哥布林谷；如更想去穹顶礁则建议跳过哥布林谷直奔 UT-24，避免天黑开山路。',
        rating: '★★★★★',
        duration: '10:45-12:15 (哥布林谷 1.5h)',
        weather: '干冷少雪 3-8°C',
        photo: 'assets/goblin-valley.jpg',
        caption: '哥布林谷州立公园 · 蘑菇形红砂岩柱',
        mapQuery: 'Goblin Valley State Park, Green River, UT',
        copyAddress: 'Goblin Valley Rd, Green River, UT 84525',
        brief: [
          ['哥布林谷 🐾', '门票 $20/车（2 天有效），户外与谷底可带狗；下谷底需走约 50 级台阶、谷底沙石略有起伏（注意石缝结冰水洼别伤狗爪，园内无餐饮）。'],
          ['二选一去穹顶礁', '两个都逛纯开车超 6.3 小时、到 Kanab 会天黑；如选 Capitol Reef，🐾 无围栏果园/车场/柏油道可带狗，🚫 Goosenecks/Sunset/Hickman 步道禁带狗。'],
          ['干粮与雪山提醒', 'Torrey 圣诞期间餐馆大多歇业，出发前在 Moab 买好午饭干粮；有雪绝不走 9,600 ft 的 Boulder Mountain（UT-12）。']
        ],
        footLeft: 'Day 4 · 转移日二选一',
        footRight: '🐾 哥布林谷户外可带狗'
      },
      {
        name: '布莱斯峡谷与红峡谷 · Bryce & Red Canyon',
        kicker: '12.29 · 09:30-15:30',
        region: 'kanab',
        guideId: 'bryce-canyon',
        desc: '先穿全线可带狗的红峡谷隧道，再进布莱斯走官方允许带狗的 Sunset ↔ Sunrise 柏油 Rim Trail，不下结冰陡谷。',
        rating: '★★★★★',
        duration: '11:00-14:30 (山上 3.5h)',
        weather: '高海拔严寒 -10°C 到 3°C · 常有雪',
        photo: 'assets/bryce-snow-hoodoos.jpg',
        caption: '布莱斯峡谷国家公园 · 冬季雪中石林',
        mapQuery: 'Sunset Point, Bryce Canyon National Park, UT',
        copyAddress: 'Bryce Canyon National Park, UT 84764',
        brief: [
          ['🐾 Rim 柏油道', '允许牵绳宠物走 Sunset ↔ Sunrise 柏油 Rim Trail（单程 0.5 mi / 往返 1 mi）及所有柏油观景台；下谷步道（Navajo Loop，Wall Street 段冬季常封）禁带狗且极滑。'],
          ['冰爪与热食', 'Inspiration Point 有背阴结冰段且洗手间冬季关闭；园内 Lodge 冬季关闭（General Store 营业不保证），自带干粮或去门外 Ruby\'s Inn 吃饭租冰爪。'],
          ['顺路红峡谷与龙腹隧道', 'UT-12 路过的 Red Canyon（免费、海拔 7,100 ft）全步道可带狗，留意隧道口暗冰、洗手间冬季关闭；回程 US-89 顺路可停 Belly of the Dragon（🐾 可带狗，干天再去）。']
        ],
        footLeft: 'Day 5 · Kanab 北线',
        footRight: '🐾 Rim 柏油道可带狗'
      },
      {
        name: '珊瑚粉红沙丘 · Coral Pink Sand Dunes',
        kicker: '12.30 · 09:30-11:30',
        region: 'kanab',
        guideId: 'coral-pink-dunes',
        desc: '离 Kanab 25 分钟的橙粉色沙丘，户外与沙丘允许牵绳带狗（建筑内除外），冬天沙子凉爽不烫脚。',
        rating: '★★★★☆',
        duration: '09:30-11:30 (1.5-2h)',
        weather: '海拔 1,800m · 晴冷 2-8°C',
        photo: 'assets/coral-pink-dunes.jpg',
        caption: '珊瑚粉红沙丘州立公园',
        mapQuery: 'Coral Pink Sand Dunes State Park, Kanab, UT',
        copyAddress: '12500 Sand Dune Rd, Kanab, UT 84741',
        brief: [
          ['🐾 户外与沙丘可带狗', '允许 6 英尺牵绳宠物（建筑内除外），门票 $15/车（不通用国家公园年卡）；早晨低温沙面可能冻硬结壳，注意保护狗爪。'],
          ['走法与活动', '从观景木栈道下来走几分钟就是大片沙坡；冬天沙面冻硬时滑沙偏慢，散步拍照更舒服。'],
          ['衔接下午', '11:30 离开回 Kanab 吃午饭，13:30 准时向东出发去蘑菇石林和马蹄湾。']
        ],
        footLeft: 'Day 6 · 上午 · Kanab',
        footRight: '🐾 户外与沙丘可带狗'
      },
      {
        name: '蘑菇石林与马蹄湾 · Toadstool & Horseshoe Bend',
        kicker: '12.30 · 13:30-17:35',
        region: 'kanab',
        guideId: 'horseshoe-bend',
        desc: '沿 US-89 东线的两处可带狗景点：13:30 从 Kanab 出发先走 1.6 英里缓坡看蘑菇石林，再往东 35-40 分钟到 Page 看马蹄湾 17:18 日落。',
        rating: '★★★★★',
        duration: '13:30-17:35 (含 17:18 日落)',
        weather: '低海拔 0-10°C，崖边风冷',
        photo: 'assets/horseshoe-bend.jpg',
        caption: '马蹄湾 · 科罗拉多河回弯',
        mapQuery: 'Horseshoe Bend Parking, Page, AZ',
        copyAddress: '1001 Page Pkwy, Page, AZ 86040',
        brief: [
          ['Toadstool Hoodoos', '距 Kanab 45 分钟，免费停车，13:30 出发最从容；往返 1.6 mi 干河床缓坡可带狗（雨雪后泥路易滑脏鞋）。'],
          ['马蹄湾缴费与日落', 'Page 市营停车场 $10/车（须实体卡/现金），日落时停放新车、日落后约 20 分钟关门，建议 16:00-16:15 到；步道往返约 1.5 mi 无路灯，日落后立刻带手电回程。'],
          ['安全与跳过项目', '只有主平台有护栏且无洗手间（厕所只在停车场），全程禁飞无人机；隔壁羚羊谷严禁带狗本次不去。']
        ],
        footLeft: 'Day 6 · 下午 · Kanab/Page',
        footRight: '🐾 两处均可带狗'
      },
      {
        name: '锡安东线隧道与 Pa\'rus 步道 · Zion NP',
        kicker: '12.31 · 09:30-11:30',
        region: 'kanab',
        guideId: 'zion-np',
        desc: '回 Vegas 顺路走 UT-9 东线穿山隧道，在锡安唯一允许带狗的 Pa\'rus Trail 柏油河谷步道散步。',
        rating: '★★★★★',
        duration: '09:30-11:30 (约 2h)',
        weather: '谷底相对温和 6-12°C',
        photo: 'assets/zion-winter-canyon.jpg',
        caption: '锡安国家公园 · 维京河与冬季峡谷',
        mapQuery: 'Zion Canyon Visitor Center, Springdale, UT',
        copyAddress: '1 Zion Park Blvd, Springdale, UT 84767',
        brief: [
          ['不坐接驳车，直接穿隧道', '12/26-1/2 为圣诞假日接驳车期（排队久且禁宠）；我们直接开 UT-9 东线穿山隧道（沿途留意岩壁大角羊），约 09:30 到游客中心抢车位。'],
          ['🐾 唯一可带狗步道', '游客中心旁出发的 Pa\'rus Trail 为 3.5 英里往返全柏油平路（牵绳 ≤ 6 ft / 1.8m），沿维京河走多久随时折返，11:30 离开避开 16:30 天黑。'],
          ['行前与跳过项目', '出发前一晚查 NPS 路况通告防临时封路；Angels Landing、Scout Lookout 和涉水 Narrows 本次都不走。']
        ],
        footLeft: 'Day 7 · 回 Vegas 顺路',
        footRight: '🐾 Pa\'rus 柏油步道可带狗'
      }
    ],
    transitNote: {
      label: '车辆、时区与住宿节奏',
      html: '建议选<b>四驱全尺寸 SUV</b>（空间宽裕、应对冬季高海拔路段更稳）。进犹他后<b>比 Vegas 快 1 小时（MST）</b>，返回内华达<b>慢回 1 小时（PST）</b>。住宿节奏以 <b>Moab 镇中心（3 晚）→ Kanab 镇中心（3 晚）→ Las Vegas（首尾）</b>为基地，减少每天换酒店折腾。'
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
    intro: '默认显示“犹他公路 7 天”，也可切到“完整 10 天（含 Vegas 首尾）”或“下雪封路备选”。',
    defaultPlan: 'v1',
    summaryNote: '按冬季正常车速估算，不含拍照和休息时间',
    warningLabel: '主要注意点',
    considerationsEyebrow: '实用提醒',
    considerationsTitle: '这趟主要盯紧 4 件事',
    droppedEyebrow: '本次不去的景点',
    droppedTitle: '高危、结冰或禁狗项目直接跳过',
    plans: [
      {
        id: 'v1',
        shortLabel: '犹他公路 7 天',
        name: '犹他公路段（7 天环线）',
        cardKicker: '默认视图 / 7 天环线',
        cardTitle: '犹他公路 7 天',
        cardLines: [
          'Las Vegas 取车出发 → 7 天环线后返回 Las Vegas',
          '<b>住宿</b> Moab 3 晚 + Kanab 3 晚，开车为主、走平路',
          '<b>带狗标注</b> 全线标明 🐾 可带狗 / 🚫 不可带狗'
        ],
        cardAction: '当前选中 ↗',
        eyebrow: '04 / 每日行程 · 犹他公路 7 天',
        titleHtml: '犹他公路 7 天环线',
        miles: '犹他环线约 1,520 英里',
        hours: '纯开车约 24 小时（日均约 3.5h）',
        warning: '去程 468 英里加 1 小时时差尽量早出发；转移日哥布林谷和穹顶礁二选一避开夜路；跨年夜 Strip 会封路尽量早停好车',
        days: UTAH_CORE_DAYS,
        dropped: [
          '锡安 Angels Landing（需抽签 + 铁链悬崖 + 冬季结冰高危 + 🚫 禁带狗）',
          '锡安 Scout Lookout（需坐接驳车 + 21 道之字陡坡 + 冬季结冰 + 🚫 禁带狗）',
          '锡安 The Narrows（冬季冰河涉水 + 🚫 禁带狗）',
          '拱门 Delicate Arch 长坡步道（末段窄岩架易结冰 + 🚫 禁带狗）',
          '布莱斯 Navajo Loop 下谷步道（Wall Street 段冬季常封 + 极滑 + 🚫 禁带狗）',
          'Moab Corona Arch 与 Fisher Towers 完整 4.4 mi 步道（均含铁梯）',
          'Page 羚羊谷（纳瓦霍保留地 🚫 严禁带狗）',
          '下雪时的 Scenic Byway 12（Boulder Mountain 海拔 9,600 ft 易积雪封路）'
        ],
        droppedNote: '避开结冰悬崖、铁链攀爬和泥泞陡坡，以开车直达和轻松观景为主。',
        considerations: [
          ['宠物权限速查', '🐾 可带狗：死马点（户外/步道）、UT-279/UT-128、哥布林谷（户外/谷底）、穹顶礁无围栏果园/车场/柏油道、红峡谷、布莱斯 Rim 柏油道、珊瑚粉红沙丘（户外/沙丘）、Belly of the Dragon、蘑菇石林、马蹄湾、锡安 Pa\'rus Trail；🚫 不可带狗：拱门步道、峡谷地步道、穹顶礁 Goosenecks/Sunset/Hickman、布莱斯下谷、锡安接驳车、羚羊谷。'],
          ['防滑鞋与冰爪', '布莱斯海拔 2,400m+ 背阴路面易结冰，防水防滑徒步鞋 + $20 简易冰爪鞋套最实用（忘带可在门外 Ruby\'s Inn 租）。'],
          ['早日落与时区', '犹他比 Vegas 快 1 小时，12 月底 Moab 17:03 / Kanab 17:20 / Page 17:18 日落；尽量 09:00-09:30 出门，日落前结束户外。'],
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
          '<b>节奏</b> 首尾各留缓冲，不赶红眼或极限转场'
        ],
        cardAction: '切换到全程 ↗',
        eyebrow: '04 / 每日行程 · 完整 10 天',
        titleHtml: '完整 10 天（含 Vegas 首尾）',
        miles: '全程开车约 1,550 英里',
        hours: '含首尾抵达与 Vegas 休整',
        warning: '跨年夜 Strip 会封路限行，晚间出行优先乘 Monorail 或步行；返程日预留至少 2.5 小时还车并坐接驳巴士去航站楼',
        days: FULL_10D_DAYS,
        dropped: ['跨年夜傍晚开车挤 Las Vegas Blvd（优先乘 Monorail 或步行）'],
        droppedNote: '返程日下午留足还车、加油和坐接驳巴士去航站楼的时间。',
        considerations: [
          ['抵达首晚采购', '落地首晚顺手买好次日长途所需的饮用水和干粮，第二天取完车直接上高速更省时间。'],
          ['跨年夜交通', '跨年夜 Strip 下午起逐步封路，自驾极难通行，晚间出行优先利用 Monorail 并预留出站步行与安检时间。'],
          ['机场还车节奏', '还车前在机场外 3 英里内加满油，还车中心到航站楼坐免费接驳巴士需 10-15 分钟，建议提前 2.5 小时到还车中心。']
        ]
      },
      {
        id: 'v3',
        shortLabel: '下雪备选',
        name: '下雪/封路全柏油备选',
        cardKicker: '天气备选 / 遇雪切换',
        cardTitle: '下雪封路备选路线',
        cardLines: [
          '如果遇上大雪、结冰或布莱斯/锡安东线封路',
          '<b>原则</b> 不走土路、避开 9,600 ft 的 Boulder Mountain，全走清雪主干道',
          '<b>替代</b> 拱门柏油主路 + Moab 河谷公路 + Page 低海拔线'
        ],
        cardAction: '查看备选 ↗',
        eyebrow: '04 / 下雪封路备选',
        titleHtml: '下雪封路备选路线',
        miles: '全程清雪主干道',
        hours: '按当天 UDOT 路况切换',
        warning: '犹他红砂岩土路遇雨雪会变成很滑的粘泥，四驱也容易打滑；下雨下雪一律不上土路，只走柏油路',
        days: SNOW_FALLBACK_DAYS,
        dropped: ['所有非铺装土路与 9,000 英尺以上高山垭口（Boulder Mountain / Scenic Byway 12 高段）'],
        droppedNote: '手机装好 UDOT Traffic App，每天早上看一眼路况再决定走主线还是备选线。',
        considerations: [
          ['每日查路况', 'UDOT Traffic App 看犹他公路清雪和摄像头；NPS App 看 Bryce / Zion 实时封路通告。'],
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
      'St. George': '去程快速加油休整（过州界时钟快 1 小时）',
      'Moab': '连住 3 晚基地 · 游玩拱门、死马点与两条河谷公路',
      'Arches NP': '🚫 步道与观景台禁带狗 · 18 英里柏油主路 + 平路短走',
      'Dead Horse Point': '🐾 户外与步道可带狗 · 护栏悬崖看 17:03 日落',
      'UT-128 Fisher Towers': '🐾 全线可带狗 · 上午 UT-279 岩画 + 下午 UT-128 河谷',
      'Goblin Valley SP': '🐾 户外与谷底可带狗 · 与穹顶礁二选一',
      'Capitol Reef NP': '晴天二选一 · 🐾 无围栏果园/车场/柏油道可带狗（🚫 深山步道禁带狗）',
      'Bryce Canyon NP': '🐾 Sunset↔Sunrise 柏油 Rim 可带狗（🚫 下谷步道禁带狗）',
      'Kanab': '连住 3 晚基地 · 游玩布莱斯、粉红沙丘、蘑菇石林与马蹄湾',
      'Coral Pink Dunes': '🐾 户外与沙丘可带狗 · 珊瑚粉红沙丘',
      'Toadstool Hoodoos': '🐾 全程可带狗 · 免费 1.6 英里干河床缓坡',
      'Horseshoe Bend': '🐾 全程可带狗 · 往返 1.5 英里看 17:18 日落（停车 $10 须实体卡/现金）',
      'Zion NP (Pa\'rus)': '🐾 Pa\'rus 柏油步道可带狗（🚫 假日接驳车与主峡谷其余步道禁带狗）'
    },
    routeLegs: {
      v1: [
        ['Las Vegas (LAS)', 'Moab', '约 6.5h · 468 mi', '取车开去 Moab（时区 +1h）', 'Harry+Reid+International+Airport,+Las+Vegas,+NV/St.+George,+UT/Moab,+UT'],
        ['Moab', 'Arches NP', '约 10m · 5 mi', '上午 🚫 拱门 18 英里主路和平路短走', 'Moab,+UT/Arches+National+Park+Visitor+Center,+UT/Balanced+Rock,+Arches+National+Park,+UT'],
        ['Moab', 'Dead Horse Point', '约 40m · 32 mi', '下午 🐾 死马点户外可带狗 · 17:03 日落', 'Moab,+UT/Dead+Horse+Point+State+Park,+Moab,+UT'],
        ['Moab', 'UT-128 Fisher Towers', '约 35m · 21 mi', '🐾 UT-279 岩画 + UT-128 河谷公路', 'Moab,+UT/Fisher+Towers+Trailhead,+UT'],
        ['Moab', 'Goblin Valley SP', '约 1.7h · 101 mi', '09:00 前出发去 🐾 哥布林谷', 'Moab,+UT/Goblin+Valley+State+Park,+UT'],
        ['Goblin Valley SP', 'Kanab', '约 4.3h · 265 mi', '经 I-70/Salina/US-89 到 Kanab（与穹顶礁二选一）', 'Goblin+Valley+State+Park,+UT/Salina,+UT/Kanab,+UT'],
        ['Kanab', 'Bryce Canyon NP', '约 1.5h · 78 mi', '经红峡谷去 🐾 布莱斯 Rim 柏油道', 'Kanab,+UT/Red+Canyon+Visitor+Center,+UT/Sunset+Point,+Bryce+Canyon+National+Park,+UT'],
        ['Kanab', 'Coral Pink Dunes', '约 25m · 20 mi', '上午 🐾 珊瑚粉红沙丘', 'Kanab,+UT/Coral+Pink+Sand+Dunes+State+Park,+UT'],
        ['Kanab', 'Horseshoe Bend', '约 1.25h · 76 mi', '13:30 出发 🐾 蘑菇石林 → 马蹄湾 17:18 日落', 'Kanab,+UT/Toadstool+Hoodoos+Trailhead,+UT/Horseshoe+Bend,+Page,+AZ'],
        ['Kanab', 'Las Vegas (LAS)', '约 3.8h · 205 mi', '穿 🐾 锡安 UT-9 隧道和 Pa\'rus 步道回 Vegas', 'Kanab,+UT/Zion+Canyon+Visitor+Center,+UT/Las+Vegas,+NV']
      ],
      v2: [
        ['Las Vegas (LAS)', 'Moab', '约 6.5h · 468 mi', '取车开去 Moab', 'Harry+Reid+International+Airport,+Las+Vegas,+NV/Moab,+UT'],
        ['Moab', 'Goblin Valley SP', '约 1.7h · 101 mi', '经哥布林谷转场', 'Moab,+UT/Goblin+Valley+State+Park,+UT'],
        ['Goblin Valley SP', 'Kanab', '约 4.3h · 265 mi', '傍晚到 Kanab 住 3 晚', 'Goblin+Valley+State+Park,+UT/Salina,+UT/Kanab,+UT'],
        ['Kanab', 'Bryce Canyon NP', '约 1.5h · 78 mi', '布莱斯往返', 'Kanab,+UT/Sunset+Point,+Bryce+Canyon+National+Park,+UT'],
        ['Kanab', 'Horseshoe Bend', '约 1.25h · 76 mi', '蘑菇石林与马蹄湾往返', 'Kanab,+UT/Horseshoe+Bend,+Page,+AZ'],
        ['Kanab', 'Las Vegas (LAS)', '约 3.8h · 205 mi', '经锡安回 Vegas', 'Kanab,+UT/Zion+Canyon+Visitor+Center,+UT/Las+Vegas,+NV']
      ],
      v3: [
        ['Las Vegas (LAS)', 'Moab', '约 6.5h · 468 mi', 'I-15 → I-70 全程州际高速', 'Harry+Reid+International+Airport,+Las+Vegas,+NV/Moab,+UT'],
        ['Moab', 'Kanab', '约 5h · 319 mi', '遇雪直走 I-70 W → Salina → US-89 S 清雪主干道', 'Moab,+UT/Salina,+UT/Kanab,+UT'],
        ['Kanab', 'Horseshoe Bend', '约 1.25h · 76 mi', '布莱斯封路改走低海拔 Page 线', 'Kanab,+UT/Horseshoe+Bend,+Page,+AZ'],
        ['Kanab', 'Las Vegas (LAS)', '约 3.5h · 200 mi', '锡安东线结冰改走 AZ-389 回 Vegas', 'Kanab,+UT/Colorado+City,+AZ/Las+Vegas,+NV']
      ]
    },
    routePaths: {
      v1: ['Las Vegas (LAS)', 'St. George', 'Moab', 'Arches NP', 'Dead Horse Point', 'UT-128 Fisher Towers', 'Goblin Valley SP', 'Kanab', 'Bryce Canyon NP', 'Coral Pink Dunes', 'Toadstool Hoodoos', 'Horseshoe Bend', 'Zion NP (Pa\'rus)', 'Las Vegas (LAS)'],
      v2: ['Las Vegas (LAS)', 'St. George', 'Moab', 'Goblin Valley SP', 'Kanab', 'Bryce Canyon NP', 'Horseshoe Bend', 'Zion NP (Pa\'rus)', 'Las Vegas (LAS)'],
      v3: ['Las Vegas (LAS)', 'St. George', 'Moab', 'UT-128 Fisher Towers', 'Kanab', 'Horseshoe Bend', 'Las Vegas (LAS)']
    },
    routeStops: {
      v1: ['Las Vegas (LAS)', 'Moab', 'Arches NP', 'Dead Horse Point', 'UT-128 Fisher Towers', 'Goblin Valley SP', 'Bryce Canyon NP', 'Kanab', 'Coral Pink Dunes', 'Toadstool Hoodoos', 'Horseshoe Bend', 'Zion NP (Pa\'rus)'],
      v2: ['Las Vegas (LAS)', 'Moab', 'Goblin Valley SP', 'Kanab', 'Bryce Canyon NP', 'Horseshoe Bend', 'Zion NP (Pa\'rus)'],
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
      { id: 'np-pass', title: '核对 2026 NPS 居民/非居民年卡并带实体卡现金', desc: '美国居民买 $80 年卡可免整车人在 Bryce/Zion 的 $100/人非居民附加费；马蹄湾 $10 须实体卡。', html: '2026 年起 NPS 年卡分美国居民 <b>$80</b>（凭美国驾照/州ID/绿卡/美国护照）和非居民 <b>$250</b>；车上有 1 位美国居民买 $80 年卡即可免整车门票及 Bryce/Zion 非居民 $100/人附加费。另带<b>实体信用卡和少量现金</b>（马蹄湾不支持手机感应支付）。' },
      { id: 'offline-apps', title: '下载离线地图 + UDOT Traffic + NPS App', desc: '哥布林谷、红峡谷和公园里很多地方没信号，离线导航和查雪况靠这三个。', html: 'Google Maps 提前下好 <b>Southern Utah + Moab + Page</b> 离线地图，装好 <b>UDOT Traffic</b>（查雪况封路）和 <b>NPS App</b>。' },
      { id: 'xmas-food', title: '备好随车干粮与充足饮用水', desc: '哥布林谷无餐饮、冬季 Torrey 餐馆极少、拱门步道口无饮水，随车常备干粮和饮用水。', html: '出发前买好路上干粮和饮用水（每人至少 2 升/天）：哥布林谷无餐饮、冬季 Torrey 餐馆极少、拱门步道口均无饮水补给，车上常备最省心。' }
    ],
    sourceBarLabel: '实时查路况与公园规则',
    sources: [
      { label: 'UDOT 犹他实时路况与雪情 ↗', url: 'https://www.udottraffic.utah.gov/' },
      { label: 'NPS 布莱斯冬季路况与宠物规则 ↗', url: 'https://www.nps.gov/brca/planyourvisit/pets.htm' },
      { label: 'NPS 锡安圣诞接驳车与宠物规则 ↗', url: 'https://www.nps.gov/zion/planyourvisit/pets.htm' },
      { label: 'Utah State Parks 宠物政策 ↗', url: 'https://stateparks.utah.gov/parks/dead-horse-point/' }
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
      { label: '拱门国家公园游客中心', value: 'Arches National Park Visitor Center, Moab, UT', sub: '🚫 步道与观景台禁带狗 · 先看步道实拍雪况', navQuery: 'Arches National Park Visitor Center, Moab, UT' },
      { label: 'Kanab 镇中心', value: 'Center St, Kanab, UT 84741', sub: '布莱斯 / 沙丘 / 马蹄湾 / 锡安中转基地', navQuery: 'Downtown Kanab, Center St, Kanab, UT' },
      { label: '布莱斯 Sunset Point', value: 'Sunset Point, Bryce Canyon National Park, UT', sub: '🐾 柏油 Rim 边道可带狗 · 门外 Ruby\'s Inn 有热食与租冰爪', navQuery: 'Sunset Point, Bryce Canyon National Park, UT' },
      { label: '锡安国家公园游客中心', value: '1 Zion Park Blvd, Springdale, UT 84767', sub: '🐾 旁侧 Pa\'rus Trail 柏油步道可带狗 · 尽量 09:30 前停好车', navQuery: 'Zion Canyon Visitor Center, Springdale, UT' }
    ],
    progressTitle: '行程进度',
    progressHint: '完成一项点一下打钩',
    progressSteps: [
      { id: 'u2', name: 'Las Vegas 取车开往 Moab', target: 'Day 1' },
      { id: 'u3', name: '拱门（🚫）+ 死马点日落（🐾）', target: 'Day 2 · Moab' },
      { id: 'u4', name: '科罗拉多河公路（🐾 UT-279 + UT-128）', target: 'Day 3 · Moab' },
      { id: 'u5', name: '哥布林谷 / 穹顶礁二选一 → Kanab', target: 'Day 4 · 转场' },
      { id: 'u6', name: '红峡谷 + 布莱斯 Rim（🐾）', target: 'Day 5 · Kanab' },
      { id: 'u7', name: '粉红沙丘 + 蘑菇石林 / 马蹄湾（🐾）', target: 'Day 6 · Kanab' },
      { id: 'u8', name: '锡安隧道与 Pa\'rus（🐾）返回 Vegas', target: 'Day 7 · 返程' }
    ],
    checklistTitle: '出发检查',
    checklistHint: '与桌面版同步',
    stepActionRules: [
      {
        match: '飞抵',
        nav: 'Harry Reid International Airport, Las Vegas, NV',
        tips: [
          ['抵达休整', '落地后顺手在超市备好次日长途饮用水和干粮，次日取完车直接上高速。']
        ]
      },
      {
        match: 'LAS 机场租车中心',
        nav: 'Harry Reid Rent-A-Car Center, Las Vegas, NV',
        tips: [
          ['取车检查', '核对四驱、胎纹、防冻玻璃水与备胎后尽早出发；今天 468 英里加 1 小时时差，尽量避开夜路。']
        ]
      },
      {
        match: 'I-15 N',
        nav: "Smith's Food and Drug, Las Vegas, NV",
        tips: [
          ['快买快走', '尽量前一晚提前买好饮用水和零食，不在 Vegas 超市耗太久；进了 I-70 东段后有超过 100 英里没加油站，进 Green River 前留足半箱油。']
        ]
      },
      {
        match: 'Virgin River Gorge',
        nav: 'St. George, UT',
        tips: [
          ['快速休整与时区', '进犹他后时钟快 1 小时（Vegas 13:30 = 犹他 14:30），St. George 或 Cedar City 停留 15-20 分钟加油休整。']
        ]
      },
      {
        match: '从 Moab 退房出发',
        nav: 'Goblin Valley State Park, UT',
        tips: [
          ['09:00 前出发', '今天总车程长（选哥布林谷约 365 mi / 6h），09:00 前退房出发才能赶在 17:20 日落前到 Kanab；退房前买好午饭干粮和水，查 UDOT 实时雪况。']
        ]
      },
      {
        match: '抵达 Moab 镇中心',
        nav: 'Downtown Moab, Main St, Moab, UT',
        tips: [
          ['假日餐饮提醒', '圣诞节当天 Moab 不少餐馆可能歇业或提前打烊，建议提前确认晚饭去处或备好简餐。']
        ]
      },
      {
        match: 'Arches NP',
        nav: 'Arches National Park Visitor Center, Moab, UT',
        guideId: 'arches-np'
      },
      {
        match: '回 Moab 镇上吃午饭',
        nav: 'Downtown Moab, Main St, Moab, UT',
        tips: [
          ['午间休息', 'Moab 主街离拱门南门 10 分钟车程，吃完午饭休息一下，14:15 出发去死马点正好赶 17:03 日落。']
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
        match: 'UT-128 上科罗拉多河公路',
        nav: 'Fisher Towers Trailhead, UT-128, Moab, UT',
        guideId: 'moab-river-byways'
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
          ['镇上补给方便', 'Kanab 镇中心餐馆和超市都很集中，适合做未来 3 天的中转基地。']
        ]
      },
      {
        match: 'Red Canyon',
        nav: 'Red Canyon Visitor Center, UT-12, Panguitch, UT',
        tips: [
          ['🐾 全步道可带狗 · 免费', '在去布莱斯的 UT-12 公路上（海拔约 7,100 ft），不绕路，停 20-30 分钟走短平的 Photo Trail 即可。'],
          ['冬季路况与洗手间', '红岩隧道内外温差大，背阴路面常有暗冰注意控速；游客中心和洗手间冬季关闭（在 Kanab 或布莱斯游客中心解决）。']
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
          ['热饭与租冰爪', '园内 Bryce Canyon Lodge 冬季关闭（General Store 营业不保证），公园门外 Ruby\'s Inn 有热饭，旁边的 Winter Adventure Center 也可租冰爪。'],
          ['下山时间与顺路龙腹隧道', '建议最晚 15:30 下山避开暗冰；回程 US-89 距 Kanab 北 16 英里处顺路可停 Belly of the Dragon（🐾 可带狗，0.25 mi 短土路且洞口有 4-5 ft 台阶落差，雨雪泥泞时跳过）。']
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
          ['卡准 13:30 出发', '吃完午饭 13:30 准时向东出发去 Toadstool Hoodoos，才能给 17:18 马蹄湾日落留足余量。']
        ]
      },
      {
        match: 'Toadstool Hoodoos',
        nav: 'Toadstool Hoodoos Trailhead, US-89, Kanab, UT',
        guideId: 'toadstool-hoodoos'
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
          ['跨年夜交通', '跨年夜 Strip 下午起封路限行，尽量早停好车；晚间活动优先乘 Monorail 或步行并留足安检与人流时间。']
        ]
      },
      {
        match: 'LAS Rental Car Center',
        nav: 'Harry Reid Rent-A-Car Center, Las Vegas, NV',
        tips: [
          ['提前还车', '还车后要坐 10-15 分钟接驳巴士回航站楼再办值机安检，建议至少提前 2.5 小时到达；还车前 3 英里加满油。']
        ]
      },
      {
        match: '回 Moab 吃',
        nav: 'Downtown Moab, Main St, Moab, UT',
        tips: [
          ['镇上吃饭加油', 'Moab 主街餐馆多（Moab Brewery、Pasta Jay\'s 等）；出发去 Kanab 前一晚加满油。']
        ]
      },
      {
        match: 'Belly of the Dragon',
        nav: 'Belly of the Dragon Trailhead, US-89, Orderville, UT',
        tips: [
          ['🐾 可带狗 · US-89 顺路短停', '在 Kanab 北 16 英里（去布莱斯顺路），需开 0.25 英里土路、洞口有 4-5 ft 台阶落差，仅干天顺路停。']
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
          ['时区慢回 1 小时', '从 Springdale 出园走 UT-9 → I-15 S 回 Vegas 纯开车约 2.5 小时，过内华达州界时钟慢回 1 小时；11:30 MST 发车，约 13:00-13:30 PST 到 Vegas。']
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
        ['门票与时长', '$30或年卡 · 2.5-3.5h']
      ],
      quickTips: [
        ['🚫 宠物权限', '全园所有步道与观景台均禁止带狗（即使柏油短道也不允许，仅限柏油公路和停车场内）。'],
        ['入园先看雪况并备水', '游客中心 12/25 圣诞节闭馆、12/26 08:30-16:30 开放。先停游客中心看当天步道实拍雪况照片再决定走哪条，同时灌满水（园内步道口均无饮用水，每人至少带 2 升水）。'],
        ['平路停靠顺序', '从南门依次停：Park Avenue 观景口 → La Sal 雪山观景点 → Balanced Rock（0.3 mi 平环线）→ The Windows + Double Arch → Sand Dune Arch（0.3 mi 沙地平路钻岩缝，无陡坡）→ Skyline Arch 路边远看。'],
        ['精致拱门光影与避坑', 'Delicate Arch 步道（往返 3 mi/+538 ft）末段窄岩架冬季常结冰、雪后易盖住路标，本次不走；有多余时间可停 Delicate Arch Lower Viewpoint 平走 100 米远看（上午略背光，下午顺光；我们把下午顺光留给死马点）。']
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
      summary: '离拱门 40 分钟、就在峡谷地国家公园旁边的州立公园。视野不输大峡谷，所有步道和悬崖观景台都允许牵绳带狗（建筑内除外），很适合下午来看 17:03 日落。',
      teaser: '2,000 英尺河弯、地名由来与峡谷底蓝绿色盐池',
      factsStrip: [
        ['宠物权限', '🐾 户外与步道可带（6 ft 绳）'],
        ['门票费用', '$20/车（2 天有效 · 州立公园）'],
        ['12.26 日落', '约 17:03 MST（22:00 闭园）']
      ],
      quickTips: [
        ['🐾 带狗走法', '车直接开到终点 Dead Horse Point Overlook 停车场，走约 200 英尺（60 米）柏油无障碍平路就是带护栏的主观景台（无需从游客中心走 1 英里）；想多走可牵狗沿 East/West Rim 散步 15-20 分钟（游客中心建筑内不可入内）。'],
        ['防风保暖与设施', '台地海拔近 1,800 米且无遮挡，16:30 以后降温很快，带齐帽子、防风羽绒服和手套；冬季 Kayenta 露营区关闭，但不影响日间游览。'],
        ['无人机与避坑', '11-2 月园内允许飞无人机但需买 $10/天许可，且主观景台全年禁飞；从观景台往下能看到悬崖盘山土路 Shafer Trail（在隔壁峡谷地界内），冬季易结冰打滑，绝不开下去。'],
        ['有多余时间', '如果 13:45 就到了 UT-313 岔路口，可以先往南多开 15 分钟进隔壁 Canyonlands 入口停车场看 Shafer Canyon（注意峡谷地步道禁带狗），再回死马点看日落。']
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
      kicker: 'Moab 河谷 · 🐾 全线可带狗 · UT-279 前 17 mi 全柏油 + UT-128 河谷',
      photo: 'assets/ut128-colorado-river.jpg',
      caption: 'UT-128 科罗拉多河公路与 Fisher Towers',
      navQuery: 'Fisher Towers Trailhead, UT-128, Moab, UT',
      copyAddress: 'UT-128 Scenic Byway, Moab, UT 84532',
      summary: '沿着科罗拉多河一西一东两条公路：上午 UT-279 柏油段看原住民岩画和恐龙脚印，下午 UT-128 开去 Castle Valley 和 Fisher Towers，免费、全线可带狗。',
      teaser: '柏油尽头避坑、Poison Spider 恐龙脚印与 Fisher Towers 路况',
      factsStrip: [
        ['宠物权限', '🐾 全线河岸与停靠点可带狗'],
        ['门票费用', '免费（BLM 公共土地与公路）'],
        ['路况注意', 'UT-279 17mi柏油 · 无信号无路灯']
      ],
      quickTips: [
        ['上午 UT-279（只开 17 mi 柏油段）', 'UT-279 前 17 英里全部是平整柏油路，沿途先停路边标牌看岩壁上的熊和大角羊岩画（Petroglyphs，下车即看），再开到约 6 英里处 Poison Spider 停车场走 0.2 mi 往返小土坡（+50 ft，15-25 分钟，🐾 可带狗）看恐龙脚印。在 17 英里铺装尽头（Potash Boat Ramp）前掉头，不进后段需要四驱高底盘的 Shafer Basin 越野土路；全线无信号无补给，出发前加满油带好水。'],
        ['下午 UT-128 与 Fisher Towers', '沿 UT-128 往东北开（左侧河水、右侧红岩绝壁），路过 Castle Valley。21 英里处拐进 Fisher Towers 停车区有 2 英里搓板碎石路且带陡坡：干天可开进去在停车场平地拍（不走含铁梯且冬季易结冰的 4.4 mi 完整步道）；雨雪湿滑则直接留在 UT-128 柏油路上，到 25 英里标附近观景点远拍同样很清楚。'],
        ['天黑前返程', '12 月底约 17:03 日落，UT-128 后半段完全没有路灯，建议 16:30-16:45 就往 Moab 方向开回；如上午逛完想多走平路，UT-128 3 英里处的 Grandstaff Canyon 入口平缓河谷段可带狗走 20-30 分钟折返（Corona Arch 有铁梯钢索，跳过）。']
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
      summary: '在 I-70 南侧荒漠里的州立公园：冬天人极少，没有固定栏杆，从观景台走约 50 级台阶下到沙谷，就能牵狗在几千根蘑菇形红砂岩柱间散步。',
      teaser: '蘑菇岩成因、下谷台阶提醒与 12/28 路线取舍',
      factsStrip: [
        ['宠物权限', '🐾 户外与谷底可带狗（6 ft 绳）'],
        ['门票费用', '$20/车（2 天有效 · 州立公园）'],
        ['建议停留', '60 - 90 分钟（无餐饮 · 自带干粮）']
      ],
      quickTips: [
        ['下谷台阶与 Valley 1', '停主停车场 Observation Point，看全景后走约 50 级台阶下到 Valley 1（谷底沙石略有起伏，不是完全平整路面），最密集的石蘑菇都在这片，可以牵狗在石头缝隙间穿行。'],
        ['冬季注意狗爪与干粮', '石头缝隙的背阴处可能有结冰小水洼，小心薄冰渣划伤狗爪；公园内没有任何餐饮设施，出发前在 Moab 买好午饭干粮和水。深处的 Goblin\'s Lair 洞穴需要爬碎石坡，跳过即可。'],
        ['12/28 时间安排', '从 Moab 到哥布林谷约 101 mi / 1.7h，玩完经 I-70/Salina/US-89 到 Kanab 还需约 265 mi / 4.3h。建议 09:00 前从 Moab 出发，12:15 离开哥布林谷直奔 Kanab，赶在 17:20 日落前到达（不要再顺路绕去 Capitol Reef）。']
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
      summary: '犹他五大国家公园里冬天人最少的一座。12/28 如选穹顶礁，建议跳过哥布林谷从 Moab 直奔 UT-24（总计约 310 英里 / 5.2 小时），避免两个都逛天黑开山路。',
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
      summary: '全世界石柱（Hoodoos）最密集的公园，12 月白雪配橘红岩柱和蓝天对比度很高，比夏天更特别。最核心的 Sunset Point 到 Sunrise Point 柏油边沿步道允许牵绳带狗。',
      teaser: '柏油 Rim 路线、Ruby\'s Inn 租冰爪与热食、防寒贴士',
      factsStrip: [
        ['宠物权限', '🐾 日落↔日出点柏油道'],
        ['12 月气温', '早晚 -10°C · 白天约 0°C'],
        ['冰爪与热食', '门外 Ruby\'s Inn 可租可吃']
      ],
      quickTips: [
        ['🐾 带狗路线', '直接导航 Sunset Point，牵狗走 Sunset Point ↔ Sunrise Point 柏油 Rim Trail（单程 0.5 英里 / 0.8 公里、往返 1 英里，基本平路），一路俯瞰雷神之锤（Thor\'s Hammer）和石林剧场；之后开车停靠 Inspiration Point 和 Bryce Point。'],
        ['冰爪、结冰段与洗手间', '海拔 2,400-2,770 米，背阴处常有踩实的冰雪（尤其 Inspiration Point 有一段背阴结冰路要注意防滑，且 Inspiration Point 洗手间冬季关闭，先在游客中心或 Sunset Point 上厕所）。穿防水防滑鞋 + 备冰爪；忘带的话，公园门外 Ruby\'s Inn Winter Adventure Center 可租冰爪，游客中心也卖简易防滑鞋套。'],
        ['保暖、吃饭与不下谷', '早晚常到 -10°C、白天也常在零下，羽绒服、帽子、手套、暖宝宝带齐。园内 Bryce Canyon Lodge 与餐厅冬季关闭（General Store 冬季营业不保证，建议出发前确认），最稳妥是自带干粮或出园去门外 Ruby\'s Inn 吃热饭。下谷步道 Navajo Loop（其中 Wall Street 段冬季常因落石积雪封路）既滑又 🚫 禁带狗，本次不走。'],
        ['下山时间与顺路龙腹隧道', '太阳落山后高原路面融雪很快结暗冰，建议最晚 15:30 下山回 Kanab（不去蹲极冷的 Sunset Point 日落）；主干道 3 英里后如果清雪开放且有余力可顺看 Natural Bridge。回程 US-89 距 Kanab 北 16 英里处顺路可停 Belly of the Dragon（🐾 可带狗，0.25 mi 短土路且洞口有 4-5 ft 台阶落差，仅干天顺路停）。']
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
      summary: '科罗拉多高原上唯一一片大型活沙丘，沙粒富含氧化铁呈橙粉色。离 Kanab 25 分钟柏油路，户外与沙丘允许牵绳带狗（建筑内除外），冬天沙子凉爽不烫脚。',
      teaser: '粉红沙成因、冬季优势与特有虎甲虫',
      factsStrip: [
        ['宠物权限', '🐾 户外与沙丘可带狗（6 ft 绳）'],
        ['门票费用', '$15/车（州立公园）'],
        ['建议停留', '60 - 110 分钟（距 Kanab 25m）']
      ],
      quickTips: [
        ['🐾 带狗走法与冻沙提醒', '从停车场走 3 分钟先上观景木平台看全景，再往右侧非 ATV 徒步保护区的沙坡走 10-20 分钟，沙里走路偏费腿，随时折返（建筑内禁宠）。冬天早晨气温低，沙面表层可能冻硬结壳且边缘较锐，注意保护狗爪；沙面冻硬时滑沙会变慢，散步拍照更合适。'],
        ['防风防沙', '海拔约 6,000 英尺（1,800 米），下午容易起风，穿防风外套、手机相机注意防细沙。'],
        ['衔接下午', '11:30 左右离开回 Kanab 吃午饭，13:30 准时向东出发去 Toadstool Hoodoos 和马蹄湾（Belly of the Dragon 在 Kanab 以北相反方向，适合 12/29 去布莱斯时顺路停）。']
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
      summary: 'Kanab 去 Page 路边的免费小景点：往返 1.6 英里沿干河床缓坡、允许牵绳带狗，12 月人极少，走约 20-25 分钟就能看到红顶白杆蘑菇石柱，适合下午顺路接马蹄湾。',
      teaser: '13:30 出发节奏、松散砂岩防滑与地质成因',
      factsStrip: [
        ['宠物权限', '🐾 全程可牵绳带狗'],
        ['难度与耗时', '缓坡 1.6 mi 往返 · 约 60m'],
        ['时间节点', '13:30 从 Kanab 出发 · 15:25 去 Page']
      ],
      quickTips: [
        ['🐾 看准入口与时间', '在 US-89 上距 Kanab 东侧约 45 分钟，停车场入口较小、开到眼前才看清牌子，提前开离线 Google Maps 盯住转弯口。建议 13:30 从 Kanab 出发，14:15-15:20 逛完，留 40 分钟车程衔接马蹄湾 17:18 日落（周边更偏远的 White Ghost / Wahweap Hoodoos 路线长，不必硬凑）。'],
        ['雨雪后防滑防泥', '沿干河床走约 20-25 分钟有轻微起伏，路面是松散砂岩碎石，雨雪后容易湿滑粘泥，穿耐脏防水防滑鞋；泥太深就直接跳过开去马蹄湾。'],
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
      title: '马蹄湾',
      subtitle: 'Horseshoe Bend · Page, Arizona',
      kicker: '距 Kanab 75 分钟 · 🐾 全程可带狗 · 科罗拉多河 270 度回弯',
      photo: 'assets/horseshoe-bend.jpg',
      caption: '马蹄湾 · 科罗拉多河回弯',
      navQuery: 'Horseshoe Bend Parking, Page, AZ',
      copyAddress: '1001 Page Pkwy, Page, AZ 86040',
      summary: '科罗拉多河在千尺红砂岩里切出的 270 度大回弯。从停车场到悬崖观景台往返约 1.5 英里压实沙土缓坡，允许牵绳带狗，主平台有护栏。',
      teaser: '17:18 日落入场时间、实体卡缴费、夜路手电与河水变绿原因',
      factsStrip: [
        ['宠物权限', '🐾 步道与观景台可带狗（6 ft 绳）'],
        ['停车缴费', '$10/车（实体卡/现金 · 日落后20m关）'],
        ['12.30 日落', '17:18 MST（建议 16:00-16:15 到）']
      ],
      quickTips: [
        ['缴费与日落关门规则', '停车场由 Page 市政府管理，不通用国家公园年卡，收费 $10/车（须实体卡或现金，不支持手机感应支付，且严禁在 US-89 路边违停）。入口闸门在日落时（12/30 约 17:18 MST，与犹他同为 UTC-7 无时差）停放新车、日落后约 20 分钟关门，建议 16:00-16:15 进场；已在场内的可以看完日落再走出来。'],
        ['安全、洗手间与手电', '只有停车场有洗手间、步道沿途无厕所也无路灯；看完日落立刻带手机手电或头灯回停车场。冬季崖边风大体感接近零度，穿厚防风外套戴帽子；主观景平台有护栏，两侧无护栏处垂直落差 1,000 英尺，带狗收短牵引绳远离崖边，全程禁飞无人机。'],
        ['拍照建议', '体量很大，手机直接切 0.5x 超广角才装得下整个河弯；太阳刚落山前后 10 分钟水面无刺眼反光、岩壁颜色过渡最柔和。']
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
          body: '隔壁上下羚羊谷由纳瓦霍部族管理，参团一律禁止带宠物，所以这趟只去马蹄湾和蘑菇石林。'
        },
        {
          tag: '对比',
          title: '和死马点的区别',
          body: 'Moab 的死马点更高（2,000 英尺）、视野更宽；Page 的马蹄湾更近（1,000 英尺）、河水更绿，一趟正好两个都看。'
        }
      ]
    },

    'zion-np': {
      id: 'zion-np',
      title: '锡安国家公园',
      subtitle: 'Zion National Park · 东线隧道与 Pa\'rus 步道',
      kicker: '12.31 回 Vegas 顺路 · 🐾 Pa\'rus 柏油步道可带狗',
      photo: 'assets/zion-winter-canyon.jpg',
      caption: '锡安国家公园 · 维京河与冬季峡谷',
      navQuery: 'Zion Canyon Visitor Center, Springdale, UT',
      copyAddress: '1 Zion Park Blvd, Springdale, UT 84767',
      summary: '和布莱斯往下看相反，锡安是把车开进峡谷底抬头看两千英尺绝壁。12/31 回 Vegas 顺路走 UT-9 东线穿山隧道，再停游客中心走唯一允许带狗的 Pa\'rus Trail 柏油步道。',
      teaser: '圣诞接驳车安排、UT-9 隧道历史与不走险路说明',
      factsStrip: [
        ['宠物权限', '🐾 仅 Pa\'rus (绳 ≤ 6ft/1.8m)'],
        ['圣诞接驳车', '12/26-1/2 运行 · 本次不坐'],
        ['时间锚点', '09:30 停好车 · 11:30 返 Vegas']
      ],
      quickTips: [
        ['东线 UT-9 隧道与大角羊', '从 Kanab 走东门进锡安不用坐接驳车：沿途先看棋盘山（Checkerboard Mesa），东线 UT-9 岩壁坡上常能偶遇沙漠大角羊（Desert Bighorn Sheep）；接着穿过 1930 年凿出的 1.1 英里穿山隧道下到谷底（普通全尺寸 SUV 宽高达标，不用申请隧道护送）。'],
        ['不坐接驳车 · Pa\'rus 散步', '12/26-1/2 为圣诞假日接驳车期，排队很长且接驳车与主峡谷其余步道均 🚫 禁带狗。我们跳过接驳车，尽量 09:30 左右到游客中心找车位，牵狗（牵绳 ≤ 6 英尺 / 1.8 米）走平坦柏油的 Pa\'rus Trail，沿维京河走 20-40 分钟随时折返。'],
        ['行前通告与早天黑', '园内大片无手机信号（提前下离线地图），出发前一晚查 NPS Alerts 确认无落石或冰雪临时封路；冬季峡谷约 16:30 天暗，11:30 离开 Springdale 走 I-15 S 回 Vegas（过州界时钟慢回 1 小时，约 13:30 到酒店）。']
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
          body: '犹他用山地时间（MST），内华达用太平洋时间（PST）。11:30 从 Springdale 出发，开 2.5 小时到 Las Vegas 才 13:00-13:30，下午休息安排很宽裕。'
        }
      ]
    }
  },

  footer: {
    brand: 'UTAH PARKS · LAS VEGAS',
    tagline: '冬季犹他国家公园带宠自驾路线',
    defaultRouteHtml: 'Las Vegas → Moab → 哥布林谷 → Kanab → 布莱斯/粉沙丘/马蹄湾/锡安 → Las Vegas',
    planRoutes: {
      v1: 'Las Vegas → Moab (3 晚) → 哥布林谷 → Kanab (3 晚) → 锡安 → Las Vegas<br>犹他公路 7 天环线',
      v2: 'LAS 抵达 → 犹他 7 天环线 → Las Vegas 休整 → LAS 返程<br>完整 10 天路线',
      v3: '下雪备选：I-15 / I-70 → Moab 河谷 → US-89 → Page → AZ-389 回 Vegas<br>全程柏油主干道'
    },
    topLabel: '回到顶部 ↑'
  }
};
