// Labels and formatters for the Thai (/th) and Simplified Chinese (/zh)
// pages. Everything here is short UI vocabulary shared by several pages; the
// translated listing text lives in src/lib/th/* and src/lib/zh/*.
//
// STYLE (same rules as BKK Families' /th and /zh):
// - No em or en dashes. Ranges are "ถึง" in Thai and "至" in Chinese.
// - Thai: polite neutral written Thai, no particles, Gregorian years.
// - Chinese: Simplified, full-width punctuation.
// - Names of schools, camps, venues and streets stay in English.

import type { Area, Budget } from "@/lib/schools";
import type {
  ActivityType,
  Category,
  Setting,
  Zone,
  Price,
  PriceUnit,
  Budget as ActivityBudget,
} from "@/lib/activities";
import type { CampCategory, CampFormat, CampSession } from "@/lib/camps";
import type { BreakWindowId } from "@/lib/schoolBreaks";

export type Lang = "en" | "th" | "zh";
export type TrLang = "th" | "zh";

type ByLang<T> = Record<TrLang, T>;

// ------------------------------------------------------------ schools

export const AREA_TR: ByLang<Record<Area, { label: string; covers: string }>> = {
  th: {
    city: {
      label: "ในเมือง: ภายในวงแหวนซุปเปอร์ไฮเวย์",
      covers: "เมืองเก่า นิมมาน สันติธรรม ช้างเผือก วัดเกต หนองหอย และไนท์บาซาร์",
    },
    north: {
      label: "ทิศเหนือ: แม่ริมและสันผีเสื้อ",
      covers: "แม่ริม หุบเขาแม่สา สันผีเสื้อ แม่โจ้ และสันทรายตอนเหนือ",
    },
    southwest: {
      label: "ทิศตะวันตกเฉียงใต้: หางดง แม่เหียะ และถนนคลองชลประทาน",
      covers: "หางดง แม่เหียะ หนองควาย บ้านแหวน น้ำแพร่ หาญแก้ว และถนนคลองชลประทานช่วงใต้",
    },
    southeast: {
      label: "ทิศตะวันออกเฉียงใต้: สารภีและซุปเปอร์ไฮเวย์เชียงใหม่ลำปาง",
      covers: "สารภี หนองผึ้ง ท่าวังตาล และถนนซุปเปอร์ไฮเวย์เชียงใหม่ถึงลำปาง",
    },
  },
  zh: {
    city: {
      label: "市区：超级公路环线以内",
      covers: "清迈古城、宁曼路 (Nimman)、Santitham、Chang Phueak、Wat Ket、Nong Hoi 和夜市一带",
    },
    north: {
      label: "北部：湄林 (Mae Rim) 和 San Phi Suea",
      covers: "湄林、湄沙谷 (Mae Sa)、San Phi Suea、Mae Jo 和 San Sai 北部",
    },
    southwest: {
      label: "西南部：杭东 (Hang Dong)、Mae Hia 和运河路",
      covers: "杭东、Mae Hia、Nong Khwai、Ban Waen、Nam Phrae、Harn Kaew 和运河路 (Canal Road) 南段",
    },
    southeast: {
      label: "东南部：沙拉披 (Saraphi) 和清迈至南邦超级公路",
      covers: "沙拉披、Nong Phueng、Tha Wang Tan 和清迈至南邦 (Lampang) 超级公路沿线",
    },
  },
};

export const CURRICULUM_TR: ByLang<Record<string, string>> = {
  th: {
    "International Baccalaureate": "International Baccalaureate (IB)",
    British: "อังกฤษ",
    American: "อเมริกัน",
    Singapore: "สิงคโปร์",
    Montessori: "มอนเตสซอรี",
    German: "เยอรมัน",
    French: "ฝรั่งเศส",
  },
  zh: {
    "International Baccalaureate": "国际文凭 (IB)",
    British: "英式",
    American: "美式",
    Singapore: "新加坡",
    Montessori: "蒙特梭利",
    German: "德国",
    French: "法国",
  },
};

export function curriculumTr(lang: Lang, c: string): string {
  return lang === "en" ? c : CURRICULUM_TR[lang][c] ?? c;
}

