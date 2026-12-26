// Simplified Chinese text for the activities directory (/zh/activities).
//
// Only the free-text fields are translated here, keyed by the English slug.
// Everything factual (prices, ages, phone numbers, URLs, LINE ids, dates,
// status, lastVerified) is read from the English record in
// src/lib/activities.ts, so a price fixed there is fixed in both languages.
//
// Terminology and punctuation rules: same glossary as the Bangkok site
// (bkkfamilies src/lib/zh/common.ts). Business, venue and mall names stay in
// English; no Chinese brand names are invented.

import type { ActivityTr } from "@/lib/i18n/types";

export const ACTIVITIES_ZH: Record<string, ActivityTr> = {
  // ===================================================== Indoor play
  "xventure-central-chiang-mai": {
    district: "Fa Ham",
    venue: "Central Chiang Mai (Central Festival) 4楼",
    hours: "周一至周四 11:00至20:00，周五 11:00至21:00，周六、周日 10:00至21:00",
    priceNote:
      "按时段购票：身高108厘米以下1小时280泰铢、2小时410泰铢、3小时560泰铢；108厘米及以上分别为320、450或600泰铢。80厘米以下免费。须穿 Xventure 品牌防滑袜，每双60泰铢。另售10次卡和年卡。",
    description:
      "2025年10月开业的大型室内运动乐园，设有巨型滑梯、蹦床、攀岩区、高空绳索课程、室内滑索和忍者风格的障碍赛道。适合精力旺盛的学龄儿童，在天气太热、下雨或烟霾严重、不宜外出时来这里放电。",
    worthKnowing:
      "8岁以下、身高120厘米以下的儿童须有一位18岁或以上的监护人陪同。只允许穿 Xventure、Kiztopia、Bouncetopia 或 Jumptopia 的防滑袜，以前来玩时买的袜子记得留着。",
  },
  "bouncetopia-central-chiang-mai": {
    district: "Fa Ham",
    venue: "Central Chiang Mai (Central Festival) 3楼",
    hours: "周一至周四 11:00至20:00，周五至周日 10:00至21:00",
    description:
      "由 Kiztopia 经营的巨型充气乐园，面积约2,000平方米，有高速滑梯、漂浮船和堆满积木的忍者堡垒。2026年8月以超级英雄为主题重新开业，主要面向低龄儿童和家庭。",
    worthKnowing:
      "就在同一商场 Xventure 的下一层，带着幼儿和大孩子的家庭可以分头去玩。票价只写在一份宣传单 PDF 里，请到柜台确认。",
  },
  "50fly-trampoline-park": {
    district: "Pa Daet",
    venue: "Lotus's Hang Dong 地面层",
    hours: "周一至周五 11:00至20:00，周六、周日 10:00至20:00",
    priceNote:
      "自由跳（5岁及以上）1小时300泰铢，2小时500泰铢。Toddler Time 幼儿时段（5岁及以下，一名儿童加一名家长）每小时300泰铢。激光枪战每局200泰铢；跳床加一局激光枪战450泰铢。",
    description:
      "室内蹦床乐园，设有海绵池、忍者赛道、躲避球和篮球蹦床、激光枪战以及增强现实（AR）游戏。是城南为数不多的大型室内游乐场所之一。",
    worthKnowing:
      "6岁以下儿童只能在 Toddler Time 时段跳床。一份2024年的指南列出的时段为工作日11:00至12:00、周末10:00至11:00，以及每天18:00至20:00，出发前请先确认目前的时段。",
  },

  // ===================================================== Adventure and outdoors
  "pongyang-jungle-coaster-zipline": {
    district: "Pong Yaeng",
    hours: "每天 8:00至17:00",
    description:
      "位于湄林 (Mae Rim) 山区的探险乐园，有单人乘坐的轨道丛林过山车，还有滑索线路和其他可加购的项目。过山车可以只买单次，和大孩子来玩半天很轻松。",
    worthKnowing:
      "我们找到的资料都没有公布身高和年龄限制。亲子博主认为大多数项目适合约6岁以上的孩子，开车上山前请先问清楚限制。",
  },

  // ===================================================== Water parks and pools
  "grand-canyon-water-park": {
    district: "杭东 (Hang Dong)",
    hours: "每天 10:00至19:00",
    description:
      "城西南一座废弃采石场注水后改建的水上乐园，有充气障碍赛道、巨型滑梯、悬崖跳水、皮划艇和滑索。另有一个门票便宜的小型乐园，适合年龄较小的孩子。",
    worthKnowing: "所有人都必须穿救生衣，身高90厘米以下的儿童免费；尾波滑水需另外付费。",
  },

  // ===================================================== Animals and nature
  "chiang-mai-zoo": {
    district: "Huay Kaew",
    priceNote:
      "动物园官方票价页面：儿童（3至12岁）120泰铢，成人350泰铢；水族馆儿童350泰铢，成人450泰铢；园内交通车儿童（身高135厘米以下）40泰铢。页面没有说明这些是否为外国人价格，较早的指南列出的泰国人票价则低得多。",
    description:
      "紧邻素贴山 (Doi Suthep) 上山公路的大型山坡动物园，园内水族馆拥有世界上最长的步行隧道之一，2026年6月还新开了爬行动物馆。园区面积大、坡度多，另售园内交通车票。",
    worthKnowing: "水族馆需单独购票，价格更高，最好事先决定是否两个都去。",
  },
  "chiang-mai-night-safari": {
    district: "杭东 (Hang Dong)",
    hours: "每天 11:00至22:00（售票处21:00关闭）；夜间游览车 17:30至21:00",
    priceNote:
      "身高100厘米以下儿童免费；101至140厘米按儿童票价（2026年9月1日更新）。门票在网上销售，我们能浏览的页面上没有显示票价。",
    description:
      "政府经营的野生动物园，傍晚乘游览车可在草原区看到长颈鹿、斑马和袋鼠，在猛兽区看到狮子、白虎和鬣狗。园内还有步行小径和白天的游览车，适合从下午晚些时候一直玩到傍晚。",
    worthKnowing:
      "夜间游览车从17:30起每30分钟一班，全程约一小时，大约17:00到达，小孩子就不用玩到太晚。",
  },
  "royal-park-rajapruek": {
    district: "Mae Hia",
    hours: "每天 8:00至18:00",
    priceNote:
      "身高100至140厘米儿童：泰国人70泰铢，外国人150泰铢。100厘米以下免费。成人：泰国人100泰铢，外国人200泰铢。",
    description:
      "位于城市西南边缘的大型皇家园林，有多个主题花园和大片草坪。这里是孩子奔跑和骑车的好去处，园方官网还介绍周六、周日有山地部落市集。",
    worthKnowing: "最好清早或傍晚前往；炎热季节花园之间几乎没有遮阴。",
  },
  "queen-sirikit-botanic-garden": {
    district: "湄林 (Mae Rim)",
    hours: "每天 8:30至17:00",
    priceNote:
      "儿童：泰国人20泰铢，外国人50泰铢；成人：泰国人40泰铢，外国人100泰铢。汽车100泰铢，摩托车30泰铢。两份指南（2020年和2026年7月）的数字一致；植物园官网无法打开。",
    description:
      "位于 Mae Sa 山谷的大型山坡植物园，有离地约20米的树冠步道，以及种植雨林植物和仙人掌的温室。孩子们很喜欢树冠步道，同一天还可以顺路去 Mae Sa 一带的其他景点。",
    worthKnowing: "园区面积大、坡度陡，各区之间建议开车，不要步行。",
  },
  "hidden-village-chiang-mai": {
    district: "清迈北部",
    priceNote:
      "外国人儿童100泰铢，成人200泰铢；身高100厘米以下免费；本地居民票价较低（金额未公布）。游乐设施和动物饲料另需约20泰铢。",
    description:
      "古城以北约6公里的小型亲子景点，有可以喂食的农场动物、游乐场、几项游乐设施，以及一个摆放真实大小、会动的恐龙模型的恐龙公园。最适合学龄前和小学低年级的孩子。",
    worthKnowing: "会动的恐龙可能会吓到一些幼儿，可以先从农场区开始。",
  },
  "siam-insect-zoo": {
    district: "湄林 (Mae Rim)",
    hours: "每天 9:00至17:00",
    priceNote:
      "据一个2025年12月更新的亲子博客，儿童（3至12岁）60泰铢，成人80泰铢；一份2026年的资料列出的成人票价也是80泰铢。",
    description:
      "位于 Mae Sa 公路旁的小型昆虫博物馆和花园，有蝴蝶、甲虫、竹节虫等各种昆虫，很多是活的。参观时间不长，很容易和植物园或湄林其他景点安排在一起。",
    worthKnowing: "参观约需一小时，可以和同一条路再往上的 Queen Sirikit Botanic Garden 一起安排。",
  },

  // ===================================================== Culture and markets
  "narit-astropark": {
    district: "Don Kaew",
    hours: "周二至周五 9:00至16:00，周六、周日及节假日 10:00至17:00，周一闭馆",
    priceNote:
      "天文展览免费。天象馆节目普通票50泰铢，学生30泰铢。周六晚公众观星活动（11月至次年5月，18:00至22:00）免费。",
    description:
      "泰国国家天文研究所的总部，设有免费的互动天文展览和天象馆，园区小径旁还排列着太阳系模型。每年11月至次年5月的周六晚上向公众开放望远镜观测。",
    worthKnowing: "天象馆节目按固定时间放映（例如工作日11:00和14:00），请按场次安排参观。",
  },
  "wat-phra-that-doi-suthep": {
    district: "素贴 (Suthep)",
    hours: "内部佛塔区 6:30至18:30",
    priceNote:
      "泰国公民免费；外国人需支付少量门票（我们只找到一个来源提到金额，因此不列出）。不走300多级的那伽台阶、改乘缆车也需支付少量费用。",
    description:
      "清迈最著名的寺庙，位于城市上方的山上，可以沿两侧饰有那伽的300多级台阶爬上去，也可以乘短程缆车。孩子们喜欢爬台阶，也喜欢金色佛塔，俯瞰全城的景色就是最好的奖励。",
    worthKnowing:
      "须遮住肩膀和膝盖（入口处可租纱笼）；9点前到可以避开人潮和炎热。自2025年10月起，国家公园在附近的 Huai Kaew 瀑布和 Doi Pui 等地收取门票，但寺庙本身不收。",
  },
  "sunday-walking-street": {
    district: "清迈古城 (Old City)",
    hours: "每周日约16:00起至深夜",
    description:
      "清迈规模最大的每周市集，每逢周日下午，Ratchadamnoen Road 从塔佩门 (Tha Phae Gate) 到帕辛寺 (Wat Phra Singh) 一段禁止车辆通行，摆满街头小吃和手工艺品，还有街头艺人表演。这是经典的家庭晚间活动，沿途的寺院庭院可以坐下来吃东西。",
    worthKnowing:
      "最好在16:00至17:30之间到达，以免人太多（大约18:30起最拥挤），并带上现金，大多数摊位不能刷卡。",
  },
  "chiang-mai-city-arts-and-cultural-centre": {
    district: "清迈古城 (Old City)",
    hours: "周二至周日，周一闭馆",
    description:
      "设在前府政厅里的博物馆，通过立体场景和模型讲述清迈的历史，附近还有 Lanna Folklife Museum 和 Chiang Mai Historical Centre。三座博物馆都有空调，规模也不大，适合带孩子参观。",
    worthKnowing: "有一张联票可参观三座博物馆；近期文章中的票价说法不一，请到柜台确认。",
  },
  "bo-sang-umbrella-village": {
    district: "博桑 (Bo Sang)",
    hours: "每天，大约8:30至17:00",
    priceNote: "免费参观；画师可以为手机壳、包或你自带的物品绘画，收取少量费用。",
    description:
      "城东的手工艺村，以手工制作的纸伞和棉布阳伞闻名，可以观看雨伞的制作和彩绘过程。孩子可以请画师为自己画点东西，在一旁边看边等。",
    worthKnowing: "可以带一件素色物品，比如帽子或帆布袋，请画师来装饰。",
  },

  // ===================================================== Weekly classes
  "cmrca-after-school-climbing-club": {
    district: "清迈古城 (Old City)",
    venue: "CMRCA 室内攀岩馆",
    hours: "每周三 16:00至17:30",
    priceNote: "包括俱乐部入场、攀岩鞋租借和一张日票。",
    description:
      "由清迈历史悠久的攀岩公司在其古城攀岩馆开设的每周儿童抱石课，有教练指导。无需任何经验，在去 Crazy Horse 户外岩场之前，这是入门的好方式。",
    worthKnowing: "请在周三16:00之前到攀岩馆现场报名。",
  },
  "decathlon-kids-futsal": {
    district: "Nong Pa Khrang",
    hours: "周六、周日 9:00至10:00",
    description:
      "Decathlon 门店的免费周末儿童五人制足球课，由 Coach Army 执教，分初级到高级不同程度。参加门槛低，适合先看看孩子是否喜欢经常踢球，再决定是否报名付费足球学院。",
    worthKnowing:
      "每节课都要在 Decathlon Activities 网站上预约（每节约14个名额），活动页面还要求球员至少穿一件 Decathlon 的商品。",
  },
  "decathlon-kids-basketball": {
    district: "Nong Pa Khrang",
    hours: "周六、周日 10:00至11:00",
    description:
      "Decathlon 门店的免费儿童篮球入门课，由 Asia Arena 的教练执教。课程紧接在儿童五人制足球课之后，兄弟姐妹可以各上一门。",
    worthKnowing: "名额很快就满（2026年11月第一个周末只剩几个名额），请提前一周在网上预约。",
  },
  "casaka-stables-riding-academy": {
    district: "杭东 (Hang Dong)",
    hours: "周一至周六 8:00至17:00，周日休息",
    description:
      "马术学校，3岁起可骑小马，5岁起可参加 Young Rider 小组课，学习刷马和基础马术，6岁起可上私教课，一直学到高级水平。这是清迈少数为儿童提供系统进阶课程的地方之一。",
    worthKnowing: "价格未公布，预约第一节课时可以问问套餐价。",
  },
  "swim-with-grace": {
    district: "运河路 (Canal Road)",
    venue: "CY Condo 泳池（大部分课程在此）",
    description:
      "由一位名叫 Grace 的老师用英语教授的婴幼儿游泳课。6个月至3岁的婴儿班通过唱歌和游戏进行，家长需一同下水。",
    worthKnowing: "婴儿班须有一位家长或看护人在泳池里陪同。",
  },
  "50fly-sport-academy": {
    district: "Pa Daet",
    priceNote: "每节90分钟课程500泰铢，5节2,300泰铢，10节4,500泰铢；私教课1,000泰铢。",
    description:
      "在 50FLY! 蹦床上进行的90分钟教练课，可单节购买，也可购买5节或10节套餐。适合喜欢蹦床乐园、想接受正规技巧训练的孩子。",
    worthKnowing: "上课日期、时间和年龄分组均未公布，报名前请先通过 LINE 联系乐园。",
  },
  "sangdao-performing-arts-school": {
    district: "Pa Daet",
    venue: "EQ Square，Yamaha Music School 大楼3楼",
    description:
      "舞蹈学校，教授芭蕾、爵士、当代舞、创意舞蹈和街舞，除自编课程外，也采用英国皇家舞蹈学院 (Royal Academy of Dance) 和 Commonwealth Society of Teachers of Dancing 的教学大纲。学校也开设成人班。",
    worthKnowing: "如果希望孩子有公认的进阶路线，可以问问能否通过学校参加 RAD 考级。",
  },
  "muay-thai-fever-kids": {
    district: "清迈",
    hours: "周一至周六，16:00至17:00和17:00至18:00",
    priceNote: "儿童单节课199泰铢；包月3,500泰铢（每天一节课），以上为 NOW Muay Thai 预订网站上的价格。",
    description:
      "为6至11岁儿童开设的一小时泰拳小组课，每周六天。放学后的时段很容易和上学时间衔接。",
    worthKnowing: "以上价格来自预订平台，请向拳馆确认现场报名的价格。",
  },
  "chiangmai-jr-muay-thai-kids": {
    district: "清迈",
    hours: "每周六 10:00至11:30",
    priceNote: "每节课350泰铢，10节课3,000泰铢，以上为 NOW Muay Thai 预订网站上的价格。",
    description:
      "每周六上午为6至12岁儿童开设的90分钟泰拳小组课。每周一次的周末课程，适合平日忙碌的孩子。",
    worthKnowing: "活动页面要求孩子提前约30分钟到达。",
  },
  "krudam-gym-kids-muay-thai": {
    district: "清迈",
    hours: "每天 16:30至17:30",
    priceNote: "10节儿童小组课3,299泰铢，须在2个月内用完，以上为 NOW Muay Thai 预订网站上的价格。",
    description:
      "拳馆距宁曼路 (Nimman) 约4公里、距帕辛寺 (Wat Phra Singh) 约3公里，每天开设一小时的儿童泰拳小组课。一周七天都有课，忙碌的家庭安排起来很灵活。",
    worthKnowing: "年龄未列出，请问问拳馆儿童班招收哪些年龄的孩子。",
  },
  "noina-art-studio": {
    district: "清迈古城 (Old City)",
    description:
      "位于古城的美术学校兼画廊，为儿童和成人开设素描和绘画课。是清迈少数几家对英语友好、并列出儿童课程的画室之一。",
    worthKnowing: "上课时间和价格未公布；请在网上预约，或通过 Facebook 联系画室。",
  },
};
