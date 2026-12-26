import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import CampsDirectory, { type CampCardText } from "@/components/ui/CampsDirectory";
import { CAMPS, ALL_SESSIONS, campBySlug, isStale } from "@/lib/camps";
import { BREAK_WINDOWS } from "@/lib/schoolBreaks";
import { isFeaturedNow, todayInBangkok } from "@/lib/featured";
import { SISTER_SITE } from "@/lib/seo";
import {
  CAMP_CATEGORY_TR,
  CAMP_FORMAT_TR,
  WINDOW_TR,
  campAgesTr,
  campPriceTr,
  longDateTr,
  shortRangeTr,
} from "@/lib/i18n/labels";
import { CAMPS_TR, trMetadata, localPath, snippet, type TrLang } from "@/lib/i18n";

const T = {
  th: {
    title: "แคมป์ปิดเทอมในเชียงใหม่ 2026/27",
    hero: "แคมป์ปิดเทอมในเชียงใหม่",
    description:
      "แคมป์ปิดเทอมในเชียงใหม่ช่วงคริสต์มาส หน้าหนาว สงกรานต์ และปิดเทอมใหญ่ พร้อมวันที่ อายุ และราคาจริง และระบุวันที่ของปีที่แล้วไว้อย่างชัดเจน",
    eyebrow: "ปิดเทอมนี้ไม่ต้องกังวล",
    subtitle: `วันที่จริง อายุจริง ราคาจริง สัปดาห์แคมป์ ${ALL_SESSIONS.length} สัปดาห์จากผู้จัด ${CAMPS.length} ราย ตรวจสอบและอธิบายอย่างตรงไปตรงมา`,
    intro: [
      "เชียงใหม่มีแคมป์ปิดเทอมมากกว่าที่หลายคนคิด ตั้งแต่แคมป์กลางแจ้งที่หางดงและสัปดาห์กีฬาช่วงคริสต์มาส ไปจนถึงแคมป์ภาษาอังกฤษและเทนนิสในวิทยาเขต Traidhos ที่แม่ริม ส่วนที่ยากคือวันที่และราคากระจายอยู่ตามเว็บไซต์โรงเรียน โพสต์ Facebook และกลุ่ม LINE และข้อมูลครึ่งหนึ่งที่ค้นเจอเป็นของปีที่แล้ว",
      "รายชื่อนี้จึงสร้างขึ้นโดยยึดวันที่เป็นหลัก แต่ละรายการคือแคมป์หนึ่งสัปดาห์ บอกว่าจัดเมื่อไร เหมาะกับใคร ราคาเท่าไร และจัดที่ไหน กรองตามช่วงปิดเทอมที่ต้องการและอายุของลูก แล้วคุณจะได้รายชื่อที่คัดแล้วภายในประมาณสามสิบวินาที",
      "ไม่มีใครจ่ายเงินเพื่อให้ได้อยู่ในรายชื่อ และพื้นที่แนะนำแบบเสียเงินจะมีป้ายกำกับเสมอ วันที่และราคามาจากหน้าเว็บของแคมป์เองทุกครั้งที่หาได้ และรายการจะบอกหากข้อมูลมาจากรายการสาธารณะแทน หากไม่มีการประกาศราคา เราจะบอกตรงๆ แทนการเดา และหากแคมป์จัดทุกปีแต่ยังไม่ประกาศวันรอบถัดไป เราจะแสดงวันที่จัดครั้งล่าสุดพร้อมระบุไว้อย่างชัดเจน",
    ],
    bkkH: "ย้ายไปมาระหว่างเชียงใหม่กับกรุงเทพฯ?",
    bkkBody: "เว็บไซต์พี่น้องของเรา BKK Families มีรายชื่อแคมป์ปิดเทอมแบบเดียวกันสำหรับกรุงเทพฯ พร้อมวันปิดเทอมที่ตรวจสอบแล้วของโรงเรียนนานาชาติในเมือง",
    bkkCta: "ดูแคมป์ปิดเทอมในกรุงเทพฯ",
    faqH: "คำถามที่ผู้ปกครองถามบ่อย",
    faq: [
      {
        q: "แคมป์ปิดเทอมในเชียงใหม่จัดช่วงไหน?",
        a: "จัดตามช่วงปิดเทอมของโรงเรียนนานาชาติ ได้แก่ คริสต์มาสและปีใหม่ (ตั้งแต่กลางเดือนธันวาคมถึงต้นเดือนมกราคม) ปิดภาคกลางเทอมเดือนกุมภาพันธ์ในบางโรงเรียน อีสเตอร์และสงกรานต์ตั้งแต่ปลายเดือนมีนาคมถึงกลางเดือนเมษายน และปิดเทอมใหญ่ตั้งแต่กลางเดือนมิถุนายนถึงกลางเดือนสิงหาคม หน้าหนาวยังมีแคมป์ที่จัดเป็นรายสัปดาห์ตลอดเดือนมกราคมและกุมภาพันธ์สำหรับครอบครัวที่มาเยือน",
      },
      {
        q: "แคมป์ปิดเทอมในเชียงใหม่ราคาเท่าไร?",
        a: "แคมป์ไปกลับในรายชื่อนี้ราคาประมาณ 4,000 ถึง 18,000 บาทต่อสัปดาห์ ส่วนใหญ่รวมอาหารกลางวัน แคมป์ภาคฤดูร้อนของโรงเรียนมักขายเป็นช่วงละสองหรือสามสัปดาห์ แคมป์กีฬาช่วงคริสต์มาส 2026 ราคา 9,500 บาทต่อสัปดาห์ หรือ 6,500 บาทหากจองล่วงหน้า และแคมป์ภาษาอังกฤษไปกลับของ Traidhos ราคา 15,000 บาทต่อสัปดาห์",
      },
      {
        q: "ต้องเป็นนักเรียนของโรงเรียนนั้นถึงจะเข้าแคมป์ได้ไหม?",
        a: "โดยปกติไม่ต้อง LANNA, NIS และแคมป์ของ Traidhos ในวิทยาเขต Prem ระบุว่าเปิดรับเด็กจากโรงเรียนอื่น หากโรงเรียนไม่ได้ระบุ รายการจะแนะนำให้สอบถาม",
      },
      {
        q: "ทำไมบางรายการแสดงวันที่ของปีที่แล้ว?",
        a: "แคมป์หลายแห่งในเชียงใหม่ประกาศวันภาคฤดูร้อนช่วงเดือนกุมภาพันธ์ถึงเมษายนเท่านั้น แทนที่จะตัดแคมป์ที่จัดทุกปีออกไป เราแสดงวันที่จัดในปี 2026 และระบุไว้อย่างชัดเจน คุณจะได้รู้ว่าควรติดตามที่ไหน",
      },
      {
        q: "ในเชียงใหม่มีแคมป์ค้างคืนไหม?",
        a: "มี Traidhos จัดสัปดาห์ภาษาอังกฤษแบบค้างคืนตั้งแต่ปลายเดือนมกราคม 2027 และ APIS Winter Camp มีทั้งแบบพักรายสัปดาห์และพักเต็มเวลาสำหรับเด็กอายุ 9 ถึง 13 ปี",
      },
      {
        q: "มีแคมป์ช้างในรายชื่อไหม?",
        a: "ไม่มี เราไม่ลงรายชื่อแคมป์ช้าง ปางช้าง หรือแคมป์ใดก็ตามที่มีการพาไปเยี่ยมช้าง รวมถึงสถานที่ท่องเที่ยวที่เกี่ยวกับเสือ",
      },
    ],
    fixH: "จัดแคมป์อยู่ หรือเห็นแคมป์ที่เรายังไม่มี?",
    fixBody: "รายชื่อนี้มีประโยชน์ก็ต่อเมื่อเป็นปัจจุบัน หากวันที่ของคุณเปลี่ยน แคมป์ของคุณยังไม่มีในรายชื่อ หรือมีข้อมูลผิด แจ้งเราแล้วเราจะแก้ไข การลงรายชื่อฟรีและจะฟรีตลอดไป",
    fixCta: "ส่งข้อมูลแก้ไข",
    // detail
    all: "← แคมป์ทั้งหมด",
    weeks: (n: number) => `${n} สัปดาห์แคมป์`,
    featured: "แคมป์แนะนำ",
    paid: "นี่เป็นพื้นที่โฆษณาที่ได้รับค่าตอบแทน การจ่ายเงินไม่เปลี่ยนสิ่งที่เราเขียนถึงแคมป์",
    highlights: "ไฮไลต์",
    worth: "ข้อควรรู้สำหรับผู้ปกครอง",
    contact: "ติดต่อ",
    official: "หน้าแคมป์ทางการ",
    email: "อีเมล",
    phone: "โทรศัพท์",
    verified: (d: string) => `ตรวจสอบรายละเอียดเมื่อ ${d}`,
    stale: " ซึ่งผ่านมาระยะหนึ่งแล้ว โปรดยืนยันวันที่และราคากับผู้จัดก่อนจอง",
    fresh: " โปรดยืนยันกับผู้จัดทุกครั้งก่อนจอง",
    sessionsH: "สัปดาห์แคมป์",
    noPrice: "ไม่ประกาศราคา",
    noDates: "ยังไม่ประกาศวัน",
    lastRan: (p: string) => `จัดครั้งล่าสุด ${p} ยังไม่ประกาศรอบใหม่`,
    notYet: "ยังไม่ประกาศรอบของปีนี้",
    ages: "อายุ",
    askAges: "ไม่ประกาศ โปรดสอบถามผู้จัด",
    format: "รูปแบบ",
    hours: "เวลา",
    minimum: "ขั้นต่ำ",
    lunch: "อาหารกลางวัน",
    included: "รวมแล้ว",
    notIncluded: "ไม่รวม",
    nights: "จำนวนคืน",
    ratio: "อัตราส่วนผู้ดูแล",
    venue: "สถานที่",
    book: "จองกับผู้จัด →",
    hostsH: "แคมป์อื่นที่จัดในวิทยาเขตนี้",
    hostsBody: "ผู้จัดแยกกัน มีราคาและการจองของตัวเอง",
    runsAt: "จัดที่",
    back: "กลับไปดูแคมป์ทั้งหมด",
    schools: "โรงเรียนในเชียงใหม่",
    metaSuffix: "แคมป์ปิดเทอมในเชียงใหม่",
    photo: "ภาพ: ",
  },
  zh: {
    title: "2026/27 清迈假期营",
    hero: "清迈假期营",
    description: "清迈的圣诞、凉季、泼水节和暑假假期营，附真实的日期、年龄和价格，去年的日期会清楚标明。",
    eyebrow: "学校假期，轻松安排",
    subtitle: `真实日期、真实年龄、真实价格。来自 ${CAMPS.length} 家机构的 ${ALL_SESSIONS.length} 个营期，经过核实并如实介绍。`,
    intro: [
      "清迈的假期营比你想象的多，从杭东 (Hang Dong) 的户外营、圣诞期间的体育营，到湄林 (Mae Rim) Traidhos 校园的英语营和网球营。难的是日期和价格分散在学校网站、Facebook 帖子和 LINE 群里，搜索到的信息有一半是去年的。",
      "所以这份名录以日期为核心。每个条目是一个营期：什么时候办、适合谁、多少钱、在哪里。按你需要的假期和孩子的年龄筛选，大约三十秒就能列出候选名单。",
      "没有任何营地付费上榜，付费推荐位一律标注。日期和价格尽可能来自营地自己的网页，如果来自公开列表，条目会注明。价格未公布的，我们如实说明，不作猜测；营地每年都办但还没公布下一期日期的，我们会显示上次举办的日期并清楚标明。",
    ],
    bkkH: "在清迈和曼谷之间往返？",
    bkkBody: "我们的姐妹网站 BKK Families 有同样的曼谷假期营名录，还有曼谷各国际学校经过核实的假期日期。",
    bkkCta: "查看曼谷假期营",
    faqH: "家长常问的问题",
    faq: [
      {
        q: "清迈的假期营什么时候办？",
        a: "围绕国际学校的假期：圣诞及新年（12月中旬至1月初）、部分学校的2月期中假、3月下旬至4月中旬的复活节和泼水节，以及6月中旬至8月中旬的暑假。凉季还有在1月和2月每周开办的营地，面向来访家庭。",
      },
      {
        q: "清迈的假期营多少钱？",
        a: "这里列出的日营大约每周4,000至18,000泰铢，大多含午餐。学校的暑期营通常按两周或三周一期出售。2026年圣诞期间的一个体育营每周9,500泰铢，早鸟价6,500泰铢；Traidhos 的英语日营每周15,000泰铢。",
      },
      {
        q: "必须是该校学生才能参加它的营地吗？",
        a: "通常不需要。LANNA、NIS 以及 Prem 校园内的 Traidhos 营地都表示接受其他学校的孩子。如果学校没有说明，条目会提醒你先询问。",
      },
      {
        q: "为什么有些条目显示的是去年的日期？",
        a: "清迈很多营地只在2月至4月之间公布暑期日期。与其把每年都办的营地删掉，我们显示它在2026年举办的日期并清楚标明，让你知道该关注哪些营地。",
      },
      {
        q: "清迈有住宿营吗？",
        a: "有。Traidhos 从2027年1月下旬起开办住宿式英语周，APIS Winter Camp 为9至13岁的孩子提供周寄宿和全寄宿选择。",
      },
      {
        q: "名录里有大象营吗？",
        a: "没有。我们不收录大象营、大象保护园、任何包含探访大象的营地，也不收录老虎景点。",
      },
    ],
    fixH: "你在办营，或发现我们遗漏的营地？",
    fixBody: "这份名录只有保持最新才有用。如果你的日期有变，你的营地没有列出，或这里有错误，请告诉我们，我们会修正。上榜免费，永远免费。",
    fixCta: "发送更正",
    all: "← 所有假期营",
    weeks: (n: number) => `${n} 个营期`,
    featured: "推荐营地",
    paid: "这是付费推广。付费从不改变我们对营地的介绍。",
    highlights: "亮点",
    worth: "家长须知",
    contact: "联系方式",
    official: "官方营地页面",
    email: "电子邮件",
    phone: "电话",
    verified: (d: string) => `信息核实于${d}。`,
    stale: "距今已有一段时间，预订前请向主办方确认日期和价格。",
    fresh: "预订前请务必向主办方确认。",
    sessionsH: "营期",
    noPrice: "价格未公布",
    noDates: "日期未公布",
    lastRan: (p: string) => `上次举办：${p}。尚未重新公布。`,
    notYet: "今年尚未重新公布。",
    ages: "年龄",
    askAges: "未公布，请询问主办方",
    format: "形式",
    hours: "时间",
    minimum: "最少报名",
    lunch: "午餐",
    included: "包含",
    notIncluded: "不包含",
    nights: "晚数",
    ratio: "师生比",
    venue: "地点",
    book: "向主办方预订 →",
    hostsH: "在此校园开办的其他营地",
    hostsBody: "这些是独立的主办方，价格和预订方式各不相同。",
    runsAt: "举办地点",
    back: "返回所有假期营",
    schools: "清迈学校",
    metaSuffix: "清迈假期营",
    photo: "图片：",
  },
};