export const BUDGET_TR: ByLang<Record<Budget, { card: string; filter: string }>> = {
  th: {
    under400k: { card: "ไม่เกิน 400,000 บาทต่อปี", filter: "400,000 บาทหรือน้อยกว่าต่อปี" },
    over400k: { card: "มากกว่า 400,000 บาทต่อปี", filter: "400,000 บาทหรือมากกว่าต่อปี" },
    unknown: { card: "ไม่ประกาศค่าเล่าเรียน โปรดสอบถามโรงเรียน", filter: "ไม่ประกาศค่าเล่าเรียน" },
  },
  zh: {
    under400k: { card: "每年40万泰铢以下", filter: "每年40万泰铢或以下" },
    over400k: { card: "每年40万泰铢以上", filter: "每年40万泰铢或以上" },
    unknown: { card: "学费未公布，请向学校确认", filter: "学费未公布" },
  },
};

// ------------------------------------------------------------ activities

export const ACTIVITY_TYPE_TR: ByLang<Record<ActivityType, string>> = {
  th: { "Day out": "ที่เที่ยววันหยุด", "Weekly class": "คลาสประจำสัปดาห์" },
  zh: { "Day out": "出游去处", "Weekly class": "每周课程" },
};

export const CATEGORY_TR: ByLang<Record<Category, string>> = {
  th: {
    "Indoor play": "สนามเด็กเล่นในร่ม",
    "Adventure and outdoors": "ผจญภัยและกลางแจ้ง",
    "Water parks and pools": "สวนน้ำและสระว่ายน้ำ",
    "Animals and nature": "สัตว์และธรรมชาติ",
    "Culture and markets": "วัฒนธรรมและตลาด",
    "Swimming, riding and sport": "ว่ายน้ำ ขี่ม้า และกีฬา",
    Football: "ฟุตบอล",
    "Gymnastics and dance": "ยิมนาสติกและเต้น",
    "Martial arts": "ศิลปะการต่อสู้",
    "Arts, music and crafts": "ศิลปะ ดนตรี และงานฝีมือ",
    Climbing: "ปีนผา",
  },
  zh: {
    "Indoor play": "室内游乐场",
    "Adventure and outdoors": "冒险与户外",
    "Water parks and pools": "水上乐园与泳池",
    "Animals and nature": "动物与自然",
    "Culture and markets": "文化与市集",
    "Swimming, riding and sport": "游泳、骑马与运动",
    Football: "足球",
    "Gymnastics and dance": "体操与舞蹈",
    "Martial arts": "武术",
    "Arts, music and crafts": "艺术、音乐与手工",
    Climbing: "攀岩",
  },
};

export const ZONE_TR: ByLang<Record<Zone, string>> = {
  th: {
    "Old City": "เมืองเก่า",
    "Nimman and Santitham": "นิมมานและสันติธรรม",
    "Night Bazaar and riverside": "ไนท์บาซาร์และริมแม่น้ำปิง",
    "Superhighway and Central Festival": "ซุปเปอร์ไฮเวย์และเซ็นทรัลเฟสติวัล",
    "Mae Rim and the north": "แม่ริมและทิศเหนือ",
    "Doi Suthep and the mountains": "ดอยสุเทพและเขตภูเขา",
    "Hang Dong and Canal Road": "หางดงและถนนคลองชลประทาน",
    "San Kamphaeng and Saraphi": "สันกำแพงและสารภี",
    "Several locations": "หลายสาขา",
    "Location to confirm": "รอยืนยันสถานที่",
  },
  zh: {
    "Old City": "清迈古城",
    "Nimman and Santitham": "宁曼路与 Santitham",
    "Night Bazaar and riverside": "夜市与滨河一带",
    "Superhighway and Central Festival": "超级公路与 Central Festival",
    "Mae Rim and the north": "湄林与北部",
    "Doi Suthep and the mountains": "素贴山与山区",
    "Hang Dong and Canal Road": "杭东与运河路",
    "San Kamphaeng and Saraphi": "山甘烹与沙拉披",
    "Several locations": "多个地点",
    "Location to confirm": "地点待确认",
  },
};

export const SETTING_TR: ByLang<Record<Setting, string>> = {
  th: { Indoor: "ในร่ม", Outdoor: "กลางแจ้ง", "Indoor and outdoor": "ทั้งในร่มและกลางแจ้ง" },
  zh: { Indoor: "室内", Outdoor: "户外", "Indoor and outdoor": "室内及户外" },
};

export const ACTIVITY_BUDGET_TR: ByLang<Record<ActivityBudget, string>> = {
  th: {
    free: "ฟรี",
    under500: "ต่ำกว่า ฿500",
    "500to1000": "฿500 ถึง ฿1,000",
    over1000: "มากกว่า ฿1,000 หรือคิดเป็นเทอม",
    unknown: "ไม่ประกาศราคา",
  },
  zh: {
    free: "免费",
    under500: "500泰铢以下",
    "500to1000": "500至1,000泰铢",
    over1000: "1,000泰铢以上，或按学期收费",
    unknown: "价格未公布",
  },
};

