import type { Metadata } from "next";
import Link from "next/link";
import StatCard from "@/components/ui/StatCard";
import ArticleCard from "@/components/ui/ArticleCard";
import { TopBanner, SidebarSlot } from "@/components/ui/AdSlot";
import { StatRoads, Roundabout, Mountains } from "@/components/ui/Road";
import { ARTICLES } from "@/lib/articles";
import { SCHOOLS, AREAS } from "@/lib/schools";
import { ACTIVITIES } from "@/lib/activities";
import { SISTER_SITE, SITE, SITE_NAME } from "@/lib/seo";
import { trMetadata, localPath, type TrLang } from "@/lib/i18n";

const T = {
  th: {
    title: "Chiang Mai Families: โรงเรียนนานาชาติและชีวิตครอบครัวในเชียงใหม่",
    description:
      "เส้นทางเชียงใหม่ของคุณ: เปรียบเทียบโรงเรียนนานาชาติทุกแห่งในเชียงใหม่ตามพื้นที่ หลักสูตร และค่าเล่าเรียน พร้อมแคมป์ปิดเทอมและกิจกรรมสำหรับเด็ก",
    eyebrow: "เส้นทางเชียงใหม่ของคุณ",
    h1: "ชีวิตครอบครัวในภาคเหนือ ครบในที่เดียว",
    lead: "โรงเรียนนานาชาติทุกแห่งในเชียงใหม่ เปรียบเทียบตามพื้นที่ หลักสูตร และค่าเล่าเรียน พร้อมที่เที่ยววันหยุดและคลาสประจำสัปดาห์สำหรับครอบครัวที่กำลังย้ายมาหรืออาศัยอยู่ในเมือง",
    browse: "ดูรายชื่อโรงเรียน",
    bkk: `ย้ายมาจากกรุงเทพฯ? ไปที่ ${SISTER_SITE.name}`,
    stats: ["โรงเรียนนานาชาติ", "พื้นที่ในเมือง", "กิจกรรมสำหรับเด็ก", "ช่วยเหลือครอบครัวในประเทศไทย"],
    years: "14 ปี",
    aboutH: "ชีวิตกลางขุนเขา กับลูกๆ",
    about1:
      "เชียงใหม่มีโรงเรียนนานาชาติมากกว่าที่หลายครอบครัวคาดไว้ ทั้งวิทยาเขตหลักสูตร IB และอังกฤษที่มีหอพัก โรงเรียนอเมริกันและโรงเรียนคริสเตียนที่เปิดมายาวนาน โรงเรียนเยอรมัน โรงเรียนฝรั่งเศสที่เพิ่งเปิดใหม่ มอนเตสซอรี และโรงเรียนที่สร้างขึ้นบนแนวคิดการเจริญสติ ส่วนใหญ่ตั้งอยู่แถวหางดงและถนนซุปเปอร์ไฮเวย์เชียงใหม่ลำปาง มากกว่าในเมืองเก่า",
    about2a: "Chiang Mai Families มาจากทีมงานของ ",
    about2b: " ซึ่งช่วยเหลือครอบครัวในกรุงเทพฯ มาตั้งแต่ปี 2012 ที่นี่ใช้แนวทางเดียวกัน คือค่าเล่าเรียนจริง ข้อเท็จจริงตรงไปตรงมา และไม่มีรีวิวแบบจ่ายเงิน",
    tiles: {
      schools: ["โรงเรียน", `โรงเรียนนานาชาติ ${SCHOOLS.length} แห่ง แยกตามพื้นที่ หลักสูตร และงบประมาณ`],
      bkk: ["กรุงเทพฯ ↗", `โรงเรียน การแพทย์ และแคมป์ในกรุงเทพฯ บน ${SISTER_SITE.name}`],
      camps: ["แคมป์ปิดเทอม", "สัปดาห์แคมป์ช่วงคริสต์มาส สงกรานต์ และปิดเทอมใหญ่ พร้อมวันที่จริง"],
      activities: ["กิจกรรมครอบครัว", `ที่เที่ยวและคลาสประจำสัปดาห์สำหรับเด็ก ${ACTIVITIES.length} รายการ`],
    },
    guidesH: "คู่มือล่าสุด (ภาษาอังกฤษ)",
    viewAll: "ดูทั้งหมด →",
    adH: "เข้าถึงครอบครัวในเชียงใหม่ กรุงเทพฯ และภูเก็ต",
    adBody: `แบนเนอร์บน Chiang Mai Families พร้อมฐานผู้อ่านของ ${SISTER_SITE.name} ชุมชนในกรุงเทพฯ และ Phuket Families ทุกโฆษณาระบุชัดเจนเสมอ`,
    adCta: "ดูรูปแบบการลงโฆษณา",
  },
  zh: {
    title: "Chiang Mai Families 清迈家庭指南：国际学校与家庭生活",
    description:
      "你的清迈路线图：按区域、课程和学费比较清迈所有国际学校，并提供假期营和亲子活动信息。",
    eyebrow: "你的清迈路线图",
    h1: "在泰北生活，一目了然。",
    lead: "清迈所有国际学校集中在一处，可按区域、课程和学费比较，另有出游去处和每周课程，适合正在搬来或已经住在清迈的家庭。",
    browse: "浏览学校",
    bkk: `从曼谷搬来？请看 ${SISTER_SITE.name}`,
    stats: ["国际学校", "城市区域", "亲子活动", "帮助泰国的家庭"],
    years: "14年",
    aboutH: "带着孩子，住在山城",
    about1:
      "清迈的国际学校比很多家庭想象的要多：有设寄宿的 IB 和英式学校、历史悠久的美式学校和基督教学校、一所德国学校、一所新开的法国学校、蒙特梭利学校，还有一所以正念为理念的学校。大多数学校位于杭东 (Hang Dong) 和清迈至南邦超级公路一带，而不在古城内。",
    about2a: "Chiang Mai Families 由 ",
    about2b: " 团队制作，我们自2012年起帮助曼谷的家庭。在清迈也是同样的做法：真实的学费、平实的事实，没有付费评价。",
    tiles: {
      schools: ["学校", `${SCHOOLS.length} 所国际学校，可按区域、课程和预算筛选。`],
      bkk: ["曼谷 ↗", `在 ${SISTER_SITE.name} 查看曼谷的学校、医疗和假期营。`],
      camps: ["假期营", "圣诞、泼水节和暑假的营期，附真实日期。"],
      activities: ["亲子活动", `${ACTIVITIES.length} 个出游去处和每周课程。`],
    },
    guidesH: "最新指南（英文）",
    viewAll: "查看全部 →",
    adH: "触达清迈、曼谷和普吉的家庭",
    adBody: `在 Chiang Mai Families 投放横幅广告，并可搭配 ${SISTER_SITE.name}、其曼谷社群和 Phuket Families。所有广告都会清楚标注。`,
    adCta: "查看广告方案",
  },
};

