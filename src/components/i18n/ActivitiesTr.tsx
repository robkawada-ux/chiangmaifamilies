import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import ActivitiesDirectory, { type ActivityCardText } from "@/components/ui/ActivitiesDirectory";
import { ACTIVITIES } from "@/lib/activities";
import { SISTER_SITE } from "@/lib/seo";
import {
  ACTIVITY_TYPE_TR,
  CATEGORY_TR,
  SETTING_TR,
  ZONE_TR,
  activityAgeTr,
  activityPriceTr,
  longDateTr,
} from "@/lib/i18n/labels";
import { ACTIVITIES_TR, trMetadata, localPath, snippet, type TrLang } from "@/lib/i18n";

const DAYS_OUT = ACTIVITIES.filter((a) => a.type === "Day out").length;
const CLASSES = ACTIVITIES.filter((a) => a.type === "Weekly class").length;

const T = {
  th: {
    title: "กิจกรรมสำหรับเด็กในเชียงใหม่",
    description:
      "ที่เที่ยววันหยุดและคลาสประจำสัปดาห์สำหรับเด็กในเชียงใหม่ ตั้งแต่สนามเด็กเล่นในร่ม สวนสัตว์ และไนท์ซาฟารี ไปจนถึงมวยไทย ปีนผา ขี่ม้า และศิลปะ พร้อมเวลาเปิด อายุ และราคาจริง กรองเฉพาะในร่มสำหรับวันฝนตกหรือหมอกควันได้",
    eyebrow: "ที่เที่ยววันหยุดและคลาสประจำสัปดาห์",
    subtitle: `ที่เที่ยววันหยุด ${DAYS_OUT} แห่ง และคลาสประจำสัปดาห์ ${CLASSES} รายการ พร้อมเวลาเปิด อายุ และราคาจริง กรองเฉพาะในร่มได้เมื่อฝนตกหรือมีหมอกควัน`,
    intro1:
      "เชียงใหม่เป็นเมืองที่หาอะไรทำในวันหยุดได้ง่าย ทั้งภูเขา ตลาด และสวนสัตว์ก็อยู่ใกล้ๆ แต่ผู้ปกครองทุกคนที่นี่รู้ดีว่ามีบ่ายวันที่ร้อนเกินไป ฝนตกหนัก หรือควันมากเกินกว่าจะออกไปข้างนอก รายการนี้จึงมีไว้สำหรับวันแบบนั้น ทั้งที่เที่ยวเมื่ออยากมีแผน คลาสประจำสัปดาห์เมื่ออยากมีกิจวัตร และตัวกรองในร่มเมื่อต้องการหลังคา",
    intro2:
      "ทุกการ์ดแสดงอายุ ราคา และพื้นที่ของเมือง หากไม่มีการประกาศราคา เราจะบอกตรงๆ แทนการเดา และหากรายละเอียดมาจากคู่มือล่าสุดแทนหน้าเว็บของผู้ให้บริการเอง รายการนั้นจะแนะนำให้ตรวจสอบก่อนไป ไม่มีใครจ่ายเงินเพื่อให้ได้อยู่ในรายชื่อ",
    also: [
      ["/schools", "โรงเรียน", "โรงเรียนนานาชาติทุกแห่งในเชียงใหม่ แยกตามพื้นที่และค่าเล่าเรียน", true],
      ["https://www.bkkfamilies.com/activities", "กิจกรรมในกรุงเทพฯ", "ที่เที่ยวและคลาสในกรุงเทพฯ บน BKK Families", false],
      ["https://www.phuketfamilies.com/activities", "กิจกรรมในภูเก็ต", "ชายหาด สวนน้ำ และคลาสต่างๆ บน Phuket Families", false],
    ] as [string, string, string, boolean][],
    faqH: "คำถามที่ผู้ปกครองถามบ่อย",
    faq: [
      {
        q: "ในเชียงใหม่ ทำอะไรกับลูกได้บ้างในวันที่ฝนตกหรืออากาศไม่ดี?",
        a: "ติ๊ก \"เฉพาะในร่ม\" ในรายชื่อด้านบน เซ็นทรัลเชียงใหม่ (Central Festival) บนถนนซุปเปอร์ไฮเวย์มี Xventure และ Bouncetopia ส่วน 50FLY ที่โลตัสหางดงมีแทรมโพลีนและเลเซอร์แท็ก ช่วงฤดูหมอกควันประมาณเดือนกุมภาพันธ์ถึงเมษายน กิจกรรมในร่มสำคัญทั้งเรื่องอากาศที่หายใจและสภาพอากาศ จึงควรเช็กคุณภาพอากาศก่อนวางแผนออกไปข้างนอกทั้งวัน",
      },
      {
        q: "ในเชียงใหม่มีอะไรที่ทำกับลูกได้ฟรีบ้าง?",
        a: "ตั้งตัวกรองราคาเป็น \"ฟรี\" ถนนคนเดินวันอาทิตย์ในเมืองเก่าและหมู่บ้านทำร่มบ่อสร้างเข้าชมได้ฟรี นิทรรศการดาราศาสตร์ที่ NARIT AstroPark ก็ฟรี และ Decathlon เชียงใหม่จัดฟุตซอลและบาสเกตบอลสำหรับเด็กฟรี โดยจองออนไลน์",
      },
      {
        q: "สนามเด็กเล่นในร่มในเชียงใหม่ราคาเท่าไร?",
        a: "ประมาณ 300 ถึง 600 บาทต่อเด็กหนึ่งคน ขึ้นอยู่กับเวลาที่อยู่ Xventure ที่เซ็นทรัลเชียงใหม่ขายบัตรตามเวลาเริ่มต้น 280 บาทต่อชั่วโมงสำหรับเด็กเล็ก และ 50FLY คิด 300 บาทต่อการเล่นแทรมโพลีนหนึ่งชั่วโมง",
      },
      {
        q: "ทำไมบางที่เก็บค่าเข้าชาวต่างชาติแพงกว่า?",
        a: "สถานที่ท่องเที่ยวของรัฐหลายแห่งในประเทศไทยมีราคาคนไทยและราคาชาวต่างชาติที่สูงกว่า เช่น อุทยานหลวงราชพฤกษ์เก็บค่าเข้าเด็ก 70 บาทในราคาคนไทย และ 150 บาทในราคาชาวต่างชาติ บางแห่งให้ผู้พักอาศัยจ่ายราคาคนไทยเมื่อแสดงใบอนุญาตทำงานหรือใบขับขี่ไทย จึงควรสอบถาม",
      },
      {
        q: "คลาสประจำสัปดาห์ในเชียงใหม่มีรูปแบบอย่างไร?",
        a: "ชมรมส่วนใหญ่ขายเป็นแพ็กเกจหลายครั้งหรือรายเดือนมากกว่ารายครั้ง แต่ค่ายมวยไทยมักรับแบบรายครั้ง ควรจองกิจกรรมฟรีของ Decathlon ล่วงหน้าเพราะที่นั่งมีจำกัด หลายรายการมาจากเว็บจองมากกว่าผู้ให้บริการเอง จึงควรยืนยันราคาและสถานที่ก่อนเรียนครั้งแรก",
      },
    ],
    fixH: "ดำเนินกิจกรรมอยู่ หรือรู้จักที่ที่เรายังไม่มี?",
    fixBody: "หากเวลาหรือราคาของคุณเปลี่ยน สถานที่หรือคลาสของคุณยังไม่มีในรายชื่อ หรือมีข้อมูลผิด แจ้งเราแล้วเราจะแก้ไข การลงรายชื่อฟรีและจะฟรีตลอดไป",
    fixCta: "ส่งข้อมูลแก้ไข",
    bkkH: "ใช้เวลาในกรุงเทพฯ ด้วยหรือเปล่า?",
    bkkBody: "เว็บไซต์พี่น้องของเรา BKK Families มีรายชื่อแบบเดียวกันสำหรับกรุงเทพฯ มีที่เที่ยววันหยุดและคลาสประจำสัปดาห์มากกว่า 50 รายการ",
    bkkCta: "กิจกรรมสำหรับเด็กในกรุงเทพฯ",
    // detail
    back: "กลับไปหน้ากิจกรรม",
    closed: "ปิดอยู่ตอนนี้",
    confirmed: "ตรวจสอบกับผู้ให้บริการแล้ว",
    confirmedBody: (d: string) => ` รายละเอียดอ่านจากหน้าเว็บของผู้ให้บริการเองเมื่อ ${d}`,
    check: "โปรดตรวจสอบก่อนไป",
    checkBody: (d: string) => ` รายละเอียดเหล่านี้มาจากคู่มือหรือรายการล่าสุด ไม่ใช่หน้าเว็บของผู้ให้บริการเอง ตรวจสอบครั้งล่าสุดเมื่อ ${d}`,
    source: "แหล่งข้อมูล",
    callAhead: "โทรสอบถามก่อนไป",
    ages: "อายุ",
    price: "ราคา",
    hours: "เวลาเปิด",
    setting: "ลักษณะสถานที่",
    notPublished: "ไม่ประกาศ",
    worth: "ข้อควรรู้สำหรับผู้ปกครอง",
    whereH: "สถานที่และวิธีจอง",
    venue: "สถานที่",
    address: "ที่อยู่",
    transit: "การเดินทาง",
    locations: "สาขา",
    phone: "โทรศัพท์",
    email: "อีเมล",
    website: "เว็บไซต์",
    facebookPage: "เพจ Facebook",
    article: "เราเขียนถึงที่นี่อย่างละเอียดใน (ภาษาอังกฤษ)",
    more: (c: string) => `${c} อื่นๆ`,
    outOfDate: "เห็นข้อมูลที่ไม่เป็นปัจจุบัน?",
    tellUs: "แจ้งเรา",
    fix: "แล้วเราจะแก้ไข",
    metaSuffix: "กิจกรรมสำหรับเด็กในเชียงใหม่",
  },
  zh: {
    title: "清迈亲子活动",
    description:
      "清迈适合孩子的出游去处和每周课程，从室内游乐场、动物园和夜间动物园，到泰拳、攀岩、骑马和艺术，附真实的开放时间、年龄和价格。雨天或雾霾天可筛选室内去处。",
    eyebrow: "出游去处与每周课程",
    subtitle: `${DAYS_OUT} 个出游去处和 ${CLASSES} 门每周课程，附真实的开放时间、年龄和价格。下雨或有雾霾时，可筛选室内去处。`,
    intro1:
      "清迈是个周末很容易安排的城市，山、市集和动物园都离得不远，但这里的每位家长都知道，有些下午太热、太湿或烟霾太重，不适合待在户外。这份清单就是为这样的日子准备的：想有计划时有出游去处，想有固定节奏时有每周课程，需要遮风挡雨时还有室内筛选。",
    intro2:
      "每张卡片都列出年龄、价格和所在区域。价格未公布的，我们会如实说明，不作猜测；如果某个细节来自近期的指南而不是经营者自己的网页，条目会提醒你出发前先核实。没有任何商家付费上榜。",
    also: [
      ["/schools", "学校", "清迈所有国际学校，可按区域和学费查看。", true],
      ["https://www.bkkfamilies.com/activities", "曼谷亲子活动", "在 BKK Families 查看曼谷的出游去处和课程。", false],
      ["https://www.phuketfamilies.com/activities", "普吉亲子活动", "在 Phuket Families 查看海滩、水上乐园和课程。", false],
    ] as [string, string, string, boolean][],
    faqH: "家长常问的问题",
    faq: [
      {
        q: "在清迈，下雨或空气不好时可以带孩子做什么？",
        a: "在上方的列表中勾选“仅显示室内”。超级公路旁的 Central Chiang Mai (Central Festival) 有 Xventure 和 Bouncetopia，Lotus's 杭东店的 50FLY 有蹦床和激光枪战。在大约2月至4月的烟霾季，室内去处不只是为了躲避天气，也关乎呼吸的空气，所以计划整天外出前请先查看空气质量。",
      },
      {
        q: "在清迈有哪些可以免费带孩子去的地方？",
        a: "把价格筛选设为“免费”。古城的周日步行街和博桑 (Bo Sang) 纸伞村可以免费参观，NARIT AstroPark 的天文展览免费，Decathlon 清迈店还有免费的儿童五人制足球和篮球课，需在网上预约。",
      },
      {
        q: "清迈的室内游乐场多少钱？",
        a: "每个孩子大约300至600泰铢，取决于停留时间。Central Chiang Mai 的 Xventure 出售按时段的门票，小龄儿童一小时280泰铢起；50FLY 玩一小时蹦床收费300泰铢。",
      },
      {
        q: "为什么有些地方对外国人收费更高？",
        a: "泰国很多政府经营的景点有泰国人价格和较高的外国人价格。例如皇家花园 (Royal Park Rajapruek) 的儿童门票泰国人价格为70泰铢，外国人价格为150泰铢。有些地方会让出示工作许可证或泰国驾照的居民享受泰国人价格，值得问一问。",
      },
      {
        q: "清迈的每周课程是怎样安排的？",
        a: "大多数俱乐部按课包或按月收费，而不是单次收费，不过泰拳馆通常接受单次上课。Decathlon 的免费课程名额有限，请提前预约。有几个条目来自预订网站而不是经营者本身，所以第一次上课前请先确认价格和地点。",
      },
    ],
    fixH: "你经营活动，或知道我们遗漏的地方？",
    fixBody: "如果你的开放时间或价格有变，你的场馆或课程没有列出，或这里有错误，请告诉我们，我们会修正。上榜免费，永远免费。",
    fixCta: "发送更正",
    bkkH: "也会在曼谷生活一段时间？",
    bkkBody: "我们的姐妹网站 BKK Families 有同样的曼谷名录，收录50多个出游去处和每周课程。",
    bkkCta: "曼谷亲子活动",
    back: "返回亲子活动",
    closed: "目前关闭。",
    confirmed: "已向经营者核实。",
    confirmedBody: (d: string) => `详细信息于${d}从经营者自己的网页读取。`,
    check: "出行前请先核实。",
    checkBody: (d: string) => `这些信息来自近期的指南或列表，而不是经营者自己的网页。最近核查：${d}。`,
    source: "来源",
    callAhead: "请先致电确认。",
    ages: "年龄",
    price: "价格",
    hours: "开放时间",
    setting: "场地",
    notPublished: "未公布",
    worth: "家长须知",
    whereH: "地点与预约方式",
    venue: "场馆",
    address: "地址",
    transit: "交通",
    locations: "分店",
    phone: "电话",
    email: "电子邮件",
    website: "网站",
    facebookPage: "Facebook 专页",
    article: "我们在这篇英文文章中有更详细的介绍：",
    more: (c: string) => `更多${c}`,
    outOfDate: "发现信息过时？",
    tellUs: "告诉我们",
    fix: "，我们会更新。",
    metaSuffix: "清迈亲子活动",
  },
};