const UNIT_TR: ByLang<Record<PriceUnit, string>> = {
  th: {
    entry: "",
    hour: " ต่อชั่วโมง",
    session: " ต่อครั้ง",
    term: " ต่อเทอม",
    course: " ต่อคอร์ส",
    month: " ต่อเดือน",
    activity: " ต่อกิจกรรม",
  },
  zh: {
    entry: "",
    hour: "／小时",
    session: "／次",
    term: "／学期",
    course: "／期",
    month: "／月",
    activity: "／项",
  },
};

export function activityPriceTr(lang: TrLang, p?: Price): string | null {
  if (!p) return null;
  if (p.free) return lang === "th" ? "ฟรี" : "免费";
  if (p.from === undefined) return null;
  const from = p.from.toLocaleString("en-US");
  const to = p.to?.toLocaleString("en-US");
  const base =
    p.to && p.to !== p.from
      ? lang === "th"
        ? `฿${from} ถึง ฿${to}`
        : `${from}至${to}泰铢`
      : lang === "th"
        ? `เริ่มต้น ฿${from}`
        : `${from}泰铢起`;
  return base + UNIT_TR[lang][p.unit];
}

/** Ages in years, for activities (min or max may be missing). */
export function activityAgeTr(lang: TrLang, min?: number, max?: number): string | null {
  if (min === undefined && max === undefined) return null;
  if (lang === "th") {
    if (min !== undefined && max === undefined) return min === 0 ? "ทุกวัย" : `${min} ปีขึ้นไป`;
    if (min === undefined) return `ไม่เกิน ${max} ปี`;
    if (min === 0) return `ทารกถึง ${max} ปี`;
    return `${min} ถึง ${max} ปี`;
  }
  if (min !== undefined && max === undefined) return min === 0 ? "所有年龄" : `${min}岁及以上`;
  if (min === undefined) return `${max}岁及以下`;
  if (min === 0) return `婴儿至${max}岁`;
  return `${min}至${max}岁`;
}

// ------------------------------------------------------------ camps

export const CAMP_CATEGORY_TR: ByLang<Record<CampCategory, string>> = {
  th: {
    academic: "วิชาการ",
    "art-and-design": "ศิลปะและการออกแบบ",
    cookery: "ทำอาหาร",
    "language-learning": "เรียนภาษา",
    "music-and-drama": "ดนตรีและการแสดง",
    "nature-and-outdoors": "ธรรมชาติและกลางแจ้ง",
    "sport-and-fitness": "กีฬาและการออกกำลังกาย",
    stem: "STEM",
    swimming: "ว่ายน้ำ",
    "multi-activity": "หลากหลายกิจกรรม",
  },
  zh: {
    academic: "学术",
    "art-and-design": "艺术与设计",
    cookery: "烹饪",
    "language-learning": "语言学习",
    "music-and-drama": "音乐与戏剧",
    "nature-and-outdoors": "自然与户外",
    "sport-and-fitness": "运动与健身",
    stem: "STEM",
    swimming: "游泳",
    "multi-activity": "综合活动",
  },
};

export const CAMP_FORMAT_TR: ByLang<Record<CampFormat, string>> = {
  th: { day: "แคมป์ไปกลับ", "half-day": "ครึ่งวัน", residential: "แคมป์ค้างคืน" },
  zh: { day: "日营", "half-day": "半日营", residential: "住宿营" },
};

/** The camp `area` values used in the directory filter. */
export const CAMP_AREA_TR: ByLang<Record<string, string>> = {
  th: {
    "North Chiang Mai": "เชียงใหม่ตอนเหนือ",
    "Southwest Chiang Mai": "เชียงใหม่ฝั่งตะวันตกเฉียงใต้",
    City: "ในเมือง",
    "Venue to confirm": "รอยืนยันสถานที่",
  },
  zh: {
    "North Chiang Mai": "清迈北部",
    "Southwest Chiang Mai": "清迈西南部",
    City: "市区",
    "Venue to confirm": "地点待确认",
  },
};