/** Card text for the directory, keyed by session id. */
function cardText(lang: TrLang): CampCardText {
  const out: CampCardText = {};
  for (const camp of Object.values(CAMPS_TR[lang])) {
    for (const [id, s] of Object.entries(camp.sessions)) out[id] = s;
  }
  return out;
}

export function campsListMetadata(lang: TrLang): Metadata {
  const t = T[lang];
  return trMetadata(lang, { title: t.title, description: t.description, enPath: "/camps" });
}

export function CampsListTr({ lang }: { lang: TrLang }) {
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
      <PageHero eyebrow={t.eyebrow} title={t.hero} subtitle={t.subtitle} color="purple" />
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="mx-auto max-w-3xl space-y-4 leading-relaxed text-neutral-700">
          {t.intro.map((para) => (
            <p key={para.slice(0, 30)}>{para}</p>
          ))}
        </div>

        <div id="directory" className="mt-12 scroll-mt-28">
          <CampsDirectory today={todayInBangkok()} lang={lang} text={cardText(lang)} />
        </div>

        <div className="mx-auto mt-16 max-w-3xl rounded-xl border border-black/5 bg-teal-50 p-6">
          <h2 className="font-heading text-lg font-bold text-purple-dark">{t.bkkH}</h2>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">{t.bkkBody}</p>
          <a
            href={`${SISTER_SITE.url}/camps`}
            className="mt-4 inline-block rounded-full bg-orange px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
          >
            {t.bkkCta}
          </a>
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
      </div>
    </>
  );
}