export function homeMetadata(lang: TrLang): Metadata {
  const t = T[lang];
  return trMetadata(lang, { title: t.title, description: t.description, enPath: "/", absoluteTitle: true });
}

export default function HomeTr({ lang }: { lang: TrLang }) {
  const t = T[lang];
  const p = (path: string) => localPath(lang, path);
  const latest = ARTICLES.slice()
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 3);
  const areaCount = AREAS.filter((a) => SCHOOLS.some((s) => s.areas.includes(a.id))).length;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: `${SITE}${p("/")}`,
    inLanguage: lang === "th" ? "th" : "zh-Hans",
    publisher: { "@id": `${SITE}/#organization` },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="relative overflow-hidden bg-orange px-4 pb-32 pt-20 text-white md:pb-40 md:pt-28">
        <Mountains />
        <div className="relative z-10 mx-auto max-w-6xl">
          <p className="mb-3 text-base font-extrabold uppercase tracking-widest text-white">{t.eyebrow}</p>
          <h1 className="max-w-2xl font-heading text-4xl font-bold leading-tight md:text-6xl">{t.h1}</h1>
          <p className="mt-5 max-w-xl text-lg text-white/90">{t.lead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={p("/schools")}
              className="rounded-full bg-white px-6 py-3 font-semibold text-orange transition hover:bg-white/90"
            >
              {t.browse}
            </Link>
            <a
              href={SISTER_SITE.url}
              className="rounded-full border-2 border-white px-6 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              {t.bkk}
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto -mt-10 max-w-6xl px-4">
        <div className="relative">
          <StatRoads />
          <div className="relative z-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            <StatCard value={String(SCHOOLS.length)} label={t.stats[0]} color="green" />
            <StatCard value={String(areaCount)} label={t.stats[1]} color="teal" />
            <StatCard value={String(ACTIVITIES.length)} label={t.stats[2]} color="purple" />
            <StatCard value={t.years} label={t.stats[3]} color="orange" />
          </div>
        </div>
      </section>

      <section className="mx-auto mt-10 max-w-6xl px-4">
        <TopBanner />
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="font-heading text-3xl font-bold text-purple-dark">{t.aboutH}</h2>
            <p className="mt-4 text-neutral-700">{t.about1}</p>
            <p className="mt-4 text-neutral-700">
              {t.about2a}
              <a href={SISTER_SITE.url} className="font-semibold text-purple hover:underline">
                {SISTER_SITE.name}
              </a>
              {t.about2b}
            </p>
          </div>
          <div className="relative">
            <Roundabout />
            <div className="relative z-10 grid grid-cols-2 gap-4 md:auto-rows-fr md:gap-10">
              <Link href={p("/schools")} className="rounded-xl bg-teal p-6 text-white transition hover:opacity-90">
                <h3 className="font-heading text-xl font-bold">{t.tiles.schools[0]}</h3>
                <p className="mt-1 text-sm text-white/90">{t.tiles.schools[1]}</p>
              </Link>
              <a href={SISTER_SITE.url} className="rounded-xl bg-green p-6 text-purple-dark transition hover:opacity-90">
                <h3 className="font-heading text-xl font-bold">{t.tiles.bkk[0]}</h3>
                <p className="mt-1 text-sm text-purple-dark/80">{t.tiles.bkk[1]}</p>
              </a>
              <Link href={p("/camps")} className="rounded-xl bg-purple p-6 text-white transition hover:opacity-90">
                <h3 className="font-heading text-xl font-bold">{t.tiles.camps[0]}</h3>
                <p className="mt-1 text-sm text-white/90">{t.tiles.camps[1]}</p>
              </Link>
              <Link href={p("/activities")} className="rounded-xl bg-orange p-6 text-white transition hover:opacity-90">
                <h3 className="font-heading text-xl font-bold">{t.tiles.activities[0]}</h3>
                <p className="mt-1 text-sm text-white/90">{t.tiles.activities[1]}</p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {latest.length > 0 && (
        <section className="bg-sand px-4 py-20">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 flex items-end justify-between">
              <h2 className="font-heading text-3xl font-bold text-purple-dark">{t.guidesH}</h2>
              <Link href="/blog" hrefLang="en" className="text-sm font-semibold text-orange">
                {t.viewAll}
              </Link>
            </div>
            <div className="grid items-start gap-8 lg:grid-cols-[1fr_300px]">
              <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3" lang="en">
                {latest.map((a) => (
                  <div key={a.slug} className="flex">
                    <ArticleCard article={a} />
                  </div>
                ))}
              </div>
              <aside aria-label="Featured" className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 lg:content-start">
                <SidebarSlot slot="home-sidebar-top" />
                <SidebarSlot slot="home-sidebar-middle" />
                <SidebarSlot slot="home-sidebar-bottom" />
              </aside>
            </div>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="rounded-2xl bg-purple px-8 py-12 text-center text-white">
          <h2 className="font-heading text-3xl font-bold">{t.adH}</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/85">{t.adBody}</p>
          <Link
            href={p("/contact#advertise")}
            className="mt-6 inline-block rounded-full bg-orange px-8 py-3 font-semibold text-white transition hover:opacity-90"
          >
            {t.adCta}
          </Link>
        </div>
      </section>
    </>
  );
}