export const WINDOW_TR: ByLang<Record<BreakWindowId, { label: string; short: string }>> = {
  th: {
    "oct-2026": { label: "ปิดภาคเดือนตุลาคม 2026", short: "ตุลาคม 2026" },
    "winter-2026": { label: "คริสต์มาสและปีใหม่ 2026/27", short: "คริสต์มาส 2026" },
    "other-2027": { label: "มกราคมถึงกุมภาพันธ์ 2027 สำหรับครอบครัวที่มาเยือน", short: "ม.ค. ถึง ก.พ. 2027" },
    "spring-2027": { label: "ปิดภาคกลางเทอมเดือนกุมภาพันธ์ 2027", short: "กุมภาพันธ์ 2027" },
    "songkran-2027": { label: "อีสเตอร์และสงกรานต์ 2027", short: "สงกรานต์ 2027" },
    "summer-2027": { label: "ปิดเทอมใหญ่ฤดูร้อน 2027", short: "ฤดูร้อน 2027" },
  },
  zh: {
    "oct-2026": { label: "2026年10月假期", short: "2026年10月" },
    "winter-2026": { label: "2026/27 圣诞及新年假期", short: "2026 圣诞" },
    "other-2027": { label: "2027年1月至2月，适合来访家庭", short: "2027年1月至2月" },
    "spring-2027": { label: "2027年2月期中假", short: "2027年2月" },
    "songkran-2027": { label: "2027 复活节及泼水节假期", short: "2027 泼水节" },
    "summer-2027": { label: "2027 暑假", short: "2027 暑假" },
  },
};

export function campPriceTr(
  lang: TrLang,
  s: Pick<CampSession, "priceFrom" | "priceTo" | "priceUnit" | "priceEstimated">,
): string | null {
  if (!s.priceFrom) return null;
  const from = s.priceFrom.toLocaleString("en-US");
  const to = s.priceTo?.toLocaleString("en-US");
  const ranged = s.priceTo && s.priceTo !== s.priceFrom;
  if (lang === "th") {
    const base = ranged ? `฿${from} ถึง ฿${to}` : `฿${from}`;
    const unit = s.priceUnit === "per-week" ? " ต่อสัปดาห์" : s.priceUnit === "per-day" ? " ต่อวัน" : "";
    return base + unit + (s.priceEstimated ? " (ประมาณการ)" : "");
  }
  const base = ranged ? `${from}至${to}泰铢` : `${from}泰铢`;
  const unit = s.priceUnit === "per-week" ? "／周" : s.priceUnit === "per-day" ? "／天" : "";
  return base + unit + (s.priceEstimated ? "（估算）" : "");
}

export function campAgesTr(lang: TrLang, min?: number, max?: number): string | null {
  if (min === undefined || max === undefined) return null;
  return lang === "th" ? `${min} ถึง ${max} ปี` : `${min}至${max}岁`;
}

// ------------------------------------------------------------ dates and money

const TH_MONTHS = [
  "มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน",
  "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม",
];
const TH_MONTHS_SHORT = [
  "ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.",
  "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค.",
];

/** "2026-11-05" -> "5 พฤศจิกายน 2026" / "2026年11月5日" */
export function longDateTr(lang: TrLang, iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return lang === "th" ? `${d} ${TH_MONTHS[m - 1]} ${y}` : `${y}年${m}月${d}日`;
}

/** Short day range without the year, for camp cards. */
export function shortRangeTr(lang: TrLang, start?: string, end?: string): string | null {
  if (!start || !end) return null;
  const [, sm, sd] = start.split("-").map(Number);
  const [, em, ed] = end.split("-").map(Number);
  if (lang === "th") {
    if (sm === em) return `${sd} ถึง ${ed} ${TH_MONTHS_SHORT[em - 1]}`;
    return `${sd} ${TH_MONTHS_SHORT[sm - 1]} ถึง ${ed} ${TH_MONTHS_SHORT[em - 1]}`;
  }
  if (sm === em) return `${sm}月${sd}日至${ed}日`;
  return `${sm}月${sd}日至${em}月${ed}日`;
}

/** 452000 -> "452,000 บาท" / "452,000泰铢" */
export function bahtTr(lang: TrLang, n: number): string {
  const s = n.toLocaleString("en-US");
  return lang === "th" ? `${s} บาท` : `${s}泰铢`;
}

/** English fee-range string ("146,000 to 371,000 THB/year (2025/26)") without the year note, localized. */
export function feeRangeTr(lang: TrLang, en: string): string {
  const bare = en.replace(/\s*\((?:\d{4}\/\d{2}|one source)\)/, "");
  if (lang === "th") return bare.replace(/ to /g, " ถึง ").replace(/\s*THB\s*\/\s*year/i, " บาทต่อปี").replace(/THB/g, "บาท");
  return bare.replace(/ to /g, "至").replace(/\s*THB\s*\/\s*year/i, "泰铢／年").replace(/\s*THB/g, "泰铢");
}
