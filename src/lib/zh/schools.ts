import type { SchoolTr } from "@/lib/i18n/types";

// Simplified Chinese free text for the schools in src/lib/schools.ts, keyed by
// the English slug. Facts (fees, years, ages, phones, emails) are copied from
// the English; only the words are translated. A school with no entry here is
// left off /zh. Pending schools are not translated.

export const SCHOOLS_ZH: Record<string, SchoolTr> = {
  "prem-tinsulanonda-international-school": {
    description: `Prem 于2001年开办，坐落在清迈城北约25公里处湄林 (Mae Rim) Huay Sai 的一片大型乡村校园内，校名取自政治家 Prem Tinsulanonda 上将。学校隶属 Traidhos Three-Generation Community for Learning，现有学生约500名。

Prem 是 IB World School，并称自己是泰国唯一开设全部四个 IB 项目的学校：小学项目（Primary Years Programme）、中学项目（Middle Years Programme）和大学预科项目（Diploma Programme），以及职业相关项目（Career-related Programme），它也是东南亚第一所开设职业相关项目的学校。户外学习、可持续发展和艺术是校园生活的重要组成部分，学校获得 CIS 和 NEASC 认证。

Prem 是清迈仅有的两所提供寄宿的学校之一，因此吸引了来自泰国各地和海外的学生，学费也处于全市最高一档。入学时，请预留约130,000泰铢的基础费（foundation fee）和一笔可退还的押金。`,
    ageRange: "3至18岁",
    languageOfInstruction: "英语",
  },
  "lanna-international-school": {
    description: `LANNA 于1993年开办，是泰北第一所英式国际学校，从一所家庭经营的小学校，发展为如今位于杭东 (Hang Dong) Baan Waen 的校园，拥有来自约40个国家的900多名学生。学校没有宗教背景。

学校采用英国国家课程（English National Curriculum），低年级采用国际早期教育课程和国际小学课程（International Early Years and Primary Curricula），之后是剑桥 IGCSE 和 A Level。LANNA 获得 WASC 认证，是泰北唯一的 FOBISIA 成员学校，并于2026年启用了新的 STEAM Innovation Centre。

LANNA 与 Prem 并列清迈学费最高的两所学校，也是希望走完整英式路线直至 A Level 的家庭的首选。入学时预计需缴纳约90,000泰铢的注册费。`,
    ageRange: "2至18岁",
    languageOfInstruction: "英语",
  },
  "panyaden-international-school": {
    description: `Panyaden 于2011年在杭东 (Hang Dong) Nam Phrae 创办，以两点著称：一是把佛教价值观和正念融入每天的校园生活（学校向所有信仰的家庭开放），二是校园主要以泥土、竹子等天然材料建成。

低龄孩子采用英国早期教育基础阶段（Early Years Foundation Stage）和国际小学课程（International Primary Curriculum），高年级学生采用国际中学课程（International Middle Years Curriculum），学校还是开设大学预科项目（Diploma Programme）的 IB World School。授课语言为英语和泰语，另开设普通话课程。学校现有学生约480名，获得 WASC 认证。

Panyaden 适合想找一所节奏更平和、注重生态、社区氛围浓厚的学校的家庭。学校不提供校车，所以大多数家庭住在附近。学校自己的收费表列明入学费（admissions fee）75,000泰铢，另有一笔可退还的保证金。`,
    ageRange: "2至18岁",
    languageOfInstruction: "英语、泰语",
  },
  "chiang-mai-international-school": {
    description: `CMIS 的历史可以追溯到1954年，那一年，重返当地的传教士创办了 Chiang Mai Children's Centre，学校称自己是曼谷以外第一所注册的国际学校。学校于1985年启用现名，位于滨河 (Ping River) 附近的 Wat Ket，是少数几所位于市区内的国际学校之一。

学校采用美式课程，可选的 AP（Advanced Placement）课程很多，包括 AP Capstone。学校隶属 Church of Christ in Thailand（泰国基督教会），向所有信仰的学生开放，学生来自约20至30个国家。学校获得 WASC 认证。

CMIS 适合希望获得美国高中文凭、又看重地段居中的家庭。申请时可询问学校的入学注册费（enrolment fee）和续读押金（continuing enrolment deposit）。`,
    ageRange: "3至18岁",
    languageOfInstruction: "英语",
  },
  "sisb-chiang-mai": {
    description: `SISB Chiang Mai 于2017年开办，是总部位于曼谷的 Singapore International School 集团的北部校区，位于 Sri Phum 的 Hussadhisawee Road，紧邻清迈古城 (Old City)。

学校实行三语教学，以英语授课，同时教授中文和泰语。早期教育阶段采用英国 EYFS，小学阶段采用新加坡数学和科学课程，中学阶段最终参加剑桥 IGCSE 和 A Level 考试，并提供爱丁堡公爵国际奖（Duke of Edinburgh's Award）。集团已宣布清迈校区的二期工程，将增加约300个学位。

SISB 适合既希望数学扎实、又想认真学中文，同时兼顾英语的家庭。150,000泰铢的入学注册费可以一次付清，也可以分几年支付。`,
    ageRange: "2至18岁",
    languageOfInstruction: "英语、中文、泰语",
  },
  "american-pacific-international-school": {
    description: `APIS 于1997年开办，设有两个校区：一个是位于城市西南边缘 Mae Hia 的小学校区，另一个是位于 Ban Pong、杭东 (Hang Dong) 至 Samoeng 公路旁的乡村主校区，距市区约25公里，设有四栋寄宿楼。

学校采用美式课程，自2020年起获授权开设 IB 大学预科项目（Diploma Programme）。学校自2002年起获得 WASC 认证，称自己是清迈第一所获得国际认证的寄宿学校，6岁起即可寄宿。高中规模较小，约100名学生，以中国学生为主。

APIS 是清迈两所提供寄宿的学校之一，低年级学费在全市属于较实惠的一档。入学费用包括入学费（entrance fee）和一笔注册押金，押金可抵扣学费。`,
    ageRange: "18个月至18岁",
    languageOfInstruction: "英语",
  },
  "varee-chiangmai-international-school": {
    description: `Varee Chiangmai International School 是历史悠久的 Varee Chiang Mai School 的国际部，与本校同在 Nong Hoi 的 Mahidol Road 校园，就在清迈古城 (Old City) 以南。

学校采用英式课程，直至剑桥 IGCSE 和 A Level，并开设从铜奖到金奖的爱丁堡公爵国际奖（Duke of Edinburgh's Award）。学生中泰国家庭和国际家庭都有，学校于2025年为新的中学教学楼举行了奠基仪式。

Varee 适合希望在靠近市区的地方、以中等学费走英式路线的家庭。所示学费为2025/26学年的数据，请向学校索取最新收费表。`,
    ageRange: "2至18岁",
    languageOfInstruction: "英语",
    feeRange: "每年244,000至524,000泰铢（2025/26学年）",
  },
  "nakornpayap-international-school": {
    description: `NIS 于1993年在 Chang Khlan Road 创办，当时只有39名学生，学校称自己是清迈历史最悠久的非宗教国际学校。2003年迁至城北 San Phi Suea 一处占地17英亩的校园，现有学生约450名。

学校采用以美国共同核心标准（Common Core）为基础的美式课程，高中开设 AP（Advanced Placement）课程，自2000年起获得 WASC 认证。校训 Education through diversity（在多元中育人）体现了泰国学生与国际学生混合的学生构成。

NIS 适合住在城北、希望选择没有宗教背景的美式课程的家庭。入学费用包括注册费，以及可退还的书本押金和损坏押金。`,
    ageRange: "3至18岁",
    languageOfInstruction: "英语",
  },
  "meritton-british-international-school": {
    description: `Meritton 是一所小型的家族经营英式学校，2018年创办于杭东 (Hang Dong) Nong Khwai，现有学生约300名。校名意为“功德之城”（town of merits）。

学校先采用英国 EYFS，再到剑桥小学（Cambridge Primary）和剑桥初中（Cambridge Lower Secondary）课程，之后是 IGCSE 和 Year 12 一年的 A Level 课程，并开设以价值观为本的教育项目，每天进行正念练习。学校列出的认证包括 Cambridge、COBIS 和 ONESQA，校园内有游泳池、草地球场和菜园。

Meritton 适合希望以中等学费选择一所规模更小、氛围更温馨的英式学校的家庭。学校不提供校车。学校目前只开设到 Year 12，请询问最后一年 A Level 的开设计划。`,
    ageRange: "2至17岁",
    languageOfInstruction: "英语",
  },
  "americana-chinese-international-school": {
    description: `ACIS 于2019年8月在沙拉披 (Saraphi) 的 Chiang Mai to Lampang Superhighway（清迈至南邦超级公路）旁开办，隶属 Ambassador Education Group，与姊妹学校 UCIS 和 Ambassador Bilingual School 相邻。

学校采用美国共同核心（Common Core）课程，开设 AP（Advanced Placement）课程、STEM 和机器人课程，每天都有中文课，另教授泰语和意大利语。学校现有学生约550名，获得 WASC 认证。首届 Grade 12 学生预计于2027年毕业。

ACIS 适合希望选择美式课程、同时认真学习中文的家庭。学费包括每年20,000泰铢的校舍建设费（capital fee），入学时另需缴纳入学费。`,
    ageRange: "2至18岁",
    languageOfInstruction: "英语、中文",
    feeRange: "每年210,000至394,800泰铢",
  },
  "chiang-mai-montessori-international-school": {
    description: `Chiang Mai Montessori 是一所小型学校，位于杭东 (Hang Dong) Nong Khwai 的 Ban Royjan，学生约80名，来自16个国家，校园内还有一个农场。

学校从婴幼儿社群（infant community）到青少年阶段都采用蒙台梭利教学法。学校不设校服，学费包含午餐，并提供言语和语言支持。

这里适合希望在早期教育阶段之后继续接受蒙台梭利教育的家庭，这在清迈很少见。所示学费为2025/26学年的数据，请向学校索取最新收费表。`,
    ageRange: "1至16岁",
    languageOfInstruction: "英语",
    feeRange: "每年300,368至407,412泰铢（2025/26学年）",
  },
  "sbs-international-school-chiangmai": {
    description: `SBS Chiangmai 是 Satit Bilingual School of Rangsit University 的清迈校区，位于杭东 (Hang Dong) Ban Waen，学生约450名。

学校是剑桥国际学校（Cambridge International School）和剑桥考试中心，带领学生依次完成 Cambridge Checkpoint、IGCSE、AS 和 A Level，同时设有泰国双语课程路线。中学阶段可选修普通话。面向 Year 1 至 Year 9 的强化英语课程（Intensive English Course）每班最多10人，帮助需要追赶进度的学生。学校提供爱丁堡公爵国际奖（Duke of Edinburgh's Award）和模拟联合国（Model United Nations），很多学生讲中文。

SBS 适合希望以中等学费走剑桥路线，或想选择双语方案的家庭。入学时预计需缴纳约100,000泰铢的入学费（admission fee）以及可退还的押金。`,
    ageRange: "1至18岁",
    languageOfInstruction: "英语、泰语、普通话（中学阶段选修）",
  },
  "unity-concord-international-school": {
    description: `UCIS 于2017年在沙拉披 (Saraphi) 的 Chiang Mai to Lampang Superhighway（清迈至南邦超级公路）旁开办。学校由创办 Little Stars 幼儿园和 Ambassador Bilingual School 的家族创立，是 Ambassador Education Group 的旗舰学校，集团旗下还有 ACIS 和 BCIS。

学校从 Pre-K 到 Grade 12 采用美式课程，开设 AP（Advanced Placement）课程，实行学院制（house system），并有 Falcons 体育项目。学校获得 WASC 认证。

UCIS 是市内学费较实惠的美式学校之一，适合住在城东和城南一带的家庭。入学费用包括入学费和一次性书本费。`,
    ageRange: "3至18岁",
    languageOfInstruction: "英语",
  },
  "grace-international-school": {
    description: `Grace 于1999年开办，当时有176名学生，创办初衷是为本地区国际基督教工作者的子女提供教育。2019年迁入杭东 (Hang Dong) Harn Kaew 一处新建的专用校园，现有学生约600名，来自25个国家。

这是一所基督教学校，从 Kindergarten 到 Grade 12 教授以升读大学为导向的美式课程（college-prep），开设 AP（Advanced Placement）课程，获得 ACSI 和 WASC 认证。学校还通过远程学习和在家教育（homeschooling）为偏远地区的家庭提供支持。

Grace 适合希望接受基督教美式教育的家庭。传教工作者有专门的优惠学费，此外，在所示学费之外每年还需缴纳一笔校舍建设费（capitalization fee）。`,
    ageRange: "5至18岁",
    languageOfInstruction: "英语",
  },
  "british-concordance-international-school": {
    description: `BCIS 于2022年9月开办，位于杭东 (Hang Dong) Nong Khwai，靠近运河路 (Canal Road)，是 Ambassador Education Group 旗下第一所英式学校。学校从托儿班和小学起步，正逐步扩展到中学，现有学生约450名，来自30多个国家。

学校采用英国 EYFS 和剑桥小学（Cambridge Primary）课程，之后是 IGCSE 和 BTEC。中学以下的家庭作业为自愿完成，学校是 CIS 成员。

BCIS 是清迈学费最实惠的英式学校之一。入学时预计需缴纳约80,000泰铢的入学费和一次性书本费。`,
    ageRange: "2至18岁",
    languageOfInstruction: "英语",
  },
  "christian-german-school-chiang-mai": {
    description: `Christian German School Chiang Mai 创办于1994年，是泰国唯一一所获官方认可、提供德国国际高中毕业文凭（German International Abitur）的海外德国学校。从幼儿园到毕业，孩子们在一个温暖、紧密的社群中学习，秉承学校的校训“Hand in Hand: learning and living together”（携手同行：共同学习，共同生活）。

幼儿园招收3岁起的儿童，提供半日制和全日制两种选择。德语是日常生活和学习的主要语言，同时辅以英语和泰语。

在中小学部，学生以小班形式学习德国课程，Abitur 为学生打开通往德国、欧洲乃至世界各地大学的大门。

位于沙拉披 (Saraphi) 的绿色校园，为学习、玩耍和探索提供了充足的空间。

希望了解 CDSC 的家庭可以预约参观学校，与团队当面交流。如需安排参观，请致电学校办公室 +66 (0) 52 080 712，或发送邮件至 info@cdsc.ac.th。`,
    ageRange: "3至18岁",
    languageOfInstruction: "德语",
  },
  "windfield-international-school-chiang-mai": {
    description: `Windfield 于2024年9月在 Wat Ket 的 Charoen Rat Road 开设清迈校区，是苏梅岛 (Koh Samui) 那所法国学校的分校。学校宣传称，这是清迈第一所采用法国课程的学校。

学校设有遵循法国国家课程的法语部，同时并设英式部，班级规模非常小。学校与清迈的 Alliance Française（法语联盟）有合作联系。

Windfield 适合讲法语的家庭，以及希望孩子以法英双语起步的家庭。学校仍然很新，请询问目前开设了哪些年级，并确认最新学费。`,
    ageRange: "2岁起",
    languageOfInstruction: "法语、英语",
  },
};