export function activitiesListMetadata(lang: TrLang): Metadata {
  const t = T[lang];
  return trMetadata(lang, { title: t.title, description: t.description, enPath: "/activities" });
}

/** Card text for the directory: translated description and district per slug. */
function cardText(lang: TrLang): ActivityCardText {
  return Object.fromEntries(
    Object.entries(ACTIVITIES_TR[lang]).map(([slug, a]) => [slug, { description: a.description, district: a.district }]),
  );
}

export function ActivitiesListTr({ lang }: { lang: TrLang }) {
  const t = T[lang];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang === "th" ? "th" : "zh-Hans",
    mainEntity: t.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} color="purple" />
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="mx-auto max-w-3xl space-y-4 leading-relaxed text-neutral-700">
          <p>{t.intro1}</p>
          <p>{t.intro2}</p>
        </div>

        <div className="mx-auto mt-10 grid max-w-4xl gap-3 sm:grid-cols-3">
          {t.also.map(([href, title, desc, local]) => (
            <Link
              key={href}
              href={local ? localPath(lang, href) : href}
              className="rounded-xl border border-black/5 bg-teal-50 p-4 transition hover:shadow-md"
            >
              <p className="font-heading font-bold text-purple-dark">{title}</p>
              <p className="mt-1 text-sm text-neutral-600">{desc}</p>
            </Link>
          ))}
        </div>

        <div id="directory" className="mt-12 scroll-mt-28">
          <ActivitiesDirectory lang={lang} text={cardText(lang)} />
        </div>

        <div className="mx-auto mt-16 max-w-3xl">
          <h2 className="font-heading text-2xl font-bold text-purple-dark">{t.faqH}</h2>
          <div className="mt-6 space-y-4">
            {t.faq.map((f) => (
              <div key={f.q} className="rounded-xl border border-black/5 bg-white p-5 shadow-sm">
                <h3 className="font-heading font-bold text-purple-dark">{f.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{f.a}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-3xl rounded-xl border border-black/5 bg-neutral-50 p-6">
          <h2 className="font-heading text-lg font-bold text-purple-dark">{t.fixH}</h2>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">{t.fixBody}</p>
          <Link
            href={localPath(lang, "/contact")}
            className="mt-4 inline-block rounded-full bg-orange px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
          >
            {t.fixCta}
          </Link>
        </div>

        <div className="mx-auto mt-8 max-w-3xl rounded-xl border border-black/5 bg-teal-50 p-6">
          <h2 className="font-heading text-lg font-bold text-purple-dark">{t.bkkH}</h2>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">{t.bkkBody}</p>
          <a
            href={`${SISTER_SITE.url}/activities`}
            className="mt-4 inline-block rounded-full bg-orange px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
          >
            {t.bkkCta}
          </a>
        </div>
      </div>
    </>
  );
}

// ------------------------------------------------------------ detail

export function activityParams(lang: TrLang) {
  return ACTIVITIES.filter((a) => ACTIVITIES_TR[lang][a.slug]).map((a) => ({ slug: a.slug }));
}

export function activityMetadata(lang: TrLang, slug: string): Metadata {
  const a = ACTIVITIES.find((x) => x.slug === slug);
  const tr = ACTIVITIES_TR[lang][slug];
  if (!a || !tr) return {};
  const t = T[lang];
  return trMetadata(lang, {
    title: `${a.name} | ${t.metaSuffix}`,
    description: snippet(tr.description),
    enPath: `/activities/${slug}`,
  });
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-black/5 bg-neutral-50 px-4 py-3">
      <p className="text-xs uppercase tracking-wide text-neutral-400">{label}</p>
      <p className="text-sm font-semibold text-purple-dark">{value}</p>
    </div>
  );
}

export function ActivityPageTr({ lang, slug }: { lang: TrLang; slug: string }) {
  const a = ACTIVITIES.find((x) => x.slug === slug);
  const tr = ACTIVITIES_TR[lang][slug];
  if (!a || !tr) notFound();
  const t = T[lang];
  const p = (path: string) => localPath(lang, path);
  const ages = activityAgeTr(lang, a.minAge, a.maxAge);
  const cost = activityPriceTr(lang, a.price);
  const category = CATEGORY_TR[lang][a.category];

  const related = ACTIVITIES.filter((x) => x.category === a.category && x.slug !== a.slug && ACTIVITIES_TR[lang][x.slug]).slice(0, 3);

  const rows: { label: string; node: ReactNode }[] = [];
  if (a.venue) rows.push({ label: t.venue, node: tr.venue ?? a.venue });
  if (a.address) rows.push({ label: t.address, node: <span lang="en">{a.address}</span> });
  if (a.transit) rows.push({ label: t.transit, node: tr.transit ?? a.transit });
  if (a.branches?.length) rows.push({ label: t.locations, node: (tr.branches ?? a.branches).join(", ") });
  if (a.phone)
    rows.push({ label: t.phone, node: <a href={`tel:${a.phone.split(" (")[0].replace(/\s/g, "")}`}>{a.phone}</a> });
  if (a.email) rows.push({ label: t.email, node: <a href={`mailto:${a.email}`}>{a.email}</a> });
  if (a.lineId) rows.push({ label: "LINE", node: a.lineId });
  if (a.facebook)
    rows.push({
      label: "Facebook",
      node: (
        <a href={a.facebook} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">
          {t.facebookPage}
        </a>
      ),
    });
  if (a.website)
    rows.push({
      label: t.website,
      node: (
        <a href={a.website} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">
          {a.website.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
        </a>
      ),
    });

  return (
    <article>
      <div className="bg-green px-4 py-12 text-purple-dark">
        <div className="mx-auto max-w-3xl">
          <Link href={p("/activities")} className="text-sm font-semibold text-purple-dark/80 hover:text-purple-dark">
            {t.back}
          </Link>
          <p className="mt-4 text-xs font-bold uppercase tracking-widest text-purple-dark/80">
            {ACTIVITY_TYPE_TR[lang][a.type]} &middot; {category}
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold md:text-4xl">{a.name}</h1>
          <p className="mt-2 text-purple-dark/90">
            {tr.district ?? a.district} &middot; {ZONE_TR[lang][a.zone]}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-12">
        {a.closedNote && (
          <div className="mb-6 rounded-xl border border-orange/40 bg-orange/10 p-4 text-sm leading-relaxed text-neutral-800">
            <strong className="font-semibold">{t.closed}</strong> {tr.closedNote ?? a.closedNote}
          </div>
        )}

        <div
          className={`rounded-xl p-4 text-sm leading-relaxed text-neutral-700 ${
            a.status === "confirmed" ? "border border-green/30 bg-green/10" : "border border-orange/30 bg-orange/5"
          }`}
        >
          {a.status === "confirmed" ? (
            <>
              <strong className="font-semibold">{t.confirmed}</strong>
              {t.confirmedBody(longDateTr(lang, a.lastVerified))}
            </>
          ) : (
            <>
              <strong className="font-semibold">{t.check}</strong>
              {t.checkBody(longDateTr(lang, a.lastVerified))}
            </>
          )}{" "}
          {a.sourceUrl ? (
            <a href={a.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">
              {t.source}
            </a>
          ) : (
            <span>{t.callAhead}</span>
          )}
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <Fact label={t.ages} value={ages ?? t.notPublished} />
          <Fact label={t.price} value={cost ?? t.notPublished} />
          {a.hours && <Fact label={t.hours} value={tr.hours ?? a.hours} />}
          {a.setting && <Fact label={t.setting} value={SETTING_TR[lang][a.setting]} />}
        </div>
        {a.price?.note && (
          <p className="mt-3 text-xs leading-relaxed text-neutral-500">{tr.priceNote ?? a.price.note}</p>
        )}

        <p className="mt-8 leading-relaxed text-neutral-700">{tr.description}</p>

        {(tr.worthKnowing ?? a.worthKnowing) && (
          <div className="mt-8 rounded-xl border-l-4 border-orange bg-orange/5 p-5">
            <p className="text-xs font-bold uppercase tracking-wide text-orange">{t.worth}</p>
            <p className="mt-2 text-sm leading-relaxed text-neutral-700">{tr.worthKnowing ?? a.worthKnowing}</p>
          </div>
        )}

        {rows.length > 0 && (
          <div className="mt-10 rounded-xl border border-black/5 bg-neutral-50 p-6">
            <h2 className="font-heading text-lg font-bold text-purple-dark">{t.whereH}</h2>
            <dl className="mt-3 space-y-2 text-sm">
              {rows.map((r) => (
                <div key={r.label}>
                  <dt className="inline font-semibold text-neutral-500">{r.label}: </dt>
                  <dd className="inline text-neutral-700">{r.node}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {related.length > 0 && (
          <div className="mt-12">
            <h2 className="font-heading text-lg font-bold text-purple-dark">{t.more(category)}</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={p(`/activities/${r.slug}`)}
                  className="rounded-xl border border-black/5 bg-white p-4 text-sm shadow-sm transition hover:shadow-md"
                >
                  <p className="font-semibold text-purple-dark">{r.name}</p>
                  <p className="mt-1 text-xs text-neutral-500">{ACTIVITIES_TR[lang][r.slug]?.district ?? r.district}</p>
                </Link>
              ))}
            </div>
          </div>
        )}

        <p className="mt-12 text-xs text-neutral-400">
          {t.outOfDate}{" "}
          <Link href={p("/contact")} className="underline">
            {t.tellUs}
          </Link>
          {lang === "th" ? " " : ""}
          {t.fix}
        </p>
      </div>
    </article>
  );
}