// ------------------------------------------------------------ detail

export function campParams(lang: TrLang) {
  return CAMPS.filter((c) => CAMPS_TR[lang][c.slug]).map((c) => ({ slug: c.slug }));
}

export function campMetadata(lang: TrLang, slug: string): Metadata {
  const camp = campBySlug(slug);
  const tr = CAMPS_TR[lang][slug];
  if (!camp || !tr) return {};
  return trMetadata(lang, {
    title: `${camp.name} | ${T[lang].metaSuffix}`,
    description: snippet(tr.description.split("\n\n")[0]),
    enPath: `/camps/${slug}`,
  });
}

export function CampPageTr({ lang, slug }: { lang: TrLang; slug: string }) {
  const camp = campBySlug(slug);
  const tr = CAMPS_TR[lang][slug];
  if (!camp || !tr) notFound();
  const t = T[lang];
  const p = (path: string) => localPath(lang, path);

  const grouped = BREAK_WINDOWS.map((w) => ({
    window: w,
    sessions: camp.sessions.filter((s) => s.window === w.id),
  })).filter((g) => g.sessions.length > 0);

  const linked = (slugs?: string[]) =>
    (slugs ?? [])
      .map((s) => campBySlug(s))
      .filter((c): c is NonNullable<typeof c> => Boolean(c));
  const hosts = linked(camp.hosts);
  const hostedAt = linked(camp.hostedAt);
  const stale = isStale(camp.lastVerified);
  const featuredNow = isFeaturedNow(camp.featured);
  const linkFor = (s: string) => (CAMPS_TR[lang][s] ? p(`/camps/${s}`) : `/camps/${s}`);

  return (
    <>
      <div className="bg-purple py-10 text-white">
        <div className="relative mx-auto max-w-4xl px-4">
          <Link href={p("/camps")} className="text-sm text-white/80 hover:text-white">
            {t.all}
          </Link>
          <h1 className="mt-3 font-heading text-3xl font-bold md:text-4xl">{camp.name}</h1>
          <p className="mt-2 text-white/90">{tr.mainVenue ?? camp.mainVenue ?? tr.area}</p>
          {(tr.tagline ?? camp.tagline) && <p className="mt-3 text-lg font-semibold text-white">{tr.tagline ?? camp.tagline}</p>}
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="rounded-full bg-white/20 px-3 py-1 text-sm font-medium">{tr.area}</span>
            <span className="rounded-full bg-white/20 px-3 py-1 text-sm font-medium">{t.weeks(camp.sessions.length)}</span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 py-10">
        {featuredNow && (
          <div className="mb-8 rounded-xl border border-orange bg-orange-50 p-5">
            <span className="inline-block rounded-full bg-orange px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-purple-dark">
              {t.featured}
            </span>
            {camp.featured?.offer && <p className="mt-2 font-heading text-lg font-bold text-purple-dark">{camp.featured.offer}</p>}
            <p className="mt-2 text-xs text-neutral-600">{t.paid}</p>
          </div>
        )}
        <div className="space-y-4 leading-relaxed text-neutral-700">
          {tr.description.split("\n\n").map((para) => (
            <p key={para.slice(0, 40)}>{para}</p>
          ))}
        </div>

        {(tr.highlights ?? camp.highlights)?.length ? (
          <div className="mt-8">
            <h2 className="font-heading text-lg font-bold text-purple-dark">{t.highlights}</h2>
            <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {(tr.highlights ?? camp.highlights ?? []).map((h) => (
                <li key={h} className="rounded-xl border border-black/5 bg-purple-50 px-4 py-3 text-sm font-medium text-purple-dark">
                  {h}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {(tr.worthKnowing ?? camp.worthKnowing) && (
          <div className="mt-8 rounded-xl border border-black/5 bg-orange-50 p-5">
            <h2 className="font-heading font-bold text-purple-dark">{t.worth}</h2>
            <p className="mt-2 text-sm leading-relaxed text-neutral-700">{tr.worthKnowing ?? camp.worthKnowing}</p>
          </div>
        )}

        {camp.photo && (
          <figure className="mt-12">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={camp.photo}
              alt={tr.photoAlt ?? camp.photoAlt ?? camp.name}
              loading="lazy"
              decoding="async"
              className="mx-auto h-auto w-full max-w-sm rounded-xl"
            />
            <figcaption className="mx-auto mt-3 max-w-sm text-xs leading-relaxed text-neutral-500">
              {tr.photoCaption ?? camp.photoCaption}
              {camp.photoCredit && <span className="block">{t.photo}{camp.photoCredit}</span>}
            </figcaption>
          </figure>
        )}

        <div className="mt-12 rounded-xl border border-black/5 bg-neutral-50 p-6">
          <h2 className="font-heading text-lg font-bold text-purple-dark">{t.contact}</h2>
          <ul className="mt-3 space-y-1 text-sm text-neutral-700">
            {camp.website && (
              <li>
                <a href={camp.website} target="_blank" rel="noreferrer" className="font-semibold text-orange">
                  {t.official}
                </a>
              </li>
            )}
            {camp.email && (
              <li>
                {t.email}:{" "}
                <a href={`mailto:${camp.email}`} className="text-orange">{camp.email}</a>
              </li>
            )}
            {camp.phone && <li>{t.phone}: {camp.phone}</li>}
            {camp.lineId && <li>LINE: {camp.lineId}</li>}
            {camp.facebook && (
              <li>
                <a href={camp.facebook} target="_blank" rel="noreferrer" className="font-semibold text-orange">Facebook</a>
              </li>
            )}
          </ul>
          <p className="mt-4 text-xs text-neutral-500">
            {t.verified(longDateTr(lang, camp.lastVerified))}
            {stale ? t.stale : t.fresh}
          </p>
        </div>

        <h2 className="mt-12 font-heading text-2xl font-bold text-purple-dark">{t.sessionsH}</h2>
        {grouped.map((g) => (
          <div key={g.window.id} className="mt-6">
            <h3 className="font-heading text-lg font-bold text-teal">{WINDOW_TR[lang][g.window.id].label}</h3>
            <div className="mt-3 space-y-3">
              {g.sessions.map((s) => {
                const st = tr.sessions[s.id];
                const dates = shortRangeTr(lang, s.startDate, s.endDate);
                const cost = campPriceTr(lang, s);
                const ages = campAgesTr(lang, s.minAge, s.maxAge);
                return (
                  <div
                    key={s.id}
                    className={`rounded-xl border border-black/5 bg-white p-5 shadow-sm ${s.dateStatus !== "confirmed" ? "opacity-80" : ""}`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-heading font-bold text-purple-dark">{st?.programme ?? s.programme}</h4>
                      <span className="text-sm font-semibold text-neutral-700">
                        {cost ?? <span className="font-normal text-neutral-400">{t.noPrice}</span>}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-teal">{dates ?? t.noDates}</p>
                    {s.dateStatus !== "confirmed" && (
                      <p className="text-xs text-neutral-500">
                        {s.previousRun ? t.lastRan(st?.previousRun ?? s.previousRun) : t.notYet}
                      </p>
                    )}
                    <dl className="mt-3 grid gap-x-6 gap-y-1 text-sm text-neutral-600 sm:grid-cols-2">
                      <Row label={t.ages}>{ages ?? <span className="text-neutral-400">{t.askAges}</span>}</Row>
                      <Row label={t.format}>{CAMP_FORMAT_TR[lang][s.format]}</Row>
                      {s.hours && <Row label={t.hours}>{st?.hours ?? s.hours}</Row>}
                      {s.minimumBooking && <Row label={t.minimum}>{st?.minimumBooking ?? s.minimumBooking}</Row>}
                      {s.lunchIncluded !== undefined && (
                        <Row label={t.lunch}>{s.lunchIncluded ? t.included : t.notIncluded}</Row>
                      )}
                      {s.nights !== undefined && <Row label={t.nights}>{s.nights}</Row>}
                      {s.supervisionRatio && <Row label={t.ratio}>{st?.supervisionRatio ?? s.supervisionRatio}</Row>}
                      {s.venue && (
                        <Row label={t.venue} wide>
                          {st?.venue ?? s.venue}
                        </Row>
                      )}
                    </dl>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {s.categories.map((c) => (
                        <span key={c} className="rounded-full bg-teal-50 px-2 py-0.5 text-xs font-medium text-teal">
                          {CAMP_CATEGORY_TR[lang][c]}
                        </span>
                      ))}
                    </div>
                    {s.note && <p className="mt-3 text-sm leading-relaxed text-neutral-600">{st?.note ?? s.note}</p>}
                    {s.bookingUrl && (
                      <a href={s.bookingUrl} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm font-semibold text-orange">
                        {t.book}
                      </a>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {hosts.length > 0 && (
          <div className="mt-8">
            <h2 className="font-heading text-lg font-bold text-purple-dark">{t.hostsH}</h2>
            <p className="mt-1 text-sm text-neutral-600">{t.hostsBody}</p>
            <ul className="mt-3 space-y-1 text-sm">
              {hosts.map((h) => (
                <li key={h.slug}>
                  <Link href={linkFor(h.slug)} className="font-semibold text-orange">{h.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {hostedAt.length > 0 && (
          <div className="mt-8">
            <h2 className="font-heading text-lg font-bold text-purple-dark">{t.runsAt}</h2>
            <ul className="mt-3 space-y-1 text-sm">
              {hostedAt.map((h) => (
                <li key={h.slug}>
                  <Link href={linkFor(h.slug)} className="font-semibold text-orange">{h.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-12 flex flex-wrap gap-3">
          <Link
            href={p("/camps")}
            className="rounded-full bg-orange px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
          >
            {t.back}
          </Link>
          <Link
            href={p("/schools")}
            className="rounded-full border border-neutral-300 px-6 py-3 text-sm font-semibold text-neutral-700 transition hover:border-orange hover:text-orange"
          >
            {t.schools}
          </Link>
        </div>
      </div>
    </>
  );
}

function Row({ label, children, wide }: { label: string; children: React.ReactNode; wide?: boolean }) {
  return (
    <div className={wide ? "sm:col-span-2" : undefined}>
      <dt className="inline font-semibold">{label}: </dt>
      <dd className="inline">{children}</dd>
    </div>
  );
}
